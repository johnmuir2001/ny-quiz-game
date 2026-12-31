// Party quiz server. No dependencies, no database: every game lives in memory.
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const bank = require('./questions');
const PORT = process.env.PORT || 3000;
const FAST = +process.env.FAST || 1;            // testing only: speeds up every timer
const TEAM_MAX = 4, STAKE_MIN = 300;

const SECS = { read: 4, year: 20, rare: 45, order: 60, steal: 22, pick: 15, closest: 45, vote: 15, guess: 35, bet: 25, allin: 30, snapStep: 2.4 };
const SNAP_WIN = 600, SNAP_LOSE = 200, STEAL = 500, BOOM = 600;
// pts is the points table shown on the TV before each round.
const ROUNDS = [
  { type: 'year', n: 8, title: 'The Year That Was', huddle: false, time: `${SECS.year} seconds per question`, how: ['Everyone answers on their own phone', 'Your team gets its players’ average score'], pts: [['Right answer, straight away', '+1,000'], ['Right answer, last second', '+500'], ['Wrong or no answer', '0']] },
  { type: 'rare', n: 5, title: 'Rare Finds', huddle: false, time: `${SECS.rare} seconds per question`, how: ['Type an answer that fits the question', 'The less obvious it is, the more it scores', 'Your team’s best two answers count'], pts: [['Obvious', '+200'], ['Fair', '+400'], ['Good find', '+600'], ['Rare', '+800'], ['Ultra rare', '+1,000'], ['Same answer as anyone else', 'half'], ['Not on the list', '0']] },
  { type: 'order', n: 5, title: 'In Order', huddle: true, time: `${SECS.order} seconds per question`, how: ['Put four moments in order, earliest first', 'Send ideas to your captain, who locks in the answer'], pts: [['All four in order', '+1,000'], ['Each pair the right way round', '+100'], ['Completely backwards', '0']] },
  { type: 'steal', n: 6, title: 'Daylight Robbery', huddle: false, time: `${SECS.steal} seconds per question`, how: ['Read the question on the TV and answer on your phone', 'The first right answer ends the question', 'That player picks a rival team to rob'], pts: [['First right answer', `steal ${STEAL}`], ['Team that gets robbed', `−${STEAL}`], ['Everyone else', '0']] },
  { type: 'closest', n: 5, title: 'Closest Wins', huddle: true, time: `${SECS.closest} seconds per question`, how: ['Every answer is a number', 'Agree on one guess, then your captain locks it in'], pts: [['Exactly right', '+1,300'], ['Closest', '+900'], ['Second closest', '+500'], ['Third closest', '+200'], ['No answer', '0']] },
  { type: 'snap', n: 6, title: 'Snap!', huddle: false, time: `About ${Math.round(SECS.snapStep * 12)} seconds per question`, how: ['Pictures appear on the TV one at a time', 'Buzz when the right one is showing', 'First to buzz wins, but you only get one go'], pts: [['First right buzz', `+${SNAP_WIN}`], ['Wrong buzz', `−${SNAP_LOSE}`], ['No buzz', '0']] },
  { type: 'room', n: 5, title: 'Read the Room', huddle: true, time: `${SECS.vote} seconds to pick, ${SECS.guess} to guess`, how: ['Pick your own answer in secret', 'Then guess as a team how the whole room split'], pts: [['Exactly right', '+900'], ['One out', '+500'], ['Two out', '+250'], ['Further out', '0']] },
  { type: 'potato', n: 5, title: 'Hot Potato', huddle: false, time: 'Blows after 25 to 45 seconds', how: ['One player holds the potato: true or false?', 'Right: it’s thrown to another team', 'Wrong: you’re stuck with it and get another'], pts: [['Each right answer', '+100'], ['Holding it when it blows', `−${BOOM}`]] },
  { type: 'allin', n: 5, title: 'All In', huddle: true, time: `${SECS.bet} seconds to bet, ${SECS.allin} to answer`, how: ['See the topic, then bet your team’s points', 'Your captain locks in the bet and the answer'], pts: [['Right answer', 'win your bet'], ['Wrong or no answer', 'lose your bet'], ['Smallest bet', `${STAKE_MIN}`], ['Biggest bet', 'half your points'], ['Biggest bet, last question', 'everything']] },
];
const AV = ['🦊', '🐙', '🦄', '🐸', '🦁', '🐼', '🐧', '🦖', '🐝', '🦩', '🐨', '🦉', '🍕', '🚀', '🪩', '🎩'];
const TEAMS = ['The Aggies', 'The Griffs', 'The Ducks'];

const rooms = new Map();
const rnd = n => crypto.randomInt(n);
const token = () => crypto.randomBytes(12).toString('hex');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const qid = s => crypto.createHash('md5').update(s).digest('hex').slice(0, 8);
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/['’`.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().replace(/^the /, '');

function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}
function matchRare(def, text) {
  const t = norm(text); if (!t) return null;
  let best = 99, hits = new Map();
  def.a.forEach((tier, ti) => tier.forEach(item => {
    const alts = item.split('|');
    for (const alt of alts) {
      const n = norm(alt), d = n === t || n.replace(/ /g, '') === t.replace(/ /g, '') ? 0 : lev(t, n);
      const ok = d === 0 || (n.length >= 5 && d <= 1) || (n.length >= 9 && d <= 2);
      if (ok && d <= best) { if (d < best) hits = new Map(); best = d; hits.set(alts[0], ti); }
    }
  }));
  if (hits.size !== 1) return null;
  const [name, tier] = [...hits][0];
  return { name, tier };
}

