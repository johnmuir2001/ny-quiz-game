const $ = id => document.getElementById(id), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const api = d => fetch('/api', { method: 'POST', body: JSON.stringify(d) }).then(r => r.json()).catch(() => ({ err: 'No connection. Try again.' }));
const fmt = n => Number(n).toLocaleString('en-GB', { maximumFractionDigits: 2 }), sgn = n => (n > 0 ? '+' : n < 0 ? '−' : '') + fmt(Math.abs(n));
const get = (s, k, d) => { try { return JSON.parse(s.getItem(k)) ?? d; } catch { return d; } }, save = (s, k, v) => { try { s.setItem(k, JSON.stringify(v)); } catch {} };
let G = get(sessionStorage, 'pqtv', null), S = null, es, seen = 0, dead = 0, last = {}, lastV = -1, since = 0;
const put = (id, h) => { if (last[id] !== h) { last[id] = h; $(id).innerHTML = h; return true; } };

/* sound, made in the browser */
let ac, mute = false;
function tone(f, d = .12, type = 'square', g = .06, at = 0, to) { if (!ac || mute) return; const t = ac.currentTime + at, o = ac.createOscillator(), v = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + d); }
const tune = (n, s = .1, type = 'triangle', g = .13) => n.forEach((f, i) => f && tone(f, s * 2.2, type, g, i * s));
const snd = {
  join: () => tune([523, 784]), tick: () => tone(1100, .04, 'square', .03), 
  // 10 to 6: one loud beat a second. 5 to 1: a drum, a rising alarm and a double beat.
  count(n) {
    if (n > 5) { tone(740, .16, 'triangle', .3); tone(110, .14, 'sine', .4, 0, 55); return; }
    const f = 740 * Math.pow(1.122, 5 - n); tone(f, .2, 'square', .2); tone(f * 1.5, .2, 'sawtooth', .1); tone(130, .2, 'sine', .7, 0, 45); tone(f, .12, 'square', .16, .5); tone(130, .15, 'sine', .55, .5, 45);
    if (n < 3) { tone(f, .09, 'square', .14, .25); tone(f, .09, 'square', .14, .75); }
  },
  lock: () => tone(660, .07, 'triangle', .09), go: () => tune([392, 392, 523], .09),
  intro: () => tune([262, 330, 392, 523, 392, 523, 659], .12), reveal: () => tune([523, 659, 784, 1047], .09), rob: () => { tone(900, .5, 'sawtooth', .07, 0, 120); }, pass: () => tone(300, .18, 'triangle', .15, 0, 900), bad: () => tone(160, .3, 'sawtooth', .09),
  boom() { if (!ac || mute) return; const b = ac.createBuffer(1, ac.sampleRate * 1.4, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = .9; s.buffer = b; s.connect(f).connect(g).connect(ac.destination); s.start(); },
  win: () => tune([523, 523, 523, 698, 880, 784, 698, 880, 1047], .14),
};
/* confetti */
const cv = $('fx'), cx = cv.getContext('2d'); let bits = [], running = false;
function confetti(n = 220) { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; cv.width = innerWidth; cv.height = innerHeight; const c = ['#ff8fcd', '#6fd3ff', '#c9f04f', '#ffdc3d', '#ff9d42', '#fffaf0']; for (let i = 0; i < n; i++) bits.push({ x: Math.random() * cv.width, y: -Math.random() * cv.height * .6, w: 6 + Math.random() * 10, s: 2 + Math.random() * 4, r: Math.random() * 6, c: c[i % 6], q: Math.random() * 6 }); if (!running) { running = true; requestAnimationFrame(fall); } }
function fall() { cx.clearRect(0, 0, cv.width, cv.height); bits = bits.filter(b => b.y < cv.height + 20); for (const b of bits) { b.y += b.s; b.r += .06; b.x += Math.sin(b.r + b.q); cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c; cx.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2); cx.restore(); } if (bits.length) requestAnimationFrame(fall); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); } }

