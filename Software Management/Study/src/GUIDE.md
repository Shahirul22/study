# SCSE2133 study app: content guide

One offline HTML file, built from `src/` with `node Study/src/build.js`. Content lives in `src/content/cN.js` (one per chapter) and `src/content/exam.js`. The engine (`engine.js`) and the built-in interactive diagrams (`viz.js`) are written separately. Do not edit them from a content file.

## Who this is for (read this first)

- A part-time student with a full-time job. Has **not read the slides**. Studies alone from this app on phone and laptop.
- Walls of text make them put the phone down and doomscroll. The last app still felt like "text cards". This one is a **feed of reels**: one idea per full screen, mostly visual or tappable, and a check every 2–3 reels.
- They got angry when a card said "the picture shows…" with no picture, or pointed to "(b)" that did not exist. **Everything a reel mentions must be on that reel.** Never write "see above", "as shown earlier", "bite 3", "the slide", "the notes", "the diagram" (unless it is a `viz` reel showing it), "(b)" or a case name not explained on the same reel.
- They asked whether an example came from the slides or was invented. Every teaching reel carries `src`: `'Ch1 s39'` style for slide content, `'added'` for anything not in the slides (invented examples, outside facts). Checks don't need `src`.
- Exam = recall + apply to scenarios (format below). Teach the slide content faithfully. Plain-English explanations and invented examples are welcome, but mark them `added`.

## Exam format (past midterm, Nov 2025, 100 marks)
- **A. 10 True/False, give a reason (2 marks each).** False statements hinge on one wrong word: "only", "every", "undocumented", "not". Train spotting it.
- **B. Structured (30):** scenario → classify tables. e.g. which control (Time/Cost/Scope/Risk/Quality/Communication); Scrum vs Kanban vs Scrumban vs DSDM; which DSDM product + which phase; name the challenge factors in a scenario; explain the DSDM philosophy in practice.
- **C. Problem solving (50):** write collaboration-based user stories + acceptance criteria + task/sub-task breakdown linked to ACs; pick DSDM Foundations products to fix listed problems; explain how DSDM roles prevent problems.

Source slide text: `src/slides/*.md` (one per deck, slides numbered). Image-only content transcribed in `src/slides/image-notes.md`. Past paper and suggested answers: `src/slides/past-paper-2025*.txt`.

## File format

```js
CH.push({
  id: 'c1', n: 1,
  title: 'Introduction to Software Project Management',
  tagline: 'What SPM is, why projects fail, and how managers keep control',   // ≤ 12 words
  lessons: [
    { id: 'c1a', title: 'What SPM is', mins: 6, day: 1,
      reels: [ /* 8–14 reel objects, see below */ ] },
  ],
  flash: [ { l: 'c1a', f: 'Front prompt', b: 'Short back (HTML ok)' } ],   // 6–12 per lesson
  cram: [ { h: 'Six controls', items: ['Time: schedule', 'Cost: budget', '…'] } ],  // night-before sheet, 5–10 blocks
});
```

Plain JS, no imports. Use single or double quotes, or backticks. Escape `<` `>` `&` inside HTML strings. Fields marked HTML accept only `<b> <i> <code> <br> <span class="hl">` (highlight). Everything else is plain text.

## Text budget (the most important rule)
- A teaching reel shows **≤ 45 words before any tap**. Detail goes behind taps (`tiles` back sides, `steps` details, `viz` hotspots).
- No paragraphs. Short fragments, verbs first. Bold (`<b>`) the one key term.
- At most **one `note` reel per lesson**. Prefer `tiles`, `versus`, `steps`, `viz`, `story`, `tree`, `mn`.
- Sequence: `hook` → 2–3 teaching reels → check → 2–3 teaching → check … → end with a `recall` reel.
- Every list the exam can ask (e.g. "the 9 challenge categories", "6 controls", "INVEST", "4 values") gets a memory hook (`mn` field or `mn` reel) and a `recall` check.