// ── choosing questions ──────────────────────────────────────
function choose(R, list, n, text, key, facts, count = {}) {
  let fresh = list.filter(q => !R.used.has(qid(text(q))));
  // Every topic gets a turn before any topic comes up twice.
  const weight = t => count[t] || 0;
  const take = src => {
    const out = [], left = shuffle(src).filter(q => !(key(q) && facts.has(key(q))));
    while (out.length < n && left.length) {
      let best = 0; left.forEach((q, i) => { if (weight(bank.TOPIC.get(q)) < weight(bank.TOPIC.get(left[best]))) best = i; });
      const q = left.splice(best, 1)[0]; if (key(q) && out.some(o => key(o) === key(q))) continue;
      const t = bank.TOPIC.get(q); count[t] = (count[t] || 0) + 1; out.push(q);
    }
    return out;
  };
  let out = take(fresh);
  if (out.length < n) { list.forEach(q => R.used.delete(qid(text(q)))); out.forEach(q => R.used.add(qid(text(q)))); const more = take(list.filter(q => !out.includes(q) && !out.some(o => key(q) && key(o) === key(q)))); out = out.concat(more).slice(0, n); }
  out.forEach(q => { R.used.add(qid(text(q))); if (key(q)) facts.add(key(q)); });
  return out;
}
const mc = (text, right, wrongs, note, topic) => { const o = shuffle([right, ...wrongs]); return { text, opts: o, correct: o.indexOf(right), note, topic }; };

// Sets of your own pictures switch on once all six images are in public/pics.
function photoQs() {
  let files = []; try { files = fs.readdirSync(path.join(__dirname, 'public', 'pics')); } catch {}
  const find = n => files.find(f => f.toLowerCase().replace(/\.(jpe?g|png|webp)$/, '') === n && /\.(jpe?g|png|webp)$/i.test(f)), out = [];
  for (const set of bank.photoSets) {
    const refs = Object.fromEntries(Object.entries(set.pics).map(([n, label]) => [n, find(n) && `${find(n)}|${label}`]));
    if (Object.values(refs).some(x => !x)) continue;
    for (const [text, right, note, k] of set.qs) { const q = [text, refs[right], Object.keys(refs).filter(n => n !== right).map(n => refs[n]), note, k]; bank.TOPIC.set(q, set.topic); out.push(q); }
  }
  return out;
}
function plan(R, types) {
  const facts = new Set(), out = {};
  const c4 = q => mc(q[0], q[1], q.slice(2, 5), q[5]);
  // The finale chooses first so it always gets good questions, then earlier rounds avoid its facts.
  for (const t of ['allin', 'snap', 'closest', 'steal', 'year', 'rare', 'room', 'order']) {
    const def = ROUNDS.find(r => r.type === t); if (!types.includes(t)) continue;
    if (t === 'allin') out[t] = choose(R, bank.allin, def.n, q => q[1], q => q[7], facts).map(q => mc(q[1], q[2], q.slice(3, 6), q[6], q[0]));
    if (t === 'snap') { // up to half the round uses the host's own pictures, if there are any
      const count = {}, pick = (l, n) => n > 0 ? choose(R, l, n, q => q[0], q => q[4], facts, count) : [], own = photoQs();
      const mine = pick(own, Math.min(Math.floor(def.n / 2), own.length));
      out[t] = shuffle([...mine, ...pick(bank.snap, def.n - mine.length)]).map(q => ({ text: q[0], right: q[1], pics: [q[1], ...q[2]], note: q[3] }));
    }
    if (t === 'closest') out[t] = choose(R, bank.closest, def.n, q => q[0], q => q[5], facts).map(q => ({ text: q[0], answer: q[1], pre: q[2], post: q[3], note: q[4] }));
    if (t === 'steal' || t === 'year') out[t] = choose(R, bank[t], def.n, q => q[0], q => q[6], facts).map(c4);
    if (t === 'rare') {
      const y = Math.floor(def.n / 2), count = {};
      out[t] = shuffle([...choose(R, bank.rare.filter(q => q.y), y, q => q.q, q => q.k, facts, count), ...choose(R, bank.rare.filter(q => !q.y), def.n - y, q => q.q, q => q.k, facts, count)]).map(d => ({ text: d.q, def: d }));
    }
    if (t === 'room') out[t] = choose(R, bank.room, def.n, q => q[0], () => null, facts).map(q => ({ text: q[0], opts: [q[1], q[2]] }));
    if (t === 'order') {
      const seen = new Map(), kinds = shuffle([...Array(def.n)].map((_, i) => i % 2 === 0)); // about half from 2026, half from history
      out[t] = kinds.map(now => {
        const src = now ? bank.events : bank.history, gap = now ? 14 : 4 * 365;
        for (let k = 0; ; k++) {
          const pool = shuffle(src).sort((a, b) => (seen.get(a[0]) || 0) - (seen.get(b[0]) || 0)), pick = [], per = k < 60 ? 1 : k < 120 ? 2 : 4;
          for (const e of pool) { if (pick.length === 4) break; const T = bank.TOPIC.get(e); if (pick.filter(p => bank.TOPIC.get(p) === T).length < per && pick.every(p => Math.abs(new Date(p[1]) - new Date(e[1])) >= (k < 200 ? gap : 0) * 864e5)) pick.push(e); }
          if (pick.length < 4) continue;
          pick.forEach(e => seen.set(e[0], (seen.get(e[0]) || 0) + 1));
          const right = [...pick].sort((a, b) => new Date(a[1]) - new Date(b[1]));
          let shown = shuffle(pick); while (shown.every((e, i) => e === right[i])) shown = shuffle(pick);
          return { text: 'Which came first?', items: shown.map(e => e[0]), right: right.map(e => shown.indexOf(e)), dates: right.map(e => e[1]) };
        }
      });
    }
  }
  if (types.includes('potato')) out.potato = [...Array(ROUNDS.find(r => r.type === 'potato').n)].map(() => ({ text: '' }));
  R.facts = facts;
  return ROUNDS.filter(r => types.includes(r.type)).map(r => ({ ...r, qs: out[r.type] }));
}

