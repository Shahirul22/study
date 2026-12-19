/* SCSE2133 study app engine. Content: CH (chapters), EXAM (papers, gym), VIZ (diagrams). */
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const ICONS = {
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  coin: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h16.9a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
  play: '<path d="M5 3l14 9-14 9V3z"/>',
  clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
  hammer: '<path d="m15 12-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"/><path d="M17.6 15 22 10.6M20.9 11.7l-1.3-1.3c-.6-.6-.9-1.4-.9-2.2v-.9L16 4.6A5.6 5.6 0 0 0 12.1 3H9l.9.8A6.2 6.2 0 0 1 12 8.4V10l2 2h2.5l2.3 1.9"/>',
  chart: '<path d="M18 20V10M12 20V4M6 20v-6"/>',
  board: '<rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="3" height="9"/><rect x="14" y="7" width="3" height="5"/>',
  loop: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  scale: '<path d="m16 16 3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1zM2 16l3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1zM7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  layers: '<path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.1 2 9.3l6.9-1L12 2z"/>',
  bug: '<rect x="8" y="6" width="8" height="14" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  map: '<path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4zM8 2v16M16 6v16"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1zM12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.7 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.7 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  box: '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.4-4.4"/>',
  trend: '<path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"/>',
  tools: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  question: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  brain: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  crown: '<path d="M2 18h20L20 7l-5 4-3-7-3 7-5-4-2 11z"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3 6.3-2.1z"/>',
  puzzle: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  sprout: '<path d="M7 20h10M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8zM14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  timer: '<circle cx="12" cy="14" r="8"/><path d="M12 14v-4M10 2h4"/>',
  back: '<path d="M15 18l-6-6 6-6"/>', next: '<path d="M9 18l6-6-6-6"/>', home: '<path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  cards: '<rect x="2" y="6" width="15" height="15" rx="2"/><path d="M7 3h13a2 2 0 0 1 2 2v13"/>', sync: '<path d="M21 2v6h-6M3 22v-6h6"/><path d="M21 13a9 9 0 0 1-15.4 5.6L3 16M3 11a9 9 0 0 1 15.4-5.6L21 8"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>',
};
const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24">${ICONS[n] || ICONS.star}</svg>`;
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// rich: keep a small tag whitelist; escape any other < >; leave entities alone
function rich(s) {
  if (s == null) return '';
  const keep = [];
  let t = String(s).replace(/<(\/?)(b|i|em|strong|code|br|u|sub|sup)\s*\/?>|<span class="hl">|<\/span>/g, m => { keep.push(m); return '\u0001' + (keep.length - 1) + '\u0002'; });
  t = t.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return t.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i]);
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
function toast(m) { const t = el(`<div class="toast">${esc(m)}</div>`); document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }

