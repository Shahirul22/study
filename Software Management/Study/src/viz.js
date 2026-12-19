/* Built-in interactive diagrams. Each VIZ[id](container) renders into the container. */
const VIZ = {};
(function () {
  const h = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
  const E = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const COL = { biz: '#e8862a', sol: '#2f9e4f', mgt: '#2d74d2', pro: '#76808d', red: '#d6453d', violet: '#7c5cd6', teal: '#16968f', amber: '#c9930c', pink: '#d4407f' };
  function panel(box, c, title, lines, extra) {
    let p = box.querySelector('.panel'); if (!p) { p = document.createElement('div'); box.appendChild(p); }
    p.className = 'panel c-' + c;
    p.innerHTML = `<h4>${title}</h4>${extra || ''}${lines && lines.length ? `<ul>${lines.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}`;
  }
  function sections(obj) { return Object.entries(obj).filter(([, v]) => v && v.length).map(([k, v]) => `<div class="lbl">${k}</div><ul>${v.map(x => `<li>${x}</li>`).join('')}</ul>`).join(''); }

  /* ---- Ch1 ---- */
  VIZ['spm-cycle'] = box => {
    const P = [
      ['Initiation', 'violet', 'Define the project at a high level and secure approval to begin.', ['Assess business needs: what problem does the software solve?', 'Feasibility study: technically and financially viable?', 'Identify stakeholders', 'Develop the <b>project charter</b> (objectives, scope, high-level plan)'], ['Develop a business case', 'Identify scope', 'Identify project stakeholders']],
      ['Planning', 'mgt', 'Create a roadmap for how the project will be executed, monitored and closed.', ['Define scope in detail: included and excluded', 'Set clear, measurable objectives', 'Estimate resources and budget', 'Schedule activities: Gantt charts, milestones or sprints', 'Plan for risks: obstacles and backup strategies', 'Communication plan: how progress is reported, to whom'], ['Create a workflow document', 'Gather resources', 'Estimate budget']],
      ['Execution', 'sol', 'Actually carry out the work defined in the plan.', ['Develop software: coding, designing, building features', 'Conduct testing: unit, integration, QA cycles', 'Manage quality: standards and client expectations', 'Track progress: status updates, meetings, monitoring'], ['Brief team members', 'Monitor quality of work', 'Manage budget']],
      ['Closure', 'biz', 'Formally close the project and evaluate its success.', ['Final testing and approval: stakeholders accept deliverables', 'Release product: deploy or hand over', 'Team release and handoff: return resources, pass to maintenance', 'Postmortem review: lessons learned, success metrics'], ['Analyze project and team results', 'Document project closure', 'Account used and unused budget']],
    ];
    const st = h(`<div class="stair"></div>`);
    P.forEach((p, i) => { const b = h(`<button class="tap" style="background:${COL[p[1]]};margin-left:${i * 9}%">${i + 1}. ${p[0]}</button>`);
      b.onclick = () => panel(box, p[1], p[0], null, `<div><b>Objective:</b> ${p[2]}</div>${sections({ 'Key activities': p[3], 'In the life-cycle diagram': p[4] })}`); st.appendChild(b); });
    box.appendChild(st); st.firstChild.click();
  };
  VIZ['constraints'] = box => {
    const C = { Scope: ['violet', 'What is included: the total set of deliverables.', 'Uncontrolled additions = <b>scope creep</b>, which pulls time and cost with it.'],
      Time: ['mgt', 'The project schedule and deadlines.', 'Delays can increase costs and reduce stakeholder satisfaction.'],
      Cost: ['amber', 'Budgeting, resource allocation and financial control.', 'Overspending can derail the project or reduce profit margins.'],
      Quality: ['sol', 'How well the software meets requirements and user expectations.', 'Rushing or underfunding a project may reduce quality.'] };
    const pos = { Scope: [150, 30], Time: [270, 130], Cost: [150, 230], Quality: [30, 130] };
    const svg = h(`<svg class="d" viewBox="0 0 300 260"><polygon points="150,30 270,130 150,230 30,130" fill="none" stroke="#c9c5bb" stroke-width="3" stroke-dasharray="6 5"/>
      <text x="150" y="126" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">SPM</text><text x="150" y="145" text-anchor="middle" font-size="11" fill="#888">keeps all four in balance</text></svg>`);
    Object.entries(pos).forEach(([k, [x, y]]) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'tap');
      g.innerHTML = `<circle cx="${x}" cy="${y}" r="27" fill="${COL[C[k][0]]}"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${k}</text>`;
      g.onclick = () => panel(box, C[k][0], k, [C[k][1], C[k][2]]); svg.appendChild(g); });
    box.appendChild(svg); panel(box, 'pro', 'Tap a corner', ['Pull on one corner and the others move. That trade-off is why projects need management.']);
  };
  VIZ['evm'] = box => {
    const v = { PV: 50000, EV: 40000, AC: 45000 };
    const d = h(`<div><div class="seg"><button data-s="0">Behind &amp; over</button><button data-s="1">On track</button><button data-s="2">Ahead &amp; under</button></div>
      ${['PV', 'EV', 'AC'].map(k => `<div class="slider"><label><span>${{ PV: 'Planned Value (PV): work planned so far', EV: 'Earned Value (EV): work actually done', AC: 'Actual Cost (AC): money spent so far' }[k]}</span><b class="v${k}"></b></label><input type="range" min="0" max="100000" step="1000" data-k="${k}"></div>`).join('')}
      <div class="evmout"><div class="sv"></div><div class="cv"></div></div><p class="small mute" style="margin-top:8px">Positive variance = on track. Negative = corrective action needed.</p></div>`);
    const fmt = n => (n < 0 ? '−' : '') + 'RM ' + Math.abs(n).toLocaleString();
    const draw = () => { ['PV', 'EV', 'AC'].forEach(k => { d.querySelector('.v' + k).textContent = fmt(v[k]); d.querySelector(`[data-k=${k}]`).value = v[k]; });
      const sv = v.EV - v.PV, cv = v.EV - v.AC;
      d.querySelector('.sv').className = 'sv ' + (sv >= 0 ? 'pos' : 'neg'); d.querySelector('.sv').innerHTML = `<span class="small">SV = EV − PV</span><b>${fmt(sv)}</b><span class="small">${sv > 0 ? 'Ahead of schedule' : sv < 0 ? 'Behind schedule' : 'Exactly on schedule'}</span>`;
      d.querySelector('.cv').className = 'cv ' + (cv >= 0 ? 'pos' : 'neg'); d.querySelector('.cv').innerHTML = `<span class="small">CV = EV − AC</span><b>${fmt(cv)}</b><span class="small">${cv > 0 ? 'Under budget' : cv < 0 ? 'Over budget' : 'Exactly on budget'}</span>`; };
    d.querySelectorAll('input').forEach(i => i.oninput = () => { v[i.dataset.k] = +i.value; draw(); });
    const pre = [[50000, 40000, 45000], [50000, 50000, 50000], [50000, 60000, 52000]];
    d.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { [v.PV, v.EV, v.AC] = pre[b.dataset.s]; d.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    box.appendChild(d); draw();
  };

  /* ---- Ch2 ---- */
  VIZ['manifesto'] = box => {
    const V = [['Individuals and interactions', 'processes and tools', 'People drive success, not tools alone. Communication and teamwork create better outcomes.'],
      ['Working software', 'comprehensive documentation', 'Documentation is helpful but secondary. Functional results prove real progress.'],
      ['Customer collaboration', 'contract negotiation', 'Involve customers in development. Requirements evolve with feedback.'],
      ['Responding to change', 'following a plan', 'Plans adapt to new insights. Flexibility creates better outcomes.']];
    box.appendChild(h(`<p class="small mute" style="margin:0 0 8px">Left side outweighs the right. The right still has value, just less.</p>`));
    V.forEach((x, i) => { const b = h(`<button class="tap" style="width:100%;display:block;margin-bottom:8px"><svg class="d" viewBox="0 0 320 78">
      <polygon points="160,62 150,76 170,76" fill="#888"/><g transform="rotate(-7 160 60)"><rect x="20" y="58" width="280" height="5" rx="2" fill="#888"/>
      <rect x="20" y="16" width="135" height="40" rx="9" fill="${COL.violet}"/><text x="87" y="41" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${E(x[0])}</text>
      <rect x="185" y="28" width="115" height="28" rx="8" fill="#ddd9cf"/><text x="242" y="46" text-anchor="middle" font-size="10" fill="#555">${E(x[1])}</text></g>
      <text x="160" y="12" text-anchor="middle" font-size="10" font-weight="800" fill="#888">VALUE ${i + 1} · OVER</text></svg></button>`);
      b.onclick = () => panel(box, 'violet', `Value ${i + 1}: ${x[0]} over ${x[1]}`, [x[2]]); box.appendChild(b); });
  };
  VIZ['planning-onion'] = box => {
    const L = [['Product Vision', 'Long-term purpose and outcomes: the “why”.', 'What, Who, Why, When, Constraints, Assumptions'],
      ['Product Roadmap', 'High-level, time-phased themes and epics; evolves with stakeholder input.', 'Releases: Date, Theme/Feature set, Objective, Development approach'],
      ['Release Planning', 'What fits into the next release(s).', 'Iteration, Team capacity, Stories, Priority, Size, Estimates, Definition of Done'],
      ['Sprint Planning', '1–4 week iteration goal and selected stories.', 'Stories → Tasks, Definition of Done, Level of effort, Commitment'],
      ['Daily Planning', 'Re-plan each day to hit the sprint goal (Daily Scrum).', 'What did I do yesterday? What will I do today? What is blocking me?']];
    const cols = ['#5b45e0', '#7c4fe0', '#9a52d8', '#b84bc0', '#d4407f'];
    const svg = h(`<svg class="d" viewBox="0 0 300 230"></svg>`);
    L.forEach((l, i) => { const r = 110 - i * 21; const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'tap');
      g.innerHTML = `<circle cx="150" cy="${115 + i * 0}" r="${r}" fill="${cols[i]}" stroke="#fff" stroke-width="2"/><text x="150" y="${115 - r + 15}" text-anchor="middle" font-size="${i === 4 ? 11 : 11.5}" font-weight="800" fill="#fff">${l[0]}</text>`;
      if (i === 4) g.querySelector('text').setAttribute('y', 119);
      g.onclick = e => { e.stopPropagation(); panel(box, 'violet', `${i + 1}. ${l[0]}`, null, `<div>${l[1]}</div><div class="lbl">Contains</div><div>${l[2]}</div><div class="lbl">Horizon</div><div>${['Longest, least detail', 'Months, high level', 'Next release(s)', '1–4 weeks, detailed', 'Today, most detailed'][i]}</div>`); };
      svg.appendChild(g); });
    box.appendChild(svg); panel(box, 'violet', 'Outer = long horizon, little detail. Inner = short horizon, lots of detail.', ['Tap a ring.']);
  };
  VIZ['burndown'] = box => {
    const S = { 'On track': [50, 45, 40, 36, 30, 25, 20, 15, 10, 5, 0], 'Behind': [50, 48, 46, 45, 42, 40, 37, 34, 31, 29, 26], 'Ahead': [50, 42, 35, 28, 22, 16, 11, 6, 2, 0, 0] };
    const d = h(`<div><div class="seg">${Object.keys(S).map(k => `<button>${k}</button>`).join('')}</div><svg class="d" viewBox="0 0 320 200"></svg><div class="panel c-mgt"></div></div>`);
    const svg = d.querySelector('svg'), x = i => 40 + i * 26, y = v => 170 - v * 3;
    const msg = { 'On track': 'Actual hugs the ideal line: work remaining falls as planned.', 'Behind': 'Actual sits ABOVE the ideal line: more work left than planned. Slippage detected early, so take corrective action now.', 'Ahead': 'Actual sits BELOW the ideal line: work is finishing faster than planned.' };
    const draw = k => { d.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', b.textContent === k));
      svg.innerHTML = `<line x1="40" y1="170" x2="300" y2="170" stroke="#aaa"/><line x1="40" y1="20" x2="40" y2="170" stroke="#aaa"/>
        <text x="170" y="192" text-anchor="middle" font-size="11" fill="#888">Sprint days →</text><text x="14" y="95" font-size="11" fill="#888" transform="rotate(-90 14 95)" text-anchor="middle">Work remaining</text>
        <line x1="${x(0)}" y1="${y(50)}" x2="${x(10)}" y2="${y(0)}" stroke="#aaa" stroke-width="2" stroke-dasharray="6 5"/><text x="${x(7)}" y="${y(18)}" font-size="10" fill="#999">ideal</text>
        <polyline points="${S[k].map((v, i) => `${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="${k === 'Behind' ? COL.red : k === 'Ahead' ? COL.sol : COL.mgt}" stroke-width="3.5" stroke-linejoin="round"/>
        ${S[k].map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${k === 'Behind' ? COL.red : k === 'Ahead' ? COL.sol : COL.mgt}"/>`).join('')}`;
      d.querySelector('.panel').innerHTML = `<h4>${k}</h4>${msg[k]}`; };
    d.querySelectorAll('.seg button').forEach(b => b.onclick = () => draw(b.textContent)); box.appendChild(d); draw('Behind');
  };
  VIZ['kanban'] = box => {
    const start = () => ({ todo: ['Login page', 'Search bar', 'Cart', 'Payment', 'Wishlist'], doing: [], done: [] });
    let s = start(), wip = 2, limitOn = true;
    const d = h(`<div><div class="seg"><button class="on wl">WIP limit: 2</button><button class="rs">Reset</button></div><div class="kb"></div><div class="panel c-teal"><h4>Pull, don't push</h4>Tap a To Do card to pull it into In Progress. Tap an In Progress card to finish it.</div></div>`);
    const kb = d.querySelector('.kb');
    const draw = (shake) => { kb.innerHTML = '';
      [['todo', 'To Do'], ['doing', 'In Progress'], ['done', 'Done']].forEach(([k, t]) => {
        const full = k === 'doing' && limitOn && s.doing.length >= wip;
        const c = h(`<div class="colk ${full && shake ? 'full shake' : ''}"><b><span>${t}</span><span>${k === 'doing' && limitOn ? `${s.doing.length}/${wip}` : s[k].length}</span></b></div>`);
        s[k].forEach(n => { const b = h(`<button class="card2" style="--c:${k === 'done' ? COL.sol : k === 'doing' ? COL.mgt : COL.pro}">${n}</button>`);
          b.onclick = () => { if (k === 'todo') { if (limitOn && s.doing.length >= wip) { d.querySelector('.panel').innerHTML = `<h4>WIP limit reached</h4>Finish something before starting more. The limit exposes the bottleneck and keeps work flowing instead of piling up half-done.`; return draw(true); }
              s.todo = s.todo.filter(x => x !== n); s.doing.push(n); } else if (k === 'doing') { s.doing = s.doing.filter(x => x !== n); s.done.push(n); }
            d.querySelector('.panel').innerHTML = `<h4>${s.done.length === 5 ? 'All done' : 'Flowing'}</h4>${limitOn ? 'Work moves left to right in small batches.' : 'No limit: everything can sit “in progress” at once, and nothing gets finished. Bottlenecks hide.'}`; draw(); };
          c.appendChild(b); });
        kb.appendChild(c); }); };
    d.querySelector('.wl').onclick = e => { limitOn = !limitOn; e.target.textContent = limitOn ? 'WIP limit: 2' : 'WIP limit: off'; e.target.classList.toggle('on', limitOn); draw(); };
    d.querySelector('.rs').onclick = () => { s = start(); draw(); };
    box.appendChild(d); draw();
  };
  VIZ['story-ladder'] = box => {
    const lv = [['Initiative', 'violet', 'Build a seamless online shopping experience'], ['Epic', 'biz', 'User Account &amp; Authentication · Product Catalog &amp; Search'], ['Story', 'mgt', 'User can register an account · User can login securely · User can search products by keyword'], ['Task', 'sol', 'Design signup form · Build search bar UI · Implement search filtering']];
    const what = { Initiative: 'The big goal. Groups several epics.', Epic: 'A large body of work, too big for one sprint. Split into stories.', Story: 'One piece of user value, written from the user’s view. Fits in a sprint.', Task: 'The technical work to build a story (can be split further into sub-tasks in Jira).' };
    const g = h(`<div class="vgrid"></div>`);
    lv.forEach(([k, c, ex], i) => { const b = h(`<button class="vbox tap c-${c}" style="margin-left:${i * 7}%"><span style="font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:${COL[c]}">${i ? '↳ ' : ''}${k}</span><br>${ex}</button>`);
      b.onclick = () => { g.querySelectorAll('.vbox').forEach(x => x.classList.toggle('on', x === b)); panel(box, c, k, [what[k]]); }; g.appendChild(b); });
    box.appendChild(g); panel(box, 'violet', 'Initiative → Epic → Story → Task', ['Tap a level. Stories feed Scrum sprints or move across a Kanban board.']);
  };
  VIZ['moscow'] = box => {
    const M = [['Must have', 'red', 'Critical features. Without them the release is useless.', 100], ['Should have', 'biz', 'Important but not essential.', 82], ['Could have', 'amber', 'Nice to include if time and resources permit.', 64], ['Won’t have (now)', 'pro', 'Excluded from this release. Maybe later.', 46]];
    let cut = 0;
    const d = h(`<div><div class="vgrid st"></div><div class="row" style="margin-top:10px"><button class="btn sm cut">Time runs short: trim scope</button><button class="btn sm rs">Reset</button></div></div>`);
    const draw = () => { const st = d.querySelector('.st'); st.innerHTML = '';
      M.forEach((m, i) => { const gone = i === 3 || (cut >= 1 && i === 2) || (cut >= 2 && i === 1);
        const b = h(`<button class="vbox tap c-${m[1]}" style="width:${m[3]}%;margin:0 auto;text-align:center;font-size:15px;${gone ? 'opacity:.25;text-decoration:line-through' : ''}"><b style="color:${COL[m[1]]}">${m[0].charAt(0)}</b>${m[0].slice(1)}</button>`);
        b.onclick = () => panel(d, m[1], m[0], [m[2]]); st.appendChild(b); }); };
    d.querySelector('.cut').onclick = () => { cut = Math.min(cut + 1, 2); draw(); panel(d, cut === 1 ? 'amber' : 'biz', cut === 1 ? 'Could haves dropped first' : 'Then Should haves', ['Time and cost stay fixed; scope gives way from the bottom up. The Musts are protected.']); };
    d.querySelector('.rs').onclick = () => { cut = 0; draw(); };
    box.appendChild(d); draw(); panel(d, 'red', 'MoSCoW', ['Tap a level. Then press “trim scope”.']);
  };

  /* ---- Ch3 ---- */
  VIZ['dsdm-house'] = box => {
    const T = {
      Philosophy: ['mgt', ['“Best business value emerges when projects are aligned to clear business goals, deliver frequently and involve the collaboration of motivated and empowered people.”', 'Achieved through: clear roles &amp; responsibilities · collaboration &amp; communication · empowered, self-organising teams']],
      Principles: ['violet', ['A set of <b>8 principles</b> that bring the philosophy into practice: the bridge between belief and behaviour.']],
      Process: ['sol', ['The lifecycle, phases, timeboxing, iteration, governance flow.', '<b>How work is structured.</b>']],
      People: ['sol', ['Roles, responsibilities, team interactions, empowered decision-making.', '<b>Who does what</b>, and how people collaborate.']],
      Products: ['sol', ['Deliverables, artefacts, outputs (business, solution, governance).', '<b>What is produced</b> and tracked.']],
      Practices: ['sol', ['Recommended techniques: workshops, modelling, testing, etc.', '<b>How work is done</b>: tools and approaches supporting execution.']],
      'Common sense and pragmatism': ['amber', ['<b>Common sense:</b> sound practical judgment, independent of over-theory.', '<b>Pragmatism:</b> decide on immediate practical consequences, not rigid theory or dogma.']] };
    const d = h(`<div class="house"><button class="roof tap">Philosophy</button><button class="tap" style="background:#3aa0e6">Principles (8)</button><div class="pillars">${['Process', 'People', 'Products', 'Practices'].map(p => `<button class="tap">${p}</button>`).join('')}</div><button class="tap" style="background:#1f63b8">Common sense and pragmatism</button></div>`);
    d.querySelectorAll('button').forEach(b => { const k = b.textContent.replace(' (8)', ''); b.onclick = () => panel(box, T[k][0], k, T[k][1]); });
    box.appendChild(d); panel(box, 'mgt', 'Tap any part of the house', ['Roof → beam → 4 pillars → foundation.']);
  };
  const ROLES = {
    'Business Sponsor': ['biz', 'Project level', ['Senior-most project-level business role and project champion.', 'Owns the <b>Business Case</b> and project budget; ensures continued justification.', 'Must hold authority to resolve business issues and make financial decisions.']],
    'Business Visionary': ['biz', 'Project level', ['Provides a single clear vision, avoiding confusion and misdirection.', 'Interprets the Business Sponsor’s needs and communicates them to the team.', 'Guides strategic direction so the solution delivers the expected business benefits.']],
    'Project Manager': ['mgt', 'Project level', ['High-level Agile-style leadership; manages the project environment.', 'Coordinates business and technical delivery but leaves detailed planning to the team.', 'Facilitative style: empowerment, not command-and-control.', 'Responsible for delivery across all phases (Foundations → Deployment).']],
    'Technical Coordinator': ['sol', 'Project level', ['The project’s <b>technical authority</b>: technical coherence and standards.', 'Guides technical decisions and innovation.', 'Equivalent to the Business Visionary, from a technical perspective.']],
    'Business Analyst': ['teal', 'Project level AND Solution Development Team (the bridge)', ['Bridges business and technical roles; accurate day-to-day solution decisions.', 'Makes sure business needs are understood and represented.', 'Facilitates communication between business users and the developers.', 'Spans business + technical interests.']],
    'Team Leader': ['mgt', 'Solution Development Team', ['Servant-leader for the SDT: collaboration and objectives met.', 'Plans and coordinates detailed product delivery with the team.', 'Typically elected by peers.', 'Often combined with another SDT role (BA, Developer, Tester).']],
    'Business Ambassador': ['biz', 'Solution Development Team', ['Key business representative inside the SDT.', 'Detailed input on requirements and prioritisation (Foundations and development).', 'Main <b>business decision-maker</b>: evolving solution fit for purpose.']],
    'Solution Developer': ['sol', 'Solution Development Team', ['Interprets business requirements and builds solution increments.', 'Ensures functional and non-functional needs are met.']],
    'Solution Tester': ['sol', 'Solution Development Team', ['Fully integrated into the team; continuous testing.', 'Validates the solution against the agreed strategy throughout development.', 'Ensures quality and business fitness of the evolving solution.']],
    'Business Advisor': ['biz', 'Supporting', ['Specialist / subject matter expert supporting development or testing.', 'Often a peer of the Business Ambassador.', 'May be end users, beneficiaries or specialists (e.g. legal/regulatory).']],
    'Technical Advisor': ['sol', 'Supporting', ['Specialist technical expertise as needed.', 'Often represents operational views: change management, support, maintenance.', 'Ensures solutions are practical and sustainable to operate.']],
    'Workshop Facilitator': ['pro', 'Supporting', ['Plans, organises and facilitates workshops to reach objectives quickly.', 'Effective collaboration in a compressed timeframe.', 'Ideally independent of the workshop’s outcome.']],
    'DSDM Coach': ['pro', 'Supporting', ['Supports teams with limited DSDM experience.', 'Helps members get the most from DSDM within organisational constraints.', 'Guides adoption of DSDM practices.']] };
  VIZ['dsdm-roles'] = box => {
    const pos = { 'Business Sponsor': [170, 34], 'Business Visionary': [90, 92], 'Project Manager': [170, 104], 'Technical Coordinator': [250, 92], 'Business Analyst': [170, 168], 'Technical Advisor': [40, 196], 'Business Advisor': [300, 196], 'Business Ambassador': [92, 262], 'Team Leader': [170, 262], 'Solution Developer': [248, 262], 'Solution Tester': [170, 340], 'Workshop Facilitator': [80, 372], 'DSDM Coach': [260, 372] };
    const d = h(`<div><div class="seg"><button class="on" data-f="all">All</button><button data-f="Project level">Project level</button><button data-f="Solution Development Team">Solution Dev Team</button><button data-f="Supporting">Supporting</button></div>
      <svg class="d" viewBox="0 0 340 410"><circle cx="170" cy="96" r="88" fill="rgba(45,116,210,.06)" stroke="#2d5fb0" stroke-width="4"/><circle cx="170" cy="262" r="96" fill="rgba(45,116,210,.06)" stroke="#2d5fb0" stroke-width="4"/>
      <path d="M20,150 A190,190 0 0 0 170,402 A190,190 0 0 0 320,150" fill="none" stroke="#c9c5bb" stroke-width="10" stroke-dasharray="4 5"/>
      <text x="170" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#2d5fb0">Project Level</text><text x="170" y="222" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2d5fb0">Solution Development Team</text>
      <text x="14" y="300" font-size="11" font-weight="800" fill="#999" transform="rotate(-80 14 300)">Supporting</text><text x="330" y="270" font-size="11" font-weight="800" fill="#999" transform="rotate(80 330 270)">Supporting</text></svg>
      <div class="row small" style="gap:6px;margin-top:4px"><span class="pill" style="color:${COL.biz}">● Business</span><span class="pill" style="color:${COL.sol}">● Solution/technical</span><span class="pill" style="color:${COL.mgt}">● Management</span><span class="pill" style="color:${COL.pro}">● Process</span><span class="pill" style="color:${COL.teal}">● Mixed</span></div></div>`);
    const svg = d.querySelector('svg'); const nodes = {};
    Object.entries(pos).forEach(([k, [x, y]]) => { const [c, cat] = ROLES[k]; const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'tap');
      const words = k.split(' '); const fill = k === 'Business Analyst' ? 'url(#ba)' : COL[c];
      g.innerHTML = `<circle cx="${x}" cy="${y}" r="29" fill="${fill}" stroke="#fff" stroke-width="3"/>${words.map((w, i) => `<text x="${x}" y="${y + 4 + (i - (words.length - 1) / 2) * 12}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">${w}</text>`).join('')}`;
      g.onclick = () => panel(box, c === 'teal' ? 'teal' : c, k, ROLES[k][2], `<div class="small mute"><b>${cat}</b> · ${{ biz: 'Business view', sol: 'Solution/technical view', mgt: 'Management/leadership view', pro: 'Process view', teal: 'Business + technical (mixed)' }[c]}</div>`);
      svg.appendChild(g); nodes[k] = g; });
    svg.insertAdjacentHTML('afterbegin', `<defs><linearGradient id="ba" x1="0" y1="0" x2="0" y2="1"><stop offset="50%" stop-color="${COL.sol}"/><stop offset="50%" stop-color="${COL.biz}"/></linearGradient></defs>`);
    d.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { d.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b));
      Object.entries(nodes).forEach(([k, g]) => g.style.opacity = b.dataset.f === 'all' || ROLES[k][1].includes(b.dataset.f) ? 1 : .15); });
    box.appendChild(d); panel(box, 'mgt', '13 roles, 3 categories, 4 colour views', ['Tap a role. Filter by category above. One person can hold several roles; one role can be shared.']);
  };

  /* ---- Ch4 ---- */
  const PH = {
    'Pre-Project': ['pro', 'Ensure only the right projects start, set up correctly from a clearly defined objective. Keep it short and sharp: position the project and justify Feasibility.', ['<b>None.</b> There is no PM involvement Pre-Project.'], ['Programme/portfolio level: whether and when Feasibility is assessed', 'Ensure Feasibility resources are available', 'Plan the detail of Feasibility'], ['Terms of Reference (G)']],
    Feasibility: ['amber', 'Establish whether the project is likely to be feasible (business and technical) and cost-effective (business view). Just enough effort to decide: go on or stop.', ['PM works with project-level roles incl. Business Analyst, plus Advisors and as many SDT members as possible.'], ['Based on outline information', 'Plan the detail of Foundations', 'Approximate size and duration (an educated guess)', 'Delivery Plan: next few weeks in detail, outline of 1st Increment, maybe proposed Increment dates'], ['The 6 key Foundations products in OUTLINE', 'Feasibility Assessment (G)']],
    Foundations: ['biz', 'Establish a firm, agreed baseline: business, solution and management foundations before development.', ['PM works with project-level roles incl. Business Analyst, Advisors and as many SDT members as possible.'], ['Schedule of Timeboxes for the 1st Increment, with resources', 'Approaches to develop and control the solution', 'Deployment strategy; impact of change and training', '<b>Delivery Plan baselined</b>; 1st Increment delivery date committed (no detailed timebox tasks)'], ['Business: Business Case (recommended), Prioritised Requirements List (mandatory)', 'Solution: Solution Architecture Definition, Development Approach Definition', 'Management: Delivery Plan (mandatory), Management Approach Definition, Foundations Summary (G)']],
    'Evolutionary Development': ['mgt', 'Evolve the solution on the firm foundations through DSDM practices, converging on an accurate solution that meets the business need and is technically right.', ['PM hands day-to-day Timebox management to the SDT and “manages by exception”', 'Protects the team from distractions; ensures tools and facilities', 'Joins Timebox Kick-off and Close-out (progress, learning, feed incomplete work back into the Delivery Plan)', 'Plans Deployment with the Visionary and Technical Coordinator'], ['Timebox planning at the start of each Timebox = lowest level, owned by the SDT', 'Timebox Plan on the Team Board: who does what', 'Team Leader: all work covered, resources sufficient, flags issues'], ['Evolving Solution (prototypes, models, testing)', 'Timebox Plan', 'Timebox Review Record (G)']],
    Deployment: ['sol', 'Bring a baseline of the Evolving Solution into operational use (final solution or a subset). Assemble → Review → Deploy. After the last release the project is formally closed.', ['PM coordinates day-to-day activities to bring the Increment into live use', 'Business Visionary: business change', 'Technical Coordinator: technical transition into live use', 'PM organises the Increment Retrospective'], ['Delivery Plan updated with Deployment activities as they become clear', 'Always include roll-back options', 'Revisit Foundations at the end of each Increment: still viable? firm up the next Increment'], ['Deployed Solution', 'Project Review Report (G) from the Increment Retrospective']],
    'Post-Project': ['violet', 'Check how well the expected business benefits have been met.', ['<b>None.</b> The project is already closed.', 'Benefits activity owned by the Business Visionary.'], ['Benefits assessment activity planned from clearer Deployment plans'], ['Benefits Assessment (G)']] };
  VIZ['dsdm-lifecycle'] = box => {
    const svg = h(`<svg class="d" viewBox="0 0 340 300"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#9aa"/></marker></defs>
      <path d="M118,48 L150,70" stroke="#9aa" stroke-width="3" marker-end="url(#ah)"/><path d="M175,138 L120,178" stroke="#9aa" stroke-width="3" marker-end="url(#ah)"/>
      <path d="M128,206 L182,206" stroke="#9aa" stroke-width="3" marker-end="url(#ah)"/><path d="M182,224 L128,224" stroke="#9aa" stroke-width="3" marker-end="url(#ah)"/>
      <path d="M262,190 L222,142" stroke="#9aa" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#ah)"/><path d="M250,240 L262,262" stroke="#9aa" stroke-width="3" marker-end="url(#ah)"/>
      <text x="300" y="170" font-size="9" fill="#999" text-anchor="middle">revisit</text><text x="300" y="181" font-size="9" fill="#999" text-anchor="middle">Foundations</text><text x="155" y="243" font-size="9" fill="#999" text-anchor="middle">next increment</text></svg>`);
    const N = [['Pre-Project', 60, 30, 'rect'], ['Feasibility', 200, 82, 'tri'], ['Foundations', 200, 122, 'band'], ['Evolutionary Development', 80, 214, 'loop'], ['Deployment', 240, 214, 'dep'], ['Post-Project', 280, 280, 'rect']];
    N.forEach(([k, x, y, t]) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'tap'); const c = COL[PH[k][0]];
      let shape = `<rect x="${x - 55}" y="${y - 16}" width="110" height="32" rx="10" fill="${c}"/>`;
      if (t === 'tri') shape = `<polygon points="${x},${y - 30} ${x + 48},${y + 18} ${x - 48},${y + 18}" fill="${COL.amber}"/>`;
      if (t === 'band') shape = `<path d="M${x - 62},${y - 14} L${x + 62},${y - 14} L${x + 50},${y + 16} L${x - 50},${y + 16}z" fill="${COL.biz}"/>`;
      if (t === 'loop') shape = `<circle cx="${x}" cy="${y}" r="46" fill="none" stroke="${c}" stroke-width="12" stroke-dasharray="230 60"/><circle cx="${x}" cy="${y}" r="38" fill="rgba(45,116,210,.1)"/>`;
      if (t === 'dep') shape = `<rect x="${x - 58}" y="${y - 26}" width="116" height="52" rx="6" fill="#fff" stroke="${COL.amber}" stroke-width="4"/><text x="${x}" y="${y + 18}" text-anchor="middle" font-size="8.5" fill="#777">Assemble → Review → Deploy</text>`;
      const lines = k === 'Evolutionary Development' ? ['Evolutionary', 'Development'] : [k];
      g.innerHTML = shape + lines.map((l, i) => `<text x="${x}" y="${y + (t === 'dep' ? -2 : 4) + (i - (lines.length - 1) / 2) * 13}" text-anchor="middle" font-size="11" font-weight="800" fill="${t === 'dep' || t === 'loop' ? '#333' : '#fff'}">${l}</text>`).join('');
      g.onclick = () => { const p = PH[k]; panel(box, p[0], k, null, `<div>${p[1]}</div>${sections({ 'Project Manager': p[2], 'Planning': p[3], 'Products': p[4] })}`); };
      svg.appendChild(g); });
    box.appendChild(svg); panel(box, 'mgt', 'Tap a phase', ['Pre-Project → Feasibility → Foundations → Evolutionary Development ⇄ Deployment → Post-Project.']);
  };
  VIZ['lifecycle-configs'] = box => {
    const tri = (f) => `<svg viewBox="0 0 24 22" width="26" height="24"><polygon points="12,1 23,21 1,21" fill="${f ? COL.amber : 'none'}" stroke="${COL.amber}" stroke-width="2"/></svg>`;
    const loop = `<svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 3a9 9 0 1 0 9 9" fill="none" stroke="${COL.mgt}" stroke-width="3"/><path d="M17 12h5l-2.5 3z" fill="${COL.mgt}"/></svg>`;
    const dep = `<svg viewBox="0 0 34 16" width="34" height="16"><rect x="1" y="1" width="32" height="14" fill="none" stroke="${COL.amber}" stroke-width="2"/></svg>`;
    const A = '<span style="color:#aaa">›</span>';
    const rows = [['A simple single-Increment project, deployed after a series of Timeboxes', [tri(1), tri(0), loop, loop, loop, dep]], ['A multi-Increment project: each Increment is a series of Timeboxes, deployed per Increment', [tri(1), tri(0), loop, loop, dep, loop, loop, dep, loop, loop, dep]], ['A very Agile multi-Increment project deploying after EVERY Timebox', [tri(1), tri(0), loop, dep, loop, dep, loop, dep, loop, dep]]];
    rows.forEach(([t, icons], i) => box.appendChild(h(`<div class="vbox" style="margin-bottom:8px"><div style="margin-bottom:6px">${i + 1}. ${t}</div><div style="display:flex;align-items:center;gap:2px;flex-wrap:wrap">${icons.join(A)}</div></div>`)));
    box.appendChild(h(`<div class="row small mute" style="gap:12px">${tri(1)} Feasibility ${tri(0)} Foundations ${loop} Timebox ${dep} Deployment</div>`));
    panel(box, 'mgt', 'Same phases, different shapes', ['Built and deployed incrementally from a firm foundation, so value arrives early and often.']);
  };

  /* ---- Ch5 ---- */
  const PR = {
    'Terms of Reference': ['biz', 0, 1, 'High-level definition of the business driver and top-level objectives. Purpose: scope and justify the <b>Feasibility</b> phase. Governance: used for portfolio-level prioritisation and approval.'],
    'Business Case': ['biz', 1, 0, 'Vision and justification from a business view, typically an investment appraisal (value vs cost, within acceptable risk). Outline by end of Feasibility, basis for approval by end of Foundations, formally reviewed at the end of each Increment.'],
    'Prioritised Requirements List': ['biz', 1, 0, 'High-level requirements with priorities (MoSCoW). Starts in Feasibility; <b>baseline by end of Foundations defines scope</b>. Changes in depth are natural; changes in breadth must be formally controlled.'],
    'Solution Architecture Definition': ['sol', 1, 0, 'High-level design framework covering business AND technical aspects; enough detail to make scope clear; flexible, so it does not restrict evolutionary development.'],
    'Development Approach Definition': ['sol', 1, 0, 'Tools, techniques, customs, practices and standards for evolving the solution; how quality is assured, including the testing and review strategy.'],
    'Delivery Plan': ['mgt', 1, 0, 'High-level schedule of Increments, at minimum the first; Increments broken into Timeboxes. No task-level detail, unless the work is by people outside the SDT or before the SDT forms.'],
    'Management Approach Definition': ['mgt', 1, 0, 'How the project is organised and planned, how stakeholders are engaged, how progress is shown and reported. Created in Feasibility, baselined at end of Foundations; evolves only if circumstances change.'],
    'Feasibility Assessment': ['amber', 1.5, 1, 'Snapshot of the business, solution and management products at the end of <b>Feasibility</b>: mature enough to decide if the project is likely to be feasible.'],
    'Foundations Summary': ['amber', 2.5, 1, 'Snapshot of the products at the end of <b>Foundations</b>: mature enough to decide if the project is likely to deliver the required ROI.'],
    'Evolving Solution': ['sol', 3, 0, 'All components of the ultimate solution plus intermediate deliverables (models, prototypes, supporting materials, testing &amp; review artefacts). Parts may be complete, a Solution Increment, or work in progress.'],
    'Timebox Plan': ['mgt', 3, 0, 'Detail for each Timebox in the Delivery Plan: objectives, deliverables, activities, resources. Created by the SDT, often on a Team Board (to do / in progress / done), updated at least daily.'],
    'Timebox Review Record': ['mgt', 3, 1, 'Feedback from each review in a Timebox: what has been achieved and feedback that may change plans. Can be a formal, auditable record in regulated settings.'],
    'Project Review Report': ['mgt', 4, 1, 'One document updated at the end of each Increment: what was/was not delivered, retrospective learning, business benefits gained. Final retrospective at project close.'],
    'Benefits Assessment': ['biz', 5, 1, 'How benefits actually accrued after a period of live use. Long-term benefits may need several periodic assessments.'] };
  VIZ['dsdm-products'] = box => {
    const phases = ['Pre-Project', 'Feasibility', 'Foundations', 'Evol. Dev.', 'Deployment', 'Post-Project'];
    let quiz = false;
    const d = h(`<div><div class="seg"><button class="qz">Quiz me: hide names</button></div><div class="tscroll"><div class="pg" style="display:grid;grid-template-columns:repeat(6,minmax(78px,1fr));gap:5px;min-width:500px"></div></div>
      <div class="row small" style="gap:6px;margin-top:8px"><span class="pill" style="color:${COL.biz}">● Business</span><span class="pill" style="color:${COL.sol}">● Solution</span><span class="pill" style="color:${COL.mgt}">● Management</span><span class="pill" style="color:${COL.amber}">● Checkpoint</span><span class="pill">G = governance</span></div></div>`);
    const grid = d.querySelector('.pg');
    const PLACE = { 'Terms of Reference': [1, 2], 'Business Case': [2, 2], 'Prioritised Requirements List': [2, 3], 'Solution Architecture Definition': [2, 4], 'Development Approach Definition': [2, 5], 'Delivery Plan': [2, 6], 'Management Approach Definition': [2, 7],
      'Feasibility Assessment': [2, 8], 'Foundations Summary': [3, 8], 'Evolving Solution': [4, 2], 'Timebox Plan': [4, 3], 'Timebox Review Record': [4, 4], 'Project Review Report': [5, 2], 'Benefits Assessment': [6, 2] };
    const draw = () => { grid.innerHTML = phases.map((p, i) => `<div style="grid-column:${i + 1};grid-row:1;font-size:11px;font-weight:800;text-align:center;color:#888;padding:4px 0;border-bottom:2px solid #ddd">${p}</div>`).join('');
      Object.entries(PR).forEach(([k, v]) => { const [col, row] = PLACE[k], span = col === 2 && row < 8;
        const b = h(`<button class="vbox tap c-${v[0]}" style="grid-column:${col}${span ? ' / span 2' : ''};grid-row:${row};font-size:11.5px;padding:6px 7px">${quiz ? '?' : k}${v[2] ? ' <b style="background:#1f3f7a;color:#fff;border-radius:50%;padding:0 5px;font-size:10px">G</b>' : ''}${span ? '<div style="font-size:10px;font-weight:600;color:#888">outline → baseline</div>' : ''}</button>`);
        b.onclick = () => { if (quiz) b.firstChild.textContent = k; panel(d, v[0], k, null, `<div>${v[3]}</div>`); };
        grid.appendChild(b); });
    };
    d.querySelector('.qz').onclick = e => { quiz = !quiz; e.target.classList.toggle('on', quiz); e.target.textContent = quiz ? 'Showing ?: tap to reveal' : 'Quiz me: hide names'; draw(); };
    box.appendChild(d); draw(); panel(d, 'mgt', '14 products across the lifecycle', ['Tap a product. Wide boxes are outlined in Feasibility and baselined in Foundations. Products are used only where they add value.']);
  };
  VIZ['timebox-nest'] = box => {
    const L = [['Timebox', 'mgt', 'The demonstrable outcome of a development timebox: what was delivered, demonstrated and accepted by the Business Ambassador or Visionary.'], ['Project Increment', 'sol', 'Evolutionary Development + Deploy. Lets you <b>predict what will be delivered on the agreed date</b> for the Increment.'], ['Project', 'violet', 'Lets the <b>viability of the project as a whole</b> be monitored and assessed.']];
    const d = h(`<div class="vgrid"></div>`);
    L.forEach(([k, c, t], i) => { const b = h(`<button class="vbox tap c-${c}" style="padding:${12 + i * 4}px;text-align:center;font-size:15px">${i === 0 ? '<span style="letter-spacing:4px">▢ ▢ ▢</span><br>' : ''}${k}${i < 2 ? '<div style="font-size:18px;color:#aaa">↓</div>' : ''}</button>`);
      b.onclick = () => panel(box, c, k, [t]); d.appendChild(b); });
    box.appendChild(d); panel(box, 'mgt', 'Discipline at timebox level = control at every level', ['Compare actual vs planned outcomes at each level. Tap a level.']);
  };
  VIZ['change-levels'] = box => {
    const rows = [['Who', 'Business Visionary', 'Solution Development Team (with Business Ambassadors &amp; Advisors)'], ['Type of change', 'High-level requirements (<b>breadth</b>): add, remove, significantly alter', 'Detailed requirements (<b>depth</b>)'], ['Control', 'Formal approval required', 'At the team’s discretion'], ['Aligns with', 'Business vision', 'Evolving business needs'], ['Constraint', 'Approved only if necessary and aligned with the vision', 'Stay within time, cost and quality'], ['Outcome', 'Keeps overall direction and scope', 'Adjusts detail without changing scope']];
    const d = h(`<div><svg class="d" viewBox="0 0 320 120"><rect x="20" y="20" width="280" height="22" rx="5" fill="${COL.biz}"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${24 + i * 39.5}" y="24" width="34" height="14" rx="3" fill="#fff" opacity=".85"/>`).join('')}
      <text x="160" y="14" text-anchor="middle" font-size="10" font-weight="800" fill="${COL.biz}">← BREADTH: which requirements (project level) →</text>
      ${[0, 1, 2].map(i => `<rect x="${103 + i * 0}" y="${48 + i * 20}" width="34" height="14" rx="3" fill="${COL.sol}" opacity="${1 - i * .25}"/>`).join('')}
      <path d="M150,48 L150,104" stroke="${COL.sol}" stroke-width="3"/><text x="158" y="80" font-size="10" font-weight="800" fill="${COL.sol}">DEPTH: detail of one</text><text x="158" y="92" font-size="10" font-weight="800" fill="${COL.sol}">requirement (team level)</text></svg>
      <div class="ctable" style="margin-top:6px">${rows.map(r => `<div class="crow" style="padding:8px 10px"><div class="small mute" style="font-weight:800">${r[0]}</div><div class="row" style="align-items:flex-start;gap:8px"><div style="flex:1;color:${COL.biz}">${r[1]}</div><div style="flex:1;color:${COL.sol}">${r[2]}</div></div></div>`).join('')}</div></div>`);
    box.appendChild(d);
  };
  VIZ['mbe'] = box => {
    const S = [['Everything on track', 'sol', 'team', 'Team carries on. Day-to-day decisions inside the Timebox are theirs.'], ['Could Haves at risk', 'sol', 'team', 'Within tolerance: the team de-scopes Could Haves itself. No escalation, fast decision.'], ['Should Haves at risk', 'red', 'esc', 'Outside tolerance: escalate to project-level roles (e.g. Business Visionary, Project Manager).'], ['Must Haves at risk, or quality would be compromised', 'red', 'esc', 'Escalate. Project-level roles step in to protect outcomes and strategic alignment.']];
    const d = h(`<div><input type="range" min="0" max="3" step="1" value="0" style="padding:0;border:0;accent-color:var(--acc)"><div class="row small mute" style="justify-content:space-between"><span>calm</span><span>trouble</span></div>
      <div class="vgrid" style="grid-template-columns:1fr 1fr;margin-top:8px"><div class="vbox c-sol tm" style="text-align:center">${'<b>TEAM DECIDES</b><br>Solution Development Team<br><span class="small">empowerment</span>'}</div><div class="vbox c-red es" style="text-align:center"><b>ESCALATE</b><br>Project-level roles<br><span class="small">guidance &amp; oversight</span></div></div><div class="panel"></div></div>`);
    const rg = d.querySelector('input');
    const draw = () => { const s = S[+rg.value]; d.querySelector('.tm').style.opacity = s[2] === 'team' ? 1 : .25; d.querySelector('.es').style.opacity = s[2] === 'esc' ? 1 : .25;
      const p = d.querySelector('.panel'); p.className = 'panel c-' + s[1]; p.innerHTML = `<h4>${s[0]}</h4>${s[3]}`; };
    rg.oninput = draw; box.appendChild(d); draw();
  };
  VIZ['quality-path'] = box => {
    const Q = [['High-level risk analysis', 'Feasibility', ['Identify high-level risks (performance, security, resilience)', 'Establish early how quality will be assured']],
      ['Planning &amp; high-level analysis', 'Foundations', ['Refine vague requirements into clear high-level ones', 'Business, Solution Developers and Testers collaborate', 'Shared understanding that the solution can meet the need']],
      ['Detailed analysis &amp; planning', 'Evolutionary Development', ['Define detailed requirements and acceptance criteria', 'Consider multiple perspectives before building', 'Prepare QA activities']],
      ['Prepare &amp; run tests', 'Evolutionary Development', ['Tests designed collaboratively per feature', 'Detailed, repeatable results', 'Lightweight documentation for transparency']],
      ['Assess quality &amp; impact', 'Evolutionary Development', ['Find defects early, take corrective action', 'Prioritise defects that block progress', 'Residual defects: schedule a fix or defer to the next Timebox']],
      ['Final end-to-end testing &amp; assuring implementation', 'Deployment', ['Test the complete solution end to end', 'Validate non-functional requirements (performance, usability)', 'Confirm fit for purpose; after go-live assure success, roll-back/backup strategy']]];
    const c = { Feasibility: 'amber', Foundations: 'biz', 'Evolutionary Development': 'mgt', Deployment: 'sol' };
    const g = h(`<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:5px"></div>`);
    Q.forEach((q, i) => { const b = h(`<button class="vbox tap c-${c[q[1]]}" style="text-align:center;padding:8px 2px"><b style="font-size:20px;color:${COL[c[q[1]]]}">${i + 1}</b><div style="font-size:9.5px">${q[1].replace('Evolutionary Development', 'Evol. Dev.')}</div></button>`);
      b.onclick = () => { g.querySelectorAll('.vbox').forEach(x => x.classList.toggle('on', x === b)); panel(box, c[q[1]], `${i + 1}. ${q[0]}`, q[2], `<div class="small mute">Phase: ${q[1]}</div>`); }; g.appendChild(b); });
    box.appendChild(g); g.firstChild.click();
  };
})();