// ── room helpers ────────────────────────────────────────────
const P = R => [...R.players.values()];
const live = R => P(R).filter(p => p.conn.size);
const members = (R, t) => P(R).filter(p => p.team === t);
const activeTeams = R => R.teams.filter(t => members(R, t.id).length);
const liveIn = (R, t) => { const l = members(R, t).filter(p => p.conn.size); return l.length ? l : members(R, t); };
function captain(R, t) {
  const rd = R.rounds[R.ri], all = members(R, t); if (!rd || !all.length) return null;
  const h = R.rounds.slice(0, R.ri + 1).filter(r => r.huddle).length - 1;
  for (let i = 0; i < all.length; i++) { const p = all[(Math.max(0, h) + i) % all.length]; if (p.conn.size) return p.id; }
  return all[Math.max(0, h) % all.length].id;
}
const host = R => { if (!R.players.has(R.host)) R.host = (live(R)[0] || P(R)[0] || {}).id || null; return R.host; };
const huddling = R => R.phase === 'bet' || R.phase === 'guess' || (R.phase === 'answer' && ['order', 'closest', 'allin'].includes(R.rounds[R.ri].type));

function phase(R, name, secs, onEnd) {
  clearTimeout(R.timer); R.phase = name; R.v++; R.ans = new Map(); R.lock = {}; R.onEnd = onEnd; R.total = secs ? secs * 1000 / FAST : 0; R.start = Date.now();
  R.ending = false; R.touched = Date.now();
  if (secs) R.timer = setTimeout(() => end(R), R.total + 400);
  push(R);
}
function end(R) { clearTimeout(R.timer); const f = R.onEnd; R.onEnd = null; if (f) f(); }
function endSoon(R) { if (R.ending) return; R.ending = true; clearTimeout(R.timer); R.timer = setTimeout(() => end(R), 700); }

function add(R, t, n) { const T = R.teams[t], was = T.score; T.score = Math.max(0, T.score + Math.round(n)); T.gain += T.score - was; T.rgain += T.score - was; return T.score - was; }
// Points a player earned personally, for the individual rankings.
function earn(R, p, n) { if (!n) return; const t = R.rounds[R.ri].type; p.gain += n; p.pts += n; (p.by ||= {})[t] = (p.by[t] || 0) + n; }
// In huddle rounds, your own idea is scored as if your team had locked it in.
const ideas = (R, f) => { for (const [id, a] of R.ans) { const p = R.players.get(id); if (p) earn(R, p, f(a.v, p)); } };
const cur = R => R.rounds[R.ri].qs[R.qi];

function start(R, types) {
  types = ROUNDS.map(r => r.type).filter(t => !Array.isArray(types) || types.includes(t)); if (!types.length) types = ROUNDS.map(r => r.type);
  R.rounds = plan(R, types); R.ri = -1; R.teams.forEach(t => { t.score = t.gain = t.rgain = 0; }); P(R).forEach(p => { p.pts = 0; p.gain = 0; p.by = {}; });
  nextRound(R);
}
function nextRound(R) {
  R.ri++; R.qi = -1; R.r = null; R.teams.forEach(t => { t.rgain = 0; t.gain = 0; });
  if (R.ri >= R.rounds.length) { R.ri = R.rounds.length - 1; return phase(R, 'podium'); }
  R.held = {}; phase(R, 'intro');
}
function nextQ(R) {
  R.qi++; R.r = null; R.teams.forEach(t => { t.gain = 0; }); P(R).forEach(p => { p.gain = 0; p.tried = null; });
  const rd = R.rounds[R.ri]; if (R.qi >= rd.qs.length) return R.ri === R.rounds.length - 1 ? nextRound(R) : phase(R, 'board');
  const ask = () => phase(R, 'answer', SECS[rd.type], () => SCORE[rd.type](R));
  if (rd.type === 'year') return phase(R, 'read', SECS.read, ask);
  if (rd.type === 'room') return phase(R, 'vote', SECS.vote, () => { const v = [...R.ans.values()].map(a => a.v); R.split = [v.filter(x => x === 0).length, v.filter(x => x === 1).length]; if (!v.length) return reveal(R, { split: R.split, rows: [] }); phase(R, 'guess', SECS.guess, () => SCORE.room(R)); });
  if (rd.type === 'allin') { R.bets = {}; return phase(R, 'bet', SECS.bet, () => { settle(R); activeTeams(R).forEach(t => { const pct = R.lock[t.id] ? R.lock[t.id].v : 10; R.bets[t.id] = { pct, stake: stake(t, pct) }; }); phase(R, 'read', SECS.read, ask); }); }
  if (rd.type === 'snap') return phase(R, 'read', SECS.read, () => snapStart(R));
  if (rd.type === 'potato') { R.hot = null; return phase(R, 'ready', 4, () => light(R)); }
  ask();
}
const pcts = R => R.qi === R.rounds[R.ri].qs.length - 1 ? [10, 25, 50, 100] : [10, 25, 50];
const stake = (t, pct) => Math.max(STAKE_MIN, Math.round(t.score * pct / 100 / 10) * 10);
function reveal(R, r) { R.r = r; phase(R, 'reveal'); }