/* ---------- state ---------- */
const KEY = 'scse2133.v1';
const PLAN_START = '2026-12-15';
const defState = () => ({ v: 1, start: PLAN_START, done: {}, pos: {}, miss: {}, fl: {}, ex: {}, at: 0 });
let S = (() => { try { return Object.assign(defState(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return defState(); } })();
function save() { S.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

/* ---------- content index ---------- */
CH.sort((a, b) => (a.n - b.n) || (a.id < b.id ? -1 : 1));
const LES = {}; const CHOF = {};
CH.forEach(c => c.lessons.forEach(l => { LES[l.id] = l; CHOF[l.id] = c; }));
const chLabel = c => c.id === 'c2s' ? '2B' : (c.id === 'c2' ? '2A' : String(c.n));
const CHECKS = ['tf', 'mcq', 'sort', 'order', 'match', 'cloze', 'recall', 'write'];
const isCheck = r => CHECKS.includes(r.t);
const DAYS = [1, 2, 3, 4];
const DAYTHEME = { 1: 'SPM basics + Agile Manifesto', 2: 'Agile planning + User stories', 3: 'DSDM composition + lifecycle', 4: 'DSDM roles, products, control + mock' };
function dayDate(d) { const t = new Date(S.start + 'T00:00:00'); t.setDate(t.getDate() + d - 1); return t; }
function today() { const t0 = new Date(S.start + 'T00:00:00'), now = new Date(); const d = Math.floor((now - t0) / 864e5) + 1; return Math.min(Math.max(d, 1), 4); }
const fmtDay = d => dayDate(d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
const lessonsOfDay = d => CH.flatMap(c => c.lessons.filter(l => l.day === d));

/* ---------- routing ---------- */
const app = () => document.getElementById('app');
let cleanup = null;
function go(fn) { if (cleanup) { cleanup(); cleanup = null; } window.scrollTo(0, 0); fn(); }
function topbar(title, back = home) {
  const t = el(`<div class="top"><button class="iconbtn" aria-label="Home">${icon('home')}</button><h1>${esc(title)}</h1></div>`);
  t.querySelector('button').onclick = () => go(back); return t;
}

/* ---------- home ---------- */
function home() {
  const a = app(); a.innerHTML = '';
  const w = el('<div class="wrap"></div>'); a.appendChild(w);
  const td = today(), tl = lessonsOfDay(td);
  const next = tl.find(l => !S.done[l.id]) || CH.flatMap(c => c.lessons).find(l => !S.done[l.id]);
  const doneToday = tl.filter(l => S.done[l.id]).length;
  const hero = el(`<div class="hero"><div class="ring"></div><small>SCSE2133 · Day ${td} of 4 · ${esc(fmtDay(td))}</small>
    <h2>${esc(DAYTHEME[td])}</h2><div class="small" style="opacity:.9">${doneToday}/${tl.length} of today's lessons done · ~${tl.reduce((s, l) => s + (l.mins || 6), 0)} min total</div></div>`);
  if (next) { const b = el(`<button class="btn">${icon('play')} ${S.pos[next.id] ? 'Continue' : 'Start'}: ${esc(next.title)}</button>`); b.onclick = () => go(() => playLesson(next.id)); hero.appendChild(b); }
  else hero.appendChild(el(`<div style="margin-top:12px;font-weight:700">All lessons done. Go to the Exam lab.</div>`));
  w.appendChild(hero);
  if (practiceSets().length) { const ps = practiceSets(), pd = ps.filter(g => S.done['g:' + g.id]).length;
    w.appendChild(el(`<div class="sec">Midterm review: start here</div>`));
    const pb = el(`<button class="les card" style="margin-bottom:8px"><span class="st">${pd === ps.length ? icon('check') : icon('star')}</span><span class="t"><b>Midterm practice questions</b><br><span class="small mute">ParcelPro, EventSphere, UniManage, ShopFlow · ${pd}/${ps.length} done</span></span><span class="m">${ps.reduce((s, g) => s + (g.mins || 12), 0)} min</span></button>`);
    pb.onclick = () => go(() => practiceHome()); w.appendChild(pb); }
  const days = el('<div class="days"></div>');
  DAYS.forEach(d => { const ls = lessonsOfDay(d), dn = ls.filter(l => S.done[l.id]).length;
    const b = el(`<button class="day ${d === td ? 'on' : ''}"><b>Day ${d}</b><span>${esc(fmtDay(d))}</span><div class="bar"><i style="width:${ls.length ? dn / ls.length * 100 : 0}%"></i></div></button>`);
    b.onclick = () => { const t = document.getElementById('day' + d); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; days.appendChild(b); });
  w.appendChild(days);
  const due = flashDue().length, misses = Object.keys(S.miss).filter(k => findCheck(k)).length;
  const q = el('<div class="quick"></div>');
  [['cards', 'c-violet', 'Flashcards', `${due} due · all unlocked`, () => go(() => flashHome())],
   ['target', 'c-red', 'Miss pile', `${misses} to retry`, () => go(() => missPlay())],
   ['star', 'c-pink', 'Midterm practice', 'Review questions, 4 cases', () => go(() => practiceHome())],
   ['pen', 'c-teal', 'Exam lab', 'Past paper, mock, drills', () => go(() => examHome())],
   ['clipboard', 'c-amber', 'Cram sheets', 'One page per chapter', () => go(() => cramView())],
   ['sync', 'c-mgt', 'Move progress', 'Phone ⇄ laptop code', () => go(() => syncView())]].forEach(([ic, c, t, s, f]) => {
    const b = el(`<button class="qa ${c}"><div class="ic">${icon(ic)}</div><b>${t}</b><span>${s}</span></button>`); b.onclick = f; q.appendChild(b); });
  w.appendChild(q);
  DAYS.forEach(d => {
    w.appendChild(el(`<div class="sec" id="day${d}">Day ${d} · ${esc(fmtDay(d))} · ${esc(DAYTHEME[d])}</div>`));
    const chs = CH.filter(c => c.lessons.some(l => l.day === d));
    chs.forEach(c => {
      const ls = c.lessons.filter(l => l.day === d); const dn = ls.filter(l => S.done[l.id]).length;
      const box = el(`<div class="chap"><button><div class="num">${chLabel(c)}</div><div class="t"><b>${esc(c.title)}</b><span>${esc(c.tagline || '')} · ${dn}/${ls.length} done</span></div></button><div class="lessons"></div></div>`);
      const list = box.querySelector('.lessons');
      ls.forEach(l => {
        const d0 = S.done[l.id]; const st = d0 ? icon('check') : (S.pos[l.id] ? '…' : '');
        const pct = d0 && d0.total ? Math.round(d0.score / d0.total * 100) + '%' : '';
        const r = el(`<button class="les ${d0 ? 'done' : (S.pos[l.id] ? 'part' : '')}"><span class="st">${st}</span><span class="t">${esc(l.title)}</span><span class="m">${pct ? pct + ' · ' : ''}${l.mins || 6} min</span></button>`);
        r.onclick = () => go(() => playLesson(l.id)); list.appendChild(r);
      });
      box.querySelector('button').onclick = () => list.style.display = list.style.display === 'none' ? '' : 'none';
      w.appendChild(box);
    });
  });
  w.appendChild(el(`<p class="small mute" style="text-align:center;margin-top:24px">Everything is unlocked. Progress is saved in this browser; use “Move progress” to carry it to another device.<br>Badges: <span class="src sl">${icon('doc')} slide</span> = from your lecture slides, <span class="src ad">${icon('pen')} added</span> = extra example or fact not in the slides.</p>`));
}

/* ---------- player ---------- */
function playLesson(lid, from) {
  const L = LES[lid], C = CHOF[lid];
  const items = L.reels.map((r, i) => ({ r, key: `${lid}#${i}`, ctx: `Ch ${chLabel(C)} · ${L.title}` }));
  player(items, { title: L.title, start: from != null ? from : (S.pos[lid] || 0), lid,
    onPos: i => { S.pos[lid] = i; save(); },
    onDone: (score, total) => { const prev = S.done[lid]; if (!prev || score / Math.max(total, 1) >= prev.score / Math.max(prev.total, 1)) S.done[lid] = { score, total, at: Date.now() }; delete S.pos[lid]; save(); },
    nextLabel: () => { const all = CH.flatMap(c => c.lessons); const i = all.findIndex(x => x.id === lid); return all[i + 1]; } });
}
function player(items, o) {
  const a = app(); a.innerHTML = '';
  const res = new Array(items.length).fill(null);
  let i = Math.min(o.start || 0, items.length - 1), dir = 1;
  const P = el(`<div class="player"><div class="pbar"><button class="iconbtn" aria-label="Close">${icon('x')}</button><div class="segs"></div><span class="small mute cnt"></span></div>
    <div class="ptitle"><span class="pt"></span><span class="ps"></span></div><div class="stage"></div>
    <div class="pnav"><button class="btn back" aria-label="Back">${icon('back')}</button><button class="btn pri nx">Next ${icon('next')}</button></div></div>`);
  a.appendChild(P);
  const segs = $('.segs', P), stage = $('.stage', P), nx = $('.nx', P);
  items.forEach(() => segs.appendChild(document.createElement('i')));
  $('.pbar .iconbtn', P).onclick = () => go(o.exit || home);
  $('.back', P).onclick = () => { if (i > 0) { dir = -1; i--; show(); } };
  nx.onclick = () => { if (i < items.length - 1) { dir = 1; i++; show(); } else finish(); };
  function mark() { [...segs.children].forEach((s, k) => s.className = k === i ? 'on' : res[k] === null ? '' : (res[k] >= .7 ? 'ok' : 'no')); }
  function show() {
    const it = items[i]; o.onPos && o.onPos(i);
    $('.pt', P).textContent = it.ctx || o.title; $('.cnt', P).textContent = `${i + 1}/${items.length}`;
    const card = el(`<div class="reel ${dir < 0 ? 'back' : ''}"><div class="inner"></div></div>`);
    const inner = $('.inner', card);
    const chk = isCheck(it.r);
    const kick = el(`<div class="kick"><span class="k">${chk ? '' : esc(KLABEL[it.r.t] || '')}</span>${srcBadge(it.r)}</div>`);
    if (!chk && it.r.t !== 'hook') inner.appendChild(kick);
    let body;
    try { body = render(it.r, v => { res[i] = v; record(it, v); mark(); nx.disabled = false; nx.innerHTML = (i < items.length - 1 ? 'Next ' : 'Finish ') + icon('next'); }); }
    catch (e) { body = el(`<div class="mute">This reel failed to render (${esc(e.message)}).</div>`); }
    inner.appendChild(body);
    stage.innerHTML = ''; stage.appendChild(card);
    nx.disabled = false;
    nx.innerHTML = chk && res[i] === null ? 'Skip ' + icon('next') : (i < items.length - 1 ? 'Next ' : 'Finish ') + icon('next');
    nx.classList.toggle('pri', !(chk && res[i] === null));
    $('.back', P).disabled = i === 0;
    mark();
  }
  function finish() {
    const done = res.filter(x => x !== null), score = done.reduce((s, x) => s + x, 0), total = items.filter(x => isCheck(x.r)).length;
    o.onDone && o.onDone(Math.round(score * 10) / 10, total);
    const nextL = o.nextLabel && o.nextLabel();
    const pct = total ? Math.round(score / total * 100) : 100;
    stage.innerHTML = '';
    const card = el(`<div class="reel"><div class="inner end"><div class="hook"><div class="orb">${icon(pct >= 70 ? 'star' : 'loop')}</div></div>
      <div class="score">${pct}%</div><p class="mute">${Math.round(score * 10) / 10} / ${total} checks${res.some(x => x !== null && x < .7) ? '. Misses went to your Miss pile.' : '.'}</p><div class="row" style="justify-content:center;margin-top:12px"></div></div></div>`);
    const row = $('.row', card);
    if (nextL) { const b = el(`<button class="btn pri">${icon('play')} Next: ${esc(nextL.title)}</button>`); b.onclick = () => go(() => playLesson(nextL.id, 0)); row.appendChild(b); }
    const h = el(`<button class="btn">${icon('home')} Home</button>`); h.onclick = () => go(o.exit || home); row.appendChild(h);
    stage.appendChild(card); nx.disabled = true; segs.innerHTML = '';
  }
  // swipe + keys
  let sx = 0, sy = 0, st = 0;
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); }, { passive: true });
  stage.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy, reel = $('.reel', stage);
    if (Date.now() - st > 700 || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * .6) return;
    if (dx < 0 && !nx.disabled) nx.click(); else if (dx > 0) $('.back', P).click();
  }, { passive: true });
  const key = e => { if (e.target.matches('textarea,input,select')) return;
    if (e.key === 'ArrowRight' || (e.key === 'Enter' && !e.target.matches('button'))) { if (!nx.disabled) nx.click(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') $('.back', P).click();
    else if (/^[1-6]$/.test(e.key)) { const b = stage.querySelectorAll('.opt,.tfbtns button')[+e.key - 1]; if (b && !b.disabled) b.click(); } };
  document.addEventListener('keydown', key); cleanup = () => document.removeEventListener('keydown', key);
  show();
}
function record(it, v) {
  if (!it.key) return;
  if (v < .7) S.miss[it.key] = Date.now(); else delete S.miss[it.key];
  save();
}
const KLABEL = { tiles: 'Tap each tile', versus: 'Face-off', steps: 'Tap each step', viz: 'Interactive', quote: 'Definition', compare: 'Swipe the aspects', mn: 'Memory hook', story: 'User story', bdd: 'Given / When / Then', tree: 'Breakdown', case: 'Real case', note: 'Key idea', brief: 'Case study' };
function srcBadge(r) {
  if (!r.src || isCheck(r)) return '';
  return /^added/i.test(r.src) ? `<span class="src ad">${icon('pen')} added${r.src.length > 6 ? ' · ' + esc(r.src.replace(/^added\W*/i, '')) : ''}</span>` : `<span class="src sl">${icon('doc')} slide · ${esc(r.src)}</span>`;
}

/* ---------- reel renderers ---------- */
function render(r, done) { const f = R[r.t]; if (!f) throw new Error('unknown type ' + r.t); return f(r, done); }
const colorCls = c => c ? 'c-' + c : '';
const PALETTE = ['violet', 'teal', 'mgt', 'biz', 'pink', 'sol', 'amber', 'red', 'pro'];
const R = {
  hook: r => el(`<div class="hook"><div class="orb">${icon(r.icon || 'bolt')}</div><div class="big">${rich(r.big)}</div><p class="sub">${rich(r.sub)}</p><div class="hint">Swipe or tap Next</div></div>`),
  tiles: r => {
    const n = r.items.length, d = el(`<div><h3>${rich(r.h)}</h3>${r.sub ? `<p class="sub">${rich(r.sub)}</p>` : ''}<div class="tiles"></div>${r.mn ? `<div class="mnline">${icon('brain')}<span>${rich(r.mn)}</span></div>` : ''}<div class="hint">Tap a tile to flip it · <button class="all" style="color:var(--acc);font-weight:700">flip all</button></div></div>`);
    const g = $('.tiles', d);
    r.items.forEach((it, k) => {
      const t = el(`<button class="tile ${n <= 4 ? 'big' : ''} ${colorCls(it.c || PALETTE[k % PALETTE.length])}"><div class="fl"><div class="fa">${it.icon ? icon(it.icon) : `<span style="font-weight:900;font-size:22px;opacity:.5">${k + 1}</span>`}<b>${rich(it.k)}</b></div><div class="fb"><div>${rich(it.d)}</div>${it.ex ? `<div class="ex">${rich(it.ex)}</div>` : ''}</div></div></button>`);
      t.onclick = () => t.classList.toggle('on'); g.appendChild(t);
    });
    $('.all', d).onclick = () => { const all = [...g.children], on = all.every(x => x.classList.contains('on')); all.forEach(x => x.classList.toggle('on', !on)); };
    return d;
  },
  versus: r => {
    const side = s => `<div class="side ${colorCls(s.c || 'mgt')}"><div class="hd">${s.icon ? icon(s.icon) : ''}${rich(s.k)}</div><ul>${(s.pts || []).map(p => `<li>${rich(p)}</li>`).join('')}</ul></div>`;
    if (!r.a.c) r.a.c = 'mgt'; if (!r.b.c) r.b.c = 'biz';
    return el(`<div><h3>${rich(r.h)}</h3><div class="vs">${side(r.a)}<div class="mid"><span>VS</span></div>${side(r.b)}</div><div class="vline">${rich(r.line)}</div></div>`);
  },
  steps: r => {
    const d = el(`<div><h3>${rich(r.h)}</h3><div class="steps"></div><div class="hint">Tap a step to open it</div></div>`);
    r.items.forEach((s, k) => { const b = el(`<button class="step"><span class="n">${k + 1}</span><span class="b"><b>${rich(s.k)}</b><div class="d">${rich(s.d)}</div></span></button>`); b.onclick = () => b.classList.toggle('on'); $('.steps', d).appendChild(b); });
    return d;
  },
  viz: r => { const d = el(`<div>${r.h ? `<h3>${rich(r.h)}</h3>` : ''}${r.cap ? `<p class="sub">${rich(r.cap)}</p>` : ''}<div class="viz"></div></div>`);
    const f = VIZ[r.id]; if (f) f($('.viz', d)); else $('.viz', d).textContent = 'Missing diagram: ' + r.id; return d; },
  quote: r => el(`<div><div class="quote">${rich(r.q)}</div>${r.gist ? `<div class="gist">${icon('brain')}<span>${rich(r.gist)}</span></div>` : ''}</div>`),
  compare: r => {
    const cols = r.cols, rows = r.rows; let k = 0;
    const cc = ['mgt', 'biz', 'sol', 'violet'];
    const d = el(`<div class="cmp"><h3>${rich(r.h)}</h3><div class="body"></div><div class="ctl"><button class="btn sm pv">${icon('back')}</button><div class="dots"></div><button class="btn sm tb">Table</button><button class="btn sm nv">${icon('next')}</button></div></div>`);
    const body = $('.body', d), dots = $('.dots', d); rows.forEach(() => dots.appendChild(document.createElement('i')));
    let table = false;
    const draw = () => {
      [...dots.children].forEach((x, j) => x.className = j === k ? 'on' : '');
      if (table) { body.innerHTML = `<div class="tscroll"><table class="t"><tr>${cols.map(c => `<th>${rich(c)}</th>`).join('')}</tr>${rows.map(rw => `<tr>${rw.map((c, j) => j ? `<td>${rich(c)}</td>` : `<th>${rich(c)}</th>`).join('')}</tr>`).join('')}</table></div>`; return; }
      const rw = rows[k];
      body.innerHTML = `<div class="asp">${k + 1}/${rows.length} · ${rich(rw[0])}</div><div class="cols">${rw.slice(1).map((c, j) => `<div class="col ${colorCls(cc[j])}"><b>${rich(cols[j + 1])}</b>${rich(c)}</div>`).join('')}</div>`;
    };
    $('.pv', d).onclick = () => { k = (k - 1 + rows.length) % rows.length; table = false; draw(); };
    $('.nv', d).onclick = () => { k = (k + 1) % rows.length; table = false; draw(); };
    $('.tb', d).onclick = () => { table = !table; draw(); };
    draw(); return d;
  },
  mn: r => {
    const d = el(`<div><h3>${rich(r.h)}</h3><div class="mnw"></div><div class="mnlist"></div><div class="hint">Tap each letter. Say the word before you tap.</div></div>`);
    r.parts.forEach(p => {
      const b = el(`<button>${esc(p[0])}</button>`), row = el(`<div><b>${esc(p[0])}</b><span><b>${rich(p[1])}</b>${p[2] ? ' · ' + rich(p[2]) : ''}</span></div>`);
      b.onclick = () => { b.classList.toggle('on'); row.classList.toggle('on'); };
      $('.mnw', d).appendChild(b); $('.mnlist', d).appendChild(row);
    });
    return d;
  },
  story: r => el(`<div><div class="story"><span class="pin"></span>${r.verdict ? `<span class="stamp ${r.verdict}">${r.verdict === 'good' ? 'GOOD' : 'WEAK'}</span>` : ''}${r.id ? `<div class="id">${esc(r.id)}</div>` : ''}
    <p><b>As</b> ${rich(r.role)}</p><p><b>I want</b> ${rich(r.want)}</p>${r.so ? `<p><b>so that</b> ${rich(r.so)}</p>` : ''}
    ${r.ac && r.ac.length ? `<div class="ac"><b>Acceptance criteria</b>${r.ac.map((x, k) => `<div><em>AC${k + 1}</em><span>${rich(String(x).replace(/^\(?AC\d+\)?[:.]?\s*/i, ''))}</span></div>`).join('')}</div>` : ''}</div>
    ${r.why ? `<div class="swhy">${rich(r.why)}</div>` : ''}</div>`),
  bdd: r => el(`<div>${r.title ? `<h3>${rich(r.title)}</h3>` : ''}<div class="bdd"><div class="c-teal"><b>GIVEN</b>${rich(r.given)}</div><div class="c-violet"><b>WHEN</b>${rich(r.when)}</div><div class="c-sol"><b>THEN</b>${rich(r.then)}</div></div></div>`),
  tree: r => {
    const LV = ['violet', 'biz', 'mgt', 'sol', 'teal', 'pink'];
    const node = (n, depth) => { const kids = n.kids || [];
      const li = document.createElement('li');
      const m = String(n.k).match(/^(Initiative|Epic|Story|Task|Sub-task|Subtask)\s*[:\-]\s*(.*)$/i);
      li.innerHTML = `<button class="nd ${colorCls(n.c || LV[depth % LV.length])}">${m ? `<span class="lv">${esc(m[1])}</span>${rich(m[2])}` : rich(n.k)}${kids.length ? `<span class="tg">▾ ${kids.length}</span>` : ''}</button>`;
      if (kids.length) { const ul = document.createElement('ul'); kids.forEach(k => ul.appendChild(node(k, depth + 1))); li.appendChild(ul); li.firstChild.onclick = () => li.classList.toggle('shut'); }
      return li; };
    const d = el(`<div><h3>${rich(r.h)}</h3><div class="tree"><ul></ul></div><div class="hint">Tap a node to fold or unfold it</div></div>`);
    $('.tree ul', d).appendChild(node(r.root, 0)); return d;
  },
  case: r => el(`<div><h3>${rich(r.h)}</h3><div class="beats">${r.beats.map(b => `<div class="beat ${colorCls(b.c)}"><b>${rich(b.k)}</b><span>${rich(b.d)}</span></div>`).join('')}</div>${r.moral ? `<div class="moral">${icon('flag')}<span>${rich(r.moral)}</span></div>` : ''}</div>`),
  note: r => el(`<div><h3>${rich(r.h)}</h3><div class="note">${rich(r.b)}</div></div>`),
  brief: r => el(`<div><h3>${rich(r.h)}</h3><div class="brief">${rich(r.b)}</div></div>`),

  /* checks */
  tf: (r, done) => {
    const d = el(`<div><div class="qtag">${icon('scale')} True or false? Think of your reason first</div><div class="tfs">${esc(r.s)}</div><div class="tfbtns"><button data-v="1">TRUE</button><button data-v="0">FALSE</button></div></div>`);
    d.querySelectorAll('.tfbtns button').forEach(b => b.onclick = () => {
      const v = b.dataset.v === '1', ok = v === r.a;
      d.querySelectorAll('.tfbtns button').forEach(x => { x.disabled = true; if ((x.dataset.v === '1') === r.a) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      if (!r.a && r.trap) { const s = $('.tfs', d); s.innerHTML = esc(r.s).replace(esc(r.trap), `<span class="trap">${esc(r.trap)}</span>`); }
      d.appendChild(el(`<div class="fb ${ok ? 'ok' : 'no'}"><div class="h">${icon(ok ? 'check' : 'x')} ${r.a ? 'TRUE' : 'FALSE'}${!r.a && r.trap ? ` · the trap is “${esc(r.trap)}”` : ''}</div>${esc(r.why)}</div>`));
      done(ok ? 1 : 0);
    });
    return d;
  },
  mcq: (r, done) => {
    const d = el(`<div><div class="qtag">${icon('question')} ${r.sc ? 'Scenario' : 'Quick check'}</div>${r.sc ? `<div class="scen">${esc(r.sc)}</div>` : ''}<p class="qtext">${esc(r.q)}</p><div class="opts"></div></div>`);
    const order = shuffle(r.o.map((t, k) => ({ t, k })));
    order.forEach((o, n) => { const b = el(`<button class="opt"><span class="key">${n + 1}</span><span>${esc(o.t)}</span></button>`);
      b.onclick = () => { const ok = o.k === r.a; [...$('.opts', d).children].forEach((x, m) => { x.disabled = true; if (order[m].k === r.a) x.classList.add('ok'); }); if (!ok) b.classList.add('no');
        d.appendChild(el(`<div class="fb ${ok ? 'ok' : 'no'}"><div class="h">${icon(ok ? 'check' : 'x')} ${ok ? 'Correct' : 'Not quite'}</div>${esc(r.why || '')}</div>`)); done(ok ? 1 : 0); };
      $('.opts', d).appendChild(b); });
    return d;
  },
  sort: (r, done) => {
    const d = el(`<div><div class="qtag">${icon('puzzle')} Sort it</div><p class="qtext">${esc(r.q)}</p><div class="pool chips"></div><div class="bins"></div><div class="row" style="margin-top:12px"><button class="btn pri ck" disabled>Check</button><span class="small mute">Tap an item, then tap its box.</span></div></div>`);
    const pool = $('.pool', d), bins = $('.bins', d); let sel = null; const place = new Map();
    const binEls = r.bins.map((b, k) => { const x = el(`<button class="bin ${colorCls(PALETTE[k % PALETTE.length])}"><b>${esc(b)}</b></button>`); bins.appendChild(x); return x; });
    const chips = shuffle(r.items.map((it, k) => ({ t: it[0], a: it[1], k }))).map(it => { const c = el(`<button class="chip">${esc(it.t)}</button>`); c._it = it; pool.appendChild(c); return c; });
    const upd = () => { $('.ck', d).disabled = place.size !== chips.length; binEls.forEach(b => b.classList.toggle('ready', !!sel)); };
    chips.forEach(c => c.onclick = e => { e.stopPropagation(); if (d._locked) return;
      if (place.has(c)) { place.delete(c); pool.appendChild(c); sel = null; chips.forEach(x => x.classList.remove('sel')); upd(); return; }
      sel = sel === c ? null : c; chips.forEach(x => x.classList.toggle('sel', x === sel)); upd(); });
    binEls.forEach((b, k) => b.onclick = () => { if (!sel || d._locked) return; place.set(sel, k); b.appendChild(sel); sel.classList.remove('sel'); sel = null; upd(); });
    $('.ck', d).onclick = () => { d._locked = true; let ok = 0;
      chips.forEach(c => { const good = place.get(c) === c._it.a; if (good) ok++; c.classList.add(good ? 'ok' : 'no'); if (!good) c.insertAdjacentHTML('beforeend', `<span class="fix">→ ${esc(r.bins[c._it.a])}</span>`); });
      const v = ok / chips.length; $('.ck', d).disabled = true;
      d.appendChild(el(`<div class="fb ${v === 1 ? 'ok' : v >= .7 ? 'mid' : 'no'}"><div class="h">${icon(v === 1 ? 'check' : 'alert')} ${ok}/${chips.length} in the right box</div>${esc(r.why || '')}</div>`)); done(v); };
    return d;
  },
  order: (r, done) => {
    const d = el(`<div><div class="qtag">${icon('layers')} Put in order</div><p class="qtext">${esc(r.q)}</p><div class="seq"></div><div class="row" style="margin-top:12px"><button class="btn pri ck" disabled>Check</button><button class="btn sm rs">Reset</button><span class="small mute">Tap in order, first to last.</span></div></div>`);
    const seq = $('.seq', d); let picked = [];
    const chips = shuffle(r.items.map((t, k) => ({ t, k }))).map(it => { const c = el(`<button class="chip"><span class="no_"></span><span>${esc(it.t)}</span></button>`); c._it = it; seq.appendChild(c); return c; });
    const upd = () => { chips.forEach(c => { const p = picked.indexOf(c); c.classList.toggle('sel', p >= 0); $('.no_', c).textContent = p >= 0 ? p + 1 : ''; }); $('.ck', d).disabled = picked.length !== chips.length; };
    chips.forEach(c => c.onclick = () => { if (d._locked) return; const p = picked.indexOf(c); if (p >= 0) picked.splice(p, 1); else picked.push(c); upd(); });
    $('.rs', d).onclick = () => { if (!d._locked) { picked = []; upd(); } };
    $('.ck', d).onclick = () => { d._locked = true; let ok = 0; picked.forEach((c, p) => { const g = c._it.k === p; if (g) ok++; c.classList.add(g ? 'ok' : 'no'); });
      const v = ok / chips.length; $('.ck', d).disabled = true;
      d.appendChild(el(`<div class="fb ${v === 1 ? 'ok' : 'no'}"><div class="h">${icon(v === 1 ? 'check' : 'alert')} ${ok}/${chips.length} in place</div>Correct order: ${r.items.map((t, k) => `<b>${k + 1}</b> ${esc(t)}`).join(' → ')}</div>`)); done(v); };
    return d;
  },
  match: (r, done) => {
    const d = el(`<div><div class="qtag">${icon('link')} Match</div><p class="qtext">${esc(r.q)}</p><div class="mt"><div class="colm L"></div><div class="colm Rr"></div></div><div class="row" style="margin-top:12px"><button class="btn pri ck" disabled>Check</button><span class="small mute">Tap left, then right.</span></div></div>`);
    const cols = ['#5b45e0', '#16968f', '#e8862a', '#d4407f', '#2d74d2', '#2f9e4f'];
    const L = r.pairs.map((p, k) => { const c = el(`<button class="chip">${esc(p[0])}</button>`); c._k = k; $('.L', d).appendChild(c); return c; });
    const Rt = shuffle(r.pairs.map((p, k) => ({ t: p[1], k }))).map(it => { const c = el(`<button class="chip">${esc(it.t)}</button>`); c._k = it.k; $('.Rr', d).appendChild(c); return c; });
    let sel = null; const pair = new Map(); // left -> right
    const upd = () => { L.concat(Rt).forEach(c => { c.removeAttribute('data-p'); c.style.removeProperty('--pc'); c.classList.toggle('sel', c === sel); });
      let n = 0; pair.forEach((rr, ll) => { const col = cols[n++ % cols.length]; [ll, rr].forEach(c => { c.dataset.p = 1; c.style.setProperty('--pc', col); }); });
      $('.ck', d).disabled = pair.size !== L.length; };
    L.forEach(c => c.onclick = () => { if (d._locked) return; if (pair.has(c)) pair.delete(c); sel = c; upd(); });
    Rt.forEach(c => c.onclick = () => { if (d._locked || !sel) return; pair.forEach((rr, ll) => { if (rr === c) pair.delete(ll); }); pair.set(sel, c); sel = null; upd(); });
    $('.ck', d).onclick = () => { d._locked = true; let ok = 0; pair.forEach((rr, ll) => { const g = rr._k === ll._k; if (g) ok++; ll.classList.add(g ? 'ok' : 'no'); });
      const v = ok / L.length; $('.ck', d).disabled = true;
      d.appendChild(el(`<div class="fb ${v === 1 ? 'ok' : 'no'}"><div class="h">${icon(v === 1 ? 'check' : 'alert')} ${ok}/${L.length} pairs right</div>${r.pairs.map(p => `<div>${esc(p[0])} → <b>${esc(p[1])}</b></div>`).join('')}</div>`)); done(v); };
    return d;
  },
  cloze: (r, done) => {
    const parts = String(r.s).split(/\[\[(.+?)\]\]/); const answers = parts.filter((_, k) => k % 2);
    const d = el(`<div><div class="qtag">${icon('pen')} Fill the gaps</div>${r.q ? `<p class="qtext">${esc(r.q)}</p>` : ''}<div class="cz"></div><div class="chips bank" style="margin-top:14px"></div><div class="row" style="margin-top:12px"><button class="btn pri ck" disabled>Check</button><span class="small mute">Tap a chip to fill the highlighted gap.</span></div></div>`);
    const cz = $('.cz', d); const blanks = [];
    parts.forEach((p, k) => { if (k % 2) { const b = el(`<span class="blank"> </span>`); b._a = p; b._v = null; blanks.push(b); cz.appendChild(b); } else cz.appendChild(document.createTextNode(p)); });
    let cur = 0;
    const bank = $('.bank', d);
    const chipEls = shuffle(answers.concat(r.extra || [])).map(t => { const c = el(`<button class="chip">${esc(t)}</button>`); c._t = t; bank.appendChild(c); return c; });
    const upd = () => { blanks.forEach((b, k) => { b.classList.toggle('sel', k === cur && !d._locked); b.textContent = b._v ? b._v._t : ' '; }); $('.ck', d).disabled = blanks.some(b => !b._v); };
    blanks.forEach((b, k) => b.onclick = () => { if (d._locked) return; if (b._v) { b._v.style.visibility = ''; b._v = null; } cur = k; upd(); });
    chipEls.forEach(c => c.onclick = () => { if (d._locked) return; const b = blanks[cur] || blanks.find(x => !x._v); if (!b) return; if (b._v) b._v.style.visibility = ''; b._v = c; c.style.visibility = 'hidden'; cur = blanks.findIndex(x => !x._v); if (cur < 0) cur = blanks.length; upd(); });
    $('.ck', d).onclick = () => { d._locked = true; let ok = 0; blanks.forEach(b => { const g = b._v && b._v._t.trim().toLowerCase() === b._a.trim().toLowerCase(); if (g) ok++; b.classList.add(g ? 'ok' : 'no'); if (!g) b.title = b._a; });
      upd(); const v = ok / blanks.length; $('.ck', d).disabled = true;
      d.appendChild(el(`<div class="fb ${v === 1 ? 'ok' : 'no'}"><div class="h">${icon(v === 1 ? 'check' : 'alert')} ${ok}/${blanks.length} gaps right</div>${v < 1 ? 'Answers: ' + answers.map(a => `<b>${esc(a)}</b>`).join(', ') : ''}</div>`)); done(v); };
    upd(); return d;
  },
  recall: (r, done) => {
    const d = el(`<div class="recall"><div class="qtag">${icon('brain')} From memory</div><p class="qtext">${esc(r.q)}</p>${r.hint ? `<p class="small mute">Hint: ${esc(r.hint)}</p>` : ''}<textarea placeholder="Type it, or say it out loud, then reveal"></textarea><button class="btn pri rv">Reveal and tick what you got</button></div>`);
    $('.rv', d).onclick = () => { $('.rv', d).remove();
      const tk = el(`<div class="ticks"></div>`); r.a.forEach(x => { const b = el(`<button class="tick"><span class="bx">${icon('check')}</span><span>${rich(x)}</span></button>`); b.onclick = () => { b.classList.toggle('on'); sc(); }; tk.appendChild(b); });
      d.appendChild(tk); const s = el(`<div class="row" style="margin-top:10px"><button class="btn pri sv">Save score</button><span class="small mute">0/${r.a.length}</span></div>`); d.appendChild(s);
      const sc = () => { $('span', s).textContent = `${tk.querySelectorAll('.on').length}/${r.a.length}`; };
      $('.sv', s).onclick = () => { const v = tk.querySelectorAll('.on').length / r.a.length; $('.sv', s).disabled = true; tk.querySelectorAll('.tick').forEach(x => x.disabled = true);
        s.after(el(`<div class="fb ${v === 1 ? 'ok' : v >= .7 ? 'mid' : 'no'}"><div class="h">${icon(v >= .7 ? 'check' : 'loop')} ${Math.round(v * 100)}%</div>${v < 1 ? 'The ones you missed come back in your Miss pile.' : 'Locked in.'}</div>`)); done(v); };
    };
    return d;
  },
  write: (r, done) => {
    const d = el(`<div class="recall"><div class="qtag">${icon('pen')} Write your answer</div><div class="stem">${rich(r.q)}</div><textarea style="min-height:150px;margin-top:10px" placeholder="Write as you would in the exam"></textarea><button class="btn pri rv">Show model answer</button></div>`);
    $('.rv', d).onclick = () => { $('.rv', d).remove();
      d.appendChild(el(`<div class="model"><div class="h">Model answer</div>${rich(r.model).replace(/\n/g, '<br>')}</div>`));
      const tk = el(`<div class="ticks"><b class="small mute">Tick the marking points you covered</b></div>`); r.pts.forEach(x => { const b = el(`<button class="tick"><span class="bx">${icon('check')}</span><span>${rich(x)}</span></button>`); b.onclick = () => b.classList.toggle('on'); tk.appendChild(b); });
      d.appendChild(tk); const s = el(`<button class="btn pri" style="margin-top:10px">Save score</button>`); d.appendChild(s);
      s.onclick = () => { const v = tk.querySelectorAll('.on').length / Math.max(r.pts.length, 1); s.disabled = true; done(v); toast(`${Math.round(v * 100)}% of marking points`); };
    };
    return d;
  },
};

/* ---------- miss pile ---------- */
function findCheck(key) {
  const [lid, i] = key.split('#');
  if (lid.startsWith('g:')) { const g = EXAM.gym.find(x => 'g:' + x.id === lid); return g && g.reels[+i] ? { r: g.reels[+i], ctx: (g.group ? 'Midterm practice · ' : 'Exam lab · ') + g.title } : null; }
  const L = LES[lid]; return L && L.reels[+i] ? { r: L.reels[+i], ctx: `Ch ${chLabel(CHOF[lid])} · ${L.title}` } : null;
}
function missPlay() {
  const keys = Object.keys(S.miss).filter(k => findCheck(k));
  if (!keys.length) { const a = app(); a.innerHTML = ''; const w = el('<div class="wrap"></div>'); w.appendChild(topbar('Miss pile'));
    w.appendChild(el(`<div class="card"><h3 style="margin-top:0">Empty pile</h3><p class="mute">Any check you get wrong lands here. Get it right here and it leaves the pile.</p></div>`)); a.appendChild(w); return; }
  const items = shuffle(keys).map(k => Object.assign({ key: k }, findCheck(k)));
  player(items, { title: 'Miss pile' });
}

/* ---------- flashcards ---------- */
const FL = () => CH.flatMap(c => (c.flash || []).map((f, i) => Object.assign({ key: c.id + ':' + i, ch: c }, f)));
const HOURS = [0, 0, 6, 20, 44, 92];
function flashDue(filter) { const now = Date.now(); return FL().filter(f => (!filter || f.ch.id === filter) && (!S.fl[f.key] || S.fl[f.key].due <= now)); }
function flashHome() {
  const a = app(); a.innerHTML = ''; const w = el('<div class="wrap"></div>'); a.appendChild(w); w.appendChild(topbar('Flashcards'));
  const all = FL();
  w.appendChild(el(`<p class="mute">All ${all.length} cards are unlocked. “Not yet” brings a card back in this session; “Got it” pushes it further out (6h → 20h → 2 days → 4 days).</p>`));
  const opts = [{ id: null, t: 'Everything', n: flashDue().length }].concat(CH.map(c => ({ id: c.id, t: `Ch ${chLabel(c)} · ${c.title}`, n: flashDue(c.id).length, tot: (c.flash || []).length })));
  opts.forEach(o => { const b = el(`<button class="les card" style="margin-bottom:8px"><span class="st">${icon('cards')}</span><span class="t">${esc(o.t)}</span><span class="m">${o.n} due</span></button>`);
    b.onclick = () => go(() => flashRun(o.id)); w.appendChild(b); });
  const cr = el(`<button class="btn ghost sm" style="margin-top:8px">Cram mode: all cards, ignore schedule</button>`); cr.onclick = () => go(() => flashRun(null, true)); w.appendChild(cr);
}
function flashRun(filter, cram) {
  let q = shuffle(cram ? FL().filter(f => !filter || f.ch.id === filter) : flashDue(filter)); let seen = 0, got = 0;
  const a = app(); a.innerHTML = ''; const w = el('<div class="wrap"></div>'); a.appendChild(w); w.appendChild(topbar('Flashcards', flashHome));
  const box = el('<div></div>'); w.appendChild(box);
  const next = () => {
    box.innerHTML = '';
    if (!q.length) { box.appendChild(el(`<div class="card end"><div class="score">${got}/${seen}</div><p class="mute">Nothing more due here. Come back later or use cram mode.</p></div>`)); return; }
    const f = q[0], st = S.fl[f.key] || { b: 1 };
    const c = el(`<div><div class="boxes"><span>${q.length} left</span><span>box ${st.b}</span></div><div class="fc"><div class="fl"><div class="fa"><span class="ctx">Ch ${chLabel(f.ch)} · ${esc((LES[f.l] || {}).title || '')}</span>${rich(f.f)}</div><div class="fb">${rich(f.b)}</div></div></div>
      <div class="row" style="justify-content:center"><button class="btn sh pri">Show answer</button></div></div>`);
    const fc = $('.fc', c); fc.onclick = () => fc.classList.add('on');
    $('.sh', c).onclick = () => { fc.classList.add('on'); const row = $('.row', c); row.innerHTML = '';
      const no = el(`<button class="btn" style="background:var(--badbg);color:var(--bad)">${icon('loop')} Not yet</button>`), ok = el(`<button class="btn" style="background:var(--goodbg);color:var(--good)">${icon('check')} Got it</button>`);
      no.onclick = () => { seen++; S.fl[f.key] = { b: 1, due: Date.now() }; save(); q.shift(); q.splice(Math.min(3, q.length), 0, f); next(); };
      ok.onclick = () => { seen++; got++; const b = Math.min((st.b || 1) + 1, 5); S.fl[f.key] = { b, due: Date.now() + HOURS[b] * 36e5 }; save(); q.shift(); next(); };
      row.append(no, ok); };
    box.appendChild(c);
  };
  next();
}

/* ---------- cram ---------- */
function cramView() {
  const a = app(); a.innerHTML = ''; const w = el('<div class="wrap"></div>'); a.appendChild(w); const t = topbar('Cram sheets');
  const p = el(`<button class="iconbtn noprint" aria-label="Print">${icon('print')}</button>`); p.onclick = () => window.print(); t.appendChild(p); w.appendChild(t);
  CH.forEach((c, n) => { if (!(c.cram || []).length) return;
    w.appendChild(el(`<div class="sec">Chapter ${chLabel(c)} · ${esc(c.title)}</div>`)); const g = el('<div class="cram"></div>');
    c.cram.forEach((b, k) => g.appendChild(el(`<div class="blk ${colorCls(b.c || PALETTE[(k + n) % PALETTE.length])}"><h4>${rich(b.h)}</h4><ul>${b.items.map(x => `<li>${rich(x)}</li>`).join('')}</ul></div>`)));
    w.appendChild(g); });
}

/* ---------- drill button (Exam lab and Midterm practice) ---------- */
function gymButton(g, exit, label) { const dn = S.done['g:' + g.id];
  const b = el(`<button class="les card ${dn ? 'done' : ''}" style="margin-bottom:8px"><span class="st">${dn ? icon('check') : icon('bolt')}</span><span class="t">${esc(g.title)}</span><span class="m">${dn && dn.total ? Math.round(dn.score / dn.total * 100) + '% · ' : ''}${g.mins || 12} min</span></button>`);
  b.onclick = () => go(() => player(g.reels.map((r, i) => ({ r, key: `g:${g.id}#${i}`, ctx: label + ' · ' + g.title })), { title: g.title, exit, onDone: (s, t) => { S.done['g:' + g.id] = { score: s, total: t, at: Date.now() }; save(); } }));
  return b; }

/* ---------- midterm practice (lecturer's review questions) ---------- */
const practiceSets = () => EXAM.gym.filter(g => g.group);
function practiceHome() {
  const a = app(); a.innerHTML = ''; const w = el('<div class="wrap"></div>'); a.appendChild(w); w.appendChild(topbar('Midterm practice'));
  const ps = practiceSets(), dn = ps.filter(g => S.done['g:' + g.id]).length;
  w.appendChild(el(`<p class="small mute" style="margin:4px 2px 12px">The review questions given for the midterm, case by case: read the case, learn the idea, check yourself, then write the real answer and mark it against the model. Start with the method. ${dn}/${ps.length} done.</p>`));
  w.appendChild(el(`<div class="sec">${esc((ps[0] && ps[0].group) || 'Practice')}</div>`));
  ps.forEach(g => w.appendChild(gymButton(g, practiceHome, 'Midterm practice')));
}

/* ---------- exam lab ---------- */
function examHome() {
  const a = app(); a.innerHTML = ''; const w = el('<div class="wrap"></div>'); a.appendChild(w); w.appendChild(topbar('Exam lab'));
  w.appendChild(el(`<div class="sec">Full papers (2 hours, 100 marks)</div>`));
  EXAM.papers.forEach(p => { const sv = S.ex[p.id] || {}; const got = sv.score != null ? ` · last: ${sv.score}/100` : '';
    const b = el(`<button class="les card" style="margin-bottom:8px"><span class="st">${icon('doc')}</span><span class="t"><b>${esc(p.title)}</b><br><span class="small mute">${esc(p.scope || '')}${got}</span></span><span class="m">${p.mins || 120} min</span></button>`);
    b.onclick = () => go(() => paperView(p.id)); w.appendChild(b); });
  w.appendChild(el(`<div class="sec">Drills (10 to 15 min)</div>`));
  EXAM.gym.filter(g => !g.group).forEach(g => w.appendChild(gymButton(g, examHome, 'Exam lab')));
}
function paperView(pid) {
  const p = EXAM.papers.find(x => x.id === pid); const sv = S.ex[pid] = S.ex[pid] || { a: {}, m: {} };
  const a = app(); a.innerHTML = ''; const w = el('<div class="wrap paper"></div>'); a.appendChild(w);
  const t = topbar(p.title, examHome); const tm = el(`<button class="btn sm timer">${icon('timer')} Start ${p.mins || 120}:00</button>`); t.appendChild(tm); w.appendChild(t);
  let left = (p.mins || 120) * 60, h = null;
  tm.onclick = () => { if (h) { clearInterval(h); h = null; tm.innerHTML = icon('timer') + ' Paused'; return; } h = setInterval(() => { left--; tm.innerHTML = `${icon('timer')} ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; if (left <= 0) { clearInterval(h); toast('Time is up'); } }, 1000); };
  cleanup = () => h && clearInterval(h);
  if (p.note) w.appendChild(el(`<p class="small mute">${rich(p.note)}</p>`));
  const total = () => { let s = 0; Object.values(sv.m).forEach(v => s += v || 0); return Math.round(s * 10) / 10; };
  const sum = el(`<div class="card" style="position:sticky;bottom:10px;margin-top:16px;display:flex;justify-content:space-between;align-items:center;z-index:2"><b>Marked so far</b><span class="timer tot"></span></div>`);
  const upd = () => { sum.querySelector('.tot').textContent = `${total()} / 100`; sv.score = total(); save(); };
  p.sections.forEach(s => {
    w.appendChild(el(`<div class="sec">Section ${esc(s.id)} · ${esc(s.title)} · ${s.marks} marks</div>`));
    if (s.intro) w.appendChild(el(`<p class="small mute" style="margin:-4px 4px 10px">${rich(s.intro)}</p>`));
    s.qs.forEach(q => { const k = s.id + ':' + q.n; w.appendChild(PQ[q.t](q, k, sv, upd)); });
  });
  w.appendChild(sum); upd();
}
const PQ = {
  tfr(q, k, sv, upd) {
    const d = el(`<div class="q"><div class="qn">${esc(q.n)}<span>${q.m} marks</span></div><div class="tfs" style="font-size:17px">${esc(q.s)}</div>
      <div class="tfbtns"><button data-v="1">TRUE</button><button data-v="0">FALSE</button></div><textarea style="margin-top:10px;min-height:64px" placeholder="Your reason"></textarea><button class="btn sm pri rv" style="margin-top:8px">Mark</button></div>`);
    const st = sv.a[k] = sv.a[k] || {}; const ta = $('textarea', d); ta.value = st.r || ''; ta.oninput = () => { st.r = ta.value; save(); };
    const btns = d.querySelectorAll('.tfbtns button'); const sel = () => btns.forEach(b => b.style.outline = st.v != null && (b.dataset.v === '1') === st.v ? '3px solid var(--acc)' : '');
    btns.forEach(b => b.onclick = () => { if (st.locked) return; st.v = b.dataset.v === '1'; sel(); save(); }); sel();
    const reveal = () => { st.locked = true; $('.rv', d)?.remove(); btns.forEach(b => { b.disabled = true; if ((b.dataset.v === '1') === q.a) b.classList.add('ok'); else if (st.v != null && (b.dataset.v === '1') === st.v) b.classList.add('no'); });
      if (!q.a && q.trap) $('.tfs', d).innerHTML = esc(q.s).replace(esc(q.trap), `<span class="trap">${esc(q.trap)}</span>`);
      const tfm = st.v === q.a ? q.m / 2 : 0;
      const m = el(`<div class="model"><div class="h">${q.a ? 'TRUE' : 'FALSE'} · model reason</div>${rich(q.why)}</div>`); d.appendChild(m);
      const tk = el(`<button class="tick ${st.rs ? 'on' : ''}"><span class="bx">${icon('check')}</span><span>My reason makes the same point (+${q.m / 2})</span></button>`);
      tk.onclick = () => { st.rs = !st.rs; tk.classList.toggle('on', st.rs); sv.m[k] = tfm + (st.rs ? q.m / 2 : 0); upd(); }; d.appendChild(tk);
      sv.m[k] = tfm + (st.rs ? q.m / 2 : 0); upd(); };
    $('.rv', d).onclick = () => { if (st.v == null) return toast('Pick TRUE or FALSE first'); reveal(); };
    if (st.locked) reveal(); return d;
  },
  classify(q, k, sv, upd) {
    const d = el(`<div class="q"><div class="qn">${esc(q.n)}<span>${q.m} marks</span></div><div class="stem">${rich(q.stem)}</div><div class="ctable" style="margin-top:10px"></div><button class="btn sm pri rv" style="margin-top:10px">Mark</button></div>`);
    const st = sv.a[k] = sv.a[k] || { v: {} };
    q.rows.forEach((r, i) => { const row = el(`<div class="crow"><p><b>(${romans(i)})</b> ${rich(r.s)}</p><select><option value="">Choose…</option>${q.opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></div>`);
      const s = $('select', row); s.value = st.v[i] || ''; s.onchange = () => { st.v[i] = s.value; save(); }; $('.ctable', d).appendChild(row); });
    const reveal = () => { st.locked = true; $('.rv', d)?.remove(); let ok = 0;
      [...d.querySelectorAll('.crow')].forEach((row, i) => { const r = q.rows[i], g = st.v[i] === r.a; if (g) ok++; row.classList.add(g ? 'ok' : 'no'); $('select', row).disabled = true; row.appendChild(el(`<div class="why"><b>${esc(r.a)}</b>${r.why ? ' · ' + rich(r.why) : ''}</div>`)); });
      sv.m[k] = Math.round(ok / q.rows.length * q.m * 10) / 10; upd(); };
    $('.rv', d).onclick = reveal; if (st.locked) reveal(); return d;
  },
  classify2(q, k, sv, upd) {
    const d = el(`<div class="q"><div class="qn">${esc(q.n)}<span>${q.m} marks</span></div><div class="stem">${rich(q.stem)}</div><div class="ctable" style="margin-top:10px"></div><button class="btn sm pri rv" style="margin-top:10px">Mark</button></div>`);
    const st = sv.a[k] = sv.a[k] || { v: {} };
    q.rows.forEach((r, i) => { const row = el(`<div class="crow"><p><b>${i + 1}.</b> ${rich(r.s)}</p><div class="row">${q.cols.map((c, j) => `<label style="flex:1;min-width:150px"><span class="small mute">${esc(c)}</span><select data-j="${j}"><option value="">Choose…</option>${q.opts[j].map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`).join('')}</div></div>`);
      row.querySelectorAll('select').forEach(s => { const j = s.dataset.j; s.value = (st.v[i] || [])[j] || ''; s.onchange = () => { st.v[i] = st.v[i] || []; st.v[i][j] = s.value; save(); }; });
      $('.ctable', d).appendChild(row); });
    const reveal = () => { st.locked = true; $('.rv', d)?.remove(); let ok = 0, n = 0;
      [...d.querySelectorAll('.crow')].forEach((row, i) => { const r = q.rows[i]; let g = 0; r.a.forEach((x, j) => { n++; const v = (st.v[i] || [])[j]; if (v === x || (r.alt && (r.alt[j] || []).includes(v))) { ok++; g++; } });
        row.classList.add(g === r.a.length ? 'ok' : 'no'); row.querySelectorAll('select').forEach(s => s.disabled = true); row.appendChild(el(`<div class="why"><b>${r.a.map((x, j) => esc(x) + (r.alt && (r.alt[j] || []).length ? ' (or ' + r.alt[j].map(esc).join(', ') + ')' : '')).join(' · ')}</b>${r.why ? ' · ' + rich(r.why) : ''}</div>`)); });
      sv.m[k] = Math.round(ok / n * q.m * 10) / 10; upd(); };
    $('.rv', d).onclick = reveal; if (st.locked) reveal(); return d;
  },
  write(q, k, sv, upd) {
    const d = el(`<div class="q"><div class="qn">${esc(q.n)}<span>${q.m} marks</span></div><div class="stem">${rich(q.stem).replace(/\n/g, '<br>')}</div><textarea style="min-height:160px;margin-top:10px" placeholder="Write your answer"></textarea><button class="btn sm pri rv" style="margin-top:8px">Show model and self-mark</button></div>`);
    const st = sv.a[k] = sv.a[k] || { t: {} }; const ta = $('textarea', d); ta.value = st.r || ''; ta.oninput = () => { st.r = ta.value; save(); };
    const reveal = () => { st.locked = true; $('.rv', d)?.remove();
      d.appendChild(el(`<div class="model"><div class="h">Model answer</div>${rich(q.model).replace(/\n/g, '<br>')}</div>`));
      const per = q.m / Math.max(q.pts.length, 1);
      const tk = el(`<div class="ticks"><b class="small mute">Tick each marking point you made (${Math.round(per * 10) / 10} marks each)</b></div>`);
      q.pts.forEach((x, i) => { const b = el(`<button class="tick ${st.t[i] ? 'on' : ''}"><span class="bx">${icon('check')}</span><span>${rich(x)}</span></button>`);
        b.onclick = () => { st.t[i] = !st.t[i]; b.classList.toggle('on', st.t[i]); sc(); }; tk.appendChild(b); });
      const sc = () => { sv.m[k] = Math.round(Object.values(st.t).filter(Boolean).length * per * 10) / 10; upd(); };
      d.appendChild(tk); sc(); };
    $('.rv', d).onclick = reveal; if (st.locked) reveal(); return d;
  },
};
const romans = i => ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'][i] || i + 1;

/* ---------- sync ---------- */
async function packState() {
  const json = JSON.stringify(S);
  try { const cs = new CompressionStream('deflate-raw'); const buf = await new Response(new Blob([json]).stream().pipeThrough(cs)).arrayBuffer();
    let bin = ''; new Uint8Array(buf).forEach(b => bin += String.fromCharCode(b)); return 'SPM1z.' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  catch (e) { return 'SPM1j.' + btoa(unescape(encodeURIComponent(json))); }
}
async function unpackState(code) {
  code = code.trim(); const [tag, body] = [code.slice(0, 6), code.slice(6)];
  if (tag === 'SPM1j.') return JSON.parse(decodeURIComponent(escape(atob(body))));
  if (tag !== 'SPM1z.') throw new Error('Not a progress code');
  const b64 = body.replace(/-/g, '+').replace(/_/g, '/'); const bin = atob(b64 + '==='.slice((b64.length + 3) % 4)); const u = Uint8Array.from(bin, c => c.charCodeAt(0));
  const ds = new DecompressionStream('deflate-raw'); return JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(ds)).text());
}
function mergeState(o) {
  for (const [k, v] of Object.entries(o.done || {})) { const m = S.done[k]; if (!m || v.score / Math.max(v.total, 1) > m.score / Math.max(m.total, 1)) S.done[k] = v; }
  for (const [k, v] of Object.entries(o.fl || {})) { const m = S.fl[k]; if (!m || (v.b || 0) > (m.b || 0)) S.fl[k] = v; }
  for (const [k, v] of Object.entries(o.pos || {})) if (!S.done[k]) S.pos[k] = Math.max(S.pos[k] || 0, v);
  Object.assign(S.miss, o.miss || {}); for (const k of Object.keys(S.miss)) if (S.done[k.split('#')[0]] && !(o.miss || {})[k] && (o.at || 0) > (S.at || 0)) delete S.miss[k];
  for (const [k, v] of Object.entries(o.ex || {})) if (!S.ex[k] || (v.score || 0) > (S.ex[k].score || 0)) S.ex[k] = v;
  if (o.start) S.start = o.start; save();
}
function syncView() {
  const a = app(); a.innerHTML = ''; const w = el('<div class="wrap"></div>'); a.appendChild(w); w.appendChild(topbar('Move progress'));
  w.appendChild(el(`<div class="card" style="margin-bottom:12px"><h3 style="margin-top:0">${icon('sync')} Carry progress to another device</h3><p class="mute small">Nothing is locked, so a new device already has every lesson, flashcard and paper. This code only carries your ticks, scores, flashcard boxes, miss pile and written exam answers.</p>
    <ol class="small"><li>Here: tap <b>Make code</b>, then <b>Copy</b> or <b>Share</b> (e.g. to your own WhatsApp/Telegram).</li><li>Other device: open the same HTML file, come here, paste, tap <b>Load</b>. Both sides are merged, nothing is lost.</li></ol>
    <div class="row"><button class="btn pri mk">Make code</button><button class="btn cp" disabled>Copy</button><button class="btn shr" disabled>Share</button><button class="btn dl">Download file</button></div><textarea class="out" readonly style="margin-top:10px;min-height:70px;font-size:12px" placeholder="Your code appears here"></textarea></div>`));
  w.appendChild(el(`<div class="card" style="margin-bottom:12px"><h3 style="margin-top:0">Load a code</h3><textarea class="in" style="min-height:70px;font-size:12px" placeholder="Paste a code that starts with SPM1"></textarea><div class="row" style="margin-top:8px"><button class="btn pri ld">Load and merge</button><label class="btn">Load file<input type="file" accept=".json,.txt" style="display:none"></label></div></div>`));
  w.appendChild(el(`<div class="card"><h3 style="margin-top:0">Plan</h3><label class="small mute">Day 1 of the 4-day plan</label><input type="date" class="sd" value="${esc(S.start)}" style="max-width:220px;margin:6px 0 12px;display:block"><button class="btn ghost sm rst" style="color:var(--bad)">Reset all progress on this device</button></div>`));
  let code = '';
  $('.mk', w).onclick = async () => { code = await packState(); $('.out', w).value = code; $('.cp', w).disabled = false; $('.shr', w).disabled = !navigator.share; };
  $('.cp', w).onclick = async () => { try { await navigator.clipboard.writeText(code); toast('Copied'); } catch (e) { $('.out', w).select(); document.execCommand('copy'); toast('Copied'); } };
  $('.shr', w).onclick = () => navigator.share({ text: code }).catch(() => { });
  $('.dl', w).onclick = async () => { const c = await packState(); const u = URL.createObjectURL(new Blob([c], { type: 'text/plain' })); const x = document.createElement('a'); x.href = u; x.download = 'scse2133-progress.txt'; x.click(); };
  const load = async txt => { try { mergeState(await unpackState(txt)); toast('Progress merged'); go(home); } catch (e) { toast('That code did not work: ' + e.message); } };
  $('.ld', w).onclick = () => load($('.in', w).value);
  $('input[type=file]', w).onchange = e => { const f = e.target.files[0]; if (f) f.text().then(load); };
  $('.sd', w).onchange = e => { if (e.target.value) { S.start = e.target.value; save(); toast('Plan dates updated'); } };
  $('.rst', w).onclick = () => { if (confirm('Erase all progress on this device?')) { S = defState(); save(); go(home); } };
}

window.addEventListener('DOMContentLoaded', () => go(home));