/* opening the game */
function welcome(msg) {
  S = null; document.body.className = ''; $('foot').hidden = $('bar').hidden = $('next').hidden = true; put('head', '');
  put('main', `<h1>The big 2026 quiz</h1><p style="font-size:2.2rem">Put this screen on your TV. Everyone else joins on their phone.</p><button class="pill" id="open" style="font-size:2.6rem;padding:1.2rem 3rem">Open the game</button><p>${esc(msg || 'Turn the TV sound up. Press F for full screen and M to mute.')}</p>`);
  $('open').onclick = async () => { ac ||= new (window.AudioContext || webkitAudioContext)(); ac.resume(); document.documentElement.requestFullscreen?.().catch(() => {}); const r = await api({ op: 'create', used: get(localStorage, 'pqused', []) }); if (r.err) return welcome(r.err); G = r; save(sessionStorage, 'pqtv', G); connect(); };
}
function connect() {
  if (es) es.close(); seen = Date.now(); es = new EventSource(`/events?code=${G.code}&key=${G.key}`);
  es.onmessage = e => {
    seen = Date.now(); const d = JSON.parse(e.data); if (d.hb) return; if (d.bye) { es.close(); es = null; G = null; save(sessionStorage, 'pqtv', null); return welcome('That game has ended. Open a new one.'); }
    const was = S; S = d; dead = Date.now() + d.left; since = Date.now() - d.since; if (d.used) save(localStorage, 'pqused', d.used); noises(was); render();
  };
}
setInterval(() => { if (es && Date.now() - seen > 25000) connect(); }, 4000);
setInterval(() => { if (G) api({ op: 'peek', code: G.code }); }, 240000); // keeps free hosting awake
document.addEventListener('click', () => { ac ||= new (window.AudioContext || webkitAudioContext)(); ac.resume(); });
function noises(w) {
  if (S.pics) S.pics.forEach(p => { const i = new Image(); i.src = pic(p).src; });
  if (w && S.show && (!w.show || w.show.n !== S.show.n)) snd.lock();
  if (w && S.out && w.out && S.out.length > w.out.length) snd.bad();
  if (!w) return; const n = S.phase === 'lobby' ? S.players.length > w.players.length && 'join' : null; if (n) snd.join();
  const done = x => x.players.filter(p => p.done).length + x.teams.filter(t => t.locked).length; if (w.v === S.v && done(S) > done(w)) snd.lock();
  if (S.phase === 'fuse' && w.phase === 'fuse' && S.hot.n !== w.hot.n) snd[S.hot.flash === 'wrong' ? 'bad' : 'pass']();
  if (w.v === S.v) return;
  if (S.phase === 'intro') snd.intro(); else if (S.phase === 'answer' || S.phase === 'vote') snd.go(); else if (S.phase === 'podium') { snd.win(); confetti(400); } else if (S.phase === 'players') { snd.intro(); confetti(150); }
  else if (S.phase === 'reveal') { if (S.round.type === 'potato') snd.boom(); else if (S.r.victim !== undefined) snd.rob(); else { snd.reveal(); } if (S.r.rows && S.r.rows.some && S.r.rows.some(r => r.exact)) confetti(120); }
}