// If a captain ran out of time, use the team's most popular suggestion.
function settle(R) {
  for (const t of activeTeams(R)) if (!R.lock[t.id]) {
    const c = {}; members(R, t.id).forEach(p => { const a = R.ans.get(p.id); if (a) { const k = JSON.stringify(a.v); c[k] = (c[k] || 0) + 1; } });
    const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; if (top) R.lock[t.id] = { v: JSON.parse(top[0]) };
  }
}
const picksOf = R => Object.fromEntries([...R.ans].map(([id, a]) => [id, a.v]));

const SCORE = {
  year(R) {
    const q = cur(R);
    for (const t of activeTeams(R)) {
      const ms = liveIn(R, t.id); let sum = 0;
      members(R, t.id).forEach(p => { const a = R.ans.get(p.id); if (a && a.v === q.correct) { const g = Math.round((1000 - 500 * Math.min(1, a.t / R.total)) / 10) * 10; earn(R, p, g); sum += g; } });
      const n = Math.max(ms.length, members(R, t.id).filter(p => R.ans.has(p.id)).length, 1);
      add(R, t.id, Math.round(sum / n / 10) * 10);
    }
    const fast = [...R.ans].filter(([, a]) => a.v === q.correct).sort((a, b) => a[1].t - b[1].t).slice(0, 3).map(([pid, a]) => ({ pid, t: a.t }));
    reveal(R, { correct: q.correct, picks: picksOf(R), note: q.note, fast });
  },
  rare(R) {
    const q = cur(R), count = {}; for (const a of R.ans.values()) count[a.v.name] = (count[a.v.name] || 0) + 1;
    const list = P(R).map(p => {
      const a = R.ans.get(p.id);
      if (!a) return { pid: p.id, text: p.tried || null, pts: 0, ok: false };
      const dup = count[a.v.name] > 1, pts = (a.v.tier + 1) * 200 / (dup ? 2 : 1); earn(R, p, pts);
      return { pid: p.id, text: a.v.name, tier: a.v.tier, pts, dup, ok: true };
    }).sort((a, b) => b.pts - a.pts);
    R.r = { list }; rareTotals(R);
    // sample answers nobody gave, for each level
    const levels = q.def.a.map(tier => { const left = shuffle(tier.map(x => x.split('|')[0]).filter(x => !count[x])); return { left: left.slice(0, 6), n: left.length }; });
    reveal(R, { list, levels });
  },
  order(R) {
    settle(R); const q = cur(R), rows = {};
    const score = v => { let n = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (v.indexOf(q.right[i]) < v.indexOf(q.right[j])) n++; return n === 6 ? 1000 : n * 100; };
    ideas(R, score);
    for (const t of activeTeams(R)) {
      const l = R.lock[t.id], pts = l ? score(l.v) : 0;
      add(R, t.id, pts); rows[t.id] = { v: l ? l.v : null, pts };
    }
    reveal(R, { right: q.right, dates: q.dates, rows });
  },
  steal(R) {
    const q = cur(R), right = [...R.ans].filter(([, a]) => a.v === q.correct).sort((a, b) => a[1].t - b[1].t), picks = picksOf(R);
    const base = { correct: q.correct, picks, note: q.note, t: right.length ? right[0][1].t : 0 }, thief = right.length && R.players.get(right[0][0]);
    const marks = thief ? activeTeams(R).filter(t => t.id !== thief.team && t.score > 0) : [];
    if (!marks.length) return reveal(R, { ...base, thief: thief ? thief.id : null, broke: !!thief });
    R.r = { ...base, thief: thief.id, marks: marks.map(t => t.id) };
    phase(R, 'pick', SECS.pick, () => rob(R, marks.sort((a, b) => b.score - a.score)[0].id));
  },
  closest(R) {
    settle(R); const q = cur(R);
    const rows = activeTeams(R).map(t => ({ tid: t.id, v: R.lock[t.id] ? R.lock[t.id].v : null })).map(r => ({ ...r, diff: r.v === null ? Infinity : Math.abs(r.v - q.answer) })).sort((a, b) => a.diff - b.diff);
    ideas(R, (v, p) => { const d = Math.abs(v - q.answer); return d < 1e-9 ? 1300 : [900, 500, 200][rows.filter(o => o.tid !== p.team && o.diff < d).length]; });
    rows.forEach(r => { const rank = rows.filter(o => o.diff < r.diff).length; r.pts = r.v === null ? 0 : r.diff < 1e-9 ? 1300 : [900, 500, 200][rank]; r.exact = r.diff < 1e-9; add(R, r.tid, r.pts); if (r.v === null) r.diff = null; });
    reveal(R, { answer: q.answer, rows, note: q.note });
  },
  room(R) {
    settle(R); const score = v => v === null ? 0 : [900, 500, 250][Math.abs(v - R.split[0])] || 0; ideas(R, score);
    const rows = activeTeams(R).map(t => { const v = R.lock[t.id] ? R.lock[t.id].v : null, pts = score(v); add(R, t.id, pts); return { tid: t.id, v, pts }; });
    reveal(R, { split: R.split, rows });
  },
  allin(R) {
    settle(R); const q = cur(R); ideas(R, v => v === q.correct ? 500 : 0);
    const rows = activeTeams(R).map(t => { const l = R.lock[t.id], ok = !!l && l.v === q.correct, d = add(R, t.id, ok ? R.bets[t.id].stake : -R.bets[t.id].stake); return { tid: t.id, v: l ? l.v : null, ok, delta: d }; });
    reveal(R, { correct: q.correct, rows, note: q.note });
  },
};
function rareTotals(R) { // team gets its best two answers (re-run if the host allows a rejected one)
  for (const t of activeTeams(R)) {
    const best = R.r.list.filter(x => (R.players.get(x.pid) || {}).team === t.id).map(x => x.pts).sort((a, b) => b - a);
    add(R, t.id, (members(R, t.id).length === 1 ? best[0] * 2 : best[0] + (best[1] || 0)) - t.gain);
  }
}
function rob(R, victim) {
  const r = R.r, thief = R.players.get(r.thief), amt = Math.min(STEAL, R.teams[victim].score);
  add(R, victim, -amt); if (thief) { add(R, thief.team, amt); earn(R, thief, amt); }
  reveal(R, { ...r, victim, amt });
}

