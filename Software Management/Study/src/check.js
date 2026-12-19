// Validate content files. Usage: node Study/src/check.js c1 [c2 ...]  (or "all")
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'content');
let names = process.argv.slice(2);
if (!names.length || names[0] === 'all') names = fs.readdirSync(dir).filter(f => /^(c\d[a-z]?|exam)\.js$/.test(f)).map(f => f.slice(0, -3));

const VIZ = ['spm-cycle','constraints','evm','manifesto','planning-onion','burndown','kanban','story-ladder','moscow','dsdm-house','dsdm-roles','dsdm-lifecycle','lifecycle-configs','dsdm-products','timebox-nest','change-levels','mbe','quality-path'];
const ICONS = 'clock coin target shield check chat alert users user doc flag play clipboard hammer chart board loop bolt eye scale lock link layers calendar star bug gear globe map rocket book heart box search trend wrench tools x plus question brain crown compass puzzle sprout megaphone timer'.split(' ');
const COLORS = ['biz','sol','mgt','pro','red','violet','teal','amber','pink'];
const TEACH = ['hook','tiles','versus','steps','viz','quote','compare','mn','story','bdd','tree','case','note'];
const CHECK = ['tf','mcq','sort','order','match','cloze','recall'];
const DANGLING = [/\bsee (above|below|earlier|previous)/i, /\bas (shown|mentioned|discussed) (above|earlier|before|previously)/i, /\bbite \d/i, /\b(the|your) (slides?|notes|lecture notes)\b(?! (say|list|define|call|give|use|state))/i, /\bthe (picture|image|figure) (shows|states|above)/i, /\bprevious (reel|card|lesson)\b/i, /\breel \d/i, /\(b\)|\(ii\)/];

const strip = s => String(s || '').replace(/<[^>]+>/g, ' ');
const words = s => strip(s).split(/\s+/).filter(Boolean).length;
let errors = 0, warns = 0;
const err = (where, m) => { errors++; console.log('  ERROR ' + where + ': ' + m); };
const warn = (where, m) => { warns++; console.log('  warn  ' + where + ': ' + m); };

function visibleText(r) {
  switch (r.t) {
    case 'hook': return [r.big, r.sub].join(' ');
    case 'tiles': return [r.h, r.sub, r.mn, ...(r.items || []).map(i => i.k)].join(' ');
    case 'versus': return [r.h, r.line, r.a && r.a.k, ...(r.a && r.a.pts || []), r.b && r.b.k, ...(r.b && r.b.pts || [])].join(' ');
    case 'steps': return [r.h, ...(r.items || []).map(i => i.k)].join(' ');
    case 'viz': return [r.h, r.cap].join(' ');
    case 'quote': return [r.q, r.gist].join(' ');
    case 'compare': return [r.h, ...((r.rows || [])[0] || [])].join(' ');
    case 'mn': return [r.h, r.word, ...(r.parts || []).map(p => p[1])].join(' ');
    case 'story': return [r.role, r.want, r.so, ...(r.ac || [])].join(' ');
    case 'bdd': return [r.title, r.given, r.when, r.then].join(' ');
    case 'tree': return r.h || '';
    case 'case': return [r.h, r.moral, ...(r.beats || []).map(b => b.k)].join(' ');
    case 'note': return [r.h, r.b].join(' ');
  }
  return '';
}
function allText(o) { return JSON.stringify(o); }