/* drawing */
const L = 'ABCD', T = id => S.teams[id], pl = id => S.players.find(p => p.id === id) || { name: 'Someone', av: '', team: 0 };
const h2 = t => `<h2 class="${t.length > 62 ? 'long' : ''}">${esc(t)}</h2>`;
const letters = (t, start) => { let k = 0; return esc(t).length ? [...t].map(c => `<span class="ch" style="animation-delay:${(start + k++ * .16).toFixed(2)}s">${esc(c)}</span>`).join('') : ''; };
function cards(o) { return `<div class="grid4" style="text-align:left;width:100%">${S.q.opts.map((t, i) => { const w = o.who ? o.who(i) : ''; return `<div class="card ${o.correct === undefined ? '' : o.correct === i ? 'yes' : 'no'}"><span class="d c${i}">${L[i]}</span><span class="t">${o.slow ? letters(t, 1.6) : esc(t)}</span><span class="w">${w}</span></div>`; }).join('')}</div>`; }
const SPUD = '<svg class="spud" viewBox="0 0 220 220" aria-hidden="true"><path d="M128 44c8-20 26-26 40-22" fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round"/><path d="M168 6l5 11 12-3-7 10 9 9-12 0-3 12-6-11-12 4 7-10-9-8 12-1z" fill="#ffdc3d"/><path class="skin" d="M112 42c44-6 84 24 86 70 2 48-34 92-86 94-50 2-92-26-94-76-2-44 40-81 94-88z" fill="#c98a4b"/><g fill="#15121f"><ellipse cx="82" cy="112" rx="8" ry="13"/><ellipse cx="136" cy="108" rx="8" ry="13"/><ellipse cx="110" cy="150" rx="14" ry="17"/></g><g fill="#15121f" opacity=".22"><ellipse cx="50" cy="146" rx="7" ry="4"/><ellipse cx="170" cy="140" rx="6" ry="4"/><ellipse cx="112" cy="68" rx="7" ry="4"/></g></svg>';
const NAMES = new Intl.DisplayNames('en-GB', { type: 'region' }), SPECIAL = { 'horse-face': 'Horse', 'full-moon': 'The Moon', 'curling-stone': 'Curling stone' };
const svg = n => 'data:image/svg+xml,' + encodeURIComponent(PICS[n] || '');
function pic(p) { const [ref, own] = p.split('|'), [k, v] = ref.split(':'); if (!v) return { src: 'pics/' + encodeURIComponent(ref), name: own || '', cls: 'own' }; return k === 'pic' ? { src: svg(v), name: SPECIAL[v] || v[0].toUpperCase() + v.slice(1), cls: 'art' } : { src: svg(k + '-' + v), name: NAMES.of(v.toUpperCase()), cls: k }; }
const img = p => `<div class="snap ${pic(p).cls}"><img src="${esc(pic(p).src)}" alt=""></div>`;
const secs = ms => (Math.max(100, ms) / 1000).toFixed(1) + ' seconds';
const day = s => s.length === 4 ? s : new Date(s + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
const TIER = ['Obvious', 'Fair', 'Good find', 'Rare', 'Ultra rare'];
function joinUrl() { const local = /^(localhost|127\.|\[::1)/.test(location.hostname); return (local && G.lan ? G.lan : location.origin) + '/?r=' + S.code; }
function main() {
  const r = S.round, q = S.q, ph = S.phase, type = r && r.type;
  if (ph === 'lobby') {
    const u = joinUrl(), c = qrcode(0, 'M'); c.addData(u); c.make(); const n = S.players.length;
    return `<div class="lob" style="text-align:left;width:100%"><div><div class="qr">${c.createSvgTag({ cellSize: 4, margin: 0, scalable: true })}</div></div><div><h2>Scan to join, then pick a team</h2><p style="margin-top:.8rem">Or go to <b>${esc(u.replace(/^https?:\/\//, '').replace(/\/\?.*/, ''))}</b> and type <span class="d code" style="vertical-align:middle">${S.code}</span></p>
      <div class="cols">${S.teams.map(t => `<div class="t${t.id}"><b>${esc(t.name)}</b>${S.players.filter(p => p.team === t.id).map(p => `<button data-h="${p.id}" title="Make host">${p.av} ${esc(p.name)}${p.id === S.host ? ' <small>(host)</small>' : ''}</button>`).join('') || '<small>Nobody yet</small>'}</div>`).join('')}</div>
      <p style="margin-top:1.4rem">${n ? `${esc(pl(S.host).name)} is the host and starts the game from their phone.` : 'The first person to join is the host.'}</p></div></div>`;
  }
  if (ph === 'intro') return `<p class="d" style="font-size:2.4rem">Round ${r.i + 1} of ${r.of}</p><h1 style="font-size:6rem">${esc(r.title)}</h1><div class="rules"><ul class="how">${r.how.map(x => `<li>${esc(x)}</li>`).join('')}<li class="time">${esc(r.time)}</li></ul><table class="pts"><caption>Points${r.huddle ? ' for your team' : ''}</caption>${r.pts.map(([a, b]) => `<tr><td>${esc(a)}</td><td class="num ${/^−|lose/.test(b) ? 'minus' : ''}">${esc(b)}</td></tr>`).join('')}</table></div><p>${r.huddle ? `<span class="pill">Captains: ${S.teams.filter(t => t.cap).map(t => esc(pl(t.cap).av + ' ' + pl(t.cap).name)).join(', ')}</span>` : '<span class="pill">Everyone answers</span>'}</p>`;
  if (ph === 'snap') return `${h2(q.text)}${img(S.show.pic)}`;
  if (ph === 'read') return `${q.topic ? `<p class="pill">${esc(q.topic)}</p>` : ''}${h2(q.text)}`;
  if (ph === 'ready') return `${SPUD}<h2>Who gets the potato first?</h2>`;
  if (ph === 'vote' || ph === 'guess') return `${h2(q.text)}<div class="vs" style="width:100%"><div class="d c0">${esc(q.opts[0])}</div><div class="d c1">${esc(q.opts[1])}</div></div><p class="note">${ph === 'vote' ? 'Pick your own answer in secret.' : `Now guess as a team: how many of the ${S.voters} people chose “${esc(q.opts[0])}”?`}</p>`;
  if (ph === 'bet') return `<p style="font-size:2.4rem">The next question is about</p><h1>${esc(q.topic)}</h1><p class="note">${S.pcts.includes(100) ? 'Last question, so you can bet everything.' : 'How sure are you? Bet up to half your points.'}</p>`;
  if (ph === 'answer') {
    if (type === 'year' || type === 'allin') return h2(q.text) + cards({});
    if (type === 'steal') return h2(q.text) + cards({ slow: true });
    if (type === 'rare') return `<h1 style="font-size:5.4rem">${esc(q.text)}</h1><p class="note">Skip the obvious ones. Matching anyone halves your points.</p>`;
    if (type === 'order') return `<h2>Put these in order, earliest first</h2><div class="tl" style="text-align:left;width:100%">${q.items.map(x => `<div>${esc(x)}</div>`).join('')}</div>`;
    if (type === 'closest') return `<h1 style="font-size:5.4rem">${esc(q.text)}</h1><p class="note">Agree on one number. Nearest wins.</p>`;
  }
  if (ph === 'pick') return `<h1>${esc(pl(S.r.thief).av + ' ' + pl(S.r.thief).name)} was fastest!</h1><h2>${secs(S.r.t)}. Who’s getting robbed?</h2>`;
  if (ph === 'fuse') { const p = pl(S.hot.pid); return `<div class="pot" style="text-align:left;width:100%"><div id="spud"></div><div><p class="pill t${p.team}" style="font-size:3rem">${esc(p.av + ' ' + p.name)}</p><h2 style="font-size:4.4rem;margin:1.6rem 0">${esc(S.hot.text)}</h2><p style="font-size:2.4rem">${S.hot.flash === 'wrong' ? 'Wrong! Still got it. ' : ''}True or false?</p></div></div>`; }
  if (ph === 'reveal') return reveal(r, q, S.r, type);
  if (ph === 'board') { const s = [...S.teams].filter(t => t.n).sort((a, b) => b.score - a.score); return `<h2>Scores after ${esc(r.title)}</h2><div class="rows" style="width:80%;text-align:left">${s.map((t, i) => `<div class="row t${t.id}" style="animation-delay:${(s.length - i) * .35}s"><span>${esc(t.name)}</span><span>${sgn(t.rgain)} this round</span><span class="d num">${fmt(t.score)}</span></div>`).join('')}</div>${r.next ? `<p class="note">Next up: ${esc(r.next)}</p>` : ''}`; }
  if (ph === 'podium') {
    const s = [...S.teams].filter(t => t.n).sort((a, b) => b.score - a.score), tie = s[1] && s[1].score === s[0].score, H = [100, 72, 52];
    return `<h1>${tie ? 'It’s a tie!' : esc(s[0].name) + (/s$/i.test(s[0].name) ? ' win!' : ' wins!')}</h1><div class="pod" style="width:84%">${[1, 0, 2].map(i => s[i] ? `<div class="t${s[i].id}" style="height:${H[s.filter(x => x.score > s[i].score).length]}%;animation-delay:${(2 - i) * .5}s"><span class="d num">${fmt(s[i].score)}</span><br>${esc(s[i].name)}<br>${S.players.filter(p => p.team === s[i].id).map(p => p.av).join(' ')}</div>` : '<span></span>').join('')}</div>`;
  }
  if (ph === 'players') {
    const s = [...S.players].sort((a, b) => b.pts - a.pts), avg = k => s.reduce((n, p) => n + Math.max(0, (p.by || {})[k] || 0), 0) / s.length || 1, best = p => Object.entries(p.by || {}).sort((a, b) => b[1] / avg(b[0]) - a[1] / avg(a[0]))[0];
    return `<h2>Player rankings</h2><div class="ranks" style="grid-template-rows:repeat(${Math.ceil(s.length / 2)},auto)">${s.map((p, i) => { const b = best(p), n = s.filter(x => x.pts > p.pts).length + 1; return `<div class="t${p.team}" style="animation-delay:${((s.length - i) * .3).toFixed(1)}s"><span class="d">${n}</span><span class="nm">${esc(p.av + ' ' + p.name)}<small>${b && b[1] > 0 ? 'Best at ' + esc(S.titles[b[0]]) : 'Here for the snacks'}</small></span><span class="d num">${fmt(p.pts)}</span></div>`; }).join('')}</div><p class="note">In team rounds, your own idea scores as if your team had locked it in.</p>`;
  }
  return '';
}
function reveal(r, q, x, type) {
  const note = x.note ? `<p class="note">${esc(x.note)}</p>` : '', who = i => S.players.filter(p => x.picks && x.picks[p.id] === i).map(p => p.av).join('');
  if (type === 'year') return h2(q.text) + cards({ correct: x.correct, who }) + `<div class="fast">${x.fast.length ? '<b class="d">Fastest</b>' + x.fast.map((f, i) => `<span class="pill t${pl(f.pid).team}">${i + 1}. ${esc(pl(f.pid).av + ' ' + pl(f.pid).name)} <small class="num">${secs(f.t)}</small></span>`).join('') : '<b>Nobody got it</b>'}</div>` + note;
  if (type === 'steal') return h2(q.text) + cards({ correct: x.correct, who }) + (x.victim !== undefined ? `<p class="note"><span class="pill">${esc(pl(x.thief).name)} answered in ${secs(x.t)} and stole ${fmt(x.amt)} from ${esc(T(x.victim).name)}</span></p>` : x.broke ? `<p class="note"><span class="pill">${esc(pl(x.thief).name)} was fastest, in ${secs(x.t)}, but there are no points to steal</span></p>` : note);
  if (type === 'snap') return `${h2(q.text)}${img(x.pic)}<p class="note">${x.pid ? `<span class="pill t${pl(x.pid).team}">${esc(pl(x.pid).av + ' ' + pl(x.pid).name)} got it in ${secs(x.t)}!</span> ` : 'Nobody got it. '}${esc(x.note || pic(x.pic).name)}</p>`;
  if (type === 'allin') return h2(q.text) + cards({ correct: x.correct, who: i => x.rows.filter(w => w.v === i).map(w => `<span class="pill t${w.tid}" style="font-size:1.4rem;letter-spacing:0">${esc(T(w.tid).name)}</span>`).join(' ') }) + note;
  if (type === 'rare') return rareBoard(q, x);
  if (type === 'order') return `<h2>Here’s the right order</h2><div class="tl" style="text-align:left;width:100%">${x.right.map((k, i) => `<div style="animation-delay:${i * .5}s"><span class="d">${day(x.dates[i])}</span>${esc(q.items[k])}</div>`).join('')}</div>`;
  if (type === 'closest') return `${h2(q.text)}<h1>${esc(q.pre + fmt(x.answer) + q.post)}</h1><div class="rows" style="width:86%;text-align:left">${x.rows.map((w, i) => `<div class="row t${w.tid}" style="padding:.7rem 1.8rem;animation-delay:${(x.rows.length - i) * .3}s"><span>${esc(T(w.tid).name)}</span><span>${w.v === null ? 'No answer' : esc(q.pre + fmt(w.v) + q.post) + (w.exact ? ' (spot on!)' : '')}</span><span class="d num">${sgn(w.pts)}</span></div>`).join('')}</div>${note}`;
  if (type === 'room') { const [a, b] = x.split; return `${h2(q.text)}<div class="split" style="width:100%;text-align:left;--s:minmax(18rem,${a || .01}fr) minmax(18rem,${b || .01}fr)"><div class="c0"><span class="d">${a}</span>${esc(q.opts[0])}</div><div class="c1"><span class="d">${b}</span>${esc(q.opts[1])}</div></div><div class="rows" style="width:80%;text-align:left">${x.rows.map(w => `<div class="row t${w.tid}" style="padding:.7rem 1.8rem"><span>${esc(T(w.tid).name)}</span><span>${w.v === null ? 'No guess' : 'Guessed ' + w.v}</span><span class="d num">${sgn(w.pts)}</span></div>`).join('')}</div>`; }
  if (type === 'potato') return x.boom ? `<h1 style="font-size:13rem">BOOM!</h1><h2>${esc(pl(x.boom).av + ' ' + pl(x.boom).name)} was holding it</h2><p class="note">${x.delta ? `${esc(T(x.team).name)} lose ${fmt(-x.delta)} points.` : 'Luckily, they had no points to lose.'}</p>` : '<h2>Nobody was here to hold it</h2>';
}
// Five columns, one per level: what people said, then samples of what they could have said.
function rareBoard(q, x) {
  const who = a => esc(pl(a.pid).av + ' ' + pl(a.pid).name), miss = x.list.filter(a => !a.ok);
  const cols = x.levels.map((l, i) => {
    const said = {}; x.list.filter(a => a.ok && a.tier === i).forEach(a => (said[a.text] ||= []).push(a)); const s = Object.entries(said), room = s.length > 5 ? 1 : Math.min(5, Math.max(1, 6 - Math.ceil(s.length * 1.4))), show = l.left.slice(0, room), more = l.n - show.length;
    return `<div style="animation-delay:${i * .35}s"><b class="d">${TIER[i]}</b><b class="p num">${fmt((i + 1) * 200)}</b>${s.map(([t, a]) => `<div class="hit t${pl(a[0].pid).team} ${s.length > 5 ? 'tight' : ''}">${esc(t)}${a[0].dup ? ' (half)' : ''}<small>${s.length > 5 ? a.map(z => esc(pl(z.pid).av)).join('') : a.map(who).join(', ')}</small></div>`).join('')}${show.map(t => `<p>${esc(t)}</p>`).join('')}${more > 0 ? `<p class="more">and ${more} more</p>` : ''}</div>`;
  }).join('');
  return `<h2 style="font-size:2.9rem">${esc(q.text)}</h2><div class="levels">${cols}</div>${miss.length ? `<p class="missed">No points: ${miss.map(a => who(a) + (a.text ? ` (“${esc(a.text)}”)` : '')).join(', ')}</p>` : ''}`;
}
function foot() {
  const open = ['answer', 'vote', 'guess', 'bet'].includes(S.phase), hud = S.phase === 'bet' || S.phase === 'guess' || (S.phase === 'answer' && ['order', 'closest', 'allin'].includes(S.round.type)), bets = S.phase !== 'bet' && S.bets;
  return S.teams.filter(t => t.n).map(t => `<div class="team t${t.id} ${S.phase === 'reveal' && S.r.victim === t.id ? 'robbed' : ''}"><span class="nm">${esc(t.name)}</span><span class="d sc num">${fmt(t.score)}${S.phase === 'reveal' && t.gain ? `<span class="g num">${sgn(t.gain)}</span>` : bets && bets[t.id] ? `<span class="g num">bet ${fmt(bets[t.id].stake)}</span>` : ''}</span><span class="pl">${hud && t.locked ? '<em>Locked in</em>' : S.players.filter(p => p.team === t.id).map(p => `<span class="${hud && p.id === t.cap ? 'cap ' : ''}${!p.on || (S.out && S.out.includes(p.id)) ? 'off' : !open || p.done ? 'done' : ''} ${open ? '' : 'all'}">${p.av}</span>`).join('')}</span></div>`).join('');
}
function render() {
  const r = S.round, ph = S.phase, big = ['lobby', 'intro', 'board', 'podium', 'players'].includes(ph);
  document.body.className = r && !['podium', 'players', 'lobby'].includes(ph) ? 'r-' + r.type : ''; $('rays').hidden = !big; $('foot').hidden = big; $('bar').hidden = !S.total || ph === 'read' || ph === 'ready';
  put('head', big ? `<span id="nye"></span>` : `<span class="d" style="font-size:2.2rem">${esc(r.title)}</span><span>${r.type === 'potato' ? 'Potato' : 'Question'} ${r.qi + 1} of ${r.qn}</span><span class="sp"></span><span class="d clock num" id="clock"></span>`);
  const m = main(); if (lastV !== S.v) { last.main = null; lastV = S.v; } if (put('main', m) && ph === 'fuse') $('spud').innerHTML = SPUD.replace('class="skin"', `class="skin" style="animation-delay:-${(Date.now() - since) / 1000}s"`);
  if (!big) put('foot', foot());
  const lab = { lobby: S.players.length ? 'Start' : '', intro: 'Start round', reveal: 'Next', board: 'Next round', podium: 'Player rankings', players: 'Play again' }[ph]; $('next').hidden = !lab; $('next').textContent = lab || '';
}
const hostDo = () => { if (!S) return; const d = S.phase === 'lobby' ? 'start' : 'next'; if (d === 'start' && !S.players.length) return; api({ op: 'tv', code: G.code, key: G.key, do: d, v: S.v }); };
$('next').onclick = e => { e.currentTarget.blur(); hostDo(); };
$('main').addEventListener('click', e => { const b = e.target.closest('[data-h]'); if (b) api({ op: 'tv', code: G.code, key: G.key, do: 'host', id: b.dataset.h }); });
addEventListener('keydown', e => { if (e.repeat) return; if ((e.key === ' ' || e.key === 'ArrowRight') && S && !$('next').hidden) { e.preventDefault(); hostDo(); } if (e.key === 'm') mute = !mute; if (e.key === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); });

/* clocks: question timer, potato ticking, and midnight itself */
let lastS = -1, lastT = 0;
setInterval(() => {
  if (!S) return; const left = Math.max(0, dead - Date.now()), s = Math.ceil(left / 1000);
  if (S.total) { $('bar').firstChild.style.transform = `scaleX(${Math.min(1, left / S.total)})`; if ($('clock')) $('clock').textContent = !S.total || ['read', 'ready'].includes(S.phase) ? '' : s; if (s !== lastS && !['read', 'ready', 'snap'].includes(S.phase)) { if (s <= 10 && s > 0) snd.count(s); $('tv').dataset.hurry = s <= 0 || s > 10 ? '' : s > 5 ? 'soon' : 'now'; } lastS = s; }
  else { if ($('clock')) $('clock').textContent = ''; $('tv').dataset.hurry = ''; }
  if (['read', 'ready', 'snap'].includes(S.phase)) $('tv').dataset.hurry = '';
  if (S.phase === 'fuse') { const gap = Math.max(110, 800 - (Date.now() - since) / 45000 * 690); if (Date.now() - lastT > gap) { lastT = Date.now(); snd.tick(); } }
}, 50);
const test = +new URLSearchParams(location.search).get('midnight'), mid = test ? new Date(Date.now() + test * 1000) : (() => { const n = new Date(); return n.getMonth() === 11 && n.getDate() === 31 ? new Date(n.getFullYear() + 1, 0, 1) : null; })();
let rang = false, lastN = 99;
setInterval(() => {
  if (!mid) return; const l = mid - Date.now(), s = Math.ceil(l / 1000), el = $('nye');
  if (el) el.textContent = s <= 0 ? '' : s > 3600 ? `${Math.floor(s / 3600)}h ${Math.floor(s % 3600 / 60)}m to midnight` : s > 60 ? `${Math.ceil(s / 60)} minutes to midnight` : `${s} seconds to midnight`;
  if (s <= 10 && l > -20000) { $('mid0').hidden = false; if (s > 0) { put('mid0', `<div class="d">${s}</div>`); if (s !== lastN) { lastN = s; tone(880, .15, 'triangle', .2); } } else if (!rang) { rang = true; put('mid0', '<h1>Happy<br>New Year!</h1>'); snd.win(); confetti(600); setTimeout(() => confetti(400), 4000); setTimeout(() => confetti(400), 9000); } } else $('mid0').hidden = true;
}, 100);
G ? connect() : welcome();