// ── snap ────────────────────────────────────────────────────
function snapStart(R) {
  const q = cur(R), first = shuffle(q.pics); if (first[0] === q.right) first.push(first.shift()); // never opens on the answer
  let second = shuffle(q.pics); while (second[0] === first[5] || second[0] === q.right) second = shuffle(q.pics);
  q.seq = [...first, ...second]; R.step = 0; R.stepAt = Date.now(); R.out = new Set();
  phase(R, 'snap', q.seq.length * SECS.snapStep, () => { clearInterval(R.stepper); reveal(R, { pic: q.right, note: q.note }); });
  clearInterval(R.stepper);
  R.stepper = setInterval(() => { if (R.phase !== 'snap' || R.step >= q.seq.length - 1) return clearInterval(R.stepper); R.step++; R.stepAt = Date.now(); pushTV(R); }, SECS.snapStep * 1000 / FAST);
}
function buzz(R, p) {
  const q = cur(R); if (R.out.has(p.id)) return { ok: false };
  const grace = Date.now() - R.stepAt < 350 / FAST && R.step > 0; // allow for the time a tap takes to arrive
  if (q.seq[R.step] === q.right || (grace && q.seq[R.step - 1] === q.right)) {
    const late = q.seq[R.step] === q.right ? 0 : SECS.snapStep * 1000 / FAST; clearInterval(R.stepper); add(R, p.team, SNAP_WIN); earn(R, p, SNAP_WIN); reveal(R, { pic: q.right, note: q.note, pid: p.id, t: Date.now() - R.stepAt + late }); return { ok: true };
  }
  R.out.add(p.id); add(R, p.team, -SNAP_LOSE); earn(R, p, -SNAP_LOSE); push(R);
  if (live(R).every(x => R.out.has(x.id))) endSoon(R);
  return { ok: true, wrong: true };
}

// ── hot potato ──────────────────────────────────────────────
function tf(R) {
  if (!R.tf || !R.tf.length) {
    let l = bank.potato.filter(q => !R.used.has(qid(q[0])) && !R.facts.has(q[2]));
    if (l.length < 6) { bank.potato.forEach(q => R.used.delete(qid(q[0]))); l = bank.potato.filter(q => !R.facts.has(q[2]) && q[0] !== (R.hot || {}).text); }
    const piles = {}; shuffle(l).forEach(q => (piles[bank.TOPIC.get(q)] ||= []).push(q)); // deal topics in turn
    R.tf = []; while (R.tf.length < l.length) shuffle(Object.values(piles)).forEach(p => { if (p.length) R.tf.unshift(p.pop()); });
  }
  const q = R.tf.pop(); R.used.add(qid(q[0])); return q;
}
function throwTo(R, from) {
  const held = p => R.held[p.id] || 0, teamHeld = t => members(R, t.id).reduce((s, p) => s + held(p), 0);
  let ts = activeTeams(R).filter(t => members(R, t.id).some(p => p.conn.size)); if (ts.length > 1 && from !== undefined) ts = ts.filter(t => t.id !== from);
  if (!ts.length) return null;
  const t = shuffle(ts).sort((a, b) => teamHeld(a) - teamHeld(b))[0];
  const p = shuffle(members(R, t.id).filter(x => x.conn.size)).sort((a, b) => held(a) - held(b))[0];
  R.held[p.id] = held(p) + 1; return p.id;
}
function newHot(R, pid, flash) { const q = tf(R); R.hot = { pid, text: q[0], a: q[1], n: ((R.hot || {}).n || 0) + 1, flash, frozen: 0 }; }
function light(R) {
  R.hot = null; const p = throwTo(R); if (!p) return reveal(R, { boom: null }); newHot(R, p);
  phase(R, 'fuse', 25 + rnd(21), () => { const h = R.players.get(R.hot.pid), d = h ? add(R, h.team, -BOOM) : 0; reveal(R, { boom: R.hot.pid, team: h ? h.team : null, delta: d }); });
}

