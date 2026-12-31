const $ = id => document.getElementById(id), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const api = d => fetch('/api', { method: 'POST', body: JSON.stringify(d) }).then(r => r.json()).catch(() => ({ err: 'No connection. Try again.' }));
const store = { get() { try { return JSON.parse(localStorage.getItem('pq') || '{}'); } catch { return {}; } }, set(v) { try { localStorage.setItem('pq', JSON.stringify(v)); } catch {} } };
const AV = ['🦊', '🐙', '🦄', '🐸', '🦁', '🐼', '🐧', '🦖', '🐝', '🦩', '🐨', '🦉', '🍕', '🚀', '🪩', '🎩'];
let me = store.get(), S = null, es = null, seen = 0, dead = 0, loc = {}, last = {};
const fmt = n => Number(n).toLocaleString('en-GB', { maximumFractionDigits: 2 }), ord = n => ['1st', '2nd', '3rd'][n - 1] || n + 'th';
const put = (id, html) => { if (last[id] !== html) { last[id] = html; $(id).innerHTML = html; } };

/* joining */
let poll, form = { av: AV[Math.random() * AV.length | 0], team: null };
function showJoin(msg) {
  S = null; clearInterval(poll); $('head').hidden = $('fbar').hidden = true; put('hostbar', ''); document.body.className = '';
  const code = (new URLSearchParams(location.search).get('r') || me.code || '').toUpperCase();
  put('main', `<h1 style="margin-top:20px">The big 2026 quiz</h1>
    <label>Game code on the TV<input type="text" id="code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(code)}"></label>
    <label>Your name<input type="text" id="name" maxlength="14" autocomplete="off" value="${esc(me.name || '')}"></label>
    <div class="avs" role="group" aria-label="Your picture">${AV.map(a => `<button data-av="${a}" aria-pressed="${a === form.av}">${a}</button>`).join('')}</div>
    <div class="tpick" id="teams"></div><p class="msg" id="msg" role="alert">${esc(msg || '')}</p><button class="btn go" id="join">Join the quiz</button><p style="text-align:center;font-size:15px">Hosting? <a href="/tv" style="color:inherit">Open the TV screen</a></p>`);
  const peek = async () => {
    if (!$('teams')) return clearInterval(poll); const c = $('code').value.trim(); if (c.length !== 4) { $('teams').innerHTML = ''; return; }
    const r = await api({ op: 'peek', code: c }); if (!$('teams')) return; if (r.err) { $('teams').innerHTML = `<p>${esc(r.err)}</p>`; return; }
    const h = 'Pick your team' + r.teams.map(t => `<button class="t${t.id}" data-team="${t.id}" aria-pressed="${form.team === t.id}" ${t.who.length >= r.max ? 'disabled' : ''}><b>${esc(t.name)}${t.who.length >= r.max ? ' (full)' : ''}</b>${t.who.length ? esc(t.who.join(', ')) : 'Nobody yet'}</button>`).join('');
    if ($('teams').dataset.h !== h) { $('teams').dataset.h = h; $('teams').innerHTML = h; }
  };
  peek(); poll = setInterval(peek, 2000); $('code').oninput = peek;
  $('main').onclick = async e => {
    const b = e.target.closest('button'); if (!b || S) return;
    if (b.dataset.av) { form.av = b.dataset.av; document.querySelectorAll('[data-av]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
    if (b.dataset.team) { form.team = +b.dataset.team; document.querySelectorAll('[data-team]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
    if (b.id === 'join') {
      const name = $('name').value.trim(), c = $('code').value.trim().toUpperCase(); b.disabled = true;
      const r = await api({ op: 'join', code: c, name, av: form.av, team: form.team === null ? -1 : form.team }); b.disabled = false;
      if (r.err) { $('msg').textContent = r.err; return peek(); }
      me = { code: c, id: r.id, key: r.key, name }; store.set(me); connect();
    }
  };
}
function connect() {
  clearInterval(poll); if (es) es.close(); seen = Date.now();
  es = new EventSource(`/events?code=${me.code}&id=${me.id}&key=${me.key}`);
  es.onmessage = e => {
    seen = Date.now(); $('lost').hidden = true; const d = JSON.parse(e.data); if (d.hb) return;
    if (d.bye) { es.close(); es = null; me = { name: me.name }; store.set(me); return showJoin(''); }
    dead = Date.now() + d.left; if (!S || S.v !== d.v) { loc = {}; if (S) buzz(d); } S = d; render();
  };
  es.onerror = () => { if (S) $('lost').hidden = false; };
}
setInterval(() => { if (es && me.id && Date.now() - seen > 25000) { $('lost').hidden = !S; connect(); } }, 4000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && me.id && es && (es.readyState === 2 || Date.now() - seen > 12000)) connect(); if (!document.hidden) awake(); });
async function awake() { try { await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('click', awake, { once: true });
const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch {} };
function buzz(d) { if (d.phase === 'answer') vib(40); if (d.phase === 'pick' && d.r.thief === me.id) vib([80, 60, 80]); }

/* playing */
const L = 'ABCD', player = id => S.players.find(p => p.id === id) || { name: 'Someone', av: '' };
const act = async val => { const v = S.v, r = await api({ op: 'act', ...me, v, val }); if (r.msg && $('msg')) $('msg').textContent = r.msg; else if (r.err && $('msg')) $('msg').textContent = r.err; return r; };
const isHuddle = () => S.phase === 'bet' || S.phase === 'guess' || (S.phase === 'answer' && ['order', 'closest', 'allin'].includes(S.round.type));
const show = v => { const t = S.round.type; if (S.phase === 'bet') return v === 100 ? 'All in' : v + '%'; if (S.phase === 'guess') return `${v} for “${S.q.opts[0]}”`; if (t === 'order') return v.map(i => S.q.items[i]).join(' → '); if (t === 'closest') return S.q.pre + fmt(v) + S.q.post; if (t === 'allin') return S.q.opts[v]; return v; };
const wait = (h, p) => `<div class="mid"><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div>`;
const optBtns = (o, cls, sel, dis) => `<div class="opts ${cls || ''}">${o.map((t, i) => `<button class="c${i} ${sel === i ? 'on' : ''}" data-a="${i}" ${dis ? 'disabled' : ''}><span class="d">${L[i]}</span>${t === null ? '' : `<span>${esc(t)}</span>`}</button>`).join('')}</div>`;
function huddleHead() {
  const m = S.me; if (m.locked !== null) return `<p class="role"><b>Locked in:</b> ${esc(show(m.locked))}</p>`;
  if (m.captain) return '<p class="role"><b>You’re captain.</b> Agree with your team, then lock it in.</p>';
  const c = S.teams[m.team].cap; return `<p class="role"><b>${esc(player(c).name)} is captain.</b> ${m.ans === null ? 'Send them your suggestion.' : 'Suggestion sent. You can still change it.'}</p>`;
}
function body() {
  const m = S.me, t = S.teams[m.team], r = S.round, q = S.q, ph = S.phase, type = r && r.type, cap = m.captain, locked = m.locked !== null && m.locked !== undefined;
  if (ph === 'lobby') {
    const host = S.host === me.id;
    return `<div class="mid" style="width:100%"><h1>You’re in!</h1><p>Watch the TV. ${host ? 'You’re the host, so you start the game.' : `${esc(player(S.host).name)} will start the game.`}</p></div>
      <details ${loc.d1 ? 'open' : ''} data-d="d1"><summary>Change or rename your team</summary><div class="tpick" style="margin-top:10px">${S.teams.map(x => `<button class="t${x.id}" data-team="${x.id}" ${x.id === m.team ? 'aria-pressed="true"' : x.n >= S.max ? 'disabled' : ''}><b>${esc(x.name)}</b>${x.n} of ${S.max}</button>`).join('')}</div><label style="display:grid;margin-top:12px">New name for ${esc(t.name)}<input type="text" id="tname" maxlength="18"></label><button class="btn go" data-do="rename" style="margin-top:8px">Save team name</button></details>
      ${host ? `<details data-d="d2" ${loc.d2 ? 'open' : ''}><summary>Host settings</summary><p style="margin-top:10px">Rounds to play</p>${S.allRounds.map(x => `<label><input type="checkbox" data-r="${x.type}" ${loc.off && loc.off[x.type] ? '' : 'checked'}>${esc(x.title)}</label>`).join('')}<p style="margin-top:10px">Players</p><div class="kick">${S.players.filter(p => p.id !== me.id).map(p => `<div><span>${esc(p.av + ' ' + p.name)}</span><button class="btn lite" data-kick="${p.id}">Remove</button></div>`).join('') || 'Nobody else yet'}</div></details>` : ''}`;
  }
  if (ph === 'intro') return `<div class="mid"><p>Round ${r.i + 1} of ${r.of}</p><h1>${esc(r.title)}</h1>${r.huddle ? `<p class="role">${t.cap === me.id ? '<b>You’re your team’s captain this round.</b> Your answer is the one that counts.' : `<b>${esc(player(t.cap).name)}</b> is your captain this round.`}</p>` : '<p class="role">Everyone answers this round.</p>'}</div>`;
  if (ph === 'read' || ph === 'ready') return ph === 'ready' ? wait('Who gets the potato?', 'Be ready. It could be you.') : wait('Get ready', esc(q.text));
  if (ph === 'vote') return m.ans !== null ? wait('Got it', 'Your pick stays secret.') : `<h2>${esc(q.text)}</h2>${optBtns(q.opts, '')}`;
  if (ph === 'guess') return `${huddleHead()}<h2>How many of the ${S.voters} people chose “${esc(q.opts[0])}”?</h2>${locked ? '' : `<div class="mid" style="width:100%"><span class="d huge num" id="gv">${loc.g ?? Math.round(S.voters / 2)}</span><input type="range" id="gr" aria-label="Your guess" min="0" max="${S.voters}" value="${loc.g ?? Math.round(S.voters / 2)}"></div><button class="btn go" data-do="guess">${cap ? 'Lock it in' : 'Suggest this'}</button>`}`;
  if (ph === 'bet') return `${huddleHead()}<h2>The topic is “${esc(q.topic)}”. How much will you bet?</h2>${locked ? '' : `<div class="opts">${S.pcts.map((p, i) => `<button class="c${i} ${(cap ? loc.sel : m.ans) === p ? 'on' : ''}" data-val="${p}"><span style="flex:1">${p === 100 ? 'All in' : p + '%'}</span><span class="num">${fmt(S.stakes[m.team][i])}</span></button>`).join('')}</div>`}${cap && !locked ? `<button class="btn go" data-do="lock" ${loc.sel === undefined ? 'disabled' : ''}>Lock it in</button>` : ''}`;
  if (ph === 'answer') {
    if (type === 'year') return `<h2>${esc(q.text)}</h2>${optBtns(q.opts, m.ans !== null ? 'sent' : '', m.ans, m.ans !== null)}`;
    if (type === 'steal') return `<p style="text-align:center">Read the question on the TV</p>${optBtns(q.opts.map(() => null), 'big ' + (m.ans !== null ? 'sent' : ''), m.ans, m.ans !== null)}`;
    if (type === 'rare') return m.ans !== null ? `<div class="mid"><h1>${esc(m.ans)}</h1><p>That’s on the list. How rare is it?</p></div>` : `<h2>${esc(q.text)}</h2><input type="text" id="txt" aria-label="Your answer" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="40" enterkeyhint="send"><button class="btn go" data-do="rare">Send answer</button><p class="msg" id="msg" role="alert">Keep it quiet. Matches are worth half.</p>`;
    if (type === 'order') return `${huddleHead()}${locked ? '' : `<h2>Tap them in order, earliest first</h2><div class="opts ord">${q.items.map((x, i) => `<button data-o="${i}"><span class="n num"></span><span>${esc(x)}</span></button>`).join('')}</div><button class="btn go" data-do="order" disabled>${cap ? 'Lock it in' : 'Suggest this'}</button>`}`;
    if (type === 'closest') return `${huddleHead()}<h2>${esc(q.text)}</h2>${locked ? '' : `<input type="text" id="numb" aria-label="Your number" inputmode="decimal" autocomplete="off" maxlength="16" enterkeyhint="send"><p class="d" id="echo" style="font-size:26px;text-align:center;min-height:1.3em"></p><button class="btn go" data-do="num">${cap ? 'Lock it in' : 'Suggest this'}</button>`}`;
    if (type === 'allin') return `${huddleHead()}<h2>${esc(q.text)}</h2>${optBtns(q.opts, locked ? 'sent' : '', locked ? m.locked : cap ? loc.sel : m.ans, locked)}${cap && !locked ? `<button class="btn go" data-do="lock" ${loc.sel === undefined ? 'disabled' : ''}>Lock it in</button>` : ''}`;
  }
  if (ph === 'pick') return S.r.thief === me.id ? `<h1>You were fastest!</h1><p>Who are you robbing?</p><div class="tpick">${S.r.marks.map(i => `<button class="t${i}" data-val="${i}"><b>${esc(S.teams[i].name)}</b>${fmt(S.teams[i].score)} points</button>`).join('')}</div>` : wait(player(S.r.thief).team === m.team ? 'Your team was fastest!' : 'Hide your points', `${esc(player(S.r.thief).name)} is choosing who to rob.`);
  if (ph === 'fuse') return S.hot.pid === me.id ? `<h2 style="text-align:center">${S.hot.flash === 'wrong' ? 'Wrong! Try this one' : 'You’ve got the potato!'}</h2><p class="d" style="font-size:26px;text-align:center" data-n="${S.hot.n}">${esc(S.hot.text)}</p><div class="tf"><button class="d c2" data-tf="1">True</button><button class="d c1" data-tf="0">False</button></div>` : wait(player(S.hot.pid).team === m.team ? `${esc(player(S.hot.pid).name)} has it! Shout for them` : 'You’re safe', player(S.hot.pid).team === m.team ? 'Help them throw it on.' : 'For now.');
  if (ph === 'snap') return S.out.includes(me.id) ? wait('Wrong picture!', 'You’re out of this one.') : `<h2 style="text-align:center">${esc(q.text)}</h2><button class="buzz d" data-buzz="1">BUZZ</button>`;
  if (ph === 'players') { const p = player(me.id), n = S.players.filter(x => x.pts > p.pts).length + 1; return `<div class="mid" style="width:100%"><h1>You came ${ord(n)}</h1><p>You earned ${fmt(p.pts)} points yourself.</p><div class="mates" style="width:100%;text-align:left">${Object.entries(p.by || {}).map(([k, v]) => `<div><span>${esc(S.titles[k])}</span><b class="num">${fmt(v)}</b></div>`).join('')}</div></div>`; }
  if (ph === 'reveal') return result();
  if (ph === 'board' || ph === 'podium') {
    const rank = S.teams.filter(x => x.score > t.score).length + 1;
    return wait(ph === 'podium' && rank === 1 ? 'You won!' : `${esc(t.name)}: ${ord(rank)}`, `${fmt(t.score)} points${ph === 'board' ? `, with ${fmt(t.rgain)} from that round` : `. You earned ${fmt(S.players.find(p => p.id === me.id).pts)} yourself.`}`);
  }
  return '';
}
function result() {
  const m = S.me, t = S.teams[m.team], r = S.r, type = S.round.type, mine = player(me.id), g = t.gain;
  const line = g ? `<p>Your team ${g < 0 ? 'lost' : 'got'} ${fmt(Math.abs(g))} points.</p>` : '<p>No points for your team this time.</p>';
  let h, p = '';
  if (type === 'year') { const v = (r.picks || {})[me.id]; h = v === undefined ? 'Too slow' : v === r.correct ? 'Correct!' : 'Not this time'; if (mine.gain) p = `<p>You scored ${fmt(mine.gain)}.</p>`; }
  if (type === 'steal') { const v = (r.picks || {})[me.id]; h = r.victim === m.team ? 'You’ve been robbed!' : r.thief === me.id && r.amt ? `You stole ${fmt(r.amt)}!` : r.amt && player(r.thief).team === m.team ? `${esc(player(r.thief).name)} stole ${fmt(r.amt)}!` : r.thief && r.thief !== me.id ? 'Beaten to it' : v === undefined ? 'Too slow' : v === r.correct ? 'Correct!' : 'Not this time'; }
  if (type === 'snap') { h = r.pid === me.id ? 'You got it!' : r.pid && player(r.pid).team === m.team ? `${esc(player(r.pid).name)} got it!` : r.pid ? 'Beaten to it' : 'Nobody got it'; }
  if (type === 'rare') {
    const x = r.list.find(x => x.pid === me.id) || {}; h = x.ok ? `+${fmt(x.pts)}` : 'No points'; p = `<p>${x.ok ? (x.dup ? 'Someone matched you, so it’s worth half.' : esc(x.text) + (x.tier >= 3 ? ' is a brilliant find.' : ' was a good one.')) : x.text ? `“${esc(x.text)}” isn’t on our list.` : 'You didn’t send an answer.'}</p>`;
    if (t.n === 1 && x.ok) p += '<p>You’re the only one on your team, so your answer counts twice for the team.</p>';
    const no = S.host === me.id ? r.list.filter(x => !x.ok && x.text) : []; if (no.length) p += `<div class="mates" style="width:100%"><p>Host: allow a missed answer?</p>${no.map(x => `<div><span>${esc(player(x.pid).name)}: ${esc(x.text)}</span><button data-allow="${x.pid}">Allow</button></div>`).join('')}</div>`;
  }
  if (type === 'order') { const x = r.rows[m.team]; h = !x || !x.v ? 'No answer' : x.pts === 1000 ? 'Perfect order!' : x.pts ? 'Partly right' : 'Completely backwards'; }
  if (type === 'closest') { const i = r.rows.findIndex(x => x.tid === m.team), x = r.rows[i]; h = !x || x.v === null ? 'No answer' : x.exact ? 'Spot on!' : i === 0 ? 'Closest!' : 'Not the closest'; }
  if (type === 'room') { const x = r.rows.find(x => x.tid === m.team); h = !x || x.v === null ? 'No guess' : x.pts === 900 ? 'Exactly right!' : x.pts ? 'So close' : 'Way off'; }
  if (type === 'allin') { const x = r.rows.find(x => x.tid === m.team); h = x && x.ok ? 'You won the bet!' : 'You lost the bet'; }
  if (type === 'potato') h = r.boom === me.id ? 'BOOM!' : r.team === m.team ? 'Your team got burned' : 'You survived';
  return `<div class="mid" style="width:100%"><h1>${h}</h1>${p}${line}</div>`;
}
function side() { // teammates' ideas update without disturbing what you're typing
  if (!S.mates || !S.mates.length || (S.me.locked !== null && S.me.locked !== undefined)) return '';
  return `<p>${S.round.type === 'rare' ? 'Your team has used' : 'Team ideas'}</p>` + S.mates.map(x => `<div><span><b>${esc(player(x.id).name)}:</b> ${esc(show(x.v))}</span>${S.me.captain ? `<button data-use='${esc(JSON.stringify(x.v))}'>Use this</button>` : ''}</div>`).join('');
}
function paintOrder() { document.querySelectorAll('[data-o]').forEach(b => { const i = (loc.o || []).indexOf(+b.dataset.o); b.classList.toggle('on', i >= 0); b.querySelector('.n').textContent = i >= 0 ? i + 1 : ''; }); const g = document.querySelector('[data-do=order]'); if (g) g.disabled = (loc.o || []).length !== 4; }
function render() {
  const t = S.teams[S.me.team], h = S.host === me.id;
  document.body.className = S.round ? 'r-' + S.round.type : ''; $('head').hidden = false;
  put('head', `<span class="who">${esc(S.me.av)} ${esc(S.me.name)}, ${esc(t.name)}</span><b class="sc num t${t.id}">${fmt(t.score)}</b>`);
  const mainWas = last.main, key = S.v + '|' + body();
  if (last.key !== key) {
    const keep = $('tname') && S.phase === 'lobby' ? $('tname').value : ''; last.key = key; const txt = $('txt') ? $('txt').value : '', nb = $('numb') ? $('numb').value : '', same = last.v === S.v; last.v = S.v; last.main = null;
    $('main').innerHTML = body() + '<div class="mates" id="mates"></div>'; last.mates = null; $('main').onclick = onTap;
    if (keep && $('tname')) $('tname').value = keep; if (same && $('txt')) $('txt').value = txt; if (same && $('numb')) { $('numb').value = nb; echo(); }
    wire(); if (S.phase === 'fuse' && S.hot.pid === me.id) vib(120); if (!same) scrollTo(0, 0);
  }
  if ($('mates')) put('mates', side());
  const lab = { lobby: 'Start the quiz', intro: 'Start round', reveal: S.round && S.round.qi + 1 >= S.round.qn ? (S.round.i + 1 >= S.round.of ? 'Show the winners' : 'Show scores') : 'Next question', board: 'Next round', podium: 'Show player rankings', players: 'Play again' }[S.phase];
  put('hostbar', h ? `<div class="hostbar"><button class="btn" data-host="${S.phase === 'lobby' ? 'start' : 'next'}">${lab || 'End early'}</button>${['lobby', 'board', 'podium', 'players'].includes(S.phase) ? '' : '<button class="btn lite" data-host="skip">Skip round</button>'}</div>` : '');
}
function echo() { const n = parse($('numb').value); $('echo').textContent = n === null ? '' : S.q.pre + fmt(n) + S.q.post; }
const parse = s => { const x = s.replace(/[,\s£$]/g, ''); return x && isFinite(x) ? +x : null; };
function wire() {
  if ($('numb')) { $('numb').oninput = echo; $('numb').onkeydown = e => { if (e.key === 'Enter') document.querySelector('[data-do=num]').click(); }; }
  if ($('txt')) $('txt').onkeydown = e => { if (e.key === 'Enter') document.querySelector('[data-do=rare]').click(); };
  if ($('gr')) $('gr').oninput = e => { loc.g = +e.target.value; $('gv').textContent = loc.g; };
  document.querySelectorAll('[data-d]').forEach(d => d.ontoggle = () => { loc[d.dataset.d] = d.open; });
  document.querySelectorAll('[data-r]').forEach(c => c.onchange = () => { (loc.off ||= {})[c.dataset.r] = !c.checked; });
  if (S.phase === 'answer' && S.round.type === 'order') paintOrder();
}
async function onTap(e) {
  const b = e.target.closest('button'); if (!b || !S) return; const d = b.dataset;
  if (d.buzz) { vib(60); b.disabled = true; const r = await act(true); if (r.wrong) vib([60, 40, 60]); return; }
  const pick = d.a ?? d.val; if (pick !== undefined && isHuddle() && S.me.captain) { loc.sel = +pick; vib(20); return render(); }
  if (d.do === 'lock') return act(loc.sel);
  if (d.a !== undefined) { vib(20); return act(+d.a); }
  if (d.val !== undefined) return act(+d.val);
  if (d.tf !== undefined) { document.querySelectorAll('[data-tf]').forEach(x => x.disabled = true); const r = await act(d.tf === '1'); if (r.wrong) vib([60, 40, 60]); document.querySelectorAll('[data-tf]').forEach(x => x.disabled = true); setTimeout(() => document.querySelectorAll('[data-tf]').forEach(x => x.disabled = false), r.wrong ? 1550 : 0); return; }
  if (d.o !== undefined) { loc.o ||= []; const i = loc.o.indexOf(+d.o); i >= 0 ? loc.o.splice(i, 1) : loc.o.push(+d.o); return paintOrder(); }
  if (d.use) return act(JSON.parse(d.use));
  if (d.team !== undefined) return api({ op: 'team', ...me, team: +d.team });
  if (d.kick) return api({ op: 'host', do: 'kick', ...me, ...{ id: me.id }, target: d.kick });
  if (d.allow) return api({ op: 'host', do: 'allow', ...me, v: S.v, target: d.allow });
  if (d.do === 'rename') return $('tname').value.trim() && (await api({ op: 'rename', code: me.code, id: me.id, key: me.key, name: $('tname').value }), $('tname') && ($('tname').value = ''));
  if (d.do === 'rare') { const r = await act($('txt').value); if (r.msg && $('txt')) $('txt').select(); return; }
  if (d.do === 'order') return act(loc.o);
  if (d.do === 'num') { const n = parse($('numb').value); if (n !== null) { $('numb').blur(); act(n); } return; }
  if (d.do === 'guess') return act(+$('gr').value);
}
$('hostbar').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.host === 'skip' && !confirm('Skip the rest of this round?')) return;
  api({ op: 'host', do: b.dataset.host, ...me, v: S.v, rounds: b.dataset.host === 'start' ? S.allRounds.map(r => r.type).filter(t => !(loc.off || {})[t]) : undefined });
};
setInterval(() => { const on = S && S.total > 0 && S.phase !== 'read'; $('fbar').hidden = !on; if (on) $('fbar').firstChild.style.transform = `scaleX(${Math.max(0, Math.min(1, (dead - Date.now()) / S.total))})`; }, 200);
const urlCode = (new URLSearchParams(location.search).get('r') || '').toUpperCase();
if (me.id && (!urlCode || urlCode === me.code)) { put('main', wait('Rejoining…')); connect(); setTimeout(() => { if (!S && me.id) showJoin(''); }, 6000); } else showJoin('');