## Colours (semantic, used app-wide)
`biz` orange = business, `sol` green = solution/technical, `mgt` blue = management, `pro` grey = process (DSDM's own colour scheme, so keep these meanings). Extra categorical: `red`, `violet`, `teal`, `amber`, `pink`. Use the same colour for the same concept everywhere in a chapter.

## Icons (`icon:` field)
clock, coin, target, shield, check, chat, alert, users, user, doc, flag, play, clipboard, hammer, chart, board, loop, bolt, eye, scale, lock, link, layers, calendar, star, bug, gear, globe, map, rocket, book, heart, box, search, trend, wrench, tools, x, plus, question, brain, crown, compass, puzzle, sprout, megaphone, timer

## Teaching reels
| type | fields | renders as |
|---|---|---|
| `hook` | `big` (≤ 10 words), `sub` (≤ 20 words), `icon` | Big poster opener |
| `tiles` | `h`, `sub?`, `items:[{k, icon?, c?, d, ex?}]` (2–9), `mn?`, `src` | Grid of tappable tiles; front shows `k`+icon, back shows `d` (≤ 25 words) and `ex` (example, ≤ 20 words) |
| `versus` | `h`, `a:{k, c, icon, pts:[…]}`, `b:{…}`, `line` (the one-sentence difference), `src` | Two columns face-off |
| `steps` | `h`, `items:[{k, d}]`, `src` | Numbered path; tap a step to open `d` |
| `viz` | `id` (catalog below), `h?`, `cap?` (≤ 25 words), `src` | Built-in interactive diagram |
| `quote` | `q` (definition text from slide), `gist` (plain English, ≤ 20 words), `src` | Big quotation + gist |
| `compare` | `h`, `cols:['Aspect','A','B'(,'C')]`, `rows:[['Aspect','a','b'],…]`, `src` | One aspect at a time, swipe through; "show table" toggle |
| `mn` | `h`, `word` (e.g. 'INVEST'), `parts:[['I','Independent','can stand alone'],…]`, `src` | Letter blocks that expand |
| `story` | `id?` (e.g. 'US-002-02'), `role`, `want`, `so`, `ac?:[…]`, `verdict?:'good'/'bad'`, `why?`, `src` | Index-card user story with AC list |
| `bdd` | `given`, `when`, `then`, `title?`, `src` | Given/When/Then card |
| `tree` | `h`, `root:{k, c?, kids:[{k, c?, kids:[…]}]}`, `src` | Collapsible hierarchy (e.g. Epic → Story → Task → Sub-task) |
| `case` | `h`, `beats:[{k, d, c?}]`, `moral`, `src` | Timeline of a real case (FBI Sentinel, Healthcare.gov) |
| `note` | `h`, `b` (HTML, ≤ 60 words), `src` | Plain card. Max one per lesson |

`mn` field on `tiles`: one-line memory hook shown under the grid, e.g. `'<b>T</b>ime <b>C</b>ost <b>S</b>cope <b>R</b>isk <b>Q</b>uality <b>C</b>omms: "The Cat Sat, Ran, Quit, Came back"'`. Invented hooks are fine (no `src` needed for the hook).

## Checks (interleaved retrieval)
| type | fields | notes |
|---|---|---|
| `tf` | `s` (statement), `a` (true/false), `trap?` (the exact word(s) in `s` that make it false), `why` (model 2-mark reason, ≤ 35 words) | Exam Section A style. Write about half false, with a single wrong word |
| `mcq` | `sc?` (scenario, ≤ 50 words), `q`, `o:[…]` (3–4), `a` (index), `why` | Distractors from neighbouring concepts. Options shuffled at runtime |
| `sort` | `q`, `bins:[…]` (2–6), `items:[['text', binIndex],…]` (4–8), `why?` | Tap an item, tap a bin. Exam Section B classification style. Scenario-sized items are good |
| `order` | `q`, `items:[…]` in correct order (3–6) | Only real sequences |
| `match` | `q`, `pairs:[['left','right'],…]` (3–5, rights distinct) | |
| `cloze` | `q?`, `s` with blanks as `[[answer]]`, `extra:[…]` distractor chips | Tap chips to fill |
| `recall` | `q`, `a:[…]` (items), `hint?` | Free recall: student says/types the list, reveals, ticks what they got. Use for every examinable list |

Checks are plain text (escaped). Keep `why` short and specific: name the concept and the slide fact.

## Built-in diagram catalog (`viz` ids)
The diagram already shows the facts listed. Don't repeat them in `cap`; use `cap` to say what to tap or notice.

| id | shows (from slides) |
|---|---|
| `spm-cycle` | SPM life cycle staircase: Initiation, Planning, Execution, Closure. Tap a phase: objective + key activities (Ch1 s13–20) |
| `constraints` | Scope, Time, Cost, Quality as a balanced square; tap a corner: meaning + risk if neglected (Ch1 s11–12) |
| `evm` | Sliders for PV, EV, AC; live SV = EV − PV, CV = EV − AC with ahead/behind and under/over budget (Ch1 s48) |
| `manifesto` | 4 Agile values as seesaws "X over Y"; tap for meaning (Ch2 s8–12) |
| `planning-onion` | 5 nested planning levels, Vision → Roadmap → Release → Sprint → Daily; tap for contents (Ch2 s49–51) |
| `burndown` | Burndown chart, ideal line vs actual; toggle on-track / behind / ahead (Ch2 s37) |
| `kanban` | To Do / In Progress / Done board with a WIP limit; tap cards to pull; shows the bottleneck when WIP is hit (Ch2 s38, s60; Ch3 s7) |
| `story-ladder` | Initiative → Epic → Story → Task → Sub-task, online shopping example (Add. notes s4) |
| `moscow` | MoSCoW stack: Must, Should, Could, Won't (now) (Ch2 s35) |
| `dsdm-house` | DSDM composition: Philosophy roof, Principles, 4 pillars Process/People/Products/Practices, Common sense & pragmatism base (Ch3 s3–4, s11) |
| `dsdm-roles` | DSDM roles diagram, coloured by view, filter by category; tap a role for its slide description (Ch3 s5; Ch5 s4–9) |
| `dsdm-lifecycle` | DSDM process: Pre-Project, Feasibility, Foundations, Evolutionary Development, Deployment (Assemble/Review/Deploy), Post-Project; tap a phase: purpose, PM involvement, planning, products (Ch4 s3–23) |
| `lifecycle-configs` | The 3 lifecycle configurations (Ch4 s6) |
| `dsdm-products` | Products map by phase and Business/Solution/Management band, G = governance; tap a product for its overview (Ch5 s10–24) |
| `timebox-nest` | Timebox → Project Increment → Project nesting, what each level lets you measure (Ch5 s29) |
| `change-levels` | Breadth (project level, Business Visionary, formal) vs depth (team level, informal) change (Ch5 s31) |
| `mbe` | Management by exception: slider of what is at risk (Could / Should / Must / quality) → team decides or escalate (Ch5 s32) |
| `quality-path` | 6 quality steps placed on the DSDM lifecycle (Ch5 s35–36) |

## Size per chapter
4–7 lessons of 5–8 min, 8–14 reels each, ≥ 40% of reels are checks. Cover **everything examinable** in the chapter's slides: every list, definition, comparison, example, case. Include at least 4 `tf` per lesson that mimic exam Section A, and scenario `sort`/`mcq` items that mimic Section B.

## Verify after writing
```
node --check Study/src/content/cN.js
node Study/src/check.js cN
```
`check.js` validates field shapes, text budgets and dangling-reference phrases. Fix everything it reports.

## Exam lab (`src/content/exam.js` only)

```js
EXAM.papers.push({
  id: 'p2025', title: 'Past midterm, Nov 2025', scope: 'Ch1–Ch4', mins: 120,
  note: 'Model answers are a suggested scheme, not the official one.',
  sections: [
    { id: 'A', title: 'True/False with reason', marks: 20, intro: 'State TRUE/FALSE and give a reason. 2 marks each.',
      qs: [ { t: 'tfr', n: '1', m: 2, s: 'statement', a: false, trap: 'only', why: 'model reason' } ] },
    { id: 'B', title: 'Structured', marks: 30, qs: [
      { t: 'classify', n: '1(a)', m: 8, stem: 'Identify the type of control.', opts: ['Time','Cost','Scope','Risk','Quality','Communication'],
        rows: [ { s: 'scenario text', a: 'Time', why: 'reason' } ] },
      { t: 'classify2', n: '3(a)', m: 10, stem: 'Identify the product and phase.', cols: ['DSDM product','Phase'],
        opts: [ ['Business Case','…'], ['Pre-Project','…'] ], rows: [ { s: 'scenario', a: ['Business Case','Feasibility'], why: '' } ] },
      { t: 'write', n: '1(b)', m: 2, stem: 'HTML: question, with any case text in full', model: 'HTML model answer', pts: ['marking point = 1 mark', '…'] } ] },
  ],
});
EXAM.gym.push({ id: 'g1', title: 'User story workshop', mins: 15, reels: [ /* any reel/check type, plus brief and write */ ] });
```

Extra reel types allowed only in `exam.js`:
- `brief`: `h`, `b` (HTML, ≤ 160 words): a case-study text. Restate every fact the questions need.
- `write`: `q` (HTML), `model` (HTML model answer), `pts:[…]` (marking points). Student writes, reveals the model, ticks the points they hit.

Every question must contain its full scenario. A `write` question about a case repeats the case facts it relies on, or comes directly after the `brief` in the same gym.
Verify: `node --check Study/src/content/exam.js && node Study/src/check.js exam`.