// ── player actions ──────────────────────────────────────────
function submit(R, p, v) {
  const rd = R.rounds[R.ri], q = cur(R), t = Date.now() - R.start;
  if (R.phase === 'pick') { if (p.id !== R.r.thief || !R.r.marks.includes(v)) return { ok: false }; clearTimeout(R.timer); R.onEnd = null; rob(R, v); return { ok: true }; }
  if (R.phase === 'snap') return buzz(R, p);
  if (R.phase === 'fuse') {
    const h = R.hot; if (h.pid !== p.id || typeof v !== 'boolean') return { ok: false };
    if (Date.now() < h.frozen) return { ok: false };
    if (v === h.a) { add(R, p.team, 100); earn(R, p, 100); newHot(R, throwTo(R, p.team), 'pass'); push(R); return { ok: true }; }
    newHot(R, p.id, 'wrong'); R.hot.frozen = Date.now() + 1500; push(R); return { ok: true, wrong: true };
  }
  if (!['answer', 'vote', 'guess', 'bet'].includes(R.phase) || R.ending && !huddling(R)) return { ok: false };
  // validate
  if (R.phase === 'vote') { if (v !== 0 && v !== 1) return { ok: false }; }
  else if (R.phase === 'bet') { if (!pcts(R).includes(v)) return { ok: false }; }
  else if (R.phase === 'guess') { if (!Number.isInteger(v) || v < 0 || v > R.split[0] + R.split[1]) return { ok: false }; }
  else if (rd.type === 'closest') { if (typeof v !== 'number' || !isFinite(v) || Math.abs(v) > 1e12) return { ok: false }; }
  else if (rd.type === 'order') { if (!Array.isArray(v) || v.length !== 4 || [0, 1, 2, 3].some(i => !v.includes(i))) return { ok: false }; }
  else if (rd.type === 'rare') {
    if (R.ans.has(p.id)) return { ok: false };
    const text = String(v || '').trim().slice(0, 40); if (!text) return { ok: false };
    const m = matchRare(q.def, text); if (!m) { p.tried = text; return { ok: false, msg: `“${text}” isn’t on our list. Try another!` }; }
    p.tried = null; v = m;
  } else if (!Number.isInteger(v) || v < 0 || v > 3) return { ok: false };

  if (huddling(R)) {
    if (R.lock[p.team]) return { ok: false };
    R.ans.set(p.id, { v, t });
    if (captain(R, p.team) === p.id) R.lock[p.team] = { v, by: p.id };
  } else { if (R.ans.has(p.id)) return { ok: false }; R.ans.set(p.id, { v, t }); }
  if (rd.type === 'steal' && v === q.correct) { end(R); return { ok: true }; } // first right answer ends it
  check(R); push(R); return { ok: true };
}
function check(R) {
  if (huddling(R)) { if (activeTeams(R).every(t => R.lock[t.id])) endSoon(R); }
  else if (['answer', 'vote'].includes(R.phase)) { const l = live(R); if (l.length && l.every(p => R.ans.has(p.id))) endSoon(R); }
}
function hostAct(R, m) {
  if (m.do === 'start' && (R.phase === 'lobby')) { if (P(R).length) start(R, m.rounds); return; }
  if (m.do === 'kick' && R.phase === 'lobby') return drop(R, m.id);
  if (m.do === 'host' && R.players.has(m.id)) { R.host = m.id; return push(R); }
  if (m.v !== R.v) return;                       // ignore double taps
  if (m.do === 'allow' && R.phase === 'reveal' && R.rounds[R.ri].type === 'rare') {
    const x = R.r.list.find(x => x.pid === m.id && !x.ok && x.text), p = R.players.get(m.id); if (!x || !p) return;
    Object.assign(x, { ok: true, allowed: true, pts: 600, tier: 2 }); earn(R, p, 600); rareTotals(R); return push(R);
  }
  if (m.do === 'skip' && !['lobby', 'podium', 'players', 'board'].includes(R.phase)) { clearInterval(R.stepper); R.onEnd = null; R.r = null; return R.ri === R.rounds.length - 1 ? nextRound(R) : phase(R, 'board'); }
  if (m.do !== 'next') return;
  if (R.phase === 'intro' || R.phase === 'reveal') nextQ(R);
  else if (R.phase === 'board') nextRound(R);
  else if (R.phase === 'podium') phase(R, 'players');
  else if (R.phase === 'players') { R.rounds = []; R.ri = -1; phase(R, 'lobby'); }
  else if (R.onEnd) end(R);
}
function drop(R, id) { const p = R.players.get(id); if (!p) return; p.conn.forEach(res => { send(res, { bye: 1 }); res.end(); }); R.players.delete(id); push(R); }