for (const n of names) {
  if (n === 'exam') { checkExam(); continue; }
  global.CH = [];
  const file = path.join(dir, n + '.js');
  try { require(file); } catch (e) { console.log(n + ': LOAD FAILED ' + e.message); errors++; continue; }
  const ch = CH[0];
  console.log(`\n== ${n}: ${ch && ch.title}`);
  if (!ch || !ch.id || !ch.title || !Array.isArray(ch.lessons)) { err(n, 'missing id/title/lessons'); continue; }
  const lids = new Set();
  let nReels = 0, nChecks = 0, nTf = 0;
  for (const L of ch.lessons) {
    const w = L.id || '?';
    if (!L.id || !L.title || !L.mins || !L.day) err(w, 'lesson needs id, title, mins, day');
    if (lids.has(L.id)) err(w, 'duplicate lesson id'); lids.add(L.id);
    if (!Array.isArray(L.reels) || !L.reels.length) { err(w, 'no reels'); continue; }
    let notes = 0, checks = 0, run = 0, tf = 0;
    L.reels.forEach((r, i) => {
      const at = `${w}#${i + 1}(${r.t})`;
      nReels++;
      if (TEACH.includes(r.t)) {
        run++;
        if (run > 4) warn(at, 'more than 4 teaching reels in a row; add a check');
        if (r.t !== 'hook' && !r.src) err(at, 'teaching reel needs src (e.g. "Ch1 s39" or "added")');
        const wc = words(visibleText(r));
        if (wc > 60) err(at, `~${wc} visible words (budget 45)`); else if (wc > 48) warn(at, `~${wc} visible words (budget 45)`);
        if (r.t === 'note') { notes++; if (words(r.b) > 70) err(at, 'note body over 60 words'); }
        if (r.t === 'viz' && !VIZ.includes(r.id)) err(at, 'unknown viz id ' + r.id);
        if (r.t === 'tiles') {
          if (!Array.isArray(r.items) || r.items.length < 2) err(at, 'tiles need 2+ items');
          (r.items || []).forEach((it, j) => {
            if (!it.k || !it.d) err(at, `tile ${j + 1} needs k and d`);
            if (words(it.d) > 32) warn(at, `tile "${it.k}" back is ${words(it.d)} words`);
            if (it.icon && !ICONS.includes(it.icon)) err(at, 'unknown icon ' + it.icon);
            if (it.c && !COLORS.includes(it.c)) err(at, 'unknown colour ' + it.c);
          });
        }
        if (r.t === 'versus' && (!r.a || !r.b || !r.line)) err(at, 'versus needs a, b, line');
        if (r.t === 'compare' && (!r.cols || !r.rows || r.rows.some(x => x.length !== r.cols.length))) err(at, 'compare rows must match cols length');
        if (r.t === 'mn' && (!r.word || !r.parts)) err(at, 'mn needs word and parts');
        if (r.t === 'story' && (!r.role || !r.want)) err(at, 'story needs role and want');
        if (r.t === 'tree' && !(r.root && r.root.k)) err(at, 'tree needs root.k');
        if (r.t === 'case' && !(r.beats && r.beats.length)) err(at, 'case needs beats');
        if (r.icon && !ICONS.includes(r.icon)) err(at, 'unknown icon ' + r.icon);
      } else if (CHECK.includes(r.t)) {
        run = 0; checks++; nChecks++;
        if (r.t === 'tf') { tf++; nTf++; if (typeof r.a !== 'boolean' || !r.s || !r.why) err(at, 'tf needs s, a (boolean), why');
          if (r.a === false && r.trap && !r.s.includes(r.trap)) err(at, `trap "${r.trap}" not found in statement`);
          if (r.a === false && !r.trap) warn(at, 'false tf without trap word'); }
        if (r.t === 'mcq') { if (!Array.isArray(r.o) || !(r.a >= 0 && r.a < r.o.length) || !r.why) err(at, 'mcq needs o, valid a, why'); }
        if (r.t === 'sort') { if (!r.bins || !r.items || r.items.some(x => !(x[1] >= 0 && x[1] < r.bins.length))) err(at, 'sort item bin index out of range'); }
        if (r.t === 'order' && (!r.items || r.items.length < 3)) err(at, 'order needs 3+ items');
        if (r.t === 'match') { if (!r.pairs || new Set(r.pairs.map(p => p[1])).size !== r.pairs.length) err(at, 'match rights must be distinct'); }
        if (r.t === 'cloze') { if (!/\[\[.+?\]\]/.test(r.s || '')) err(at, 'cloze needs [[blanks]]'); }
        if (r.t === 'recall') { if (!r.q || !Array.isArray(r.a) || r.a.length < 2) err(at, 'recall needs q and a[]'); }
      } else err(at, 'unknown reel type ' + r.t);
      const txt = allText(r);
      for (const re of DANGLING) { const m = txt.match(re); if (m) err(at, `dangling reference "${m[0]}"`); }
      if (/—/.test(txt)) warn(at, 'em dash; prefer a full stop or comma');
    });
    if (notes > 1) err(w, `${notes} note reels (max 1)`);
    if (checks / L.reels.length < 0.35) warn(w, `only ${checks}/${L.reels.length} reels are checks (aim ≥ 40%)`);
    if (tf < 3) warn(w, `only ${tf} tf checks (aim ≥ 4)`);
    if (L.reels[L.reels.length - 1].t !== 'recall') warn(w, 'lesson should end with a recall reel');
  }
  (ch.flash || []).forEach((f, i) => { if (!lids.has(f.l) || !f.f || !f.b) err('flash#' + (i + 1), 'needs l (valid lesson id), f, b');
    for (const re of DANGLING) { const m = allText(f).match(re); if (m) err('flash#' + (i + 1), `dangling reference "${m[0]}"`); } });
  (ch.cram || []).forEach((c, i) => { if (!c.h || !Array.isArray(c.items)) err('cram#' + (i + 1), 'needs h and items[]'); });
  console.log(`  ${ch.lessons.length} lessons, ${nReels} reels (${nChecks} checks, ${nTf} tf), ${(ch.flash || []).length} flash, ${(ch.cram || []).length} cram blocks`);
}
function checkExam() {
  global.EXAM = { papers: [], gym: [] };
  try { require(path.join(dir, 'exam.js')); } catch (e) { console.log('exam: LOAD FAILED ' + e.message); errors++; return; }
  if (fs.existsSync(path.join(dir, 'practice.js'))) { try { require(path.join(dir, 'practice.js')); } catch (e) { console.log('practice: LOAD FAILED ' + e.message); errors++; return; } }
  console.log('\n== exam');
  for (const p of EXAM.papers) {
    let total = 0;
    for (const s of p.sections) for (const q of s.qs) {
      const at = `${p.id}/${s.id}/${q.n}(${q.t})`; total += q.m || 0;
      if (!q.m) err(at, 'needs m (marks)');
      if (q.t === 'tfr') { if (typeof q.a !== 'boolean' || !q.s || !q.why) err(at, 'tfr needs s, a, why'); if (q.a === false && q.trap && !q.s.includes(q.trap)) err(at, 'trap not in statement'); }
      else if (q.t === 'classify') { if (!q.opts || !q.rows || q.rows.some(r => !q.opts.includes(r.a))) err(at, 'every row.a must be in opts'); }
      else if (q.t === 'classify2') { if (!q.cols || !q.opts || !q.rows || q.rows.some(r => !q.opts[0].includes(r.a[0]) || !q.opts[1].includes(r.a[1]))) err(at, 'row.a values must be in opts'); }
      else if (q.t === 'write') { if (!q.stem || !q.model || !Array.isArray(q.pts)) err(at, 'write needs stem, model, pts'); }
      else err(at, 'unknown paper question type');
      for (const re of DANGLING) { const m = allText(q).match(re); if (m) err(at, `dangling reference "${m[0]}"`); }
    }
    console.log(`  paper ${p.id}: ${total} marks`);
  }
  for (const g of EXAM.gym) {
    (g.reels || []).forEach((r, i) => { const at = `${g.id}#${i + 1}(${r.t})`;
      if (r.t === 'brief') { if (!r.b) err(at, 'brief needs b'); if (words(r.b) > 175) warn(at, 'brief over 160 words'); }
      else if (r.t === 'write') { if (!r.q || !r.model || !Array.isArray(r.pts)) err(at, 'write needs q, model, pts'); }
      else if (![...TEACH, ...CHECK].includes(r.t)) err(at, 'unknown reel type');
      if (r.t === 'mcq' && !(r.a >= 0 && r.a < (r.o || []).length)) err(at, 'mcq a out of range');
      if (r.t === 'sort' && r.items && r.items.some(x => !(x[1] >= 0 && x[1] < r.bins.length))) err(at, 'sort bin out of range');
      for (const re of DANGLING) { const m = allText(r).match(re); if (m) err(at, `dangling reference "${m[0]}"`); } });
    console.log(`  gym ${g.id}: ${(g.reels || []).length} reels`);
  }
}
console.log(`\n${errors} errors, ${warns} warnings`);
process.exit(errors ? 1 : 0);
