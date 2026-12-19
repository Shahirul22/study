CH.push({
  id: 'c2', n: 2,
  title: 'Agile Project Management Principles',
  tagline: 'Manifesto, 12 principles, Agile tools and lightweight planning',
  lessons: [

    // ───────────────────────── c2a ─────────────────────────
    { id: 'c2a', title: 'Agile vs traditional, the Manifesto, Scrum', mins: 7, day: 1,
      reels: [
        { t: 'hook', big: 'Plan it all first, or deliver every few weeks?', sub: 'Agile picks the second. Meet the 2001 Manifesto and Scrum, its best-known framework.', icon: 'rocket' },

        { t: 'versus', h: 'Two ways to run a project',
          a: { k: 'Traditional (predictive, e.g. Waterfall)', c: 'red', icon: 'map', pts: ['Fixed scope', 'Rigid upfront plan', 'Late, single delivery'] },
          b: { k: 'Agile (adaptive)', c: 'teal', icon: 'loop', pts: ['Flexible, iterative', 'Value early and continuously', 'Collaboration, feedback, adaptation'] },
          line: 'Predictive follows the plan. Agile adapts the plan.', src: 'Ch2 s5–6' },

        { t: 'tiles', h: 'Why Agile? Three fixes for three pains', items: [
          { k: 'Change at any stage', icon: 'loop', c: 'teal', d: 'Traditional: fixed scope resists change. Agile: flexibility to change at any stage.', ex: 'Client wants a new payment option in month 3. Agile adds it to the next round of work.' },
          { k: 'Small, frequent increments', icon: 'box', c: 'teal', d: 'Traditional: late delivery at the end. Agile: small increments delivered frequently.', ex: 'A working version every 2 weeks instead of one big launch after a year.' },
          { k: 'Constant stakeholder engagement', icon: 'users', c: 'teal', d: 'Traditional: stakeholders see the result at the end. Agile: continuous stakeholder engagement and feedback.', ex: 'The client sees a demo of working features every two weeks.' },
        ], src: 'Ch2 s6 (examples added)' },

        { t: 'tf', s: 'Agile delivers value only at the end of the project, after all features are built.', a: false, trap: 'only at the end', why: 'Agile delivers value early and continuously in small increments. Late, single delivery is a weakness of traditional methods.' },
        { t: 'tf', s: 'Traditional approaches suffer from fixed scope, rigid planning and late delivery.', a: true, why: 'These are the three shortcomings of traditional methods that Agile emerged to address.' },

        { t: 'tiles', h: 'The Agile Manifesto in four numbers', items: [
          { k: '2001', icon: 'calendar', c: 'amber', d: 'Year the Agile Manifesto was introduced.' },
          { k: '17', icon: 'users', c: 'amber', d: '17 software experts wrote it.' },
          { k: '4 values', icon: 'scale', c: 'teal', d: '4 core values, each written as "X over Y".' },
          { k: '12 principles', icon: 'book', c: 'teal', d: '12 guiding principles that turn the values into practical actions.' },
          { k: 'Scrum, Kanban, XP', icon: 'layers', c: 'mgt', d: 'Agile methodologies built on the Manifesto. XP = Extreme Programming.' },
        ], mn: '"In 2001, 17 experts agreed 4 values and 12 principles."', src: 'Ch2 s7' },

        { t: 'tf', s: 'Based on the Agile Manifesto, Agile methodology consists of 4 values and 12 principles.', a: true, why: 'The Manifesto (2001, 17 software experts) has 4 core values and 12 guiding principles. Past-paper question.' },
        { t: 'tf', s: 'The Agile Manifesto was written in 2001 by a single software expert.', a: false, trap: 'a single software expert', why: 'It was introduced in 2001 by 17 software experts, not one person.' },
        { t: 'mcq', q: 'Which is NOT an Agile methodology built on the Agile Manifesto?', o: ['Waterfall', 'Scrum', 'Kanban', 'Extreme Programming (XP)'], a: 0, why: 'Scrum, Kanban and XP are founded on the Manifesto. Waterfall is the traditional, predictive approach.' },

        { t: 'tiles', h: 'Agile mindset and Scrum', sub: 'Agile = mindset + values + principles. Scrum = practical application.', items: [
          { k: 'Mindset', icon: 'brain', c: 'teal', d: 'Goes beyond frameworks: adaptability, collaboration, continuous value, experimentation and learning, as team culture.', ex: 'Trying a new idea for one sprint, then keeping or dropping it.' },
          { k: 'Scrum', icon: 'loop', c: 'mgt', d: 'Most widely used Agile framework. Work runs in sprints: fixed (time-boxed) cycles of 2–4 weeks.' },
          { k: '3 roles', icon: 'users', c: 'mgt', d: 'Product Owner (owns the feature list and its priorities), Scrum Master (coaches, removes blockers), Development Team (builds the product).' },
          { k: '3 events', icon: 'calendar', c: 'mgt', d: 'Sprint, daily standup, retrospective.' },
        ], src: 'Ch2 s26–28 (role duties added)' },

        { t: 'sort', q: 'Agile or traditional?', bins: ['Agile', 'Traditional'], items: [
          ['Requirements evolve with customer feedback', 0],
          ['All documentation written before coding starts', 1],
          ['Working increment shown every 2 weeks', 0],
          ['Scope is fixed in the contract', 1],
          ['Plan adjusts when new insights appear', 0],
          ['One big delivery at the end', 1],
        ], why: 'Agile = flexible, iterative, early value. Traditional = fixed scope, rigid plan, late delivery.' },

        { t: 'tf', s: 'In Scrum, sprints usually last 2–4 months.', a: false, trap: 'months', why: 'Scrum sprints are short: 2–4 weeks.' },
        { t: 'mcq', q: 'Which list gives the three Scrum roles?', o: ['Product Owner, Scrum Master, Development Team', 'Business Sponsor, Project Manager, Tester', 'Product Owner, Project Manager, Customer', 'Scrum Master, Team Leader, Business Analyst'], a: 0, why: 'Scrum roles: Product Owner, Scrum Master, Dev Team. The other lists mix in roles from other methods or general project roles.' },

        { t: 'recall', q: 'Manifesto facts: year, authors, what it consists of, 3 frameworks built on it.', a: ['2001', '17 software experts', '4 core values', '12 guiding principles', 'Scrum, Kanban, XP'], hint: '"In 2001, 17 experts agreed 4 values and 12 principles."' },
      ] },

    // ───────────────────────── c2b ─────────────────────────
    { id: 'c2b', title: 'The 4 Agile values', mins: 6, day: 1,
      reels: [
        { t: 'hook', big: 'Four values. Each one is "X over Y".', sub: 'Y still has value. X just matters more. That nuance is a favourite exam trap.', icon: 'scale' },

        { t: 'viz', id: 'manifesto', h: 'The 4 values as seesaws', cap: 'Tap each seesaw. The heavier side wins, but the lighter side still counts.', src: 'Ch2 s8–12' },

        { t: 'tiles', h: 'What each value means', items: [
          { k: 'Individuals and interactions', icon: 'users', c: 'violet', d: 'Over processes and tools. People drive success, not tools alone. Communication and teamwork create better outcomes.', ex: 'Two devs talk through a bug instead of filing five tickets.' },
          { k: 'Working software', icon: 'check', c: 'sol', d: 'Over comprehensive documentation. Documentation helps but is secondary. Functional results prove real progress.', ex: 'Demo a working login, not a 40-page design document.' },
          { k: 'Customer collaboration', icon: 'chat', c: 'biz', d: 'Over contract negotiation. Involve customers in development. Requirements evolve with feedback.', ex: 'Client reviews each sprint and reorders priorities.' },
          { k: 'Responding to change', icon: 'loop', c: 'teal', d: 'Over following a plan. Change is inevitable. Plans adapt to new insights; flexibility creates better outcomes.', ex: 'New law appears; team re-plans the next sprint.' },
        ], mn: '4 Ps win: <b>P</b>eople, <b>P</b>roduct, <b>P</b>artner, <b>P</b>ivot', src: 'Ch2 s9–12 (examples added)' },

        { t: 'tf', s: 'The Agile Manifesto values comprehensive documentation over working software.', a: false, trap: 'comprehensive documentation over working software', why: 'It is the reverse: working software over comprehensive documentation. Working output is the true measure of progress.' },
        { t: 'tf', s: 'Under the Agile values, processes, tools and documentation are worthless.', a: false, trap: 'worthless', why: '"X over Y" means Y still has value. Documentation is helpful but secondary; tools help but people drive success.' },

        { t: 'match', q: 'Complete each value: X over …', pairs: [
          ['Individuals and interactions', 'processes and tools'],
          ['Working software', 'comprehensive documentation'],
          ['Customer collaboration', 'contract negotiation'],
          ['Responding to change', 'following a plan'],
        ] },

        { t: 'sort', q: 'Which value does each scenario show?', bins: ['Individuals & interactions', 'Working software', 'Customer collaboration', 'Responding to change'], items: [
          ['Team swaps a heavy ticketing workflow for a quick daily chat', 0],
          ['Progress report = a live demo of features that run', 1],
          ['Client joins sprint reviews and reshapes the next features', 2],
          ['Market shifts, so the project plan is rewritten mid-project', 3],
          ['Manager trusts teamwork over a strict checklist', 0],
          ['Team skips a 60-page spec and ships a usable prototype', 1],
        ], why: 'Match the "X" side: people, working output, customer involvement, adapting the plan.' },

        { t: 'mcq', sc: 'Halfway through, a new regulation changes what the app must do. The team rewrites the plan for the next sprints instead of sticking to the original schedule.', q: 'Which value is this?', o: ['Responding to change over following a plan', 'Customer collaboration over contract negotiation', 'Working software over comprehensive documentation', 'Individuals and interactions over processes and tools'], a: 0, why: 'The plan adapts to a new situation. That is responding to change over following a plan. No customer or contract dispute is involved.' },
        { t: 'mcq', sc: 'A supplier and client stop arguing about contract clauses and instead meet weekly to review the product and agree changes together.', q: 'Which value is this?', o: ['Customer collaboration over contract negotiation', 'Responding to change over following a plan', 'Individuals and interactions over processes and tools', 'Working software over comprehensive documentation'], a: 0, why: 'Working with the customer through feedback, not relying only on the contract.' },

        { t: 'tf', s: 'In Agile, the true measure of progress is functional, usable output.', a: true, why: 'Value 2: working software over comprehensive documentation. Functional results prove real progress.' },
        { t: 'tf', s: 'Agile requires requirements to be frozen in the contract before development begins.', a: false, trap: 'frozen', why: 'Customer collaboration over contract negotiation: customers stay involved and requirements evolve with feedback.' },

        { t: 'recall', q: 'Say all 4 Agile values in "X over Y" form.', a: ['Individuals and interactions over processes and tools', 'Working software over comprehensive documentation', 'Customer collaboration over contract negotiation', 'Responding to change over following a plan'], hint: '4 Ps: People, Product, Partner, Pivot' },
      ] },

    // ───────────────────────── c2c ─────────────────────────
    { id: 'c2c', title: '12 principles, part 1: deliver and people', mins: 7, day: 1,
      reels: [
        { t: 'hook', big: '12 principles turn 4 values into actions', sub: 'Learn one sentence that holds all 12, then each principle with its Scrum example.', icon: 'book' },

        { t: 'mn', h: 'All 12: "Customers Want Frequent Builds, Making Friends. Work Steady, Think Simple, Self-Reflect."', word: 'CWFBMF WSTSSR', parts: [
          ['C', 'Customer satisfaction', '1. Early and continuous delivery of valuable software'],
          ['W', 'Welcome change', '2. Even late in development'],
          ['F', 'Frequent delivery', '3. Weeks to months, prefer shorter'],
          ['B', 'Business with devs', '4. Work together daily'],
          ['M', 'Motivated individuals', '5. Support and trust them'],
          ['F', 'Face-to-face', '6. Most effective communication'],
          ['W', 'Working software', '7. Primary measure of progress'],
          ['S', 'Sustainable pace', '8. Constant pace indefinitely'],
          ['T', 'Technical excellence', '9. Good design enhances agility'],
          ['S', 'Simplicity', '10. Maximise work not done'],
          ['S', 'Self-organizing teams', '11. Best designs emerge from them'],
          ['R', 'Reflect and adjust', '12. Regular intervals'],
        ], src: 'Ch2 s13–25' },

        { t: 'tiles', h: 'Principles 1–3: deliver', items: [
          { k: '1 Satisfy the customer', icon: 'heart', c: 'biz', d: 'Highest priority: satisfy the customer through early and continuous delivery of valuable software. Scrum example: frequent demos on the FBI Sentinel project, a large US government system.', ex: 'A food app ships basic ordering in week 3, not month 9.' },
          { k: '2 Welcome change', icon: 'loop', c: 'biz', d: 'Welcome changing requirements, even late. Change = customer\'s competitive advantage. Scrum: sprint planning and backlog adjustments.', ex: 'A rival launches a feature; the Product Owner adds it to the next sprint.' },
          { k: '3 Deliver frequently', icon: 'box', c: 'biz', d: 'Working software every couple of weeks to couple of months, prefer shorter (2–4 weeks). Scrum: an increment each sprint.', ex: 'Users get a new working version every second Friday.' },
        ], src: 'Ch2 s13–16 (food app, rival and Friday examples added)' },

        { t: 'tf', s: 'Agile principle 2 says changing requirements are welcome only early in development.', a: false, trap: 'only early', why: 'Principle 2 welcomes changing requirements even late in development; change is harnessed for the customer\'s competitive advantage.' },
        { t: 'tf', s: 'Agile delivers working software frequently, with a preference for the longer timescale.', a: false, trap: 'longer', why: 'Principle 3: weeks to months, with a preference for the shorter timescale (2–4 weeks).' },
        { t: 'mcq', sc: 'On the FBI Sentinel project (a large US government system), the Scrum team held frequent demos of working features, so stakeholders saw value early and stayed engaged.', q: 'Which principle does this Scrum example illustrate?', o: ['1 Customer satisfaction through early, continuous delivery', '6 Face-to-face communication', '12 Reflect and adjust', '10 Simplicity'], a: 0, why: 'Principle 1 is satisfying the customer through early, continuous delivery. Its Scrum example is exactly this: FBI Sentinel\'s frequent demos.' },

        { t: 'tiles', h: 'Principles 4–6: people', items: [
          { k: '4 Business + devs daily', icon: 'link', c: 'violet', d: 'Business people and developers work together daily throughout the project. Builds trust, faster decisions. Scrum: daily standups.', ex: 'The sales manager joins the team\'s morning standup.' },
          { k: '5 Motivated individuals', icon: 'star', c: 'violet', d: 'Build projects around motivated people. Give them environment and support, then trust them. Scrum: self-organizing teams.', ex: 'Manager provides good tools and stops micromanaging.' },
          { k: '6 Face-to-face', icon: 'chat', c: 'violet', d: 'Face-to-face conversation is the most efficient and effective way to share information. Scrum: standups, retrospectives.', ex: 'A 5-minute chat replaces a 30-email thread.' },
        ], src: 'Ch2 s13, s17–19 (examples added)' },

        { t: 'tf', s: 'Business people and developers should meet once at the start of an Agile project.', a: false, trap: 'once at the start', why: 'Principle 4: business people and developers must work together daily throughout the project. Scrum does this in daily standups.' },
        { t: 'tf', s: 'Face-to-face conversation is the most efficient and effective way to convey information within a development team.', a: true, why: 'Principle 6, word for word. Scrum applies it through standups and retrospectives.' },

        { t: 'match', q: 'Match the Scrum example to its principle.', pairs: [
          ['Frequent demos of working features (FBI Sentinel)', '1 Customer satisfaction'],
          ['Sprint planning and backlog adjustments', '2 Welcome change'],
          ['An increment every 2–4 weeks', '3 Frequent delivery'],
          ['Daily standups with business', '4 Business + devs daily'],
          ['Self-organizing, trusted teams', '5 Motivated individuals'],
        ] },

        { t: 'sort', q: 'Which principle is each scenario?', bins: ['1 Satisfy customer early', '2 Welcome change', '3 Deliver frequently', '4 Business + devs daily', '5 Motivated individuals', '6 Face-to-face'], items: [
          ['Late request accepted as it gives the client an edge over rivals', 1],
          ['Product owner sits with developers every day', 3],
          ['Manager gives the team quiet space and trusts their decisions', 4],
          ['Team walks over to ask instead of writing a long email', 5],
          ['Team\'s top priority: get valuable software to the customer as early as possible', 0],
          ['Release cycle cut from 3 months to 2 weeks', 2],
        ], why: 'Look for the key cue: early value (1), late change (2), short cycle (3), daily business contact (4), trust and support (5), talking in person (6).' },

        { t: 'recall', q: 'Principles 1–6: name each one.', a: ['1 Satisfy the customer through early and continuous delivery', '2 Welcome change, even late', '3 Deliver working software frequently (prefer shorter)', '4 Business people and developers work together daily', '5 Build around motivated individuals; support and trust them', '6 Face-to-face conversation'], hint: 'Customers Want Frequent Builds, Making Friends' },
      ] },

    // ───────────────────────── c2d ─────────────────────────
    { id: 'c2d', title: '12 principles, part 2: measure and team', mins: 7, day: 1,
      reels: [
        { t: 'hook', big: 'Last six: progress, pace, quality, simplicity, teams', sub: 'Then drill all 12 with scenarios, the way the exam asks.', icon: 'target' },

        { t: 'tiles', h: 'Principles 7–9: measure', items: [
          { k: '7 Working software = progress', icon: 'check', c: 'sol', d: 'Working software is the primary measure of progress. Not documents or reports. Progress = usable product.', ex: '"Login works for real users" beats "design doc 80% written".' },
          { k: '8 Sustainable pace', icon: 'timer', c: 'sol', d: 'Sponsors, developers and users keep a constant pace indefinitely. Avoid burnout. Scrum: maintain constant velocity (steady work per sprint).', ex: 'No crunch weeks; the team commits only what fits a normal week.' },
          { k: '9 Technical excellence', icon: 'wrench', c: 'sol', d: 'Continuous attention to technical excellence and good design enhances agility and avoids rework. Example: Definition of Done ensures quality.', ex: 'No story counts as done until reviewed and tested.' },
        ], src: 'Ch2 s13, s20–22 (examples added)' },

        { t: 'tf', s: 'In Agile, the primary measure of progress is the number of documents completed.', a: false, trap: 'number of documents completed', why: 'Principle 7: working software is the primary measure of progress, not documents or reports.' },
        { t: 'tf', s: 'Agile teams should work overtime every sprint to keep velocity high.', a: false, trap: 'overtime every sprint', why: 'Principle 8: sustainable pace. Sponsors, developers and users keep a constant pace indefinitely and avoid burnout.' },

        { t: 'tiles', h: 'Principles 10–12: team', items: [
          { k: '10 Simplicity', icon: 'sprout', c: 'mgt', d: 'The art of maximising the amount of work NOT done. Do only what is needed; avoid unnecessary work; focus on value.', ex: 'Skip the 5-format export; users only asked for CSV.' },
          { k: '11 Self-organizing teams', icon: 'users', c: 'mgt', d: 'Best architectures, requirements and designs emerge from self-organizing teams. Teams decide how to reach goals. Scrum: empowered dev teams.', ex: 'Team picks its own database design; no manager dictates it.' },
          { k: '12 Reflect and adjust', icon: 'search', c: 'mgt', d: 'At regular intervals the team reflects on how to be more effective, then tunes its behaviour. Scrum: retrospectives.', ex: 'After a messy sprint, the team agrees to write tests first.' },
        ], src: 'Ch2 s13, s23–25 (examples added)' },

        { t: 'quote', q: 'Simplicity, the art of maximizing the amount of work not done, is essential.', gist: 'Every feature you do not build is time saved. Build only what adds value.', src: 'Ch2 s13, s23' },

        { t: 'tf', s: 'Principle 10 defines simplicity as the art of maximising the amount of work done.', a: false, trap: 'work done', why: 'Simplicity is maximising the amount of work NOT done: do only what is needed and avoid unnecessary work.' },
        { t: 'tf', s: 'A Definition of Done (a checklist work must pass to count as done) is an example of the principle of continuous attention to technical excellence.', a: true, why: 'Principle 9: quality and good design enhance agility. The Definition of Done ensures quality.' },

        { t: 'sort', q: 'Which principle is each scenario?', bins: ['7 Working software', '8 Sustainable pace', '9 Technical excellence', '10 Simplicity', '11 Self-organizing', '12 Reflect and adjust'], items: [
          ['Status meeting shows a live demo, not a percentage of the spec', 0],
          ['Manager bans weekend work to keep velocity steady', 1],
          ['Code review and automated tests on every story', 2],
          ['Team drops a fancy animation nobody asked for', 3],
          ['Developers choose the architecture themselves', 4],
          ['End-of-sprint meeting on what to change next time', 5],
        ], why: 'Cues: demo (7), steady pace (8), quality and design (9), less work (10), team decides how (11), look back and tune (12).' },

        { t: 'mcq', sc: 'After each sprint, a team meets to discuss what worked and what did not, then changes its code review rules for the next sprint.', q: 'Which principle?', o: ['12 Reflect and adjust at regular intervals', '6 Face-to-face communication', '9 Technical excellence', '11 Self-organizing teams'], a: 0, why: 'Reflecting at regular intervals and tuning behaviour is principle 12. Scrum: retrospectives.' },
        { t: 'mcq', sc: 'A sponsor pushes the team to work 70-hour weeks for three sprints in a row to hit a date. Two developers burn out.', q: 'Which principle is being broken?', o: ['8 Sustainable pace', '5 Motivated individuals', '3 Frequent delivery', '10 Simplicity'], a: 0, why: 'Principle 8: sponsors, developers and users should maintain a constant pace indefinitely.' },
        { t: 'mcq', sc: 'A team sends 40 emails a day between floors to clarify requirements. Misunderstandings keep happening.', q: 'Which principle would fix this most directly?', o: ['6 Face-to-face conversation', '7 Working software as progress', '2 Welcome change', '9 Technical excellence'], a: 0, why: 'Principle 6: face-to-face conversation is the most efficient and effective way to convey information.' },

        { t: 'recall', q: 'All 12 Agile principles, in order.', a: ['1 Customer satisfaction: early, continuous delivery', '2 Welcome change, even late', '3 Deliver frequently, prefer shorter', '4 Business and developers daily', '5 Motivated individuals: support and trust', '6 Face-to-face conversation', '7 Working software = primary measure of progress', '8 Sustainable, constant pace', '9 Technical excellence and good design', '10 Simplicity: maximise work not done', '11 Self-organizing teams', '12 Reflect and adjust regularly'], hint: 'Customers Want Frequent Builds, Making Friends. Work Steady, Think Simple, Self-Reflect.' },
      ] },

    // ───────────────────────── c2e ─────────────────────────
    { id: 'c2e', title: 'Identify and analyse a project', mins: 8, day: 2,
      reels: [
        { t: 'hook', big: 'Know the goal, the people and the risks first', sub: 'Identification and analysis stop wasted sprints. Monitoring then keeps you aligned.', icon: 'compass' },

        { t: 'steps', h: 'Four moves of an Agile project', items: [
          { k: 'Identify', d: 'Vision, stakeholders, requirements. Makes scope, risks and resources clear from the start.' },
          { k: 'Analyse', d: 'Feasibility and prioritisation. Is the project worth pursuing? What matters most?' },
          { k: 'Treat', d: 'Timeboxing and risk control. Keep effort focused and delays short.' },
          { k: 'Monitor', d: 'Burndown, Kanban, retrospectives. A feedback loop that tracks progress and adapts the plan.' },
        ], src: 'Ch2 s30, s46' },

        { t: 'tiles', h: 'Start with vision and stakeholders', items: [
          { k: 'Vision', icon: 'eye', c: 'amber', d: 'Overall goal and purpose of the project. Every Agile project starts with a clear one.', ex: 'Provide students with a seamless e-learning experience.' },
          { k: 'Stakeholders', icon: 'users', c: 'amber', d: 'Identify key stakeholders early: customers, users, sponsors.', ex: 'Students, lecturers, the faculty paying for the system.' },
          { k: 'Align early', icon: 'link', c: 'amber', d: 'Align expectations early to avoid conflicts and misunderstandings, and to align priorities.' },
        ], src: 'Ch2 s31, s52 (stakeholder example added)' },

        { t: 'tiles', h: 'Identification techniques: SWOT and stakeholder map', items: [
          { k: 'Strengths', icon: 'star', c: 'sol', d: 'Internal. What the team does well.', ex: 'Team already knows the payment API.' },
          { k: 'Weaknesses', icon: 'alert', c: 'red', d: 'Internal. Where the team is short.', ex: 'No mobile developer.' },
          { k: 'Opportunities', icon: 'trend', c: 'sol', d: 'External. Chances to gain.', ex: 'New government e-wallet grant.' },
          { k: 'Threats', icon: 'bolt', c: 'red', d: 'External risks.', ex: 'A rival app launches first.' },
          { k: 'Stakeholder map', icon: 'map', c: 'amber', d: 'Places stakeholders by influence and interest levels. Helps prioritise their involvement.', ex: 'High influence + high interest: manage closely. Low + low: just monitor.' },
        ], mn: 'SW = inside the team. OT = outside world.', src: 'Ch2 s32 (examples and quadrant actions added)' },

        { t: 'tf', s: 'In a SWOT analysis, opportunities and threats are internal factors of the team.', a: false, trap: 'internal', why: 'Strengths and weaknesses are internal; opportunities and threats are external.' },
        { t: 'tf', s: 'A stakeholder map categorises stakeholders by their influence and interest levels.', a: true, why: 'Stakeholder mapping uses influence and interest, which helps prioritise stakeholder involvement.' },

        { t: 'tiles', h: 'Analysis: is it worth pursuing?', items: [
          { k: 'Technical feasibility', icon: 'gear', c: 'sol', d: 'Can it be built with the available technology and skills?', ex: 'Can our servers handle 10,000 users at once?' },
          { k: 'Financial feasibility', icon: 'coin', c: 'biz', d: 'Can we afford it, and is it worth the cost?', ex: 'Will subscriptions cover the RM 200k build cost?' },
          { k: 'Operational feasibility', icon: 'users', c: 'mgt', d: 'Will the organisation and users actually run and use it?', ex: 'Will clinic staff adopt the new booking screen?' },
          { k: 'Risk assessment', icon: 'shield', c: 'red', d: 'Assess risks early with Agile-friendly methods. Prioritise manageable, valuable requirements.', ex: 'Build a small test of the risky integration in sprint 1.' },
        ], mn: 'Feasibility = <b>T</b>ech, <b>F</b>inance, <b>O</b>perations: "Too Few Options?"', src: 'Ch2 s33 (definitions and examples added)' },

        { t: 'sort', q: 'Which feasibility check is this?', bins: ['Technical', 'Financial', 'Operational'], items: [
          ['Does our cloud plan support real-time video?', 0],
          ['Will revenue cover the licence fees?', 1],
          ['Will nurses use the system during busy shifts?', 2],
          ['Does the team have the skills for machine learning?', 0],
          ['Is the return worth the RM 500k budget?', 1],
          ['Does the new workflow fit how the warehouse runs?', 2],
        ], why: 'Technical = can it be built; financial = can we afford it; operational = will it be used and run.' },

        { t: 'tf', s: 'Agile promotes early feasibility checks and risk assessment to avoid wasted time and resources.', a: true, why: 'Project analysis evaluates whether a project is worth pursuing. Agile checks technical, financial and operational feasibility early. Past-paper question.' },

        { t: 'versus', h: 'Where requirements live', a: { k: 'Fixed requirements document', c: 'red', icon: 'doc', pts: ['Written once upfront', 'Hard to change'] }, b: { k: 'Product Backlog', c: 'teal', icon: 'clipboard', pts: ['Lists features as user stories', 'Continuously refined', 'Easy to reprioritise'] }, line: 'Agile keeps requirements in a dynamic backlog, not fixed documents.', src: 'Ch2 s34' },

        { t: 'viz', id: 'moscow', h: 'MoSCoW prioritisation', cap: 'Tap each layer. Note that Won\'t means not in this release, not never.', src: 'Ch2 s35' },

        { t: 'tf', s: 'In MoSCoW, a "Won\'t have" item is permanently rejected from the product.', a: false, trap: 'permanently rejected', why: 'Won\'t have (now) means excluded from this release. It can return in a later release.' },
        { t: 'mcq', sc: 'A banking app team must launch in 8 weeks. Without secure login the app is illegal to release. A dark-mode theme would be nice if time allows.', q: 'How should secure login and dark mode be classified?', o: ['Login = Must, dark mode = Could', 'Login = Should, dark mode = Won\'t', 'Login = Must, dark mode = Must', 'Login = Could, dark mode = Should'], a: 0, why: 'Must = critical, release fails without it. Could = nice to include if possible.' },

        { t: 'recall', q: 'Name the 4 MoSCoW levels and the 3 feasibility checks.', a: ['Must have: critical', 'Should have: important, not essential', 'Could have: nice if possible', 'Won\'t have (now): excluded from this release', 'Technical feasibility', 'Financial feasibility', 'Operational feasibility'], hint: 'MoSCoW; "Too Few Options?"' },
      ] },

    // ───────────────────────── c2f ─────────────────────────
    { id: 'c2f', title: 'Treat and monitor: tools and two real cases', mins: 8, day: 2,
      reels: [
        { t: 'hook', big: 'Plans slip. Agile spots it in days, not months.', sub: 'Timeboxes, burndown charts, Kanban, standups and retros. Then one success and one failure.', icon: 'chart' },

        { t: 'tiles', h: 'Treat: timeboxing', items: [
          { k: 'Fixed time period', icon: 'timer', c: 'pink', d: 'Work done within strict time limits: sprints, iterations.', ex: 'Sprint ends Friday, whatever is unfinished goes back to the backlog.' },
          { k: 'Focus on priorities', icon: 'target', c: 'pink', d: 'Forces the team to deliver the highest-value tasks in the time available.' },
          { k: 'Less risk', icon: 'shield', c: 'pink', d: 'Reduces scope creep and the risk of endless delays.' },
        ], src: 'Ch2 s36' },

        { t: 'viz', id: 'burndown', h: 'Monitor: burndown chart', cap: 'Toggle on-track, behind, ahead. Actual line above the ideal line = behind; act quickly.', src: 'Ch2 s37' },

        { t: 'tf', s: 'A burndown chart tracks work completed against budget spent.', a: false, trap: 'budget spent', why: 'A burndown chart tracks remaining work against time. It shows sprint progress and detects delays early.' },
        { t: 'mcq', sc: 'Day 6 of a 10-day sprint. The ideal line says 40 hours of work should remain, but the actual line shows 65 hours left.', q: 'What does the burndown tell the team?', o: ['Behind schedule; take corrective action now', 'Ahead of schedule; add more work', 'Over budget; cut costs', 'On track; no action needed'], a: 0, why: 'Actual above ideal = more work remains than planned, so the sprint is slipping. Burndowns detect delays early.' },

        { t: 'viz', id: 'kanban', h: 'Monitor: Kanban board', cap: 'Tap cards to pull them across. Watch what happens when In Progress hits its WIP (work-in-progress) limit.', src: 'Ch2 s38' },

        { t: 'tiles', h: 'Two team rituals', items: [
          { k: 'Daily standup', icon: 'chat', c: 'teal', d: '15 minutes daily. Keeps the team aligned and highlights blockers fast. Three questions: yesterday, today, blockers.', ex: '"Yesterday: login API. Today: tests. Blocked: no test server."' },
          { k: 'Retrospective', icon: 'loop', c: 'teal', d: 'End of each sprint. What worked, what did not. Adjust processes for future improvement.', ex: 'Team agrees smaller stories after one sprint overran.' },
        ], src: 'Ch2 s39–40 (examples added)' },

        { t: 'tf', s: 'Retrospectives are held only once, at the end of the project.', a: false, trap: 'only once, at the end of the project', why: 'Retrospectives are held at the end of each sprint, a continuous feedback loop for learning and improvement.' },
        { t: 'tf', s: 'The daily standup is a 60-minute meeting where the team answers three questions.', a: false, trap: '60-minute', why: 'It is a 15-minute daily meeting. The team answers what I did yesterday, what I will do today, and what is blocking me.' },

        { t: 'case', h: 'FBI Sentinel: failure turned success', beats: [
          { k: 'Waterfall fails', d: 'Large US FBI (Federal Bureau of Investigation) system failed under Waterfall, the traditional plan-everything-first approach.', c: 'red' },
          { k: 'Restart with Scrum', d: 'Short sprints delivered working increments; frequent demos kept stakeholders engaged; adapted quickly.', c: 'teal' },
          { k: 'Burndown visibility', d: 'Clear view of completed vs pending work. Accountability, less miscommunication.', c: 'teal' },
          { k: 'Retros + empowered teams', d: 'Retrospectives improved the process. Motivated, self-organizing teams.', c: 'teal' },
          { k: 'Result', d: 'Delivered faster at lower cost, happier stakeholders. Agile works in large government organisations.', c: 'sol' },
        ], moral: 'Sprints, demos, burndowns and retros rescued a failing government project.', src: 'Ch2 s41–44 (FBI expansion added)' },

        { t: 'case', h: 'Healthcare.gov: a launch that collapsed', beats: [
          { k: 'Waterfall plan', d: 'US health-insurance website built with a traditional, rigid Waterfall approach.', c: 'red' },
          { k: 'No iterative monitoring', d: 'No Agile-style monitoring or iteration, so problems were not caught and fixed in time.', c: 'red' },
          { k: 'Launch failure', d: 'Delays and technical failures. A high-profile collapse.', c: 'red' },
        ], moral: 'Rigid planning without iterative monitoring could not adapt in time.', src: 'Ch2 s45 (website description added)' },

        { t: 'sort', q: 'Identify, analyse, treat or monitor?', bins: ['Identify', 'Analyse', 'Treat', 'Monitor'], items: [
          ['Write the project vision', 0],
          ['List stakeholders', 0],
          ['Check feasibility', 1],
          ['MoSCoW prioritisation', 1],
          ['Timeboxing', 2],
          ['Risk control', 2],
          ['Burndown chart', 3],
          ['Retrospective', 3],
        ], why: 'Identify: vision, stakeholders, requirements. Analyse: feasibility, prioritisation. Treat: timeboxing, risk control. Monitor: burndown, Kanban, retrospectives.' },

        { t: 'tf', s: 'Healthcare.gov, a US health-insurance website, failed partly because it lacked iterative monitoring.', a: true, why: 'It used a traditional Waterfall approach. Lack of iterative monitoring meant it could not adapt to problems in time.' },

        { t: 'recall', q: 'The daily standup: length and its 3 questions.', a: ['15 minutes, daily', 'What did I do yesterday?', 'What will I do today?', 'What is blocking me?'], hint: 'Past, present, problem' },
      ] },

    // ───────────────────────── c2g ─────────────────────────
    { id: 'c2g', title: 'Documenting planning: levels and living documents', mins: 8, day: 2,
      reels: [
        { t: 'hook', big: 'Plan just enough now. Refine all the time.', sub: 'Agile documents are light and living. Five planning levels, from long-term vision to today.', icon: 'layers' },

        { t: 'versus', h: 'Documentation styles',
          a: { k: 'Predictive', c: 'red', icon: 'doc', pts: ['Months of detailed docs before work starts', 'Heavy, upfront, fixed'] },
          b: { k: 'Agile', c: 'teal', icon: 'sprout', pts: ['Lightweight, living documents', 'Only what is useful', 'Communication over paperwork'] },
          line: 'Agile documents just enough and focuses on value over paperwork.', src: 'Ch2 s48, s61' },

        { t: 'viz', id: 'planning-onion', h: 'The 5 planning levels', cap: 'Tap each ring from outside in. Outer rings look far ahead with little detail; inner rings are near-term and detailed.', src: 'Ch2 s49–51' },

        { t: 'tf', s: 'In Agile, planning happens only once, before development starts.', a: false, trap: 'only once', why: 'Agile plans at five levels and never stops: vision, roadmap, release, sprint and daily re-planning.' },
        { t: 'order', q: 'Put the 5 Agile planning levels from longest horizon to shortest.', items: ['Product vision', 'Product roadmap', 'Release plan', 'Sprint plan', 'Daily plan'] },

        { t: 'tiles', h: 'The three outer levels', items: [
          { k: 'Vision', icon: 'eye', c: 'amber', d: 'The "why": long-term purpose. Covers what, who, why, when, constraints, assumptions. Aligns team, avoids scope drift.', ex: '"Provide students with a seamless e-learning experience."' },
          { k: 'Roadmap', icon: 'map', c: 'mgt', d: 'High-level timeline of themes and epics (big feature groups): releases, milestones, dependencies. Evolves with input, unlike a rigid Gantt chart.' },
          { k: 'Release plan', icon: 'rocket', c: 'sol', d: 'Groups backlog features into deliverable releases. Value delivered incrementally; balances scope, time and quality.' },
        ], src: 'Ch2 s49–54' },

        { t: 'compare', h: 'Sprint planning vs daily planning', cols: ['Aspect', 'Sprint planning', 'Daily planning (Daily Scrum)'], rows: [
          ['When', 'Start of each 1–4 week sprint', 'Every day, 15 min, same time and place'],
          ['Does what', 'Selects items from the product backlog', 'Re-plans the day to meet the sprint goal'],
          ['Output', 'Sprint goal + tasks', 'Next steps, owners, escalated blockers'],
          ['Updates', 'Stories broken into tasks, effort, commitment', 'Task board, work-in-progress limits, burndown trend'],
        ], src: 'Ch2 s51, s55–56' },

        { t: 'tf', s: 'The Daily Scrum is a status report delivered to the manager.', a: false, trap: 'status report', why: 'It is not a status report. It is a micro-planning session where the whole team re-plans the day to protect the sprint goal.' },
        { t: 'tf', s: 'Agile roadmaps are fixed contracts, like rigid Gantt charts.', a: false, trap: 'fixed contracts', why: 'Agile roadmaps evolve with stakeholder input and changing requirements. They are guidelines, not fixed contracts.' },

        { t: 'compare', h: 'Product backlog vs sprint backlog', cols: ['Aspect', 'Product backlog', 'Sprint backlog'], rows: [
          ['What', 'Master list of all requirements', 'Subset of the product backlog'],
          ['Contents', 'User stories', 'Tasks for the current sprint'],
          ['Role', 'Single source of truth', 'Team\'s immediate work, visible to all'],
          ['Changes', 'Continuously refined (grooming)', 'Changes as insights appear in the sprint'],
        ], src: 'Ch2 s57–58' },

        { t: 'tiles', h: 'More living documents', items: [
          { k: 'Definition of Done', icon: 'check', c: 'sol', d: 'Checklist of criteria for "done". Ensures quality and consistency; avoids ambiguity.', ex: 'Tested, documented, integrated.' },
          { k: 'Kanban board', icon: 'board', c: 'teal', d: 'Living documentation: To Do, In Progress, Done. Real-time status, spots bottlenecks, replaces long reports.' },
          { k: 'Lightweight planning', icon: 'sprout', c: 'teal', d: 'Plan only what is needed. Avoid unused documents. Communication over paperwork.' },
        ], src: 'Ch2 s59–61' },

        { t: 'sort', q: 'Product backlog, sprint backlog or Definition of Done?', bins: ['Product backlog', 'Sprint backlog', 'Definition of Done'], items: [
          ['Every user story for the whole product', 0],
          ['Groomed and reprioritised throughout the project', 0],
          ['Tasks the team committed to for this 2-week sprint', 1],
          ['Subset of stories pulled in at sprint planning', 1],
          ['Code tested, documented and integrated', 2],
          ['Shared checklist that removes "is it finished?" arguments', 2],
        ], why: 'Product backlog = master list. Sprint backlog = this sprint\'s tasks. DoD = quality checklist.' },

        { t: 'case', h: 'Spotify model: Agile at scale', beats: [
          { k: 'Squads', d: 'Small, autonomous teams. They plan sprints.', c: 'teal' },
          { k: 'Tribes', d: 'Groups of squads. Align squad work into broader goals.', c: 'mgt' },
          { k: 'Company', d: 'Sets the high-level vision.', c: 'amber' },
          { k: 'Light tools', d: 'Visual roadmaps (guidelines, not contracts), evolving backlogs, Kanban, backlog refinement. No Gantt charts.', c: 'sol' },
          { k: 'Minimal docs', d: 'Only what supports collaboration. Teams empowered to adjust plans.', c: 'sol' },
        ], moral: 'Spotify scaled Agile with lightweight, visual planning at squad, tribe and company levels.', src: 'Ch2 s62–64' },

        { t: 'tf', s: 'At Spotify, tribes are the small autonomous teams that plan sprints.', a: false, trap: 'tribes', why: 'Squads are the small autonomous teams that plan sprints. Tribes align squads into broader goals; the company sets the vision.' },

        { t: 'recall', q: 'The 5 planning levels, one key point each.', a: ['Vision: long-term purpose, the why', 'Roadmap: high-level timeline of themes/epics', 'Release plan: what fits the next release(s)', 'Sprint plan: 1–4 week goal and selected stories', 'Daily plan: Daily Scrum re-planning'], hint: 'Very Rarely Run Short Days' },
      ] },
  ],

  flash: [
    // c2a
    { l: 'c2a', f: 'Agile Project Management in one line', b: 'A <b>flexible, iterative</b> approach that delivers value early and continuously, with collaboration, feedback and adaptation.' },
    { l: 'c2a', f: 'Three shortcomings of traditional approaches', b: 'Fixed scope, rigid planning, late delivery.' },
    { l: 'c2a', f: 'Agile\'s three responses', b: 'Flexibility to change at any stage; small increments delivered frequently; continuous stakeholder engagement.' },
    { l: 'c2a', f: 'Agile Manifesto: when, who, what', b: '<b>2001</b>, <b>17</b> software experts, <b>4</b> core values + <b>12</b> guiding principles.' },
    { l: 'c2a', f: 'Methodologies founded on the Manifesto', b: 'Scrum, Kanban, XP (Extreme Programming).' },
    { l: 'c2a', f: 'Agile mindset', b: 'Adaptability and collaboration, continuous value, experimentation and learning, as team culture beyond frameworks.' },
    { l: 'c2a', f: 'Scrum roles and events', b: 'Roles: Product Owner, Scrum Master, Dev Team.<br>Events: Sprint (2–4 weeks), Standup, Retrospective.' },
    // c2b
    { l: 'c2b', f: 'Value 1', b: '<b>Individuals and interactions</b> over processes and tools.' },
    { l: 'c2b', f: 'Value 2', b: '<b>Working software</b> over comprehensive documentation.' },
    { l: 'c2b', f: 'Value 3', b: '<b>Customer collaboration</b> over contract negotiation.' },
    { l: 'c2b', f: 'Value 4', b: '<b>Responding to change</b> over following a plan.' },
    { l: 'c2b', f: 'Does "X over Y" mean Y is worthless?', b: 'No. Y still has value; X is valued more. E.g. documentation is helpful but secondary.' },
    { l: 'c2b', f: 'Hook for the 4 values', b: '4 Ps: People, Product, Partner, Pivot.' },
    // c2c
    { l: 'c2c', f: 'Hook for all 12 principles', b: '"<b>C</b>ustomers <b>W</b>ant <b>F</b>requent <b>B</b>uilds, <b>M</b>aking <b>F</b>riends. <b>W</b>ork <b>S</b>teady, <b>T</b>hink <b>S</b>imple, <b>S</b>elf-<b>R</b>eflect."' },
    { l: 'c2c', f: 'Principle 1 + Scrum example', b: 'Satisfy the customer through early, continuous delivery of valuable software. Frequent demos on FBI Sentinel (large US government project).' },
    { l: 'c2c', f: 'Principle 2 + Scrum example', b: 'Welcome changing requirements, even late; change = competitive advantage. Sprint planning and backlog adjustments.' },
    { l: 'c2c', f: 'Principle 3 + Scrum example', b: 'Deliver working software frequently, prefer shorter (2–4 weeks). Scrum increments.' },
    { l: 'c2c', f: 'Principle 4 + Scrum example', b: 'Business people and developers work together daily. Daily standups.' },
    { l: 'c2c', f: 'Principle 5 + Scrum example', b: 'Build around motivated individuals; give support and trust. Self-organizing teams.' },
    { l: 'c2c', f: 'Principle 6 + Scrum example', b: 'Face-to-face conversation is most efficient and effective. Standups, retrospectives.' },
    // c2d
    { l: 'c2d', f: 'Principle 7', b: 'Working software is the <b>primary measure of progress</b>, not documents or reports.' },
    { l: 'c2d', f: 'Principle 8 + Scrum example', b: 'Sustainable pace, constant indefinitely; avoid burnout. Maintain constant velocity.' },
    { l: 'c2d', f: 'Principle 9 + example', b: 'Continuous attention to technical excellence and good design enhances agility. Definition of Done.' },
    { l: 'c2d', f: 'Principle 10', b: 'Simplicity: the art of <b>maximising the amount of work not done</b>.' },
    { l: 'c2d', f: 'Principle 11 + Scrum example', b: 'Best architectures, requirements and designs emerge from self-organizing teams. Empowered dev teams.' },
    { l: 'c2d', f: 'Principle 12 + Scrum example', b: 'Reflect at regular intervals, then tune and adjust behaviour. Retrospectives.' },
    // c2e
    { l: 'c2e', f: 'Why identification and monitoring matter', b: 'Identification makes scope, risks and resources clear early and aligns stakeholders. Monitoring is the feedback loop that tracks progress and adapts the plan.' },
    { l: 'c2e', f: 'Vision and stakeholders', b: 'Vision = overall goal and purpose. Stakeholders = customers, users, sponsors. Align expectations early to avoid conflicts.' },
    { l: 'c2e', f: 'SWOT', b: 'Strengths, Weaknesses (internal); Opportunities, Threats (external).' },
    { l: 'c2e', f: 'Stakeholder map', b: 'Places stakeholders by <b>influence</b> and <b>interest</b>; helps prioritise involvement.' },
    { l: 'c2e', f: '3 feasibility checks', b: 'Technical, financial, operational. Plus early risk assessment.' },
    { l: 'c2e', f: 'Where Agile keeps requirements', b: 'A dynamic <b>Product Backlog</b> of user stories, continuously refined. Not fixed documents.' },
    { l: 'c2e', f: 'MoSCoW', b: 'Must (critical), Should (important, not essential), Could (nice if possible), Won\'t have now (excluded from this release).' },
    // c2f
    { l: 'c2f', f: 'Timeboxing', b: 'Fixed time periods (sprints). Focus on priorities; reduces scope creep and endless delays.' },
    { l: 'c2f', f: 'Burndown chart', b: 'Remaining work vs time. Visual sprint progress; detects delays early.' },
    { l: 'c2f', f: 'Kanban board', b: 'To Do → In Progress → Done. Visualises work and bottlenecks; continuous flow.' },
    { l: 'c2f', f: 'Retrospective', b: 'End of each sprint: what worked, what did not, adjust the process.' },
    { l: 'c2f', f: 'Daily standup', b: '15 minutes. Yesterday? Today? What is blocking me?' },
    { l: 'c2f', f: 'FBI Sentinel', b: 'Large US FBI system. Failed under Waterfall; restarted with Scrum. Sprints, demos, burndowns, retros, self-organizing teams. Faster, cheaper. Success.' },
    { l: 'c2f', f: 'Healthcare.gov', b: 'US health-insurance website. Traditional Waterfall; delays and technical failures. Lack of iterative monitoring caused collapse.' },
    { l: 'c2f', f: 'Identify / Analyse / Treat / Monitor tools', b: 'Identify: vision, stakeholders, requirements. Analyse: feasibility, prioritisation. Treat: timeboxing, risk control. Monitor: burndown, Kanban, retros.' },
    // c2g
    { l: 'c2g', f: 'Agile vs predictive documentation', b: 'Predictive: heavy, upfront. Agile: lightweight, living documents; value over paperwork.' },
    { l: 'c2g', f: '5 planning levels', b: 'Vision → Roadmap → Release → Sprint → Daily.' },
    { l: 'c2g', f: 'Daily planning (Daily Scrum)', b: '15 min, same time/place, whole team. Re-plan the day to meet the sprint goal. Not a status report.' },
    { l: 'c2g', f: 'Product backlog vs sprint backlog', b: 'Product: master list of all requirements as user stories, single source of truth. Sprint: subset, tasks for the current sprint.' },
    { l: 'c2g', f: 'Definition of Done', b: 'Checklist for "done", e.g. tested, documented, integrated. Ensures quality.' },
    { l: 'c2g', f: 'Spotify model', b: 'Squads (small autonomous teams, plan sprints) → tribes (align squads) → company (vision). Roadmaps as guidelines; Kanban; minimal docs.' },
    { l: 'c2g', f: 'Key idea of Agile planning', b: 'Plan just enough now, refine continuously.' },
  ],

  cram: [
    { h: 'Agile vs traditional', items: ['Traditional: fixed scope, rigid plan, late delivery', 'Agile: flexible, iterative, value early and continuously', 'Agile: change at any stage, small frequent increments, constant stakeholder engagement'] },
    { h: 'Manifesto facts', items: ['2001, 17 software experts', '4 core values + 12 guiding principles', 'Base of Scrum, Kanban, XP', 'Agile = mindset + values + principles; Scrum = practical application'] },
    { h: '4 values (People, Product, Partner, Pivot)', items: ['Individuals and interactions over processes and tools', 'Working software over comprehensive documentation', 'Customer collaboration over contract negotiation', 'Responding to change over following a plan', 'Right side still has value'] },
    { h: '12 principles: "Customers Want Frequent Builds, Making Friends. Work Steady, Think Simple, Self-Reflect."', items: ['1 Customer satisfaction, early delivery (FBI demos)', '2 Welcome change, even late (backlog adjustments)', '3 Deliver frequently, 2–4 weeks (increments)', '4 Business + devs daily (standups)', '5 Motivated individuals (self-organizing teams)', '6 Face-to-face (standups, retros)', '7 Working software = progress', '8 Sustainable pace (constant velocity)', '9 Technical excellence (DoD)', '10 Simplicity: maximise work not done', '11 Self-organizing teams (empowered)', '12 Reflect and adjust (retrospectives)'] },
    { h: 'Scrum', items: ['Sprints 2–4 weeks', 'Roles: Product Owner, Scrum Master, Dev Team', 'Events: Sprint, Standup, Retrospective', 'Standup: 15 min; yesterday, today, blockers'] },
    { h: 'Identify, analyse, treat, monitor', items: ['Identify: vision, stakeholders (SWOT, stakeholder map by influence/interest), requirements', 'Analyse: technical/financial/operational feasibility, risk, MoSCoW', 'Treat: timeboxing, risk control', 'Monitor: burndown (remaining work vs time), Kanban, retrospectives'] },
    { h: 'Cases', items: ['FBI Sentinel: Waterfall failed → Scrum; sprints, demos, burndowns, retros; faster and cheaper', 'Healthcare.gov: Waterfall, no iterative monitoring → delays, technical failure', 'Spotify: squads (plan sprints) → tribes (align) → company (vision); roadmaps as guidelines'] },
    { h: 'Documenting planning', items: ['Predictive = heavy upfront docs; Agile = lightweight, living', 'Levels: Vision → Roadmap → Release → Sprint → Daily', 'Product backlog = master list; sprint backlog = this sprint\'s tasks', 'DoD = tested, documented, integrated', 'Kanban board = living documentation', 'Plan just enough now, refine continuously'] },
  ],
});