// ── what each screen is allowed to see ──────────────────────
function view(R, me) {
  const rd = R.rounds[R.ri], q = rd && R.qi >= 0 ? rd.qs[R.qi] : null, ph = R.phase, hud = rd && huddling(R);
  const o = {
    code: R.code, v: R.v, phase: ph, host: host(R), max: TEAM_MAX,
    total: ph === 'fuse' ? 0 : R.total, left: ph === 'fuse' ? 0 : Math.max(0, R.total - (Date.now() - R.start)), since: Date.now() - R.start,
    teams: R.teams.map(t => ({ id: t.id, name: t.name, score: t.score, gain: t.gain, rgain: t.rgain, n: members(R, t.id).length, cap: rd && rd.huddle && members(R, t.id).length ? captain(R, t.id) : null, locked: !!R.lock[t.id] })),
    players: P(R).map(p => ({ id: p.id, name: p.name, av: p.av, team: p.team, on: !!p.conn.size, pts: p.pts, gain: p.gain, by: ph === 'players' ? p.by : undefined, done: ph === 'fuse' ? false : R.ans.has(p.id) })),
    titles: ph === 'players' ? Object.fromEntries(ROUNDS.map(r => [r.type, r.title])) : undefined,
    allRounds: ph === 'lobby' ? ROUNDS.map(r => ({ type: r.type, title: r.title })) : undefined,
  };
  if (rd) o.round = { i: R.ri, of: R.rounds.length, type: rd.type, title: rd.title, how: rd.how, pts: rd.pts, time: rd.time, huddle: rd.huddle, qi: R.qi, qn: rd.qs.length, next: (R.rounds[R.ri + 1] || {}).title };
  if (q && !['intro', 'board', 'podium', 'players', 'lobby'].includes(ph)) {
    o.q = { text: q.text, topic: q.topic, opts: q.opts, items: q.items, pre: q.pre, post: q.post };
    if (ph === 'read') delete o.q.opts;
    if (ph === 'bet') { o.q = { topic: q.topic }; o.pcts = pcts(R); o.stakes = Object.fromEntries(R.teams.map(t => [t.id, pcts(R).map(p => stake(t, p))])); }
    if (rd.type === 'allin') o.bets = R.bets;
    if (ph === 'guess') o.voters = R.split[0] + R.split[1];
    if (ph === 'fuse') o.hot = { pid: R.hot.pid, text: R.hot.text, n: R.hot.n, flash: R.hot.flash };
    if (rd.type === 'snap' && !me && ph !== 'reveal') { o.pics = q.pics.slice().sort(); if (ph === 'snap') o.show = { pic: q.seq[R.step], n: R.step }; }
    if (ph === 'snap') o.out = [...R.out];
    if (ph === 'reveal' || ph === 'pick') o.r = R.r;
  }
  if (me) {
    const a = R.ans.get(me.id);
    o.me = { id: me.id, name: me.name, team: me.team, av: me.av, ans: a ? (a.v.name || a.v) : null };
    if (hud) { o.me.captain = captain(R, me.team) === me.id; o.me.locked = R.lock[me.team] ? R.lock[me.team].v : null; }
    if (hud || ph === 'answer' && rd.type === 'rare') o.mates = members(R, me.team).filter(p => p.id !== me.id && R.ans.has(p.id)).map(p => { const v = R.ans.get(p.id).v; return { id: p.id, v: v.name || v }; });
  } else if (['board', 'podium', 'players'].includes(ph)) o.used = [...R.used];
  return o;
}
const send = (res, d) => { try { res.write(`data: ${JSON.stringify(d)}\n\n`); } catch {} };
function pushTV(R) { R.tv.forEach(res => send(res, view(R))); }
function push(R) { pushTV(R); P(R).forEach(p => p.conn.forEach(res => send(res, view(R, p)))); }

