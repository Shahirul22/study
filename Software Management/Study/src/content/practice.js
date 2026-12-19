// Case-study practice: Agile and DSDM practice questions (ParcelPro, EventSphere, UniManage, ShopFlow).
// Standalone set: shown as "Midterm practice" on the home screen, separate from the Exam lab and not part of any day.
// Model answers are suggested, not official. Slide refs: Ch1..Ch5 = chapter decks, "Add." = Ch2 additional notes on user stories.

(function () {
const GROUP = 'Midterm practice questions: Agile and DSDM';

/* ---------- case texts (restated inside every write question that uses them) ---------- */
const PP_BRIEF = `<b>Case: ParcelPro</b><br>
ParcelPro Logistics, a Malaysian delivery company, is building ParcelPro, a cloud logistics platform for parcel tracking, delivery scheduling and warehouse work. Features: (1) customer registration and parcel booking; (2) real-time parcel tracking; (3) delivery route optimisation; (4) driver assignment and delivery status updates; (5) automated SMS and email notifications.<br>
Management wants the first operational release within 16 weeks. The team uses Agile with two-week sprints, involves warehouse managers, drivers and customer service staff in regular discussions, delivers working features every sprint and updates requirements from stakeholder feedback.`;

const PP_SPRINT = `<b>ParcelPro, Sprint 3</b> (10 working days, goal: real-time parcel tracking). On Day 7 the Burndown Chart shows remaining effort has not decreased for four days. Developers cannot integrate the GPS tracking service with the existing delivery management system.`;

const ES_BRIEF = `<b>Case: EventSphere</b><br>
EventSphere Technologies is building an online event and ticket booking platform: customers browse events, buy tickets, pay online and receive digital tickets. The team uses Agile from the start:<br>
1. Event organisers and customers give regular feedback during development.<br>
2. Working features are demonstrated at the end of every two-week sprint.<br>
3. Requirements are updated when event organisers request new features.<br>
4. Developers, testers and business representatives communicate regularly to resolve issues.`;

const ES_REQ = `A junior systems analyst submitted: <i>"The development team must configure a PostgreSQL database with AES-256 encryption and implement a payment processing API with a response time of less than 1.5 seconds."</i>`;

const UM_SETUP = `<b>Case: UniManage (setup)</b><br>
Global Education University is replacing manual student and academic processes with UniManage, in three modules: (1) admission and registration; (2) course enrolment and scheduling; (3) examination results and records. It must go live within 12 months, comply with data protection policies and integrate with the existing finance and library systems. The budget is fixed; funding for each Increment is approved only after management reviews the updated Business Case. Roles: Project Manager Mr. Daniel; Business Visionary Dr. Farah; Technical Coordinator Mr. Jason; Business Analyst Ms. Aina; Solution Development Team = internal developers. Management will review the benefits after implementation.`;

const UM_EVENTS = `<b>Case: UniManage (what happened)</b><br>
<b>Feasibility:</b> Mr. Daniel had Ms. Aina prepare detailed screen designs and database structures for all three modules before feasibility was evaluated, and excluded Mr. Jason and the Business Advisors.<br>
<b>Foundations:</b> all 100 requirements were called equally important, so no MoSCoW. Mr. Daniel wrote the Delivery Plan alone; it had no Increment delivery dates.<br>
<b>Evolutionary Development:</b> fixed Timeboxes, but Mr. Daniel assigned tasks directly to developers and approved new faculty features mid-Timebox.<br>
<b>Deployment:</b> the Increment 1 (registration) plan has only the go-live date and staff training: no rollback procedure, no Technical Coordinator confirmation.`;

const SF_BRIEF = `<b>Case: ShopFlow</b><br>
RetailPro Group (35 outlets) is replacing manual processes with ShopFlow: (1) product and inventory management; (2) point-of-sale transactions; (3) supplier and purchase orders; (4) sales reporting and analytics. First deployment within nine months, fixed budget, DSDM, and integration with existing payment gateways and accounting software.<br>
The Business Visionary named inventory management the most critical feature, but the Project Manager insisted all four modules be finished before the first deployment. In Foundations, 90 requirements were not prioritised and integration information was incomplete. In Evolutionary Development, payment gateway integration needed more work, and the Project Manager extended the current Timebox instead of reviewing remaining requirements and priorities with the Business Ambassador.`;

/* =====================================================================
   Drill 0: the answering method
   ===================================================================== */
EXAM.gym.push({
  id: 'pq0', group: GROUP, title: 'Case-study answers: the method', mins: 8,
  reels: [
    { t: 'hook', big: 'Concept, evidence, impact. Every point.', sub: 'The three-part sentence that scores in case-study questions.', icon: 'target' },
    { t: 'steps', h: 'Build every point in three moves', src: 'added', items: [
      { k: 'Concept', d: 'Name the exact course term: Timeboxing, MoSCoW, Delivery Plan, Business Visionary, management by exception.' },
      { k: 'Evidence', d: 'Point to the case sentence, with the person and role: "Mr. Daniel (Project Manager) approved new features mid-Timebox."' },
      { k: 'Impact or fix', d: 'Say what it does to time, cost, scope, quality or people, or how your fix solves that exact problem.' } ] },
    { t: 'tiles', h: 'Read the command word first', src: 'added', items: [
      { k: 'Identify', icon: 'search', d: 'Name it plus one line of case evidence. 1 to 2 sentences.' },
      { k: 'Explain', icon: 'chat', d: 'Concept plus how it works, tied to the case. 3 to 4 sentences.' },
      { k: 'Analyse', icon: 'brain', d: 'What DSDM says, what the case did, the impact on delivery.', ex: 'DSDM says → UniManage did → impact' },
      { k: 'Suggest', icon: 'wrench', d: 'A practice, who does it, how it fixes the problem you identified.' },
      { k: 'Compare', icon: 'scale', d: 'A table: side A with case example, side B, impact per row.' } ],
      mn: 'Count the number asked (TWO, THREE) and number your points.' },
    { t: 'mcq', sc: 'Question: "Identify ONE planning issue in UniManage that deviates from DSDM and analyse its impact."', q: 'Which answer scores best?', o: ['No MoSCoW: DSDM requires a Prioritised Requirements List in Foundations, but all 100 UniManage requirements were called equally important. With fixed time and budget there are no Could Haves to drop, so any slip threatens the 12-month deadline.', 'The project manager was bad at planning.', 'MoSCoW means Must, Should, Could, Won\'t Have.', 'UniManage had 100 requirements and three modules.'], a: 0,
      why: 'It has all three parts: concept (PRL/MoSCoW), case evidence (100 equal requirements), impact (no contingency, deadline risk). The others are only opinion, only theory, or only the case.' },
    { t: 'tf', s: 'In a "recommend" question, any correct DSDM practice earns full marks even if it does not fix a problem from the case.', a: false, trap: 'even if it does not fix a problem from the case',
      why: 'A recommendation must be tied to a specific case problem and explain how it fixes it. A correct but unrelated practice shows theory only.' },
    { t: 'recall', q: 'Name the three parts of every scoring point.', a: ['Concept (exact course term)', 'Evidence from the case (person + role)', 'Impact or how it fixes the problem'] },
  ],
});

/* =====================================================================
   Drill 1: ParcelPro (planning levels, burndown)
   ===================================================================== */
EXAM.gym.push({
  id: 'pq1', group: GROUP, title: 'ParcelPro: planning levels and a stuck sprint', mins: 15,
  reels: [
    { t: 'hook', big: 'Five planning levels, one stuck burndown', sub: 'Plan from vision to today, then rescue Sprint 3.', icon: 'map' },
    { t: 'brief', h: 'ParcelPro', b: PP_BRIEF },
    { t: 'viz', id: 'planning-onion', h: 'Five Levels of Agile Planning', cap: 'Tap each ring. Outer = long horizon, coarse detail; inner = days, fine detail.', src: 'Ch2 s49–51' },
    { t: 'match', q: 'ParcelPro: match each planning level to its example.', pairs: [
      ['Vision', 'Cloud platform so customers track parcels live and delivery and warehouse work runs efficiently'],
      ['Roadmap', 'Weeks 1–8 booking and drivers, weeks 9–16 tracking, later route optimisation'],
      ['Release plan', 'Week 16 release: booking, real-time tracking, driver assignment'],
      ['Sprint plan', 'Sprint 3 goal: customers see their parcel\'s live location'],
      ['Daily plan', 'Today a second developer pairs on the failing GPS call'] ] },
    { t: 'mcq', sc: 'ParcelPro: "Route optimisation and SMS/email notifications are moved to the second release; the first release at week 16 has booking, tracking and driver assignment."', q: 'Which planning level is this?', o: ['Release plan', 'Sprint plan', 'Vision', 'Daily plan'], a: 0,
      why: 'A release plan decides what fits into the next release(s) and groups features into deliverable releases (Ch2 s50, s54).' },
    { t: 'write', q: `${PP_BRIEF}<br><br>Choose THREE of the Five Levels of Agile Planning. For each, explain its purpose and give one ParcelPro example. Answer as a table: Level | Purpose | ParcelPro example.`,
      model: `<b>Vision</b> | Long-term purpose and outcomes; the "why"; keeps team and stakeholders aligned and avoids scope drift (Ch2 s50, s52) | "Give ParcelPro Logistics a cloud platform where customers track parcels in real time and the company schedules deliveries and warehouse work efficiently."<br>
<b>Release plan</b> | What fits into the next release(s); groups features so value is delivered incrementally, balancing scope, time and quality (Ch2 s50, s54) | First release at week 16 (8 two-week sprints): booking, real-time tracking, driver assignment; route optimisation and notifications in a later release.<br>
<b>Sprint plan</b> | A 1–4 week iteration goal and selected stories; team picks high-priority backlog items and breaks them into tasks (Ch2 s50, s55) | Sprint 3 goal "customers see live parcel location", with tasks: GPS API integration, tracking screen, tests.`,
      pts: ['Three correct level names', 'Purpose of each in course terms', 'Each example uses ParcelPro facts (16 weeks, 2-week sprints, the features)', 'Examples sit at the right horizon (long, release, sprint)', 'Table format used'] },
    { t: 'viz', id: 'burndown', h: 'Reading a burndown', cap: 'Toggle "behind". A line that stays flat means remaining work is not falling: something is blocked.', src: 'Ch2 s37' },
    { t: 'mcq', sc: PP_SPRINT.replace(/<[^>]+>/g, ''), q: 'What does the flat burndown tell the team?', o: ['No work is being completed, so a blocker is stopping progress and the sprint goal is at risk', 'The team is ahead of schedule', 'The sprint should be made longer', 'The chart is wrong because burndowns always fall'], a: 0,
      why: 'A burndown tracks remaining work against time and detects delays early, so corrective action can be taken (Ch2 s37).' },
    { t: 'sort', q: 'ParcelPro Sprint 3 rescue: is each action about daily work or about sprint management?', bins: ['Daily work', 'Sprint management'],
      items: [['Raise the GPS failure as a blocker at the 15-minute stand-up and act on it that day', 0], ['Split the integration task: a short spike on the GPS API alone, then the connection', 0], ['Pair a second developer on the GPS integration', 0], ['With the Product Owner, drop a Could Have such as a map animation to protect the sprint goal', 1], ['Keep Day 10 as the fixed end of the sprint', 1], ['Discuss the cause at the sprint retrospective', 1]],
      why: 'Daily plan = re-plan the day at the Daily Scrum: split, reassign, escalate blockers (Ch2 s56). Sprint management = protect the sprint goal inside a fixed timebox by adjusting scope (Ch2 s36; Ch5 s32).' },
    { t: 'tf', s: 'When the burndown stays flat, the team should extend the sprint until the tracking feature is finished.', a: false, trap: 'extend the sprint',
      why: 'Timeboxes are fixed. The team protects the goal by removing blockers and de-scoping lower-priority items, not by moving the end date (Ch2 s36; Ch5 s32).' },
    { t: 'write', q: `${PP_SPRINT}<br><br>Suggest TWO improvements the Agile team should make in daily work and sprint management to solve these problems and achieve the sprint goal.`,
      model: `The flat burndown from Day 3 to Day 7 is an early warning that the GPS integration is blocked and the tracking goal is at risk (Ch2 s37).<br>
<b>1. Use the Daily Scrum to re-plan, not report (daily work).</b> Raise the GPS problem as an impediment and act on it the same day (Ch2 s40, s56). Split it into smaller tasks (a spike on the GPS API alone, then the connection), pair or reassign developers, and show the blocker on the Team/Kanban board so the bottleneck is visible (Ch2 s38; Ch5 s30). Escalate quickly to the technical lead or GPS vendor. Small tasks finish, so the burndown moves again.<br>
<b>2. Protect the sprint goal by adjusting scope (sprint management).</b> With the Product Owner (Business Ambassador), drop Could Have items such as a map animation so effort goes to the Must Have tracking function; escalate only if a Must Have cannot be met (management by exception, Ch5 s32). Keep Day 10 fixed (Ch2 s36). Working tracking is shown at the review and the 16-week release stays on schedule; the cause goes to the retrospective (Ch2 s39).`,
      pts: ['Diagnosis: flat burndown = blocked work, goal at risk', 'Improvement 1 named (Daily Scrum / blocker removal / task splitting)', 'How it helps: specific actions on the GPS problem', 'Improvement 2 named (scope adjustment / de-scope Could Haves)', 'Timebox kept fixed and link to the 16-week release'] },
    { t: 'recall', q: 'Name the Five Levels of Agile Planning, longest horizon first.', a: ['Vision', 'Roadmap', 'Release plan', 'Sprint plan', 'Daily plan'], hint: 'From the "why" down to today.' },
  ],
});

/* =====================================================================
   Drill 2: EventSphere (Agile vs traditional, user story)
   ===================================================================== */
EXAM.gym.push({
  id: 'pq2', group: GROUP, title: 'EventSphere: Agile vs traditional, fixing a bad story', mins: 14,
  reels: [
    { t: 'hook', big: 'Turn four practices into four differences', sub: 'Then rescue a requirement that is really a technical task.', icon: 'scale' },
    { t: 'brief', h: 'EventSphere', b: ES_BRIEF },
    { t: 'compare', h: 'Agile vs traditional, through EventSphere', src: 'Ch2 s5–6, s9–12, s48', cols: ['Aspect', 'Agile (EventSphere)', 'Traditional'], rows: [
      ['Customer', 'Organisers and customers give feedback all through', 'Requirements at the start, customer sees it at acceptance'],
      ['Delivery', 'Working features shown every two-week sprint', 'One big delivery at the end'],
      ['Change', 'Requirements updated when organisers ask', 'Fixed scope; change resisted'],
      ['Communication', 'Developers, testers, business talk regularly', 'Phases hand over through documents'] ] },
    { t: 'sort', q: 'EventSphere practice → which Agile value does it show?', bins: ['Individuals and interactions', 'Working software', 'Customer collaboration', 'Responding to change'],
      items: [['Developers, testers and business representatives talk regularly to resolve issues', 0], ['Working features demonstrated at the end of every sprint', 1], ['Organisers and customers give regular feedback during development', 2], ['Requirements updated when organisers request new features', 3]],
      why: 'Each value is "X over Y": interactions over processes, working software over documentation, collaboration over contract negotiation, responding to change over following a plan (Ch2 s9–12).' },
    { t: 'mcq', sc: 'EventSphere demonstrates ticket purchase at the end of sprint 2 and organisers spot that group bookings are missing.', q: 'Which impact on delivery is best?', o: ['The gap is found early and fixed in the next sprint, avoiding costly rework found only at final acceptance', 'The project must restart from requirements', 'The contract must be renegotiated before any change', 'Nothing changes until the final release'], a: 0,
      why: 'Frequent delivery and feedback surface problems early (Ch2 s16); traditional projects find them late, as in Healthcare.gov (Ch2 s45).' },
    { t: 'write', q: `${ES_BRIEF}<br><br>Analyse the differences between the Agile approach used in EventSphere (with examples from the case) and the traditional project management approach. Explain the impact of each difference on project delivery.`,
      model: `<b>Aspect | Agile in EventSphere | Traditional | Impact</b><br>
<b>Customer involvement</b> | Organisers and customers give regular feedback (practice 1); customer collaboration over contract negotiation | Requirements at the start, customer sees the system at acceptance | Payment and booking issues found early; platform fits users; less late rework.<br>
<b>Delivery</b> | Working features demonstrated every two-week sprint (practice 2); working software is the measure of progress | One big delivery after all phases | Value and progress visible early; traditional defects appear late (Healthcare.gov).<br>
<b>Change</b> | Requirements updated when organisers ask (practice 3); welcome change | Fixed scope, heavy change control | Platform adapts to new event needs without derailing the plan.<br>
<b>Communication</b> | Developers, testers and business talk regularly (practice 4); daily, face-to-face collaboration | Separate phases, hand-offs by documents | Issues solved in days; faster delivery and higher quality.<br>
Overall: Agile is adaptive and incremental; traditional is predictive with late delivery (Ch2 s5–6, s9–17).`,
      pts: ['At least three differences', 'Each Agile side uses an EventSphere practice as example', 'Traditional side stated for each', 'Impact on delivery for each', 'Course terms (values or principles) named'] },
    { t: 'mn', h: 'What a good user story must pass', word: 'INVEST', src: 'Ch2 s71', parts: [['I', 'Independent', 'can stand alone'], ['N', 'Negotiable', 'open to discussion, not a fixed design'], ['V', 'Valuable', 'delivers benefit to a user'], ['E', 'Estimable', 'can be sized'], ['S', 'Small', 'manageable scope'], ['T', 'Testable', 'has acceptance criteria']] },
    { t: 'sort', q: 'The requirement: "The development team must configure a PostgreSQL database with AES-256 encryption and implement a payment processing API with a response time of less than 1.5 seconds." Valid criticism or not?', bins: ['Valid reason', 'Not a valid reason'],
      items: [['No user role and no "so that" benefit, so its value is unclear', 0], ['It dictates PostgreSQL, AES-256 and an API, so it is not negotiable', 0], ['It joins two unrelated pieces of work, so it is not small or independent', 0], ['It cannot be tested', 1], ['It is written from the development team\'s view, not the end user\'s', 0], ['It mentions security', 1]],
      why: 'Good stories are user-centred, describe intent not implementation and follow INVEST (Ch2 s68–71; Add. s3). "Less than 1.5 seconds" IS testable: it belongs in an acceptance criterion.' },
    { t: 'story', role: 'customer', want: 'to pay for my tickets online quickly and securely', so: 'I can confirm my booking without delay or worry about my card details', ac: ['Payment is confirmed within 1.5 seconds', 'Card and personal data are stored encrypted', 'A failed payment shows an error and no ticket is issued'], verdict: 'good', why: 'Same performance and security needs, now as testable criteria under a real user and benefit.', src: 'added' },
    { t: 'write', q: `${ES_REQ}<br><br>Analyse TWO reasons why this requirement does not follow the characteristics of a good Agile user story. Contrast the requirement with the characteristics of a good user story.`,
      model: `<b>1. No user and no benefit, so not Valuable.</b> A good story is written from the end user's view in non-technical language: "As a [role], I want [feature], so that [benefit]" (Ch2 s68; Add. s3). This one is written for the development team ("the development team must configure…") and never says who benefits, such as a ticket buyer, or why, so its value and priority cannot be judged.<br>
<b>2. Dictates the implementation, so not Negotiable.</b> Good stories describe intent, not implementation, and are "a promise for a conversation" (Ch2 s67, s70). This fixes PostgreSQL, AES-256 and an API upfront, like the course's bad example "Create a 20MB PDF upload system with 5 fields", leaving no room to discuss the best solution.<br>
(Also valid: it bundles two unrelated jobs, so it is not Independent or Small.)<br>
<b>Better:</b> "As a customer, I want to pay for my tickets online quickly and securely, so that I can confirm my booking without worry." AC: payment confirmed within 1.5 s; card data stored encrypted.`,
      pts: ['Reason 1 named with characteristic (format / Valuable)', 'Contrast: what a good story does, quoting the requirement', 'Reason 2 named with characteristic (Negotiable / intent not implementation, or Independent/Small)', 'Contrast for reason 2', 'Does not wrongly claim it is untestable; optional rewrite'] },
    { t: 'recall', q: 'Name the 4 Agile values.', a: ['Individuals and interactions over processes and tools', 'Working software over comprehensive documentation', 'Customer collaboration over contract negotiation', 'Responding to change over following a plan'] },
  ],
});

/* =====================================================================
   Drill 3: UniManage (phase planning, deviations, recommendations)
   ===================================================================== */
EXAM.gym.push({
  id: 'pq3', group: GROUP, title: 'UniManage: planning by phase, spotting deviations', mins: 20,
  reels: [
    { t: 'hook', big: 'Who plans what, in which phase?', sub: 'Then catch where Mr. Daniel broke DSDM, and fix it.', icon: 'compass' },
    { t: 'brief', h: 'UniManage: the project', b: UM_SETUP },
    { t: 'brief', h: 'UniManage: what happened', b: UM_EVENTS },
    { t: 'viz', id: 'dsdm-lifecycle', h: 'Planning through the DSDM lifecycle', cap: 'Tap Feasibility, Foundations, Evolutionary Development, Deployment and Post-Project. Note who plans and whether the PM is involved.', src: 'Ch4 s3–23' },
    { t: 'sort', q: 'UniManage: in which phase does each planning activity belong?', bins: ['Feasibility', 'Foundations', 'Evolutionary Development', 'Deployment', 'Post-Project'],
      items: [['Just enough work to judge if UniManage is viable and cost-effective; plan Foundations in detail', 0], ['Baseline the Delivery Plan and commit the Increment 1 date', 1], ['Build the MoSCoW-prioritised requirements list', 1], ['Developers plan tasks at Timebox Kick-off', 2], ['Add rollback options and update the Delivery Plan for go-live', 3], ['Review the Business Case to release funding for the next Increment', 3], ['Measure whether registration really became faster after months of use', 4]],
      why: 'Ch4 s10–12 Feasibility; s13–15 Foundations; s18 Timebox planning; s20–21 and s23 Deployment and end of Increment; s22–23 Post-Project.' },
    { t: 'sort', q: 'UniManage: who is responsible?', bins: ['Mr. Daniel (Project Manager)', 'Dr. Farah (Business Visionary)', 'Mr. Jason (Technical Coordinator)', 'Solution Development Team'],
      items: [['Builds the Delivery Plan collaboratively', 0], ['Owns the benefits assessment after go-live', 1], ['Technical transition into live use, including rollback', 2], ['Plans each Timebox at Kick-off', 3], ['Business change during Deployment, e.g. new registration procedures and training', 1], ['Defines the solution architecture for finance and library integration', 2], ['Protects the team from distractions and manages by exception', 0]],
      why: 'Ch4 s16–24; Ch5 s5–7. The Visionary owns business change and benefits; the Technical Coordinator owns technical coherence; the team owns Timebox Plans; the PM facilitates.' },
    { t: 'tf', s: 'Mr. Daniel should lead the benefits review in the Post-Project phase.', a: false, trap: 'Mr. Daniel',
      why: 'There is no PM involvement Post-Project because the project is closed; benefits assessment is owned by the Business Visionary, Dr. Farah (Ch4 s22–23).' },
    { t: 'tf', s: 'At the end of Feasibility, the Delivery Plan describes the next few weeks in detail, a high-level outline of the first Increment, and possibly proposed dates for future Increments.', a: true,
      why: 'Ch4 s12. Detail for Evolutionary Development and Deployment cannot be planned yet.' },
    { t: 'write', q: `${UM_SETUP}<br><br>Explain the planning activities that should take place, and the responsible DSDM roles, in the <b>Feasibility</b> and <b>Foundations</b> phases.`,
      model: `<b>Feasibility</b> | Just enough effort to decide if UniManage is feasible (business and technical) and cost-effective, not detailed designs (Ch4 s10–11). Outline Business Case and high-level risks such as data protection and finance/library integration (Ch5 s12, s35). Outline the six Foundations products, plan Foundations in detail, approximate size and duration against 12 months. Delivery Plan: next weeks in detail, outline of Increment 1, possible Increment dates (Ch4 s12). Feasibility Assessment. | <b>Mr. Daniel</b> leads with project-level roles; <b>Ms. Aina</b> outline requirements; <b>Dr. Farah</b> vision and benefits; <b>Mr. Jason</b> technical feasibility; Advisors and as many developers as possible; university management (Sponsor) owns the Business Case.<br>
<b>Foundations</b> | Business Case; Prioritised Requirements List with MoSCoW (mandatory); Solution Architecture and Development Approach Definitions (integration, data protection); Delivery Plan (mandatory), Management Approach Definition, Foundations Summary (Ch4 s13–14). Schedule Timeboxes for Increment 1, agree deployment strategy and training needs; baseline the Delivery Plan and commit the Increment 1 date (Ch4 s15). | <b>Mr. Daniel</b> Delivery Plan and Management Approach, built with the team; <b>Ms. Aina, Dr. Farah</b> and Business Ambassadors the PRL; <b>Mr. Jason</b> architecture and development approach; Sponsor approves funding.`,
      pts: ['Feasibility: viability check with just enough effort', 'Feasibility: outline products / outline Delivery Plan / plan Foundations', 'Foundations: PRL with MoSCoW and Delivery Plan (mandatory)', 'Foundations: Delivery Plan baselined, Increment 1 date committed', 'Correct roles with case names for both phases', 'At least one UniManage fact used (12 months, integration, data protection, funding)'] },
    { t: 'write', q: `${UM_SETUP}<br><br>Explain the planning activities that should take place, and the responsible DSDM roles, in the <b>Evolutionary Development</b>, <b>Deployment</b> and <b>Post-Project</b> phases.`,
      model: `<b>Evolutionary Development</b> | Timebox planning at the start of each Timebox, the lowest level of DSDM planning, from Kick-off objectives and task estimates (Ch4 s18); plans on a Team Board, updated at stand-ups (Ch5 s21). Close-out measures progress and feeds learning and unfinished work back into the Delivery Plan (Ch4 s17). Deployment planning starts. | <b>Solution Development Team</b> owns Timebox Plans; <b>Mr. Daniel</b> facilitates Kick-off and Close-out, protects the team, secures resources, manages by exception, does not assign tasks; <b>Mr. Daniel, Dr. Farah, Mr. Jason</b> plan Deployment.<br>
<b>Deployment</b> | Update the Delivery Plan with everything needed for live use, including training and rollback options (Ch4 s21). Increment Retrospective into the Project Review Report (Ch4 s20). Revisit Foundations and review the Business Case to approve funding for the next Increment (Ch4 s23). | <b>Mr. Daniel</b> coordinates; <b>Dr. Farah</b> business change and training; <b>Mr. Jason</b> technical transition and rollback.<br>
<b>Post-Project</b> | Plan and carry out benefits assessment after real use: did UniManage meet its objectives (Ch4 s22–23; Ch5 s24)? | <b>Dr. Farah</b>; no PM involvement because the project is closed.`,
      pts: ['Evolutionary Development: team plans Timeboxes; PM at Kick-off/Close-out, manages by exception', 'Deployment: plan updated with rollback; Visionary + Technical Coordinator roles', 'Deployment: Business Case review per Increment for funding', 'Post-Project: benefits assessment owned by Business Visionary', 'No PM in Post-Project stated'] },
    { t: 'steps', h: 'How to analyse a deviation', src: 'added', items: [
      { k: 'DSDM says', d: 'State the practice from the course, with the phase. Example: Feasibility uses just enough effort and involves the Technical Coordinator.' },
      { k: 'The case did', d: 'Quote what happened, with the person: Mr. Daniel ordered detailed designs and excluded Mr. Jason.' },
      { k: 'Impact', d: 'Time, cost, scope, quality or people. Wasted effort, unassessed integration risk, threat to the 12-month deadline.' } ] },
    { t: 'match', q: 'UniManage deviation → main impact', pairs: [
      ['Detailed designs before feasibility, Technical Coordinator excluded', 'Wasted effort and integration risks found late'],
      ['No MoSCoW on 100 requirements', 'No contingency to protect the fixed deadline and budget'],
      ['Delivery Plan written alone, no Increment dates', 'No team buy-in and no date for the funding review'],
      ['New features approved mid-Timebox', 'Scope creep, Timebox objectives missed'],
      ['Deployment plan without rollback', 'No way back if registration fails at go-live'] ] },
    { t: 'write', q: `${UM_EVENTS}<br><br>Identify THREE planning or management issues that deviate from DSDM practices. For each, describe the deviation and analyse its likely impact on the project.`,
      model: `<b>1. Over-detailed Feasibility without key roles.</b> DSDM: just enough effort to judge viability, PM works with project-level roles, Advisors and developers (Ch4 s10–11). UniManage: detailed screens and databases for all modules; Mr. Jason and Business Advisors excluded. Impact: wasted time and budget on designs that may be discarded; integration and data-protection risks not assessed, surfacing late and threatening 12 months.<br>
<b>2. No MoSCoW and a solo, dateless Delivery Plan.</b> DSDM: PRL mandatory, Delivery Plan built collaboratively, baselined in Foundations with the Increment 1 date committed (Ch4 s13–15, s24). UniManage: 100 "equal" requirements; Mr. Daniel planned alone, no Increment dates. Impact: no Could Haves to drop when time slips; no dates for the Business Case funding review; no team buy-in.<br>
<b>3. Micro-management and change inside a Timebox.</b> DSDM: SDT plans and manages the Timebox; PM protects it and manages by exception; breadth changes go through the Business Visionary (Ch4 s16–18; Ch5 s31–32). UniManage: Mr. Daniel assigned tasks and approved faculty features mid-Timebox. Impact: scope creep, missed Timebox objectives, demotivated team, Increment 1 at risk.`,
      pts: ['Three distinct deviations', 'Each states what DSDM requires', 'Each quotes the UniManage evidence', 'Each analyses an impact (time, cost, scope, quality, people)', 'Course references or terms used'] },
    { t: 'write', q: `${UM_EVENTS}<br><br>Recommend TWO ways Mr. Daniel can improve his project planning and management by applying DSDM practices. Explain how each addresses the problems in UniManage.`,
      model: `<b>1. MoSCoW and a collaborative, timeboxed Delivery Plan.</b> In Foundations, run a workshop with Dr. Farah, Ms. Aina, Business Ambassadors and the team to classify the 100 requirements as Must, Should, Could, Won't (e.g. register student = Must; custom dashboard = Could) (Ch2 s35). Build the Delivery Plan with the team and Mr. Jason: Increments, Timeboxes, a committed Increment 1 date, proposed later dates (Ch4 s12, s15). Fixes the "all equal" and "no dates" problems: Could Haves become contingency for the 12-month fixed-budget target, and dates let management review the Business Case and release funding on time.<br>
<b>2. Empower the team and control change by exception.</b> Let the team plan its own Timebox at Kick-off; Mr. Daniel facilitates Kick-off and Close-out and protects the team (Ch4 s16–18). Faculty requests go to Dr. Farah as breadth changes and into the PRL for a later Timebox, never mid-Timebox (Ch5 s31); Mr. Daniel steps in only when Must or Should Haves are at risk (Ch5 s32). Removes scope creep and micro-management, so Timeboxes deliver and Increment 1 stays on schedule.`,
      pts: ['Recommendation 1 is a named DSDM practice', 'How 1 fixes a specific UniManage problem', 'Recommendation 2 is a named DSDM practice', 'How 2 fixes a specific UniManage problem', 'Roles and case names used'] },
    { t: 'recall', q: 'Name the Foundations products (2 mandatory, 5 others).', a: ['Prioritised Requirements List (mandatory)', 'Delivery Plan (mandatory)', 'Business Case', 'Solution Architecture Definition', 'Development Approach Definition', 'Management Approach Definition', 'Foundations Summary'], hint: 'Business, solution and management perspectives.' },
  ],
});

/* =====================================================================
   Drill 4: ShopFlow (MoSCoW, Timeboxing, roles, improvements)
   ===================================================================== */
EXAM.gym.push({
  id: 'pq4', group: GROUP, title: 'ShopFlow: MoSCoW, Timeboxing and the right roles', mins: 16,
  reels: [
    { t: 'hook', big: 'Fix the date, flex the scope', sub: 'Why extending a Timebox is the wrong move.', icon: 'timer' },
    { t: 'brief', h: 'ShopFlow', b: SF_BRIEF },
    { t: 'viz', id: 'moscow', h: 'MoSCoW', cap: 'Tap each level. Must = critical; Could = what you drop first when time runs short.', src: 'Ch2 s35' },
    { t: 'sort', q: 'ShopFlow: a sensible MoSCoW for the first deployment.', bins: ['Must Have', 'Should Have', 'Could Have', 'Won\'t Have this time'],
      items: [['Product and inventory management', 0], ['Point-of-sale transactions', 0], ['Payment gateway integration', 0], ['Supplier and purchase order management', 1], ['Advanced sales analytics dashboards', 2], ['Customer loyalty programme', 3]],
      why: 'The Business Visionary named inventory most critical; POS and payment are needed to run a store. Analytics can wait. Any classification is fine if justified by business value (Ch2 s35).' },
    { t: 'tiles', h: 'Why DSDM fixes time, not scope', src: 'Ch3 s6; Ch5 s29', items: [
      { k: 'Fixed', icon: 'lock', c: 'mgt', d: 'Time, cost and quality are fixed early in DSDM.', ex: 'ShopFlow: nine months, fixed budget' },
      { k: 'Variable', icon: 'layers', c: 'biz', d: 'Scope flexes, managed with MoSCoW.', ex: 'Drop analytics before moving the date' },
      { k: 'Timebox', icon: 'timer', c: 'sol', d: 'Fixed end date; progress judged by what is delivered and accepted at its end.' } ] },
    { t: 'viz', id: 'mbe', h: 'Management by exception', cap: 'Slide to "Could at risk", then "Must at risk". Notice when the team decides and when it escalates.', src: 'Ch5 s32' },
    { t: 'mcq', sc: 'ShopFlow: payment gateway integration needs extra work and the current Timebox ends in three days.', q: 'What should happen?', o: ['Keep the end date; the team and Business Ambassador review remaining requirements and drop Could Haves; escalate only if a Must Have cannot be met', 'Extend the Timebox by two weeks', 'Skip testing to save time', 'Stop the project and return to Feasibility'], a: 0,
      why: 'Timeboxes are fixed; the team may de-scope Could Haves within tolerance and escalates when Must/Should Haves or quality are at risk (Ch5 s32; Ch2 s36).' },
    { t: 'tf', s: 'In DSDM, when work grows, the Project Manager should extend the Timebox so that all requirements are delivered.', a: false, trap: 'extend the Timebox',
      why: 'DSDM fixes time and cost and varies scope with MoSCoW (Ch3 s6). Extending one Timebox pushes every later Timebox and the deployment date.' },
    { t: 'write', q: `${SF_BRIEF}<br><br>Explain how the MoSCoW prioritisation technique and Timeboxing can help the ShopFlow team manage project scope and deliver the system within the agreed timeframe.`,
      model: `<b>MoSCoW</b> classifies requirements as Must, Should, Could and Won't Have this time (Ch2 s35). The 90 requirements go into a Prioritised Requirements List that defines scope (Ch5 s13): Must = inventory management, POS, payment integration; Should = supplier and purchase orders; Could = advanced analytics; Won't = e.g. a loyalty feature.<br>
<b>Timeboxing</b> fixes the period and end date for a set of work, keeping focus on priorities and preventing scope creep and endless delay (Ch2 s36); progress is judged by what is delivered and accepted (Ch5 s29).<br>
<b>Together:</b> DSDM fixes time, cost and quality and lets scope vary (Ch3 s6), so with nine months and a fixed budget, ShopFlow drops low priorities instead of moving dates. Could Haves are the contingency: when the payment gateway needed more work, the team should have kept the end date and de-scoped analytics (Ch5 s32), not extended the Timebox. Musts go into the first Timeboxes, so a usable first deployment is ready in nine months, and comparing planned vs actual at each Close-out gives early warning (Ch5 s29).`,
      pts: ['MoSCoW defined with the four categories', 'MoSCoW applied to ShopFlow features', 'Timeboxing defined (fixed end, focus, outcome measured)', 'Fixed time/cost, variable scope explained', 'Payment gateway case: drop Could Haves rather than extend'] },
    { t: 'sort', q: 'ShopFlow: which role should do each?', bins: ['Business Visionary', 'Technical Coordinator', 'Business Ambassador'],
      items: [['Confirm inventory management is the top business priority', 0], ['Approve or reject high-level scope changes', 0], ['Define integration with payment gateways and accounting software in the solution architecture', 1], ['Decide the technical approach to the extra payment gateway work', 1], ['Give detailed requirement priorities inside the development team', 2], ['Accept that a Timebox\'s output is fit for purpose', 2]],
      why: 'Visionary: single vision, breadth changes (Ch5 s5, s31). Technical Coordinator: technical authority and coherence (Ch5 s7). Ambassador: business decision-maker in the team (Ch5 s5, s29).' },
    { t: 'write', q: `${SF_BRIEF}<br><br>Identify TWO DSDM roles that should be involved in decisions about business priorities and technical integration. Explain the responsibility of each.`,
      model: `<b>1. Business Visionary (business priorities).</b> Provides a single clear vision, interprets the Business Sponsor's needs and guides direction so the solution delivers the expected benefits (Ch5 s5); approves high-level scope changes (Ch5 s31). In ShopFlow the Visionary, not the Project Manager, should set inventory management as the top priority and own the MoSCoW decisions with the team.<br>
<b>2. Technical Coordinator (technical integration).</b> The project's technical authority: ensures technical coherence and standards and guides technical decisions, the technical counterpart of the Visionary (Ch5 s7). In ShopFlow they should define payment gateway and accounting integration in the Solution Architecture Definition during Foundations, so developers do not get incomplete information, and advise on the extra gateway work.<br>
(Also acceptable: Business Ambassador, the business decision-maker inside the team who gives detailed requirements and priorities, Ch5 s5.)`,
      pts: ['Business role named (Visionary or Ambassador)', 'Its responsibility in course terms', 'Applied to ShopFlow priorities', 'Technical Coordinator named', 'Its responsibility, applied to the integration problem'] },
    { t: 'write', q: `${SF_BRIEF}<br><br>Suggest TWO ways the Project Manager can improve project planning and management by applying DSDM practices. Explain how each helps ShopFlow achieve its objectives.`,
      model: `<b>1. Deliver incrementally by business priority.</b> DSDM builds and deploys incrementally from firm foundations so value comes early and often (Ch4 s6). Accept the Visionary's priority: Increment 1 = inventory management with the POS and payment integration it needs; supplier management and analytics in later Increments. With a prioritised PRL built collaboratively in Foundations (Ch4 s13–15), a first deployment inside nine months is realistic and the business benefits earlier.<br>
<b>2. Keep Timeboxes fixed and manage change by exception.</b> Don't extend the Timebox; the team and Business Ambassador review remaining requirements and drop Could Haves, escalating only if a Must Have is at risk (Ch5 s32). Bring the Technical Coordinator in early so integration requirements are complete in Foundations. Schedule and budget stay under control and every Timebox still delivers an accepted outcome (Ch5 s29).<br>
(Also valid: a facilitative leadership style that leaves detailed planning to the team, Ch5 s6.)`,
      pts: ['Suggestion 1 is a named DSDM practice', 'Linked to a ShopFlow problem (all four modules first)', 'Suggestion 2 is a named DSDM practice', 'Linked to a ShopFlow problem (extended Timebox / unprioritised / incomplete integration)', 'Benefit to the nine-month, fixed-budget objective'] },
    { t: 'recall', q: 'Name the 4 DSDM tracking and control concepts.', a: ['Timeboxing with outcome-based measurement', 'Transparency of process and progress', 'Responding to change', 'Management by exception'] },
  ],
});
})();
