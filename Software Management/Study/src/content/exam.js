// Exam lab: past paper, mock paper, and short drills (gym).
// Model answers are suggested, not official. Slide refs: Ch1..Ch5 = chapter decks, "Add." = Ch2 additional notes on user stories.

(function () {
/* ---------- shared case texts (restated in full inside every question that uses them) ---------- */
const HOSS_CASE = `<b>Case study: Hospital Outpatient Scheduling System (HOSS)</b><br>
A busy public hospital runs 14 outpatient clinics that collectively see 1,000 visits/day. Appointments are made by phone and at counters; clinicians keep inconsistent Excel templates, causing double-bookings, long queues at 8–10 AM, and 17–20% no-shows. Walk-ins compete with scheduled patients. There is no automated waitlist or reminder workflow, and urgent referrals (e.g., post-discharge) are not prioritized. The hospital wants a centralized, role-based web system that: (1) standardizes provider templates with slot types (New, Follow-up, Urgent) and capacity caps; (2) books via portal, counter, or call-center; (3) sends confirmations/reminders; (4) auto-backfills from a waitlist when cancellations occur; (5) dashboards live delays; and (6) provides audit trails and PDPA-compliant access (PDPA = Malaysia's Personal Data Protection Act). Key stakeholders: patients, appointment clerks, clinic nurses, clinicians, operations manager, and IT/compliance.`;

const GI_CASE = `<b>Case study: Global Innovations Sdn Bhd</b><br>
Global Innovations Sdn Bhd is developing a new inventory management system using DSDM. The project has completed the Feasibility Phase and is currently in the Foundations Phase. However, the team is experiencing several challenges:<br>
i. The development team is creating technical documentation without clear business alignment.<br>
ii. There is confusion about who should approve requirement changes during the Foundations Phase.<br>
iii. The team cannot clearly trace how business requirements translate into deliverable products.<br>
iv. The Solution Architecture Definition seems disconnected from the actual business needs.<br>
<i>Note:</i> The Foundations Phase in DSDM aims to establish a firm and agreed upon baseline of requirements, architecture, and responsibilities before development begins. Marks are awarded for clarity, relevance of selected products/roles, and the strength of justification or analysis.`;

const FL_CASE = `<b>Case study: FreshLink farmers' market pre-order system</b><br>
A weekend farmers' market in Johor Bahru has 40 vendor stalls and about 2,500 shoppers every Saturday. Shoppers queue from 7 AM, popular produce sells out by 8 AM, and vendors keep stock counts on paper, so items are sometimes sold twice. Pre-orders come by WhatsApp and are paid by bank transfer, which vendors check by hand; refunds for out-of-stock items take up to two weeks. The market association wants a web and mobile system that: (1) lets vendors list products with a daily stock quantity; (2) lets shoppers pre-order and pay online (FPX online banking or e-wallet); (3) gives each order a 15-minute pick-up slot, with at most 30 orders per slot; (4) refunds automatically when a vendor marks an ordered item out of stock; (5) notifies shoppers when their order is packed and ready; and (6) keeps shopper data compliant with the PDPA (Personal Data Protection Act). Stakeholders: shoppers, vendors, market coordinator, payment gateway, association committee.`;

const SF_CASE = `<b>Case study: Sinar Fleet Sdn Bhd</b><br>
Sinar Fleet Sdn Bhd is building a vehicle maintenance system for its 600 lorries using DSDM. Foundations ended with a baselined Prioritised Requirements List (PRL, prioritised with MoSCoW) and Delivery Plan. Increment 1 has three 2-week timeboxes and must go live on 1 March. The project is now in timebox 2 of Evolutionary Development and four problems have appeared:<br>
i. The Project Manager assigns tasks to each developer every morning, and there is no visible plan of the timebox's objectives and deliverables.<br>
ii. The Must Have "driver reports a lorry defect on mobile" may miss the timebox, but the team keeps quiet. Meanwhile a regional manager asks a developer to add a new fuel-card module, and the developer starts building it.<br>
iii. Business Advisors give feedback at timebox reviews, but nothing is recorded. The Road Transport Department auditor now asks for evidence of the reviews.<br>
iv. All testing is planned for the last week of the increment, and each developer tests only his or her own code.`;

const PRODUCTS = ['Terms of Reference', 'Business Case', 'Prioritised Requirements List', 'Feasibility Assessment', 'Foundations Summary', 'Solution Architecture Definition', 'Development Approach Definition', 'Delivery Plan', 'Management Approach Definition', 'Timebox Plan', 'Timebox Review Record', 'Project Review Report', 'Benefits Assessment'];
const PHASES = ['Pre-Project', 'Feasibility', 'Foundations', 'Evolutionary Development', 'Deployment', 'Post-Project'];
const CONTROLS = ['Time', 'Cost', 'Scope', 'Risk', 'Quality', 'Communication'];

/* =====================================================================
   PAPER 1: Past midterm, 17 Nov 2025
   ===================================================================== */
EXAM.papers.push({
  id: 'p2025', title: 'Past midterm, Nov 2025', scope: 'Ch1–Ch4 (Q3 and Section C also use Ch5 content)', mins: 120,
  note: 'Real paper, every question. Model answers are a suggested scheme checked against the course slides, not the official one. Spelling typos in the original were fixed.',
  sections: [
    { id: 'A', title: 'True/False with reason', marks: 20,
      intro: 'For each statement, state TRUE or FALSE and give a reason. 2 marks each.',
      qs: [
        { t: 'tfr', n: '1', m: 2, s: 'The impact of changes should only be analyzed for time, not for scope and budget.', a: false, trap: 'only',
          why: 'FALSE. The change control process analyses the impact of every change request on time, scope AND budget. The Change Control Board then decides, and the decision is documented and communicated (Ch1 s49).' },
        { t: 'tfr', n: '2', m: 2, s: 'In the software project management life cycle, the planning phase is where key activities such as developing the software and conducting integration tests take place.', a: false, trap: 'planning phase',
          why: 'FALSE. Developing software and unit/integration testing happen in the Execution phase. Planning defines detailed scope, objectives, resources and budget, the schedule, risks and the communication plan (Ch1 s17–19).' },
        { t: 'tfr', n: '3', m: 2, s: 'Project success is defined only by technical performance and not by user or stakeholder perspectives.', a: false, trap: 'only',
          why: 'FALSE. Stakeholder satisfaction is one of the success criteria, alongside meeting requirements, on-time delivery, within budget, product quality, and maintainability and scalability (Ch1 s21–22).' },
        { t: 'tfr', n: '4', m: 2, s: 'One key benefit of management control is maintaining transparency to strengthen stakeholder relationships.', a: true,
          why: 'TRUE. Management control "builds trust with stakeholders by providing transparency", and keeps the team and stakeholders accountable and informed (Ch1 s37–38).' },
        { t: 'tfr', n: '5', m: 2, s: 'Agile promotes early feasibility checks and risk assessment to avoid wasted time and resources.', a: true,
          why: 'TRUE. Project analysis checks whether a project is worth pursuing: technical, financial and operational feasibility plus risk assessment, done early so time and resources are not wasted (Ch2 s33).' },
        { t: 'tfr', n: '6', m: 2, s: 'Based on the Agile Manifesto, Agile Methodology consists of 4 values and 12 principles.', a: true,
          why: 'TRUE. The Agile Manifesto (2001, 17 software experts) has 4 core values and 12 guiding principles, the foundation of Scrum, Kanban and XP (Ch2 s7).' },
        { t: 'tfr', n: '7', m: 2, s: 'The Foundations phase keeps high level requirements undocumented to avoid constraining teams later.', a: false, trap: 'undocumented',
          why: 'FALSE. Foundations sets a firm, agreed baseline. The Prioritised Requirements List is a mandatory Foundations product, and its baseline defines the project scope (Ch4 s13; Ch5 s13).' },
        { t: 'tfr', n: '8', m: 2, s: 'Dynamic System Development Methods (DSDM) requires every timebox to end with a production deployment.', a: false, trap: 'every',
          why: 'FALSE. A timebox ends with a Close-out; the solution should ideally be fully tested and potentially deployable. Live deployment is the Deployment phase, normally per Project Increment. Deploying after every timebox is only one optional configuration (Ch4 s6, s20, s30).' },
        { t: 'tfr', n: '9', m: 2, s: 'Daily or frequent stand-up sessions (e.g. timebox kick-off/checkpoints) are used in DSDM to maintain visibility and enable rapid decision-making.', a: true,
          why: 'TRUE. Transparency at timebox level comes from the Team Board and the Daily Stand-up, which make progress and blockers visible and enable collaborative problem-solving (Ch5 s30; Ch4 s17).' },
        { t: 'tfr', n: '10', m: 2, s: 'The Business Sponsor is accountable for the business case and funding and must be available to make rapid, high-level decisions.', a: true,
          why: 'TRUE. The Business Sponsor is the senior-most project-level business role; it owns the Business Case and project budget and must hold authority to resolve business issues and make financial decisions (Ch5 s5).' },
      ] },

    { id: 'B', title: 'Structured', marks: 30,
      intro: 'Answer ALL questions. Three questions, 10 marks each.',
      qs: [
        { t: 'classify', n: '1a', m: 8,
          stem: 'Question 1 is about the introduction to software project management. Each scenario below needs one type of control (Time, Cost, Scope, Risk, Quality, or Communication). Identify it. 2 marks each.',
          opts: CONTROLS,
          rows: [
            { s: 'A project manager notices that several tasks are slipping behind schedule due to unexpected technical issues. To get the project back on track, they reassign resources and adjust sprint timelines to meet the original delivery date.', a: 'Time',
              why: 'Time control: reallocating resources when delays are forecast, managing schedules and deadlines (Ch1 s40). Trigger words: "behind schedule", "original delivery date".' },
            { s: 'During a progress review, the project team realizes the actual spending is exceeding the planned budget. The manager performs a cost variance analysis and freezes non-critical purchases to stay within the budget.', a: 'Cost',
              why: 'Cost control: cost variance analysis to detect overspending and approving only authorised expenditure (Ch1 s41).' },
            { s: 'A new client requests additional reporting features that were not part of the original agreement. The project manager consults the change control board before approving the addition, ensuring deliverables remain aligned with the initial scope.', a: 'Scope',
              why: 'Scope control: tracking changes through a Change Control Board so agreed deliverables are met and scope creep is avoided (Ch1 s42).' },
            { s: 'During development, a potential issue is discovered: a third-party API used by the project might be discontinued soon. The manager documents the risk, evaluates its impact, and prepares a backup integration plan.', a: 'Risk',
              why: 'Risk control: identify early, evaluate likelihood and impact, create a mitigation plan, record it in the risk register (Ch1 s43). "Might" = not yet happened, so risk, not issue.' },
          ] },
        { t: 'write', n: '1b', m: 2,
          stem: `Based on the following scenario, identify FOUR (4) factors that have led to <b>"Expertise &amp; Resource Limitations"</b> in this project.<br><br>You are the project manager of a software development team building a new e-learning system. Midway through the project, several problems begin to surface. The front-end developer struggles to use the new framework chosen by the client. Two experienced testers resign, leaving no trained replacements. The new team members are taking longer than expected to understand the system. Additionally, some developers are assigned to tasks that do not match their technical backgrounds.`,
          model: `1. Front-end developer struggles with the client's new framework → <b>Inadequate training for modern tools or technologies</b>.<br>2. Two experienced testers resign with no trained replacements → <b>Lack of backup staff with required competencies</b>.<br>3. New members slow to understand the system → <b>Insufficient onboarding for new team members</b>.<br>4. Developers on tasks outside their background → <b>Mismatch between roles and expertise</b>.<br><i>(Ch1 s30. Name the exact Ch1 factor and point to the scenario evidence.)</i>`,
          pts: ['Inadequate training for modern tools/technologies (0.5)', 'Lack of backup staff with required competencies (0.5)', 'Insufficient onboarding for new team members (0.5)', 'Mismatch between roles and expertise (0.5)'] },

        { t: 'classify', n: '2a', m: 5,
          stem: 'Question 2 is about the composition of DSDM. Classify each scenario as Scrum, Kanban, Scrumban or DSDM. 1 mark each.',
          opts: ['Scrum', 'Kanban', 'Scrumban', 'DSDM'],
          rows: [
            { s: 'A support team uses a task board to track ongoing work. There are no fixed iterations, and new tasks are pulled continuously as capacity allows.', a: 'Kanban',
              why: 'Kanban: no fixed iterations, continuous pull as capacity appears; best for ops/support/maintenance (Ch3 s7).' },
            { s: 'The team applies MoSCoW prioritization to manage changing requirements while maintaining fixed time and cost constraints.', a: 'DSDM',
              why: 'DSDM fixes time, cost and quality early; scope is variable and managed with MoSCoW (Ch3 s6).' },
            { s: 'A cross-functional team works in 2-week sprints, conducts daily stand-up, and reviews increments with stakeholders at the end of each sprint.', a: 'Scrum',
              why: 'Scrum: cross-functional team, fixed-length sprints of one month or less, Daily Scrum and Sprint Review (Ch3 s7).' },
            { s: 'Track how items move and remove blockers early. Make policies explicit: Definition of Done, pull rules, "when to expedite," handoff rules.', a: 'Kanban',
              why: 'Kanban: a visual flow method that keeps work moving and exposes bottlenecks; explicit flow policies are Kanban practice. Not Scrumban, because nothing here mentions sprints (Ch3 s7).' },
            { s: 'A project team mixes short sprints for feature development with Kanban-style work in progress limits to improve flow and reduce bottlenecks.', a: 'Scrumban',
              why: 'Scrumban: Scrum cadence (short sprints) plus Kanban WIP limits (Ch3 s7).' },
          ] },
        { t: 'write', n: '2b', m: 5,
          stem: `A project team in UTM is developing a new <b>Student Information Portal</b>. The project manager reminds the team of the DSDM philosophy:<br><i>"Best business value emerges when projects are aligned to clear business goals, deliver frequently and involve the collaboration of motivated and empowered people."</i><br>Based on this DSDM philosophy, explain TWO (2) ways it can be achieved in practice.`,
          model: `<b>Way 1: Align to clear business goals and deliver frequently.</b> In Feasibility and Foundations agree a Business Case and a Prioritised Requirements List with MoSCoW (Must: course registration and results; Should: fee statement; Could: personal dashboard). Fix time and cost, then deliver the portal in timeboxed increments with the Musts first, so students get value early and Coulds can be dropped without missing the date.<br><b>Way 2: Collaboration of motivated, empowered people.</b> Give clear DSDM roles: a Business Visionary (e.g. Registrar) owns the vision; Business Ambassadors (academic officer, student reps) work daily with Solution Developers and Testers in the Solution Development Team. The team self-organises and decides within agreed boundaries at Kick-off, stand-ups and Close-out, so the portal matches real needs.<br><i>Alternative way: clear roles and responsibilities covering business, technical, management and process interests (Ch3 s3). The 8 principles put the philosophy into practice (Ch3 s4).</i>`,
          pts: ['Way 1 named (business goals / frequent delivery) (1)', 'Way 1 mechanism: Business Case + Prioritised Requirements List with MoSCoW, fixed time/cost, timeboxed increments (1)', 'Way 2 named (collaboration of empowered people / clear roles) (1)', 'Way 2 mechanism: named DSDM roles working daily, self-organising within agreed boundaries (1)', 'Both ways applied to the Student Information Portal with an example (1)'] },

        { t: 'classify2', n: '3a', m: 10,
          stem: 'Question 3 is about software agile planning and control. Each scenario describes a situation in a DSDM project. Identify the correct DSDM product and the phase it belongs to. 1 mark per cell.',
          cols: ['DSDM product', 'Phase'], opts: [PRODUCTS, PHASES],
          rows: [
            { s: "After each increment, the team documents delivered outputs, gathers lessons learned, and reports the project's current status and benefits gained.", a: ['Project Review Report', 'Deployment'],
              why: 'Project Review Report: updated at the end of each Project Increment with what was and was not delivered, retrospective learning and benefits gained. The PM organises the Increment Retrospective in Deployment (Ch5 s23; Ch4 s20).' },
            { s: 'The project manager produces a high-level timeline showing increments, key milestones, and dependencies between timeboxes for the first release.', a: ['Delivery Plan', 'Foundations'],
              why: 'Delivery Plan: high-level schedule of increments broken into timeboxes. Outlined in Feasibility; the timebox schedule for the first increment is created and baselined in Foundations (Ch5 s16; Ch4 s15).' },
            { s: "The team prepares a document outlining the project's business justification, expected value, and cost-benefit rationale to ensure the project is worth pursuing.", a: ['Business Case', 'Feasibility'], alt: [[], ['Foundations']],
              why: 'Business Case: vision plus investment appraisal (value vs cost within acceptable risk). Outline baseline by end of Feasibility to decide viability; firmed by end of Foundations, so Foundations is arguable. Not Terms of Reference: no cost-benefit appraisal (Ch5 s11–12).' },
            { s: 'After the solution has been in use for several months, a follow-up review measures whether the expected business benefits have been realized.', a: ['Benefits Assessment', 'Post-Project'],
              why: 'Benefits Assessment: how benefits actually accrued after a period of live use; Post-Project checks how well expected benefits were met (Ch5 s24; Ch4 s22).' },
            { s: 'Architects create a high-level framework describing both business and technical aspects of the system, ensuring flexibility for iterative development.', a: ['Solution Architecture Definition', 'Foundations'],
              why: 'Solution Architecture Definition: high-level design framework covering business and technical aspects, flexible so it does not restrict evolutionary development (Ch5 s14; Ch4 s14).' },
          ] },
      ] },

    { id: 'C', title: 'Problem solving', marks: 50,
      intro: 'Two problem-solving questions, 25 marks each. Answer ALL.',
      qs: [
        { t: 'write', n: 'C1a', m: 10,
          stem: `${HOSS_CASE}<br><br>Using the case study, write TWO (2) <b>collaboration-based</b> high-level user stories that span at least one role (e.g., Appointment Clerk, Patient, Clinician, System) describing how HOSS books, confirms, or backfills outpatient appointments to reduce no-shows and peaks. Then write at least THREE (3) clear acceptance criteria to verify each story (cover: mandatory data validation, slot-type capacity, urgent referral priority, reminders, waitlist backfill on cancellation, and one NFR (non-functional requirement) such as performance).`,
          model: `<b>HOSS-US-01 Book an outpatient appointment</b><br>As an <b>Appointment Clerk</b> (counter or call-centre), I want to book a patient into a standard provider slot (New, Follow-up or Urgent) and have HOSS confirm it automatically, so that double-bookings stop, urgent referrals are seen first and arrivals are spread out of the 8–10 AM peak.<br>AC1 Mandatory data: a booking cannot be saved without patient ID (medical record number or IC), name, valid mobile number, clinic, provider and slot type; missing or invalid fields are rejected with a field-level message.<br>AC2 Slot-type capacity: when the provider's cap for that slot type and session is reached, the booking is rejected and the next free slot of the same type is shown; one slot can never be booked twice.<br>AC3 Urgent priority: a referral flagged Urgent (e.g. post-discharge) can only go into an Urgent slot and is offered the earliest Urgent slot before any non-urgent request.<br>AC4 NFR performance: search-and-book completes in ≤ 2 s for 95% of requests with 200 concurrent users at 8–10 AM.<br><br><b>HOSS-US-02 Reminders and waitlist backfill</b><br>As a <b>Patient</b>, I want reminders that let me confirm or cancel, and I want any cancelled slot offered to waitlisted patients, so that no-shows (17–20%) fall and freed capacity is used.<br>AC1 Reminders: SMS/email sent 72 h and 24 h before the appointment with Confirm/Cancel links; a reply updates the status immediately.<br>AC2 Waitlist backfill: on cancellation the slot is offered within 5 minutes to the highest-priority matching waitlisted patient (same clinic and slot type; Urgent first, then first-come-first-served).<br>AC3 Offer expiry: if not accepted within 2 hours, the offer passes to the next patient.<br>AC4 Audit/PDPA: every reminder, cancellation and backfill is logged (who, what, when); patient details visible only to authorised roles.<br><i>Format: As a [intended user], I want [intended action], so that [purpose/result], then rule-oriented acceptance criteria (Add. s5–8).</i>`,
          pts: ['Story 1 in full As a / I want / so that form with a real HOSS role (1.5)', 'Story 1 benefit tied to the case problem (double-booking, peaks, urgent referrals) (0.5)', 'Story 1 has ≥ 3 testable ACs (1.5)', 'Story 2 in full form with a role and benefit (no-shows, wasted capacity) (2)', 'Story 2 has ≥ 3 testable ACs (1.5)', 'Coverage across both stories: mandatory data, slot-type capacity, urgent priority, reminders, waitlist backfill (2)', 'One measurable NFR, e.g. response time under peak load (1)'] },
        { t: 'write', n: 'C1b', m: 15,
          stem: `${HOSS_CASE}<br><br>Select ONE (1) of your stories from Question C1a (two collaboration-based user stories, each with at least three acceptance criteria, about how HOSS books, confirms or backfills appointments) and break it down into <b>Tasks and Sub-tasks</b> to show how the story will be implemented. Your breakdown must:<br>• include at least FOUR (4) main Tasks such as Design UI, DB setup, Design feature, unit tests related to your story;<br>• include at least FOUR (4) Sub-tasks in total, each linked to an acceptance criterion from your story.`,
          model: `<b>Story HOSS-US-01 Book an outpatient appointment</b> (AC1 mandatory data, AC2 slot-type capacity / no double-booking, AC3 urgent priority, AC4 NFR ≤ 2 s at peak).<br>Epic: Outpatient Appointment Management → Story → Task → Sub-task (Add. s4, s6)<br><b>Task 1 Design UI: booking form</b><br>– 1.1 Form layout with mandatory fields [AC1]<br>– 1.2 Client-side validation and error messages [AC1]<br>– 1.3 Slot picker showing slot type and remaining capacity [AC2]<br>– 1.4 Urgent-referral flag with Urgent-slot-only filter [AC3]<br><b>Task 2 Database setup</b><br>– 2.1 Tables: patients, providers, templates, slots, appointments [AC1]<br>– 2.2 Capacity cap per slot type plus unique constraint on slot to block double-booking [AC2]<br>– 2.3 Priority field on referrals (Urgent/Normal) [AC3]<br>– 2.4 Indexes on clinic, provider, date, slot type [AC4]<br><b>Task 3 Design feature: booking API and rules</b><br>– 3.1 Server-side validation of mandatory data [AC1]<br>– 3.2 Capacity check inside a transaction plus "next free slot" suggestion [AC2]<br>– 3.3 Urgent rule: earliest Urgent slot first [AC3]<br><b>Task 4 Testing</b><br>– 4.1 Unit tests: missing/invalid fields rejected [AC1]<br>– 4.2 Boundary tests: book at cap − 1, cap, cap + 1; two clerks booking the same slot at once [AC2]<br>– 4.3 Integration test: urgent referral gets the earliest Urgent slot [AC3]<br>– 4.4 Load test: 200 concurrent users, 95% ≤ 2 s [AC4]<br><i>Every AC has sub-tasks that build it and a positive plus negative/boundary test that verifies it (Add. s9–12).</i>`,
          pts: ['Story chosen and its ACs restated with labels (1)', 'Hierarchy shown: Story → Task → Sub-task (1)', 'Task: Design UI with relevant sub-tasks (2)', 'Task: Database setup with relevant sub-tasks (2)', 'Task: Design feature / business rules with relevant sub-tasks (2)', 'Task: Testing / unit tests with relevant sub-tasks (2)', 'At least 4 sub-tasks, each explicitly tagged to an AC (3)', 'Tests include positive and negative/boundary conditions (1)', 'Every AC is covered by at least one sub-task (1)'] },

        { t: 'write', n: 'C2a', m: 10,
          stem: `${GI_CASE}<br><br>Identify FOUR (4) relevant DSDM products required during the Foundations Phase and justify how each product helps resolve the specific challenges i–iv. Clearly link each product to the issue it addresses. Answer as a table: Product | Challenge addressed | Justification.`,
          model: `<b>1. Business Case → challenge i.</b> States why the inventory system is needed: vision, benefits, cost, value (Ch5 s12). Once agreed in Foundations, every piece of technical work, including documentation, is checked against it; documents that serve no business objective are not produced ("only create products that add value", Ch5 s25).<br><b>2. Management Approach Definition → challenge ii.</b> Defines how the project is organised and planned and how stakeholders are engaged (Ch5 s17), so it records who decides what. Combined with the baselined Prioritised Requirements List (PRL): high-level (breadth) changes need formal approval by the Business Visionary; detailed (depth) changes are decided by the Solution Development Team with the Business Ambassador (Ch5 s13, s31).<br><b>3. Prioritised Requirements List (with the Delivery Plan) → challenge iii.</b> PRL is mandatory in Foundations: each requirement with an ID and MoSCoW priority, and its baseline defines scope (Ch5 s13). The Delivery Plan, also mandatory, maps requirements to increments and timeboxes (Ch5 s16), giving a requirement → timebox → deliverable trail.<br><b>4. Solution Architecture Definition → challenge iv.</b> A high-level framework covering <i>both business and technical</i> aspects (Ch5 s14). Rebuild it from the Business Case and PRL (stock tracking, reorders, reporting), review it with business roles, and keep it flexible for evolutionary development.<br><i>Also acceptable: Development Approach Definition for i (it sets tools, standards and practices, so it can set documentation standards, Ch5 s15).</i>`,
          pts: ['Product 1 correct for a challenge (1)', 'Justification 1 explains how it fixes that challenge (1.5)', 'Product 2 correct for a challenge (1)', 'Justification 2 (1.5)', 'Product 3 correct for a challenge (1)', 'Justification 3 (1.5)', 'Product 4 correct for a challenge (1)', 'Justification 4 (1.5)'] },
        { t: 'write', n: 'C2b', m: 15,
          stem: `${GI_CASE}<br><br>Analyze how effective execution of the <b>Business Ambassador</b>, <b>Technical Coordinator</b>, and <b>Solution Developer</b> roles could have prevented challenges i–iv. Explain how each role contributes to aligning technical work with business needs, managing requirement changes, and ensuring traceability between requirements and deliverables. Give TWO specific contributions per role.`,
          model: `<b>Business Ambassador</b> (business view, inside the Solution Development Team; Ch5 s5)<br>1. Gives detailed requirement input and priorities in Foundations and development (e.g. a senior stock-control user explaining real inventory processes), so documentation and the Solution Architecture Definition (SAD) reflect what the business needs → prevents i and iv.<br>2. Is the main business decision-maker in the team: decides detail (depth) changes within agreed scope and escalates breadth changes to the Business Visionary, giving a clear approval route; formally accepts each Solution Increment against Prioritised Requirements List (PRL) items and their acceptance criteria, so deliverables trace back to requirements (Ch5 s29, s31) → prevents ii and iii.<br><b>Technical Coordinator</b> (project-level, solution/technical view; Ch5 s7)<br>1. As technical authority, ensures technical coherence and standards: makes sure the SAD is driven by the Business Case and PRL, working with the Business Visionary (its business equivalent), and sets "just enough" documentation standards → prevents iv and i.<br>2. Guides technical decisions: assesses the technical impact of change requests so business roles can approve them, and requires design artefacts to reference PRL IDs, so requirement → architecture → deliverable is traceable → prevents ii and iii.<br><b>Solution Developer</b> (solution view, inside the team; Ch5 s7)<br>1. Interprets business requirements and builds increments with the Business Ambassador through workshops, prototypes and reviews, keeping documentation tied to the requirement being delivered; raises early any place where the SAD does not fit the business → prevents i and iv.<br>2. Works only on prioritised, approved PRL items and timebox objectives, sends new requests through the agreed route instead of accepting them informally, and tags tasks, tests and deliverables with requirement IDs while meeting functional and non-functional needs → prevents ii and iii.<br><i>Analysis: the problems come from weak role execution. Clear roles, collaboration and empowered decisions (the DSDM philosophy) give the firm Foundations baseline.</i>`,
          pts: ['Business Ambassador contribution 1, linked to a named challenge (2.5)', 'Business Ambassador contribution 2, linked to a named challenge (2.5)', 'Technical Coordinator contribution 1, linked (2.5)', 'Technical Coordinator contribution 2, linked (2.5)', 'Solution Developer contribution 1, linked (2.5)', 'Solution Developer contribution 2, linked (2.5)'] },
      ] },
  ],
});

/* =====================================================================
   PAPER 2: Original mock
   ===================================================================== */
EXAM.papers.push({
  id: 'p2', title: 'Mock midterm 2 (original)', scope: 'Ch1–Ch5', mins: 120,
  note: 'New practice paper in the same format. Heavier on user stories and Ch5 (roles, products, planning and control). Model answers are suggested.',
  sections: [
    { id: 'A', title: 'True/False with reason', marks: 20,
      intro: 'For each statement, state TRUE or FALSE and give a reason. 2 marks each.',
      qs: [
        { t: 'tfr', n: '1', m: 2, s: 'In Earned Value Management, a negative Schedule Variance (SV = EV − PV) means the project is ahead of schedule.', a: false, trap: 'ahead of schedule',
          why: 'FALSE. SV = EV − PV; negative means less work was earned than planned, so the project is behind schedule and corrective action is needed. Positive variance = on track (Ch1 s48).' },
        { t: 'tfr', n: '2', m: 2, s: 'Using a Work Breakdown Structure and maintaining a Requirements Traceability Matrix are both techniques of scope control.', a: true,
          why: 'TRUE. Scope control techniques: Work Breakdown Structure, Change Control Board, validating deliverables against original requirements, Requirements Traceability Matrix (Ch1 s42).' },
        { t: 'tfr', n: '3', m: 2, s: 'In the INVEST criteria, the letter T stands for Timeboxed, meaning the story must fit into one sprint.', a: false, trap: 'Timeboxed',
          why: 'FALSE. T = Testable: the story has acceptance criteria. Fitting into an iteration is closer to S = Small, manageable scope (Ch2 s71).' },
        { t: 'tfr', n: '4', m: 2, s: 'Acceptance criteria describe only the positive test scenarios of a user story.', a: false, trap: 'only',
          why: 'FALSE. Acceptance criteria define the story boundaries, build consensus between developers and client, describe both positive and negative scenarios, and are the basis for acceptance testing (Add. s7).' },
        { t: 'tfr', n: '5', m: 2, s: 'Because the Agile Manifesto values working software over comprehensive documentation, Agile teams produce no documentation.', a: false, trap: 'no documentation',
          why: 'FALSE. Documentation is helpful but secondary. Agile keeps lightweight, living documents (backlog, boards, Definition of Done) and only produces documents that are actually useful (Ch2 s10, s48, s61).' },
        { t: 'tfr', n: '6', m: 2, s: 'Scrum fixes time, cost and quality early on and treats scope as variable, managed through MoSCoW prioritisation.', a: false, trap: 'Scrum',
          why: 'FALSE. That describes DSDM. Scrum fixes scope (commitment) per sprint, time per sprint, and cost is implicit in team capacity; it orders a product backlog (Ch3 s6).' },
        { t: 'tfr', n: '7', m: 2, s: 'The Project Manager is not involved in the DSDM Pre-Project and Post-Project phases.', a: true,
          why: 'TRUE. There is no PM involvement Pre-Project; Post-Project happens after the project is closed, so there is no PM involvement; benefits activity is owned by the Business Visionary (Ch4 s8, s22–23).' },
        { t: 'tfr', n: '8', m: 2, s: 'The Timebox Plan is created by the Project Manager and is updated at least daily during stand-ups.', a: false, trap: 'Project Manager',
          why: 'FALSE. The Timebox Plan is created by the Solution Development Team, often on a Team Board, and updated at least daily during stand-ups. The PM only reviews it (Ch5 s21; Ch4 s24).' },
        { t: 'tfr', n: '9', m: 2, s: 'Under management by exception, the Solution Development Team may de-scope a Could Have requirement within a timebox without escalating to project-level roles.', a: true,
          why: 'TRUE. Within tolerance the team decides: it may de-scope Could Haves and decide work detail. Escalate only when Must/Should Haves cannot be met or quality would be compromised (Ch5 s32).' },
        { t: 'tfr', n: '10', m: 2, s: 'The Business Analyst is the only DSDM role listed in both the project-level and the Solution Development Team categories.', a: true,
          why: 'TRUE. The Business Analyst is special: it spans business and technical interests and bridges the project level and the solution team. The Team Leader is only in the Solution Development Team (Ch5 s4, s9).' },
      ] },

    { id: 'B', title: 'Structured', marks: 30,
      intro: 'Answer ALL questions. Three questions, 10 marks each.',
      qs: [
        { t: 'classify', n: '1a', m: 6,
          stem: 'Question 1 is about SPM challenges and control. Identify the challenge category that best fits each scenario. 1 mark each.',
          opts: ["Manager's point of view", "Team member's point of view", 'Technical and documentation issues', 'Commitment and ownership problems', 'Expertise and resource limitations', 'Changing external conditions', 'Time pressure and deadlines', 'Quality and control issues', 'Modern working challenges'],
          rows: [
            { s: 'Developers in Kuala Lumpur and Berlin overlap for only one hour a day, most discussion happens in slow chat threads, and morale is falling.', a: 'Modern working challenges',
              why: 'Time-zone differences, over-reliance on asynchronous tools, low morale in virtual settings (Ch1 s34).' },
            { s: 'The government changes e-invoicing law mid-project and the payment gateway vendor changes its API every month.', a: 'Changing external conditions',
              why: 'Evolving statutory/legal requirements, frequent third-party platform updates, vendor dependency (Ch1 s31).' },
            { s: 'There is no standard for code reviews, there are no automated tests, and most bugs are found only during user acceptance testing.', a: 'Quality and control issues',
              why: 'No standard for code reviews or testing, lack of automated testing, bugs detected late (Ch1 s33).' },
            { s: 'Two senior developers are moved to another project before this one finishes, and nobody tracks who is now accountable for their modules.', a: 'Commitment and ownership problems',
              why: 'Team members moved before project completion; inconsistent accountability tracking (Ch1 s29).' },
            { s: 'The project manager cannot see how far along the work is, and nobody knows who is responsible for deployment.', a: "Manager's point of view",
              why: "Manager's challenges: no clear visibility into progress, undefined roles and responsibilities (Ch1 s26)." },
            { s: 'Programmers receive half-written specifications and were never invited to the early planning sessions.', a: "Team member's point of view",
              why: "Team member's challenges: vague or incomplete work specifications, limited involvement in early planning (Ch1 s27)." },
          ] },
        { t: 'write', n: '1b', m: 4,
          stem: 'At week 8 of a payroll system project, the Planned Value (PV) is RM50,000, the Earned Value (EV) is RM40,000 and the Actual Cost (AC) is RM45,000. Calculate the Schedule Variance and Cost Variance and interpret each.',
          model: `SV = EV − PV = 40,000 − 50,000 = <b>−RM10,000</b> → negative, so the project is <b>behind schedule</b>; corrective (time control) action is needed.<br>CV = EV − AC = 40,000 − 45,000 = <b>−RM5,000</b> → negative, so the project is <b>over budget</b>; corrective (cost control) action is needed. (Ch1 s48)`,
          pts: ['SV formula and value −RM10,000 (1)', 'SV interpretation: behind schedule (1)', 'CV formula and value −RM5,000 (1)', 'CV interpretation: over budget (1)'] },

        { t: 'classify', n: '2a', m: 5,
          stem: 'Question 2 is about agile principles and DSDM composition. Each user story below is flawed. Identify the INVEST criterion it most clearly fails. 1 mark each.',
          opts: ['Independent', 'Negotiable', 'Valuable', 'Estimable', 'Small', 'Testable'],
          rows: [
            { s: '"As a user, I want the system to be fast and nice so that I am happy."', a: 'Testable',
              why: '"Fast and nice" cannot be checked; no acceptance criteria are possible. Testable = has acceptance criteria (Ch2 s71).' },
            { s: '"As a shopper, I want the whole online store with catalogue, cart, payment and delivery tracking so that I can shop online."', a: 'Small',
              why: 'This is an epic, not a story. Small = manageable scope (Ch2 s71).' },
            { s: '"As a lecturer, I want a 20 MB PDF upload system with exactly five fields built in React so that I can share notes."', a: 'Negotiable',
              why: 'It fixes the implementation upfront, leaving nothing open to discussion. Good stories describe intent, not implementation (Ch2 s70–71).' },
            { s: '"As a student, I want to view my results, but this only works if the Pay Fees story and the Register Course story are delivered in the same sprint."', a: 'Independent',
              why: 'It cannot stand alone; it depends on two other stories (Ch2 s71).' },
            { s: '"As the server, I want log files rotated every hour."', a: 'Valuable',
              why: 'No real user and no stated benefit; it reads as a technical task. Valuable = delivers benefit (Ch2 s69, s71).' },
          ] },
        { t: 'classify', n: '2b', m: 5,
          stem: 'DSDM is built from a philosophy, 8 principles, four pillars, and a foundation of common sense and pragmatism. Identify which part each scenario shows. 1 mark each.',
          opts: ['Process', 'People', 'Products', 'Practices', 'Common sense and pragmatism'],
          rows: [
            { s: 'The project moves from Feasibility to Foundations and then into Evolutionary Development in fixed timeboxes.', a: 'Process',
              why: 'Process = lifecycle, phases, timeboxing, governance flow: how work is structured (Ch3 s4, s11).' },
            { s: 'A store manager works as Business Ambassador inside the Solution Development Team and makes daily business decisions.', a: 'People',
              why: 'People = roles, responsibilities, empowered decision-making: who does what (Ch3 s4).' },
            { s: 'The Prioritised Requirements List and the Delivery Plan are baselined at the end of Foundations.', a: 'Products',
              why: 'Products = deliverables and artefacts (business, solution, governance): what is produced (Ch3 s4).' },
            { s: 'The team runs a facilitated requirements workshop and uses MoSCoW and prototyping.', a: 'Practices',
              why: 'Practices = recommended techniques: workshops, modelling, testing: how work is done (Ch3 s4, s11).' },
            { s: 'For a 3-person internal project, the PM skips the formal Management Approach Definition template because the team already shares a clear understanding.', a: 'Common sense and pragmatism',
              why: 'Practical judgement over rigid theory; products are used only where they add value (Ch3 s4; Ch5 s25).' },
          ] },

        { t: 'classify', n: '3a', m: 4,
          stem: 'Question 3 is about DSDM roles, planning and control. Identify the DSDM role described. 1 mark each.',
          opts: ['Business Sponsor', 'Business Visionary', 'Business Ambassador', 'Project Manager', 'Team Leader', 'Technical Coordinator', 'Solution Tester', 'Workshop Facilitator', 'DSDM Coach'],
          rows: [
            { s: 'Is elected by peers as servant-leader of the Solution Development Team and plans and coordinates detailed product delivery with the team.', a: 'Team Leader',
              why: 'Team Leader: servant-leader, typically elected by peers, plans detailed delivery with the team (Ch5 s6).' },
            { s: 'Acts as the technical authority, ensuring technical coherence and standards; the technical equivalent of the Business Visionary.', a: 'Technical Coordinator',
              why: 'Technical Coordinator: technical authority, coherence and standards (Ch5 s7).' },
            { s: "Is ideally independent of the outcome, and plans and runs workshops so decisions are reached quickly in a compressed timeframe.", a: 'Workshop Facilitator',
              why: 'Workshop Facilitator, process view, ideally independent of the workshop outcome (Ch5 s8).' },
            { s: 'Is fully integrated in the team and continuously validates the evolving solution against the agreed strategy.', a: 'Solution Tester',
              why: 'Solution Tester: integrated, continuous testing, ensures quality and business fitness (Ch5 s7).' },
          ] },
        { t: 'classify', n: '3b', m: 4,
          stem: 'Identify the DSDM planning or tracking-and-control concept shown in each scenario. 1 mark each.',
          opts: ['Outcome-based planning', 'Planning to sensible horizons', 'Plan and re-plan using best estimates', 'Timeboxing and outcome-based measurement', 'Transparency of process and progress', 'Responding to change', 'Management by exception'],
          rows: [
            { s: 'The Delivery Plan covers the next four months in coarse detail, while the Timebox Plan covers only the next two weeks in detail.', a: 'Planning to sensible horizons',
              why: 'Short horizon = more detail, long horizon = higher level (Ch5 s27).' },
            { s: 'After two timeboxes, actual progress shows the early estimates were too optimistic, so the Delivery Plan is revised.', a: 'Plan and re-plan using best estimates',
              why: 'Initial estimates are rough and are refined as more is learned (Ch5 s27).' },
            { s: 'The Team Board shows who is doing what, and a short daily meeting surfaces what was done, what is next and the blockers.', a: 'Transparency of process and progress',
              why: 'Team Board plus Daily Stand-up give visibility and control (Ch5 s30).' },
            { s: 'At the end of the timebox the Business Ambassador formally accepts the demonstrated Solution Increment, and actual versus planned outcomes show the increment is on track.', a: 'Timeboxing and outcome-based measurement',
              why: 'Progress is measured by delivered, accepted outcomes, not tasks done (Ch5 s29).' },
          ] },
        { t: 'write', n: '3c', m: 2,
          stem: 'In a DSDM project all testing is left to the final week of the increment, and each developer tests only the code they wrote. Name the TWO DSDM testing concepts being broken and state what each one requires.',
          model: `<b>Testing integrated throughout</b>: testing is embedded in every timebox, in the same timebox as development, aiming for a deployable solution at timebox end.<br><b>Independent testing</b>: someone other than the creator of a feature must test it; business and advisor roles may help. (Ch5 s28)`,
          pts: ['Integrated testing named and explained (1)', 'Independent testing named and explained (1)'] },
      ] },

    { id: 'C', title: 'Problem solving', marks: 50,
      intro: 'Two problem-solving questions, 25 marks each. Answer ALL.',
      qs: [
        { t: 'write', n: 'C1a', m: 10,
          stem: `${FL_CASE}<br><br>Write TWO (2) <b>collaboration-based</b> user stories for FreshLink, each with at least THREE (3) acceptance criteria. Across both stories your acceptance criteria must cover: mandatory data validation, the daily stock limit, pick-up slot capacity, automatic refund, the "order ready" notification, and one non-functional requirement.`,
          model: `<b>FL-US-01 Pre-order and pay</b><br>As a <b>shopper</b>, I want to pre-order produce from several stalls, pay online and pick a pick-up slot, so that I get what I want without queuing from 7 AM.<br>AC1 Mandatory data: an order cannot be submitted without name, valid Malaysian mobile number, at least one item and a pick-up slot; missing or invalid fields are rejected with a message.<br>AC2 Stock limit: quantity ordered cannot exceed the vendor's remaining daily stock; at 0 the item shows "Sold out" and cannot be added.<br>AC3 Slot capacity: a 15-minute slot accepts at most 30 orders; a full slot cannot be chosen and the next free slot is offered.<br>AC4 Payment: the order is confirmed only after FPX/e-wallet success; on failed payment the reserved stock is released.<br>AC5 NFR (non-functional): checkout completes in ≤ 3 s for 95% of requests with 500 concurrent shoppers.<br><br><b>FL-US-02 Out-of-stock refund and ready notice</b><br>As a <b>vendor</b>, I want to mark an ordered item out of stock or mark an order packed, so that shoppers are refunded automatically and know when to collect.<br>AC1 Refund: marking an item out of stock sends a refund of price × quantity to the original payment method within 5 minutes, and the shopper is told the item and amount.<br>AC2 Ready notice: within 1 minute of "Packed", the shopper gets a push/SMS with stall number and pick-up slot.<br>AC3 Security/PDPA: only the stall's own vendor can change its orders; every change is logged (who, what, when); shopper phone numbers are hidden from other vendors.`,
          pts: ['Story 1 in As a / I want / so that form with a real role and case-based benefit (1.5)', 'Story 1 has ≥ 3 testable ACs (1.5)', 'Story 2 in full form with role and benefit (1.5)', 'Story 2 has ≥ 3 testable ACs (1.5)', 'Coverage: mandatory data, stock limit, slot capacity (1.5)', 'Coverage: automatic refund and ready notification (1.5)', 'One measurable non-functional requirement (performance, security or PDPA) (1)'] },
        { t: 'write', n: 'C1b', m: 10,
          stem: `${FL_CASE}<br><br>Take this story: <b>FL-US-01</b> "As a shopper, I want to pre-order produce from several stalls, pay online and pick a pick-up slot, so that I get what I want without queuing from 7 AM." Its acceptance criteria are AC1 mandatory order data, AC2 quantity cannot exceed remaining daily stock, AC3 at most 30 orders per 15-minute slot, AC4 order confirmed only after successful payment, AC5 checkout ≤ 3 s for 95% of requests at 500 concurrent shoppers.<br>Break the story into at least FOUR (4) Tasks and at least SIX (6) Sub-tasks, each Sub-task linked to an acceptance criterion.`,
          model: `Epic: Online pre-order → Story FL-US-01 → Tasks → Sub-tasks<br><b>Task 1 Design UI: order and checkout screens</b><br>– 1.1 Checkout form with required fields and inline errors [AC1]<br>– 1.2 Item card showing remaining stock and "Sold out" state [AC2]<br>– 1.3 Slot picker that greys out full slots [AC3]<br><b>Task 2 Database setup</b><br>– 2.1 Product table with daily_stock and reserved columns [AC2]<br>– 2.2 Slot table with capacity 30 and order count [AC3]<br><b>Task 3 Design feature: order API and rules</b><br>– 3.1 Server-side validation of order data [AC1]<br>– 3.2 Stock reservation inside a transaction [AC2]<br>– 3.3 Slot capacity check and next-free-slot suggestion [AC3]<br><b>Task 4 Payment integration</b><br>– 4.1 FPX/e-wallet callback confirms order [AC4]<br>– 4.2 Release reserved stock on failed or timed-out payment [AC4, AC2]<br><b>Task 5 Testing</b><br>– 5.1 Unit test: empty mobile number rejected [AC1]<br>– 5.2 Boundary test: order quantity = stock accepted, stock + 1 rejected [AC2]<br>– 5.3 Boundary test: 30th order in slot accepted, 31st rejected [AC3]<br>– 5.4 Integration test: failed payment leaves order unconfirmed [AC4]<br>– 5.5 Load test: 500 concurrent users, 95% ≤ 3 s [AC5]`,
          pts: ['At least 4 sensible tasks (Design UI, DB, feature/API, payment, testing) (3)', 'At least 6 sub-tasks that really implement the story (2)', 'Every sub-task tagged with a correct AC (3)', 'All five ACs covered by at least one sub-task (1)', 'Testing task includes boundary/negative tests (1)'] },
        { t: 'write', n: 'C1c', m: 5,
          stem: `${FL_CASE}<br><br>One acceptance criterion of the FreshLink pre-order story is: <b>"A 15-minute pick-up slot accepts at most 30 orders; when a slot is full it cannot be chosen and the next free slot is offered."</b> Write ONE positive test condition and TWO negative or boundary test conditions for this criterion, and name the test design technique you used.`,
          model: `<b>Positive:</b> slot 9:00–9:15 has 29 orders; a shopper chooses it → order accepted, count becomes 30.<br><b>Negative/boundary 1:</b> slot has 30 orders; a 31st shopper tries to choose it → rejected, slot shown as full and 9:15–9:30 offered.<br><b>Negative 2:</b> two shoppers submit at the same moment for the last place (count 29) → only one is accepted; the other gets the next free slot.<br>Technique: <b>boundary value analysis</b> (29/30/31) with equivalence partitioning (slot has space vs slot full). Positive and negative tests are written for every AC (Add. s9–12).`,
          pts: ['Positive test condition with concrete values and expected result (1.5)', 'Boundary negative test at 30/31 with expected rejection (1.5)', 'Second negative test (e.g. concurrent last place, invalid slot) (1)', 'Technique named: boundary value analysis and/or equivalence partitioning (1)'] },

        { t: 'write', n: 'C2a', m: 8,
          stem: `${SF_CASE}<br><br>For each problem i–iv, identify ONE DSDM product that addresses it, state the phase in which that product is created or baselined, and justify your choice. Answer as a table: Problem | Product | Phase | Justification.`,
          model: `<b>i → Timebox Plan, Evolutionary Development.</b> Created by the Solution Development Team; defines the timebox objectives, deliverables, activities and resources; kept on the Team Board (to do / in progress / done) and updated at least daily at the stand-up (Ch5 s21).<br><b>ii → Prioritised Requirements List, baselined in Foundations.</b> The baseline defines scope with MoSCoW priorities. The fuel-card module is a breadth change (a new high-level requirement), which must be formally controlled; the Must Have at risk is visible against its priority (Ch5 s13).<br><b>iii → Timebox Review Record, Evolutionary Development.</b> Captures feedback from each review, including Business Advisors' comments, records what was achieved, and in regulated environments serves as a formal, auditable governance record for the auditor (Ch5 s22).<br><b>iv → Development Approach Definition, baselined in Foundations.</b> Defines how quality will be assured and includes the strategy for testing and review, so testing is planned into every timebox, not left to the end (Ch5 s15).`,
          pts: ['i: Timebox Plan + Evolutionary Development (1)', 'i justification (1)', 'ii: PRL + Foundations (1)', 'ii justification: baseline scope, breadth changes formally controlled (1)', 'iii: Timebox Review Record + Evolutionary Development (1)', 'iii justification: records review feedback, auditable (1)', 'iv: Development Approach Definition + Foundations (1)', 'iv justification: test and review strategy, quality assurance (1)'] },
        { t: 'write', n: 'C2b', m: 8,
          stem: `${SF_CASE}<br><br>Using DSDM tracking and control concepts, explain how problem ii should have been handled. Your answer must cover <b>management by exception</b> and <b>responding to change</b> (breadth versus depth), and name who has the authority to decide in each case.`,
          model: `<b>Management by exception (Must Have at risk).</b> The team is empowered for day-to-day decisions only while work stays within tolerance: it may de-scope Could Haves and decide work detail. A Must Have that may miss the timebox is outside tolerance, so the team must <b>escalate</b> at once (via the Team Leader at the stand-up) to project-level roles such as the Project Manager and Business Visionary, who decide e.g. to drop Coulds or re-plan. Keeping quiet removes the control that empowerment depends on (Ch5 s32).<br><b>Responding to change (fuel-card module).</b> A new module is a <b>breadth</b> change to the baselined PRL. It needs formal change control at project level, decided by the <b>Business Visionary</b>, approved only if necessary and aligned with the business vision and within time, cost and quality (Ch5 s31, s13). The developer must not start it on a regional manager's word. Only <b>depth</b> changes (detail of an existing requirement) are decided informally by the Solution Development Team with the Business Ambassador.`,
          pts: ['Team may decide only within tolerance (e.g. de-scope Coulds) (1)', 'Must Have at risk = exception, must escalate (1.5)', 'Escalate to project-level roles: PM / Business Visionary (1)', 'Fuel card = breadth change to the PRL baseline (1.5)', 'Breadth change needs formal approval by the Business Visionary (1.5)', 'Depth changes are informal, team + Business Ambassador; developer should not accept direct requests (1.5)'] },
        { t: 'write', n: 'C2c', m: 9,
          stem: `${SF_CASE}<br><br>Explain how the <b>Project Manager</b>, the <b>Team Leader</b> and the <b>Solution Tester</b> should act to prevent problems i and iv. Give the specific responsibilities of each role.`,
          model: `<b>Project Manager</b> (problem i): uses a facilitative style, not command-and-control, and leaves detailed planning to the team (Ch5 s6). In Evolutionary Development passes day-to-day management of timeboxes to the Solution Development Team, takes part in Kick-off and Close-out, ensures people and resources are committed, protects the team from distractions and manages by exception (Ch4 s16–17). Timebox planning is owned by the team; the PM only reviews the Timebox Plan against agreed objectives (Ch4 s24).<br><b>Team Leader</b> (problem i): servant-leader who plans and coordinates detailed delivery with the team (Ch5 s6); makes sure the Timebox Plan covers all the work, resources are sufficient, and significant issues are flagged as the timebox runs (Ch4 s19).<br><b>Solution Tester</b> (problem iv): fully integrated in the team and tests continuously in every timebox, validating against the agreed test strategy (Ch5 s7). Tests other people's features (independent testing), builds repeatable regression tests, and designs tests with business roles (collaborative testing), so defects are found early (Ch5 s28).`,
          pts: ['PM: facilitative, not command-and-control (1)', 'PM: hands day-to-day timebox management to the team, only reviews the Timebox Plan (1.5)', 'PM: kick-off/close-out, resources, protects team, manages by exception (0.5)', 'Team Leader: servant-leader, plans detailed delivery with the team (1.5)', 'Team Leader: ensures plan covers all work, resources sufficient, flags issues (1.5)', 'Solution Tester: integrated, continuous testing every timebox (1.5)', 'Solution Tester: independent / repeatable / collaborative testing named and applied (1.5)'] },
      ] },
  ],
});

/* =====================================================================
   GYM: short drills
   ===================================================================== */
EXAM.gym.push({
  id: 'g1', title: 'Spot the trap word', mins: 12,
  reels: [
    { t: 'hook', big: 'One wrong word makes it FALSE', sub: 'Find it, then state the correct fact. That is the full 2 marks.', icon: 'search' },
    { t: 'tf', s: 'Software project management balances four core constraints: scope, time, cost and risk.', a: false, trap: 'risk',
      why: 'The four constraints are scope, time, cost and quality (Ch1 s11). Risk is managed through risk control, not one of the four.' },
    { t: 'tf', s: 'A feasibility study and identifying stakeholders are key activities of the Initiation phase.', a: true,
      why: 'Initiation: assess business needs, feasibility study, identify stakeholders, develop project charter (Ch1 s16).' },
    { t: 'tf', s: 'A postmortem review of lessons learned happens in the Execution phase.', a: false, trap: 'Execution',
      why: 'Postmortem review is a Closure activity, with final approval, release and team handoff (Ch1 s20).' },
    { t: 'tf', s: 'A positive Cost Variance (CV = EV − AC) means the project is over budget.', a: false, trap: 'over budget',
      why: 'Positive variance = on track, here under budget. Negative CV means overspending and corrective action (Ch1 s48).' },
    { t: 'tf', s: 'Management control means micromanaging every task so the project never goes off track.', a: false, trap: 'micromanaging',
      why: 'Effective control is not about micromanaging; it steers the project with foresight and agility (Ch1 s38).' },
    { t: 'tf', s: 'Agile Principle 7 says comprehensive documentation is the primary measure of progress.', a: false, trap: 'comprehensive documentation',
      why: 'Working software is the primary measure of progress (Ch2 s20).' },
    { t: 'tf', s: "In MoSCoW, Won't have means the requirement is excluded from this release, not necessarily forever.", a: true,
      why: "Won't have (now): excluded from this release (Ch2 s35)." },
    { t: 'tf', s: 'In a collaboration-based user story, acceptance criteria define the boundaries of the story and are the basis for acceptance testing.', a: true,
      why: 'ACs define story boundaries, build consensus, cover positive and negative scenarios, and are the basis of acceptance testing (Add. s7).' },
    { t: 'tf', s: 'Kanban uses fixed-length sprints of one month or less.', a: false, trap: 'fixed-length sprints',
      why: 'That is Scrum. Kanban has no fixed iterations; work is pulled continuously as capacity appears (Ch3 s7).' },
    { t: 'tf', s: 'The DSDM philosophy and principles are supported by four pillars: Process, People, Products and Practices.', a: true,
      why: 'Four supporting domains on a foundation of common sense and pragmatism (Ch3 s4, s11).' },
    { t: 'tf', s: 'The Prioritised Requirements List is an optional product of the Foundations phase.', a: false, trap: 'optional',
      why: 'The Prioritised Requirements List is mandatory in Foundations, as is the Delivery Plan; the Business Case is recommended (Ch4 s13–14).' },
    { t: 'tf', s: 'In DSDM, timebox planning is owned by the Project Manager.', a: false, trap: 'Project Manager',
      why: 'Timebox planning is owned by the Solution Development Team; the PM only reviews the Timebox Plan (Ch4 s18, s24).' },
    { t: 'tf', s: 'The Business Visionary owns the Business Case and the project budget.', a: false, trap: 'Business Visionary',
      why: 'The Business Sponsor owns the Business Case and budget. The Visionary gives one clear vision and interprets the Sponsor\'s needs (Ch5 s5).' },
    { t: 'tf', s: 'A Benefits Assessment is carried out after the solution has been in live use for a period.', a: true,
      why: 'It describes how benefits actually accrued after real use; it may be repeated periodically (Ch5 s24).' },
    { t: 'tf', s: 'Under management by exception, the team must escalate to project level whenever a Could Have requirement is dropped.', a: false, trap: 'Could Have',
      why: 'The team may de-scope Could Haves itself. Escalate only when Must/Should Haves or quality are at risk (Ch5 s32).' },
    { t: 'tf', s: 'Independent testing means someone other than the creator of a feature tests it.', a: true,
      why: 'Independent testing gives objectivity; business and advisor roles may help as independent testers (Ch5 s28).' },
    { t: 'recall', q: 'Name the trap words examiners use to make a statement false.', a: ['only', 'every / all', 'not / never', 'undocumented / no documentation', 'a swapped role, phase or method name'], hint: 'Absolutes, plus a wrong name.' },
  ],
});

EXAM.gym.push({
  id: 'g2', title: 'Classify it', mins: 15,
  reels: [
    { t: 'hook', big: 'Read the scenario, find the trigger words', sub: 'Section B is sorting. Every scenario hides one or two words that give the answer away.', icon: 'puzzle' },
    { t: 'sort', q: 'Which type of management control does each action show?', bins: CONTROLS,
      items: [['Holding a daily stand-up and reallocating developers because a delay is forecast', 0], ['Using Earned Value Management to spot overspending early', 1], ['Rejecting a feature that was never in the agreed requirements until the Change Control Board reviews it', 2], ['Keeping a risk register and re-scoring likelihood and impact each month', 3], ['Running peer code reviews and automated tests before release', 4], ['Writing a plan of what is reported, to whom and how often', 5]],
      why: 'Ch1 s40–46: Time = schedule and reallocation; Cost = Earned Value Management, variance; Scope = Change Control Board, Work Breakdown Structure, Requirements Traceability Matrix; Risk = register; Quality = reviews and tests; Communication = communication plan.' },
    { t: 'sort', q: 'Which SPM challenge category does each problem belong to?', bins: ['Expertise and resource limitations', 'Commitment and ownership problems', 'Technical and documentation issues', 'Time pressure and deadlines'],
      items: [['Nobody planned for the database admin being on leave during go-live', 0], ['Two developers are moved to another project before this one finishes', 1], ['Two teams build the same report because nobody told the other', 2], ['Testing is cut short to hit the launch date', 3], ['The architecture guide still describes last year\'s framework', 2], ['Developers work every weekend and are burning out', 3], ['Key staff show little commitment and nobody tracks who owns what', 1], ['The team has only Java skills but the client wants Flutter', 0]],
      why: 'Ch1 s28–32. Resource availability not planned and narrow skills = expertise; staff moved before completion or no ownership = commitment; duplication and outdated references = technical/documentation; skipped testing and burnout = time pressure.' },
    { t: 'sort', q: 'Scrum, Kanban, Scrumban or DSDM?', bins: ['Scrum', 'Kanban', 'Scrumban', 'DSDM'],
      items: [['Sprint Planning, Daily Scrum, Sprint Review and Retrospective in every sprint', 0], ['Explicit WIP limit of 3 per column; work pulled when a slot frees up', 1], ['Planning is triggered only when the ready backlog drops below a threshold', 2], ['Covers Pre-Project to Post-Project with a Business Sponsor and Technical Coordinator', 3], ['IT helpdesk tickets flow continuously with no iterations', 1], ['Product Owner, Scrum Master and Development Team only', 0], ['Time and cost fixed; Could Haves dropped to hit the date', 3], ['Team keeps stand-ups and retros but swaps sprint commitment for WIP limits', 2]],
      why: 'Ch3 s6–7. Scrumban = Scrum ceremonies plus Kanban flow and on-demand planning. DSDM = full lifecycle, rich roles, fixed time/cost with MoSCoW.' },
    { t: 'sort', q: 'In which phase is each DSDM product produced (or baselined)?', bins: PHASES,
      items: [['Terms of Reference', 0], ['Feasibility Assessment', 1], ['Foundations Summary', 2], ['Timebox Plan', 3], ['Timebox Review Record', 3], ['Project Review Report', 4], ['Benefits Assessment', 5], ['Delivery Plan (baselined)', 2]],
      why: 'Ch5 s10 products map: Terms of Reference Pre-Project; Feasibility Assessment end of Feasibility; Foundations Summary and the baselined Delivery Plan in Foundations; Timebox Plan and Review Record in Evolutionary Development; Project Review Report in Deployment; Benefits Assessment Post-Project.' },
    { t: 'match', q: 'Match each need to the DSDM product.', pairs: [['Which tools, coding standards and testing strategy will we use?', 'Development Approach Definition'], ['How will stakeholders be engaged and progress reported?', 'Management Approach Definition'], ['Is the project worth its cost, within acceptable risk?', 'Business Case'], ['Scope the project and justify starting Feasibility', 'Terms of Reference'], ['Snapshot at end of Foundations: will we get the required return on investment?', 'Foundations Summary']] },
    { t: 'mcq', sc: 'A DSDM team keeps a board with To do / In progress / Done showing the objectives, deliverables and who does what in the current 2-week timebox. They update it every morning.', q: 'Which product and phase is this?', o: ['Timebox Plan, Evolutionary Development', 'Delivery Plan, Foundations', 'Timebox Review Record, Evolutionary Development', 'Management Approach Definition, Foundations'], a: 0,
      why: 'The Timebox Plan is created by the team, often shown on a Team Board, updated at least daily (Ch5 s21). The Delivery Plan is higher level and has no timebox tasks.' },
    { t: 'sort', q: 'Breadth change or depth change? Decide who handles it.', bins: ['Breadth: Business Visionary, formal approval', 'Depth: team decides, informal'],
      items: [['Add a whole new loyalty-points module', 0], ['Change the error message wording on the login screen', 1], ['Remove the Must Have mobile app from scope', 0], ['Show the date as DD/MM/YYYY instead of YYYY-MM-DD', 1], ['Add support for a second country with different tax law', 0], ['Split the report screen into two tabs', 1]],
      why: 'Ch5 s31: high-level requirements (breadth) need formal approval by the Business Visionary; detailed requirements (depth) are managed by the team with Business Ambassadors, within time, cost and quality.' },
    { t: 'mcq', sc: 'Mid-timebox, the team sees that a Should Have report will not be finished without cutting testing.', q: 'What does management by exception require?', o: ['Escalate to project-level roles such as the Project Manager or Business Visionary', 'Quietly cut testing so the report ships', 'Drop the report without telling anyone', 'Extend the timebox by a week'], a: 0,
      why: 'Escalate when Must/Should Haves cannot be met or quality would be compromised. Timeboxes are fixed and quality is never traded away (Ch5 s32).' },
    { t: 'recall', q: 'Name the 6 key Foundations products.', a: ['Business Case', 'Prioritised Requirements List', 'Solution Architecture Definition', 'Development Approach Definition', 'Delivery Plan', 'Management Approach Definition'], hint: 'Two business, two solution, two management.' },
  ],
});

const PARK_BRIEF = 'Case: UTM e-Parking Permit. Each semester about 4,000 students apply for campus parking permits on paper at the Security Office. Officers check matric numbers and vehicle grant copies by hand. Permits for popular zones are oversold, and students with disability (OKU) wait as long as everyone else. Payment is cash only. UTM wants an online system where: students apply with matric number, plate number and a vehicle grant upload; each zone has a quota (Zone A: 300 permits); OKU applicants are approved first; students pay RM50 online; and a digital permit is emailed after payment. Stakeholders: students, Security Office officers, Bursary, OKU unit.';

EXAM.gym.push({
  id: 'g3', title: 'User story workshop', mins: 15,
  reels: [
    { t: 'hook', big: 'Story, criteria, sub-tasks, linked', sub: 'The 25-mark Section C chain, one step at a time.', icon: 'clipboard' },
    { t: 'brief', h: 'UTM e-Parking Permit', b: PARK_BRIEF },
    { t: 'mcq', sc: 'UTM e-Parking Permit: students apply online with matric and plate number, zone quotas, OKU (disabled) applicants first, RM50 online payment, digital permit by email.', q: 'Which is a well-formed collaboration-based user story?', o: ['As a student, I want to apply online for a parking permit in my chosen zone, so that I do not queue at the Security Office and know quickly whether I have a place.', 'Build an online permit form with 6 fields and a PDF upload.', 'As a student, I want a parking permit.', 'As the database, I want a permits table so that data is stored.'], a: 0,
      why: 'Needs a real user, an action and a benefit (Add. s5). Option 2 is a technical task, option 3 has no "so that", option 4 has no human user and no user value (Ch2 s69).' },
    { t: 'sort', q: 'e-Parking story: "As a student, I want to apply online for a parking permit in my chosen zone, so that I do not queue". OKU = students with disability. Testable acceptance criterion, or vague?', bins: ['Testable AC', 'Vague: rewrite it'],
      items: [['Application cannot be submitted unless matric number, plate number and grant upload are present', 0], ['When Zone A has 300 approved permits, new Zone A applications are rejected and zones with space are shown', 0], ['The form should be user-friendly', 1], ['OKU applications appear above non-OKU applications in the officer\'s approval queue', 0], ['The system must be fast', 1], ['A digital permit is emailed within 5 minutes of a successful RM50 payment', 0], ['Payments should work properly', 1]],
      why: 'An AC is a test condition: it has a rule and a checkable result (Add. s7). "User-friendly", "fast", "properly" cannot be tested; rewrite them with a number or rule.' },
    { t: 'tree', h: 'e-Parking breakdown: AC1 mandatory fields, AC2 zone quota, AC3 OKU (disabled) first', src: 'added', root: { k: 'Epic: Campus parking permits', c: 'mgt', kids: [
      { k: 'Story: Apply online for a permit', c: 'biz', kids: [
        { k: 'Task: Design UI', c: 'sol', kids: [{ k: 'Sub-task: required-field checks [AC1]' }] },
        { k: 'Task: Database setup', c: 'sol', kids: [{ k: 'Sub-task: zone quota columns [AC2]' }] },
        { k: 'Task: Design feature', c: 'sol', kids: [{ k: 'Sub-task: OKU-first queue rule [AC3]' }] },
        { k: 'Task: Testing', c: 'sol', kids: [{ k: 'Sub-task: 301st Zone A application rejected [AC2]' }] } ] } ] } },
    { t: 'sort', q: 'e-Parking ACs: AC1 mandatory fields (matric, plate, grant upload); AC2 Zone A quota of 300; AC3 OKU (disabled) applicants approved first; AC4 permit emailed within 5 minutes of payment. Link each sub-task to its AC.', bins: ['AC1 mandatory data', 'AC2 zone quota', 'AC3 OKU priority', 'AC4 permit email'],
      items: [['Add required-field checks and error messages on the form', 0], ['Add quota and approved_count columns to the Zone table', 1], ['Sort the officer queue so OKU-flagged applications come first', 2], ['Integrate the email service and permit PDF template', 3], ['Unit test: 301st Zone A application is rejected', 1], ['Unit test: submit with empty plate number is rejected', 0], ['Integration test: permit email arrives within 5 minutes of payment', 3], ['Add OKU flag field verified by the OKU unit', 2]],
      why: 'Each sub-task builds or tests exactly one criterion. Tag it [ACn] in your answer; that link is where the marks are.' },
    { t: 'mcq', sc: 'e-Parking AC2: "When Zone A has 300 approved permits, new Zone A applications are rejected."', q: 'Which is a negative boundary test condition for AC2?', o: ['Zone A has 300 approved; the 301st application is rejected', 'Zone A has 299 approved; the next application is accepted', 'An application with no plate number is rejected', 'The permit email arrives in 3 minutes'], a: 0,
      why: 'Boundary value analysis tests at and just past the limit. 299 → accepted is the positive boundary; plate number belongs to AC1; email belongs to AC4 (Add. s11–12).' },
    { t: 'write', q: `${PARK_BRIEF}<br><br>Write a collaboration-based user story for the <b>Security Office officer</b> who verifies applications, with THREE testable acceptance criteria. Then give at least TWO tasks containing FOUR sub-tasks, each tagged to an AC.`,
      model: `<b>PK-US-02 Verify applications</b><br>As a <b>Security Office officer</b>, I want to review each application with its matric record and grant upload on one screen and approve or reject it, so that only eligible students get permits and zones are not oversold.<br>AC1 The matric number is checked against the student record; an inactive or unknown matric is flagged "Not eligible" and cannot be approved.<br>AC2 Approval is blocked when the zone has reached its quota (e.g. Zone A 300).<br>AC3 Rejection requires a reason, and the student is emailed the reason within 5 minutes.<br><b>Task 1 Design UI:</b> 1.1 review screen showing grant image and matric status [AC1]; 1.2 reject dialog with mandatory reason field [AC3]<br><b>Task 2 Design feature:</b> 2.1 matric lookup against student record [AC1]; 2.2 quota check before approval [AC2]; 2.3 rejection email job [AC3]<br><b>Task 3 Testing:</b> 3.1 approving at quota 300 is blocked [AC2]; 3.2 reject with empty reason refused [AC3]`,
      pts: ['Real role, action and benefit in As a / I want / so that form', 'Three ACs, each with a checkable rule or number', 'At least two tasks (e.g. Design UI, Design feature, DB, Testing)', 'Four or more sub-tasks, each tagged [ACn]', 'At least one negative or boundary test'] },
    { t: 'recall', q: 'What must a Section C user-story answer contain?', a: ['As a [user] / I want [action] / so that [benefit]', '3+ testable ACs per story', 'ACs cover every item the question lists, plus one non-functional requirement', '4+ tasks (UI, DB, feature, testing)', 'sub-tasks tagged to ACs', 'positive and negative/boundary tests'] },
  ],
});

const KM_BRIEF = 'Case: KedaiMaju Sdn Bhd runs 120 convenience stores and is replacing its point-of-sale (POS) system using DSDM. Feasibility is complete and the project is in Foundations. Four problems:<br>1. Requirements sit in a long email thread; nobody knows which are Must Haves, and the sales director keeps adding "urgent" features.<br>2. Finance asks whether the RM2 million project is still worth it; nobody has written down expected benefits against costs.<br>3. Developers argue about tools, coding standards, and how and when testing will happen.<br>4. The board wants to know when the first increment goes live and how many timeboxes it needs.<br>Roles: Business Sponsor (CFO), Business Visionary (Head of Retail Operations), Business Ambassador (a store manager), Technical Coordinator, Project Manager.';

EXAM.gym.push({
  id: 'g4', title: 'DSDM Foundations rescue', mins: 15,
  reels: [
    { t: 'hook', big: 'Four problems, four products', sub: 'Then say which role makes each product work.', icon: 'wrench' },
    { t: 'brief', h: 'KedaiMaju POS in Foundations', b: KM_BRIEF },
    { t: 'match', q: 'KedaiMaju (POS replacement, in Foundations): match each problem to the Foundations product that fixes it.', pairs: [['Requirements unprioritised; sales director keeps adding features', 'Prioritised Requirements List'], ['Is the RM2 million project still worth it?', 'Business Case'], ['Arguments about tools, coding standards and testing', 'Development Approach Definition'], ['When does increment 1 go live, and in how many timeboxes?', 'Delivery Plan']] },
    { t: 'mcq', sc: 'KedaiMaju POS, in Foundations. The board wants a schedule of increments and the timeboxes inside increment 1.', q: 'Which two Foundations products are mandatory?', o: ['Prioritised Requirements List and Delivery Plan', 'Business Case and Solution Architecture Definition', 'Management Approach Definition and Foundations Summary', 'Terms of Reference and Business Case'], a: 0,
      why: 'Ch4 s13–14: Prioritised Requirements List (mandatory) and Delivery Plan (mandatory); the Business Case is recommended. The Delivery Plan is baselined at end of Foundations and commits the first increment date (Ch4 s15).' },
    { t: 'sort', q: 'KedaiMaju roles: Business Sponsor (CFO), Business Visionary (Head of Retail Ops), Business Ambassador (store manager), Technical Coordinator, Project Manager. Who does each?', bins: ['Business Sponsor', 'Business Visionary', 'Business Ambassador', 'Technical Coordinator', 'Project Manager'],
      items: [['Confirms the RM2 million Business Case and budget stay justified', 0], ['Formally approves or rejects the sales director\'s new high-level features', 1], ['Gives detailed requirement input and MoSCoW priorities from the store floor', 2], ['Sets technical standards and settles the tools and coding-standard argument', 3], ['Builds the Delivery Plan collaboratively and coordinates business and technical delivery', 4], ['Communicates one clear vision of the new POS to the team', 1], ['Acts as the main business decision-maker inside the Solution Development Team', 2]],
      why: 'Ch5 s5–7, s31. Sponsor owns Business Case and budget; Visionary owns the vision and breadth changes; Ambassador gives detail and decides in the team; Technical Coordinator is the technical authority; PM coordinates and facilitates.' },
    { t: 'mcq', sc: 'KedaiMaju reaches the end of Foundations.', q: 'Which governance product gives a snapshot of the business, solution and management products to judge whether the project will deliver the required return on investment (ROI)?', o: ['Foundations Summary', 'Feasibility Assessment', 'Project Review Report', 'Benefits Assessment'], a: 0,
      why: 'Foundations Summary: end of Foundations, ROI judgement (Ch5 s19). The Feasibility Assessment does the same job at end of Feasibility, asking whether the project is feasible (Ch5 s18).' },
    { t: 'tf', s: 'After the Prioritised Requirements List is baselined in Foundations, changes in depth (more detail) are expected, but changes in breadth must be formally controlled.', a: true,
      why: 'Ch5 s13: depth changes occur naturally; adding, removing or significantly altering high-level requirements must be formally controlled.' },
    { t: 'write', q: `${KM_BRIEF}<br><br>For problems 1 and 3, name the Foundations product that resolves each, justify how it fixes the problem, and name one DSDM role that makes it work and what that role does.`,
      model: `<b>Problem 1 → Prioritised Requirements List.</b> Collects the requirements in one list with a MoSCoW priority each; its Foundations baseline defines scope (Ch5 s13). New high-level features from the sales director become breadth changes, which must be formally controlled. <b>Role: Business Visionary</b> approves or rejects breadth changes against the business vision (Ch5 s31); the Business Ambassador supplies detailed priorities.<br><b>Problem 3 → Development Approach Definition.</b> High-level definition of tools, techniques, practices and standards, how quality will be assured, and the strategy for testing and review (Ch5 s15), so the argument is settled once and written down. <b>Role: Technical Coordinator</b>, the technical authority, ensures technical coherence and standards and guides technical decisions (Ch5 s7).`,
      pts: ['Problem 1: Prioritised Requirements List named', 'Prioritised Requirements List justification: MoSCoW, baseline scope, breadth changes controlled', 'Role for problem 1 (Business Visionary or Business Ambassador) with action', 'Problem 3: Development Approach Definition named', 'Development Approach Definition justification: tools, standards, quality, testing strategy', 'Role for problem 3 (Technical Coordinator) with action'] },
    { t: 'recall', q: 'Name the 5 project-level DSDM roles.', a: ['Business Sponsor', 'Business Visionary', 'Technical Coordinator', 'Project Manager', 'Business Analyst'], hint: 'Two business, one technical, one management, one bridge.' },
  ],
});

EXAM.gym.push({
  id: 'g5', title: 'How to answer', mins: 10,
  reels: [
    { t: 'hook', big: 'Know it, then say it the way it scores', sub: 'Four habits that turn knowledge into marks.', icon: 'target' },
    { t: 'steps', h: 'A 2-mark True/False reason', src: 'added', items: [
      { k: 'Circle the absolute word', d: 'only, every, all, not, never, undocumented, or a swapped name (Scrum for DSDM, PM for team).' },
      { k: 'Decide TRUE or FALSE', d: 'If the absolute word is wrong, the whole statement is false.' },
      { k: 'State the correct fact', d: 'Do not just say "it is wrong". Say what is actually true: the right phase, role, number or list.' },
      { k: 'Add one supporting detail', d: 'Who, when or why. Example: "The Business Sponsor owns the Business Case and budget."' } ] },
    { t: 'mcq', sc: 'Statement: "DSDM requires every timebox to end with a production deployment."', q: 'Which reason earns the full 2 marks?', o: ['FALSE. A timebox ends with a Close-out; the solution should be tested and potentially deployable, but going live happens in the Deployment phase, normally per increment.', 'FALSE, because DSDM is flexible.', 'FALSE, the statement is wrong.', 'TRUE, deployment is part of DSDM.'], a: 0,
      why: 'Full marks need the correct fact, not just the verdict. "Flexible" is too vague to earn the reason mark.' },
    { t: 'tiles', h: 'Marks tell you how many points', src: 'added', items: [
      { k: '2 marks', icon: 'check', d: 'Two facts: verdict plus one correct fact, or two named factors.' },
      { k: '5 marks, "two ways"', icon: 'layers', d: 'Per way: name it, explain the mechanism, apply it to the scenario.' },
      { k: '10 marks, stories', icon: 'clipboard', d: 'Per story: full As a / I want / so that, then 3+ testable ACs. Cover every item listed.' },
      { k: '15 marks, breakdown', icon: 'tools', d: '4+ tasks, many sub-tasks, each tagged [ACn], plus tests.', ex: 'Task 2 DB setup → 2.2 quota column [AC2]' } ],
      mn: 'Count the marks, then count your points.' },
    { t: 'tiles', h: 'Use the table they give you', src: 'added', items: [
      { k: 'Copy the columns', icon: 'board', d: 'Product | Challenge | Justification. One row per item, in order.' },
      { k: 'One idea per cell', icon: 'check', d: 'Markers scan rows. A long paragraph hides your points.' },
      { k: 'Link every row', icon: 'link', d: 'Write the challenge number in the row: "→ challenge iii".' } ] },
    { t: 'tiles', h: "Justify with the scenario's own words", src: 'added', items: [
      { k: '"behind schedule"', icon: 'clock', d: 'Time control. Quote the words, then name the course fact: reallocating resources when delays are forecast.' },
      { k: '"change control board"', icon: 'target', d: 'Scope control. A Change Control Board (CCB) tracks changes so agreed deliverables are met.' },
      { k: '"no fixed iterations"', icon: 'board', d: 'Kanban. Work pulled continuously as capacity appears.' },
      { k: '"MoSCoW, fixed time and cost"', icon: 'scale', d: 'DSDM. Time, cost, quality fixed; scope variable.' } ] },
    { t: 'mcq', sc: 'Scenario: "A support team pulls new tickets whenever someone is free; there are no sprints."', q: 'Which justification for "Kanban" scores best?', o: ['"Pulls tickets whenever someone is free" and "no sprints" match Kanban: no fixed iterations, continuous pull as capacity appears, suited to support work.', 'Kanban is popular for support teams.', 'It is not Scrum.', 'Kanban uses boards.'], a: 0,
      why: 'Quote the trigger words, then give the course fact they match. The other options do not show why.' },
    { t: 'write', q: 'A student answered a Foundations question with: <i>"Business Case: it helps the business."</i> The challenge was "technical documentation is being written without clear business alignment." Rewrite it as a full-mark table row: Product | Challenge | Justification.',
      model: `<b>Business Case</b> | Challenge: documentation without business alignment | Sets out the vision and justification (benefits vs cost within acceptable risk). Once agreed in Foundations, every technical document is checked against it; anything that supports no business objective is not produced, since products are created only where they add value (Ch5 s12, s25).`,
      pts: ['Product named', 'Challenge identified explicitly', 'What the product contains (vision, justification)', 'How it fixes this specific challenge', 'Slide fact or reference used'] },
    { t: 'recall', q: 'Name the four answer habits.', a: ['T/F: find the trap word, state the correct fact', 'Marks ≈ number of points', 'Answer in the table the question gives', "Justify with the scenario's own words"] },
  ],
});
})();