// ── requests ────────────────────────────────────────────────
const cleanName = s => String(s || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
function lan() { for (const l of Object.values(os.networkInterfaces())) for (const i of l) if (i.family === 'IPv4' && !i.internal) return `http://${i.address}:${PORT}`; return null; }
function api(m) {
  if (m.op === 'create') {
    if (rooms.size > 200) return { err: 'Too many games are running. Try again later.' };
    let code; do code = [...Array(4)].map(() => 'BCDFGHJKLMNPRSTVWXZ'[rnd(19)]).join(''); while (rooms.has(code));
    const R = { code, tvKey: token(), tv: new Set(), players: new Map(), teams: TEAMS.map((name, id) => ({ id, name, score: 0, gain: 0, rgain: 0 })), used: new Set((Array.isArray(m.used) ? m.used : []).slice(0, 500).map(String)), rounds: [], ri: -1, qi: -1, v: 0, phase: 'lobby', ans: new Map(), lock: {}, touched: Date.now(), start: Date.now(), total: 0 };
    rooms.set(code, R); return { code, key: R.tvKey, lan: lan() };
  }
  const R = rooms.get(String(m.code || '').toUpperCase()); if (!R) return { err: 'We can’t find that game. Check the code on the TV.', gone: true };
  R.touched = Date.now();
  if (m.op === 'peek') return { teams: R.teams.map(t => ({ id: t.id, name: t.name, who: members(R, t.id).map(p => p.av + ' ' + p.name) })), max: TEAM_MAX };
  if (m.op === 'join') {
    const name = cleanName(m.name), team = +m.team; if (!name) return { err: 'Type your name first.' };
    const same = P(R).find(p => p.name.toLowerCase() === name.toLowerCase());
    if (same) { if (same.conn.size) return { err: 'Someone already has that name. Try another.' }; same.key = token(); return { id: same.id, key: same.key }; } // came back on another browser
    if (![0, 1, 2].includes(team)) return { err: 'Pick a team.' };
    if (members(R, team).length >= TEAM_MAX) return { err: 'That team is full. Pick another.' };
    const taken = P(R).map(p => p.av), av = AV.includes(m.av) && !taken.includes(m.av) ? m.av : AV.find(a => !taken.includes(a)) || '🎉';
    const p = { id: token().slice(0, 8), key: token(), name, av, team, pts: 0, gain: 0, conn: new Set() };
    R.players.set(p.id, p); push(R); return { id: p.id, key: p.key };
  }
  if (m.op === 'tv') { if (m.key !== R.tvKey) return { err: 'Not allowed' }; hostAct(R, m); return { ok: true }; }
  const p = R.players.get(m.id); if (!p || p.key !== m.key) return { err: 'You’re not in this game any more.', gone: true };
  if (m.op === 'act') { if (m.v !== R.v) return { ok: false }; return submit(R, p, m.val); }
  if (m.op === 'host' && host(R) === p.id) { hostAct(R, { ...m, id: m.target }); return { ok: true }; }
  if (m.op === 'team' && R.phase === 'lobby') { const t = +m.team; if (![0, 1, 2].includes(t) || (t !== p.team && members(R, t).length >= TEAM_MAX)) return { err: 'That team is full.' }; p.team = t; push(R); return { ok: true }; }
  if (m.op === 'rename' && R.phase === 'lobby') { const n = String(m.name || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 18); if (n) { R.teams[p.team].name = n; push(R); } return { ok: true }; }
  return { ok: false };
}

const dec = s => { try { return decodeURIComponent(s); } catch { return s; } };
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const FILES = { '/': 'index.html', '/tv': 'tv.html' };
for (const f of fs.readdirSync(path.join(__dirname, 'public'), { recursive: true })) FILES['/' + String(f).replace(/\\/g, '/')] = String(f);

http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/events') {
    const R = rooms.get(u.searchParams.get('code')), id = u.searchParams.get('id'), key = u.searchParams.get('key');
    const p = R && id && R.players.get(id), ok = R && (id ? p && p.key === key : key === R.tvKey);
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', 'X-Accel-Buffering': 'no', Connection: 'keep-alive' });
    if (!ok) { send(res, { bye: 1 }); return res.end(); }
    const set = id ? p.conn : R.tv; set.add(res); id ? push(R) : send(res, view(R));
    const beat = setInterval(() => send(res, { hb: 1 }), 10000);
    req.on('close', () => { clearInterval(beat); set.delete(res); if (!id || !rooms.has(R.code) || !R.players.has(id)) return; if (!p.conn.size) setTimeout(() => {
      if (p.conn.size || !R.players.has(id)) return;
      if (R.phase === 'fuse' && R.hot.pid === id) { const n = throwTo(R, p.team); if (n) newHot(R, n, 'pass'); }
      check(R); push(R); }, 2500); });
    return;
  }
  if (u.pathname === '/api' && req.method === 'POST') {
    let b = ''; req.on('data', d => { b += d; if (b.length > 2e4) req.destroy(); });
    req.on('end', () => { let out; try { out = api(JSON.parse(b)); } catch (e) { console.error(e); out = { err: 'Something went wrong. Try again.' }; } res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(out)); });
    return;
  }
  const f = Object.hasOwn(FILES, dec(u.pathname)) && FILES[dec(u.pathname)], ext = f && path.extname(f).toLowerCase();
  if (!f || !MIME[ext]) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'Content-Type': MIME[ext], 'Cache-Control': ext === '.woff2' ? 'max-age=86400' : 'no-cache' }); fs.createReadStream(path.join(__dirname, 'public', f)).pipe(res);
}).listen(PORT, () => console.log(`\n  Party quiz is running\n\n  On this computer, open:   http://localhost:${PORT}/tv\n  Phones on your Wi-Fi use: ${lan() || '(no network found)'}\n`));

setInterval(() => { for (const [c, R] of rooms) if (!R.tv.size && !live(R).length && Date.now() - R.touched > 3 * 36e5) { clearTimeout(R.timer); rooms.delete(c); } }, 6e5).unref();
process.on('uncaughtException', e => console.error(e));
