import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const COURSE7_LESSONS = [
  // ─── LESSON 1 ────────────────────────────────────────────────
  {
    title: 'What is Project Management? Foundations & Frameworks',
    order: 1,
    durationMinutes: 90,
    content: `
<h2>Projects Are Everywhere</h2>
<p>Every goal you achieve is a project — organizing a community event, launching a small business, building a house, planning a wedding, migrating to a new city. A project is a temporary endeavor with a specific goal, a defined start and end, and limited resources. Project management is the discipline of planning, executing, and closing that project successfully.</p>

<p>Project management is not just for construction sites or IT departments. It is a life skill. Whether you manage a team of 50 or work solo on personal goals, understanding project management principles helps you deliver results on time, within budget, and to the required quality.</p>

<h3>Why Projects Fail</h3>
<p>Understanding failure helps you avoid it. Common reasons projects fail include:</p>
<ul>
<li><strong>Unclear objectives:</strong> The project starts without a clear definition of success. "Build a website" is not a clear objective. "Launch a 5-page website with contact form by March 15 with a budget of $2,000" is.</li>
<li><strong>Scope creep:</strong> The project gradually expands beyond its original boundaries. "Can you also add an online store?" seems small but can double the work.</li>
<li><strong> poor communication:</strong> Stakeholders don't know what's happening until it's too late to provide feedback.</li>
<li><strong>Unrealistic timelines:</strong> Optimism bias leads to underestimating effort and overestimating available time.</li>
<li><strong>Resource constraints:</strong> Not enough people, budget, or tools to complete the work.</li>
<li><strong>No contingency planning:</strong> When things go wrong (and they always do), there's no backup plan.</li>
</ul>
<p>Project management provides frameworks to address each of these failure modes.</p>

<h3>The Project Life Cycle</h3>
<p>Every project, regardless of size, follows a similar life cycle:</p>
<ol>
<li><strong>Initiation:</strong> Define the project, its purpose, and its high-level scope. Get authorization to proceed. This is where you answer "Why are we doing this?" and "What does success look like?"</li>
<li><strong>Planning:</strong> Create a detailed roadmap — what needs to be done, by whom, when, and with what resources. This is where most of the project management work happens.</li>
<li><strong>Execution:</strong> Do the work. This is where plans become reality, and where most of the budget is spent.</li>
<li><strong>Monitoring & Controlling:</strong> Track progress, manage changes, and keep the project on course. This happens simultaneously with execution.</li>
<li><strong>Closure:</strong> Deliver the final product, document lessons learned, release resources, and formally close the project.</li>
</ol>

<h3>Project Management Methodologies</h3>
<p>Different types of projects benefit from different approaches:</p>
<ul>
<li><strong>Waterfall:</strong> Sequential approach — complete one phase before starting the next. Good for projects with clear, stable requirements (construction, manufacturing). Each phase produces a deliverable that feeds into the next.</li>
<li><strong>Agile:</strong> Iterative approach — work in short cycles (sprints), deliver small increments, and adapt based on feedback. Good for projects where requirements evolve (software, marketing campaigns). Values flexibility and customer collaboration.</li>
<li><strong>Scrum:</strong> A specific Agile framework with defined roles (Product Owner, Scrum Master, Development Team), ceremonies (sprint planning, daily standup, sprint review, retrospective), and artifacts (product backlog, sprint backlog, increment).</li>
<li><strong>Kanban:</strong> Visual workflow management using a board with columns (To Do, In Progress, Done). Limits work-in-progress to improve flow. Good for continuous work and operational processes.</li>
<li><strong>Hybrid:</strong> Combines elements of Waterfall and Agile based on project needs. Most real-world projects are hybrid — using structured planning for some aspects and iterative delivery for others.</li>
</ul>

<h3>Key Project Management Terms</h3>
<ul>
<li><strong>Scope:</strong> What the project will and will not deliver. Clearly defined scope prevents scope creep.</li>
<li><strong>Stakeholder:</strong> Anyone affected by or interested in the project — sponsors, team members, customers, regulators.</li>
<li><strong>Deliverable:</strong> A tangible output of the project — a report, a product, a service, a document.</li>
<li><strong>Milestone:</strong> A significant checkpoint or achievement in the project timeline.</li>
<li><strong>Dependency:</strong> A relationship where one task cannot start until another finishes.</li>
<li><strong>Baseline:</strong> The approved version of scope, schedule, and cost against which progress is measured.</li>
<li><strong>Risk:</strong> An uncertain event that could positively or negatively affect the project.</li>
<li><strong>Assumption:</strong> Something believed to be true for planning purposes but not yet verified.</li>
</ul>

<h3>The Triple Constraint</h3>
<p>Every project is constrained by three factors — and changing one affects the others:</p>
<ul>
<li><strong>Scope:</strong> What needs to be done.</li>
<li><strong>Time:</strong> How long it takes.</li>
<li><strong>Cost:</strong> How much it costs (including people, tools, and materials).</li>
</ul>
<p>If you add scope, you need more time or more money. If you reduce the timeline, you need to cut scope or increase the budget. If you reduce the budget, you must reduce scope or extend the timeline. Understanding this triangle helps you negotiate realistic expectations.</p>

<h3>The Project Manager's Role</h3>
<p>A project manager is not the person who does all the work — they are the person who ensures the work gets done. Their responsibilities include:</p>
<ul>
<li>Defining project scope and objectives.</li>
<li>Creating and managing the project plan.</li>
<li>Coordinating team members and resources.</li>
<li>Communicating with stakeholders.</li>
<li>Managing risks and issues.</li>
<li>Tracking progress and reporting status.</li>
<li>Managing changes to scope, schedule, and budget.</li>
<li>Ensuring quality standards are met.</li>
</ul>
<p>Good project managers are organizers, communicators, and problem-solvers. They don't need to be technical experts — they need to understand the work well enough to plan it, track it, and remove obstacles.</p>

<h3>Project Management in the African Context</h3>
<p>Project management skills are in high demand across Africa as the continent experiences rapid economic growth, infrastructure development, and digital transformation. Key opportunities include:</p>
<ul>
<li><strong>Infrastructure projects:</strong> Roads, bridges, energy, and water systems require skilled project managers.</li>
<li><strong>Technology startups:</strong> Africa's tech ecosystem needs project managers to scale operations.</li>
<li><strong>NGO and development projects:</strong> International development organizations rely on project management for impact.</li>
<li><strong>Agricultural projects:</strong> Modernizing agriculture requires project management for supply chain, processing, and distribution.</li>
<li><strong>Digital transformation:</strong> Banks, telcos, and government agencies are digitizing services — projects that need management.</li>
</ul>

<h3>Practical Exercise: Identify Projects in Your Life</h3>
<ol>
<li>List 5 projects you have completed in the past year (personal or professional).</li>
<li>For each, identify: What went well? What could have been better? Would project management principles have helped?</li>
<li>Identify a current project you're working on. Define its scope, timeline, and budget (even if informal).</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>A project is a temporary endeavor with a specific goal — project management ensures it succeeds.</li>
<li>Projects fail due to unclear objectives, scope creep, poor communication, unrealistic timelines, and lack of contingency planning.</li>
<li>The project life cycle has five phases: initiation, planning, execution, monitoring, and closure.</li>
<li>Methodologies range from Waterfall (sequential) to Agile (iterative) to Hybrid — choose based on your project's needs.</li>
<li>The triple constraint (scope, time, cost) means changing one affects the others.</li>
<li>Project managers organize, communicate, and solve problems — they don't do all the work themselves.</li>
<li>Project management skills are in high demand across Africa's growing economy.</li>
</ul>
`,
  },
  // ─── LESSON 2 ────────────────────────────────────────────────
  {
    title: 'Project Initiation: Defining Success Before Starting',
    order: 2,
    durationMinutes: 90,
    content: `
<h2>The Most Expensive Mistake: Starting Without a Plan</h2>
<p>The biggest waste in project management is doing the wrong thing efficiently. You can build a perfect product nobody wants, complete a report that doesn't answer the right question, or organize an event that misses its purpose. Project initiation prevents this by ensuring you understand what you're building, why you're building it, and what success looks like before you start.</p>

<h3>The Project Charter</h3>
<p>The project charter is the foundational document that authorizes the project and defines its high-level parameters:</p>
<ul>
<li><strong>Project purpose:</strong> Why does this project exist? What problem does it solve or opportunity does it address?</li>
<li><strong>Objectives:</strong> What specific outcomes will the project achieve? Objectives should be SMART (Specific, Measurable, Achievable, Relevant, Time-bound).</li>
<li><strong>High-level scope:</strong> What will the project deliver? What is explicitly out of scope?</li>
<li><strong>Key stakeholders:</strong> Who are the main people involved? What are their interests and influence?</li>
<li><strong>High-level budget and timeline:</strong> What are the rough estimates for cost and duration?</li>
<li><strong>Key risks:</strong> What are the major uncertainties that could affect the project?</li>
<li><strong>Project authority:</strong> Who has the power to make decisions and approve changes?</li>
</ul>
<p>The charter doesn't need to be long — one to two pages is sufficient for most projects. Its purpose is alignment, not documentation.</p>

<h3>Stakeholder Analysis</h3>
<p>Stakeholders are anyone who has an interest in or is affected by your project. Identifying and understanding them early prevents surprises later:</p>
<ul>
<li><strong>Power/Interest Grid:</strong> Plot stakeholders on a grid with Power (ability to influence the project) on one axis and Interest (level of concern) on the other.</li>
<li><strong>High Power, High Interest:</strong> Manage closely — these are your key stakeholders. Keep them informed and involved.</li>
<li><strong>High Power, Low Interest:</strong> Keep satisfied — they have influence but don't need constant updates.</li>
<li><strong>Low Power, High Interest:</strong> Keep informed — they care about the project but have limited influence.</li>
<li><strong>Low Power, Low Interest:</strong> Monitor — minimal effort required.</li>
</ul>

<h3>Defining SMART Objectives</h3>
<p>Objectives without clarity lead to projects without direction. SMART objectives eliminate ambiguity:</p>
<ul>
<li><strong>Specific:</strong> What exactly will be achieved? Not "improve customer service" but "reduce customer response time."</li>
<li><strong>Measurable:</strong> How will you know you've achieved it? Not "improve response time" but "reduce response time from 48 hours to 24 hours."</li>
<li><strong>Achievable:</strong> Is this realistic given your constraints? A 50% improvement in 2 weeks with no additional budget may not be achievable.</li>
<li><strong>Relevant:</strong> Does this align with broader goals? Reducing response time matters if customer satisfaction is a strategic priority.</li>
<li><strong>Time-bound:</strong> By when? "Reduce response time to 24 hours by Q3 2025."</li>
</ul>
<p>Example of transforming a vague objective into a SMART one:</p>
<ul>
<li><strong>Vague:</strong> "Build a new website."</li>
<li><strong>SMART:</strong> "Launch a mobile-responsive, 5-page website with contact form and SEO optimization by March 31, 2025, within a budget of $3,000."</li>
</ul>

<h3>Scope Definition</h3>
<p>Scope defines what the project will deliver and, equally importantly, what it will not deliver:</p>
<ul>
<li><strong>In Scope:</strong> Explicit list of what the project will include. Be specific — "develop a mobile app" is too vague. "Develop an iOS app with user registration, product catalog, shopping cart, and payment integration" is specific.</li>
<li><strong>Out of Scope:</strong> Explicit list of what the project will not include. This prevents scope creep by establishing boundaries. "Android version is not included in this phase."</li>
<li><strong>Assumptions:</strong> What you believe to be true for planning purposes. "We assume the client will provide product images by February 1."</li>
<li><strong>Constraints:</strong> Limitations the project must work within. "Budget cannot exceed $3,000. Launch must coincide with the trade show on March 31."</li>
</ul>

<h3>Feasibility Analysis</h3>
<p>Before committing to a project, assess whether it's feasible:</p>
<ul>
<li><strong>Technical feasibility:</strong> Can we build this with available technology and skills?</li>
<li><strong>Economic feasibility:</strong> Will the benefits outweigh the costs? (Cost-benefit analysis)</li>
<li><strong>Schedule feasibility:</strong> Can this be completed in the required timeframe?</li>
<li><strong>Operational feasibility:</strong> Will people actually use and maintain the result?</li>
<li><strong>Legal feasibility:</strong> Are there regulatory or legal constraints?</li>
</ul>

<h3>The Kickoff Meeting</h3>
<p>The kickoff meeting marks the official start of the project. It aligns all stakeholders and sets the tone for collaboration:</p>
<ul>
<li><strong>Purpose:</strong> Introduce the team, review project objectives and scope, establish communication protocols, and confirm roles and responsibilities.</li>
<li><strong>Attendees:</strong> All key stakeholders — sponsor, team members, key customers, and anyone with decision-making authority.</li>
<li><strong>Agenda:</strong> Project overview, objectives and scope, timeline and milestones, team roles, communication plan, risks and assumptions, next steps.</li>
<li><strong>Output:</strong> Documented decisions, action items, and confirmed project charter.</li>
</ul>

<h3>Work Breakdown Structure (WBS)</h3>
<p>A WBS decomposes the project into manageable pieces of work:</p>
<ol>
<li>Start with the final deliverable at the top.</li>
<li>Break it into major components (phases or work packages).</li>
<li>Break each component into smaller tasks.</li>
<li>Continue until tasks are small enough to estimate and assign (typically 8-80 hours of work).</li>
</ol>
<p>Example for a website project:</p>
<ul>
<li>1.0 Website Launch
<ul>
<li>1.1 Planning (requirements, design mockups, content plan)</li>
<li>1.2 Design (wireframes, visual design, review)</li>
<li>1.3 Development (frontend, backend, database)</li>
<li>1.4 Testing (functionality, usability, performance)</li>
<li>1.5 Launch (deployment, DNS, monitoring)</li>
</ul>
</li>
</ul>
<p>The WBS ensures nothing is overlooked and provides the foundation for scheduling and budgeting.</p>

<h3>Practical Exercise: Initiate a Project</h3>
<p>Choose a personal or work project and create:</p>
<ol>
<li>A one-page project charter with purpose, objectives, scope, and key stakeholders.</li>
<li>A stakeholder analysis using the Power/Interest grid.</li>
<li>SMART objectives for the project.</li>
<li>A simple WBS breaking the project into at least 3 levels of tasks.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Project initiation ensures you understand what you're building and why before you start.</li>
<li>The project charter defines purpose, objectives, scope, stakeholders, and authority in 1-2 pages.</li>
<li>Stakeholder analysis identifies who matters and how to engage them.</li>
<li>SMART objectives eliminate ambiguity: Specific, Measurable, Achievable, Relevant, Time-bound.</li>
<li>Scope definition includes what's in scope, out of scope, assumptions, and constraints.</li>
<li>A kickoff meeting aligns all stakeholders and sets the tone for the project.</li>
<li>The WBS decomposes the project into manageable tasks — the foundation for scheduling and budgeting.</li>
</ul>
`,
  },
  // ─── LESSON 3 ────────────────────────────────────────────────
  {
    title: 'Planning: Scheduling, Budgeting & Resources',
    order: 3,
    durationMinutes: 90,
    content: `
<h2>Turning Ideas into Actionable Plans</h2>
<p>Planning is where project management earns its value. A well-crafted plan transforms a vague goal into a clear roadmap — showing what needs to happen, when, by whom, and with what resources. Poor planning is the root cause of most project failures. This lesson teaches you the core planning techniques that make projects succeed.</p>

<h3>Estimating Duration and Effort</h3>
<p>Accurate estimation is the foundation of a realistic schedule. Methods include:</p>
<ul>
<li><strong>Analogous estimation:</strong> Use the duration of similar past projects as a starting point. Quick but less accurate for unique projects.</li>
<li><strong>Parametric estimation:</strong> Use statistical relationships. If painting a room takes 4 hours and you have 10 rooms, estimate 40 hours (adjusted for complexity).</li>
<li><strong>Bottom-up estimation:</strong> Estimate each individual task and sum them. Most accurate but most time-consuming.</li>
<li><strong>Three-point estimation:</strong> Estimate optimistic (O), most likely (M), and pessimistic (P) durations. Expected duration = (O + 4M + P) / 6. Accounts for uncertainty.</li>
</ul>
<p><strong>Common estimation pitfalls:</strong></p>
<ul>
<li><strong>Optimism bias:</strong> We consistently underestimate how long things take. Add 25-50% buffer to initial estimates.</li>
<li><strong>Planning fallacy:</strong> We focus on the best case and ignore historical data about similar projects.</li>
<li><strong>Ignoring dependencies:</strong> Tasks that depend on others cannot start until those others are complete.</li>
<li><strong>Forgetting non-obvious work:</strong> Meetings, reviews, approvals, and communication take time. Include them.</li>
</ul>

<h3>Network Diagrams and Dependencies</h3>
<p>Tasks are rarely independent — some must finish before others can start. Understanding dependencies helps you identify the critical path:</p>
<ul>
<li><strong>Finish-to-Start (FS):</strong> Task B cannot start until Task A finishes. The most common dependency type. "You must mix concrete before pouring the foundation."</li>
<li><strong>Start-to-Start (SS):</strong> Task B cannot start until Task A starts. "Research and writing can begin simultaneously, but writing depends on some research being done."</li>
<li><strong>Finish-to-Finish (FF):</strong> Task B cannot finish until Task A finishes. "Testing cannot finish until development finishes."</li>
<li><strong>Start-to-Finish (SF):</strong> Task B cannot finish until Task A starts. Rare but exists. "The new security system must be active before the old one is decommissioned."</li>
</ul>

<h3>Critical Path Method</h3>
<p>The critical path is the longest sequence of dependent tasks — it determines the minimum project duration. Any delay on the critical path delays the entire project.</p>
<p>To find the critical path:</p>
<ol>
<li>List all tasks with their durations and dependencies.</li>
<li>Calculate the earliest start and finish for each task.</li>
<li>Calculate the latest start and finish for each task.</li>
<li>Tasks with zero float (difference between earliest and latest start) are on the critical path.</li>
</ol>
<p>Focus your management attention on critical path tasks — they are the tasks that determine whether your project finishes on time.</p>

<h3>Gantt Charts</h3>
<p>A Gantt chart is a horizontal bar chart showing tasks against a timeline. Each bar represents a task, positioned according to its start date and duration. Dependencies are shown as lines connecting related tasks.</p>
<p><strong>Key features of a Gantt chart:</strong></p>
<ul>
<li>Visual timeline of all project activities.</li>
<li>Task dependencies and overlaps.</li>
<li>Milestone markers for key checkpoints.</li>
<li>Resource assignments (who is doing what).</li>
<li>Progress tracking (actual vs. planned).</li>
</ul>
<p>Excel can create basic Gantt charts, but dedicated tools (Microsoft Project, Asana, Trello, Monday.com) provide more powerful features.</p>

<h3>Budgeting Fundamentals</h3>
<p>A project budget estimates the total cost of completing the project:</p>
<ul>
<li><strong>Cost estimation:</strong> Estimate costs for each task in the WBS — labor, materials, equipment, software, travel, and contingency.</li>
<li><strong>Labor costs:</strong> Calculate hourly rates × estimated hours for each team member. Include overhead (benefits, taxes).</li>
<li><strong>Direct vs. indirect costs:</strong> Direct costs are specific to the project (materials, contractors). Indirect costs are shared (office space, utilities, management overhead).</li>
<li><strong>Contingency reserve:</strong> 10-25% of the budget for known risks and uncertainties.</li>
<li><strong>Management reserve:</strong> 5-10% for unknown risks. Controlled by project sponsors.</li>
</ul>

<h3>Budget Tracking</h3>
<p>Creating a budget is useless without tracking actual spending against it:</p>
<ul>
<li><strong>Planned Value (PV):</strong> How much you planned to spend by a certain date.</li>
<li><strong>Actual Cost (AC):</strong> How much you actually spent by that date.</li>
<li><strong>Earned Value (EV):</strong> The value of work actually completed.</li>
<li><strong>Cost Variance (CV):</strong> EV - AC. Positive means under budget; negative means over budget.</li>
<li><strong>Schedule Variance (SV):</strong> EV - PV. Positive means ahead of schedule; negative means behind.</li>
</ul>
<p>Earned Value Management (EVM) provides early warning of budget and schedule problems before they become crises.</p>

<h3>Resource Planning</h3>
<p>Resources include people, equipment, materials, and facilities. Resource planning ensures you have what you need when you need it:</p>
<ul>
<li><strong>Resource breakdown structure:</strong> Categorize all resources needed by the project.</li>
<li><strong>Resource calendar:</strong> When is each resource available? Account for vacations, holidays, and other commitments.</li>
<li><strong>Resource leveling:</strong> Adjust the schedule to resolve resource conflicts — when more people are needed than available.</li>
<li><strong>RACI matrix:</strong> For each task, define who is Responsible (does the work), Accountable (owns the outcome), Consulted (provides input), and Informed (kept updated).</li>
</ul>

<h3>Procurement Planning</h3>
<p>If you need to buy goods or services:</p>
<ul>
<li><strong>Make or buy decision:</strong> Should you build the solution internally or purchase it?</li>
<li><strong>Contract types:</strong> Fixed-price (predictable cost), time-and-materials (flexible but less predictable), cost-reimbursable (reimburses actual costs).</li>
<li><strong>Vendor selection:</strong> Define evaluation criteria, request proposals, compare options, and negotiate terms.</li>
</ul>

<h3>Practical Exercise: Plan a Project</h3>
<p>Using the project you initiated in Lesson 2:</p>
<ol>
<li>Create a WBS with at least 15-20 tasks across 3-4 phases.</li>
<li>Estimate durations using three-point estimation.</li>
<li>Identify dependencies and calculate the critical path.</li>
<li>Create a Gantt chart showing the timeline.</li>
<li>Estimate a budget with labor, materials, and contingency.</li>
<li>Create a RACI matrix for the key tasks.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Use three-point estimation (optimistic, most likely, pessimistic) to account for uncertainty.</li>
<li>The critical path determines minimum project duration — delays on the critical path delay the entire project.</li>
<li>Gantt charts provide a visual timeline of tasks, dependencies, and milestones.</li>
<li>Budgets should include direct costs, indirect costs, contingency reserve, and management reserve.</li>
<li>Earned Value Management (PV, AC, EV) provides early warning of budget and schedule problems.</li>
<li>Resource planning ensures you have people, equipment, and materials when needed.</li>
<li>The RACI matrix clarifies who does what for each task — Responsible, Accountable, Consulted, Informed.</li>
</ul>
`,
  },
  // ─── LESSON 4 ────────────────────────────────────────────────
  {
    title: 'Risk Management: Anticipating and Managing Uncertainty',
    order: 4,
    durationMinutes: 90,
    content: `
<h2>Hope is Not a Strategy</h2>
<p>Every project faces uncertainty. Key team members might leave. Technology might fail. Regulations might change. Weather might disrupt outdoor work. Budgets might be cut. Risk management is the process of identifying, assessing, and preparing for these uncertainties before they become problems.</p>

<p>Risk management is not pessimism — it is professionalism. The best project managers are not those who avoid all problems (impossible) but those who anticipate problems and have plans ready when they occur.</p>

<h3>What is a Project Risk?</h3>
<p>A risk is an uncertain event that, if it occurs, has a positive or negative effect on project objectives. Most people think of risks as threats (negative), but opportunities (positive risks) also exist — a supplier offering a discount, a team member having unexpected expertise, or a technology working better than expected.</p>
<p><strong>Risk vs. Issue:</strong> A risk may or may not happen. An issue is a risk that has occurred. A risk becomes an issue when the uncertain event becomes certain.</p>

<h3>The Risk Management Process</h3>
<ol>
<li><strong>Identify risks:</strong> What could go wrong? What could go right? Use brainstorming, checklists, historical data, and expert judgment.</li>
<li><strong>Analyze risks:</strong> Assess the probability of each risk occurring and the impact if it does. This prioritizes which risks need attention.</li>
<li><strong>Plan responses:</strong> For each significant risk, decide how to handle it — avoid, mitigate, transfer, or accept (for threats); exploit, enhance, share, or accept (for opportunities).</li>
<li><strong>Monitor risks:</strong> Track identified risks, watch for new risks, and execute response plans when needed.</li>
</ol>

<h3>Risk Identification Techniques</h3>
<ul>
<li><strong>Brainstorming:</strong> Gather the team and list everything that could affect the project. Don't filter ideas during brainstorming — quantity leads to quality.</li>
<li><strong>Checklists:</strong> Use historical checklists from similar projects. "What went wrong last time?"</li>
<li><strong>SWOT analysis:</strong> Identify Strengths, Weaknesses, Opportunities, and Threats related to the project.</li>
<li><strong>Expert interviews:</strong> Ask people with experience in similar projects what risks they encountered.</li>
<li><strong>Assumption analysis:</strong> Every assumption is a potential risk. "What if this assumption is wrong?"</li>
<li><strong>Root cause analysis:</strong> Ask "why" five times to identify underlying causes of potential problems.</li>
</ul>

<h3>Risk Assessment: Probability and Impact</h3>
<p>Not all risks deserve equal attention. Assess each risk on two dimensions:</p>
<ul>
<li><strong>Probability:</strong> How likely is this to happen? (Very Low, Low, Medium, High, Very High or 0-100%)</li>
<li><strong>Impact:</strong> If it happens, how severely will it affect the project? (Very Low, Low, Medium, High, Very High or cost/schedule impact)</li>
</ul>
<p>Plot risks on a probability-impact matrix. High-probability, high-impact risks need immediate attention. Low-probability, low-impact risks can be monitored with minimal effort.</p>

<h3>Risk Response Strategies</h3>
<p><strong>For Threats (Negative Risks):</strong></p>
<ul>
<li><strong>Avoid:</strong> Change the plan to eliminate the risk entirely. If a technology is risky, choose a different technology.</li>
<li><strong>Mitigate:</strong> Reduce the probability or impact. Add testing phases to reduce software defects. Cross-train team members to reduce key-person dependency.</li>
<li><strong>Transfer:</strong> Shift the risk to a third party. Buy insurance. Outsource risky work to specialists. Use fixed-price contracts.</li>
<li><strong>Accept:</strong> Acknowledge the risk and prepare a contingency plan if it occurs. Accept when the cost of response exceeds the potential impact.</li>
</ul>

<p><strong>For Opportunities (Positive Risks):</strong></p>
<ul>
<li><strong>Exploit:</strong> Ensure the opportunity occurs. Assign your best team member to a critical task.</li>
<li><strong>Enhance:</strong> Increase probability or impact. Invest more resources to accelerate a favorable outcome.</li>
<li><strong>Share:</strong> Partner with others to capture the opportunity. Joint ventures, partnerships, or shared resources.</li>
<li><strong>Accept:</strong> Take advantage if it occurs, but don't invest resources to make it happen.</li>
</ul>

<h3>Risk Register</h3>
<p>The risk register is a living document that tracks all identified risks:</p>
<ul>
<li><strong>Risk ID:</strong> Unique identifier.</li>
<li><strong>Description:</strong> Clear statement of the risk.</li>
<li><strong>Category:</strong> Technical, external, organizational, project management.</li>
<li><strong>Probability:</strong> Assessment of likelihood.</li>
<li><strong>Impact:</strong> Assessment of consequences.</li>
<li><strong>Response plan:</strong> What will be done if the risk occurs.</li>
<li><strong>Owner:</strong> Who is responsible for monitoring and responding.</li>
<li><strong>Status:</strong> Open, monitoring, closed.</li>
</ul>

<h3>Contingency and Fallback Plans</h3>
<p><strong>Contingency plan:</strong> A predefined action to be taken if a risk occurs. "If the primary supplier cannot deliver by March 15, we will activate the secondary supplier with materials arriving by March 20."</p>
<p><strong>Fallback plan:</strong> An alternative plan if the contingency plan doesn't work. "If the secondary supplier also fails, we will source locally at a 20% cost premium."</p>
<p>Contingency plans are pre-approved — you don't need to seek authorization when a risk occurs. This saves critical time.</p>

<h3>Risk Monitoring</h3>
<p>Risk management is not a one-time activity. Monitor risks throughout the project:</p>
<ul>
<li><strong>Risk reviews:</strong> Regular meetings (weekly or biweekly) to review the risk register.</li>
<li><strong>Risk triggers:</strong> Warning signs that a risk is about to occur. "If the supplier misses the first deadline, it increases the probability of missing the final deadline."</li>
<li><strong>Risk audits:</strong> Periodic reviews of risk management effectiveness. Are response plans working?</li>
<li><strong>New risk identification:</strong> New risks emerge as the project progresses. Continuously scan for them.</li>
</ul>

<h3>Practical Exercise: Risk Management</h3>
<p>For the project you've been developing:</p>
<ol>
<li>Identify at least 10 risks (mix of threats and opportunities).</li>
<li>Assess each risk for probability and impact.</li>
<li>Create a probability-impact matrix and prioritize risks.</li>
<li>Develop response plans for the top 5 risks.</li>
<li>Create a risk register with owners and status.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Risk management is professionalism, not pessimism — anticipate problems before they occur.</li>
<li>Risks include both threats (negative) and opportunities (positive).</li>
<li>Assess risks on probability and impact — focus attention on high-probability, high-impact risks.</li>
<li>Response strategies for threats: avoid, mitigate, transfer, accept.</li>
<li>Response strategies for opportunities: exploit, enhance, share, accept.</li>
<li>The risk register is a living document tracking all identified risks, owners, and response plans.</li>
<li>Contingency plans are pre-approved actions for when risks occur — they save critical time.</li>
<li>Monitor risks continuously throughout the project — new risks emerge as the project progresses.</li>
</ul>
`,
  },
  // ─── LESSON 5 ────────────────────────────────────────────────
  {
    title: 'Execution & Monitoring: Keeping Projects on Track',
    order: 5,
    durationMinutes: 90,
    content: `
<h2>Where Plans Meet Reality</h2>
<p>Execution is where the project plan becomes tangible — where work gets done, deliverables are produced, and resources are consumed. But execution without monitoring is flying blind. You need to continuously track progress, manage issues, and course-correct to keep the project on track. This lesson covers the tools and techniques for effective execution and monitoring.</p>

<h3>The Daily Standup (or Daily Scrum)</h3>
<p>A brief daily meeting (15 minutes maximum) where each team member answers three questions:</p>
<ol>
<li>What did I accomplish yesterday?</li>
<li>What will I work on today?</li>
<li>What obstacles are in my way?</li>
</ol>
<p>The standup is not a status report to the manager — it is a coordination mechanism for the team. It surfaces problems quickly and helps team members identify dependencies and help each other. Keep it focused; detailed discussions happen after the standup with only relevant people.</p>

<h3>Progress Tracking Methods</h3>
<ul>
<li><strong>Percentage complete:</strong> Simple but subjective. "80% done" often means different things to different people.</li>
<li><strong>Milestones achieved:</strong> Binary — either you hit the milestone or you didn't. More objective than percentage.</li>
<li><strong>Earned Value:</strong> Combines scope, schedule, and cost into a single metric. Provides the most accurate picture but requires more data.</li>
<li><strong>Burn-down chart:</strong> Shows remaining work over time. In Agile, it tracks story points remaining in a sprint. A line trending downward means progress; trending upward means scope is growing.</li>
<li><strong>Burn-up chart:</strong> Shows completed work and total scope over time. Useful for visualizing scope changes.</li>
<li><strong>Kanban board:</strong> Visual representation of work items flowing through stages. Limiting work-in-progress (WIP) prevents bottlenecks and overload.</li>
</ul>

<h3>Managing Issues</h3>
<p>An issue is a problem that has already occurred and requires resolution. Issues differ from risks (which may or may not happen):</p>
<ul>
<li><strong>Issue log:</strong> Document all issues — description, impact, owner, resolution status, target date.</li>
<li><strong>Escalation:</strong> When issues cannot be resolved at the team level, escalate to someone with more authority or resources.</li>
<li><strong>Root cause:</strong> Address the underlying cause, not just the symptom. If the same issue keeps recurring, something systemic needs fixing.</li>
</ul>

<h3>Change Management</h3>
<p>Changes are inevitable in any project. The key is managing them systematically rather than allowing uncontrolled changes (scope creep):</p>
<ol>
<li><strong>Change request:</strong> Anyone can request a change, but it must be documented.</li>
<li><strong>Impact analysis:</strong> Assess how the change affects scope, schedule, cost, quality, and risks.</li>
<li><strong>Approval:</strong> The change control board (or project sponsor for smaller projects) reviews and approves or rejects.</li>
<li><strong>Implementation:</strong> Approved changes are integrated into the project plan.</li>
<li><strong>Communication:</strong> All affected stakeholders are informed of the change.</li>
</ol>
<p>A simple change request form should capture: what is being changed, why, the impact analysis, and the approval. This creates a record of all changes and prevents unauthorized scope expansion.</p>

<h3>Status Reporting</h3>
<p>Regular status reports keep stakeholders informed. A good status report includes:</p>
<ul>
<li><strong>Overall status:</strong> Green (on track), Yellow (at risk), Red (in trouble).</li>
<li><strong> accomplishments:</strong> What was completed since the last report.</li>
<li><strong>Upcoming activities:</strong> What will be worked on next.</li>
<li><strong>Issues and risks:</strong> Current problems and mitigation actions.</li>
<li><strong>Milestones:</strong> Upcoming milestones and whether they're on track.</li>
<li><strong>Budget status:</strong> Planned vs. actual spending.</li>
<li><strong>Decisions needed:</strong> Anything requiring stakeholder input.</li>
</ul>
<p>Keep status reports concise — executives want a dashboard, not a novel. Detailed information is available on request.</p>

<h3>Quality Management</h3>
<p>Delivering on time and within budget means nothing if the deliverable doesn't meet quality standards:</p>
<ul>
<li><strong>Quality planning:</strong> Define what "good" looks like. Acceptance criteria, standards, and specifications.</li>
<li><strong>Quality assurance:</strong> Process-oriented — ensuring the team follows procedures that produce quality work. Reviews, audits, and checklists.</li>
<li><strong>Quality control:</strong> Product-oriented — inspecting deliverables to find defects. Testing, reviews, and inspections.</li>
</ul>

<h3>Managing Team Performance</h3>
<p>The project manager's effectiveness depends on the team's performance:</p>
<ul>
<li><strong>Clear expectations:</strong> Each team member should know exactly what they're responsible for and what "done" looks like.</li>
<li><strong>Regular feedback:</strong> Don't wait for the annual review. Provide feedback frequently — both praise for good work and course correction for issues.</li>
<li><strong>Remove obstacles:</strong> The project manager's primary role during execution is removing obstacles that prevent the team from doing their work.</li>
<li><strong>Team building:</strong> Invest in team relationships. A cohesive team performs better than a group of talented individuals.</li>
<li><strong>Conflict resolution:</strong> Address conflicts early. Unresolved conflicts fester and damage team performance.</li>
</ul>

<h3>Earned Value Management in Practice</h3>
<p>For larger projects, EVM provides objective performance measurement:</p>
<ul>
<li><strong>Planned Value (PV):</strong> Budgeted cost of work scheduled to be done by a certain date.</li>
<li><strong>Actual Cost (AC):</strong> Actual cost of work performed by that date.</li>
<li><strong>Earned Value (EV):</strong> Budgeted cost of work actually performed.</li>
<li><strong>Cost Performance Index (CPI):</strong> EV / AC. CPI > 1 means under budget; CPI < 1 means over budget.</li>
<li><strong>Schedule Performance Index (SPI):</strong> EV / PV. SPI > 1 means ahead of schedule; SPI < 1 means behind.</li>
</ul>
<p>Example: If your project is 50% complete but you've spent 60% of the budget, CPI = 0.83 — you're getting only 83 cents of value for every dollar spent.</p>

<h3>Practical Exercise: Monitor a Project</h3>
<ol>
<li>Create a simple Kanban board for your project tasks (columns: To Do, In Progress, Done, Blocked).</li>
<li>Write a one-page status report for your project.</li>
<li>Document 3 issues in an issue log with owners and resolution plans.</li>
<li>Create a change request form template.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Daily standups coordinate the team and surface problems quickly — keep them to 15 minutes.</li>
<li>Track progress using milestones, burn-down/burn-up charts, or Earned Value Management.</li>
<li>Manage issues systematically: document, assign owners, address root causes, and escalate when needed.</li>
<li>Change management prevents scope creep: every change goes through request, analysis, approval, and implementation.</li>
<li>Status reports should be concise dashboards: overall status, accomplishments, upcoming work, issues, and decisions needed.</li>
<li>Quality management has three components: planning (define standards), assurance (process reviews), and control (inspect deliverables).</li>
<li>Project managers remove obstacles, provide feedback, and resolve conflicts — they don't do all the work.</li>
</ul>
`,
  },
  // ─── LESSON 6 ────────────────────────────────────────────────
  {
    title: 'Communication & Stakeholder Management',
    order: 6,
    durationMinutes: 90,
    content: `
<h2>The Glue That Holds Projects Together</h2>
<p>Projects fail more often from communication breakdowns than technical problems. A perfectly planned project will fail if stakeholders don't understand what's happening, team members don't know what to do, or the sponsor doesn't know when to make decisions. Communication is the most critical skill in project management — and the most often neglected.</p>

<h3>The Communication Plan</h3>
<p>A communication plan defines who gets what information, when, and through which channel:</p>
<ul>
<li><strong>Stakeholder communication requirements:</strong> What information does each stakeholder need?</li>
<li><strong>Communication methods:</strong> Email, meetings, dashboards, reports, instant messaging.</li>
<li><strong>Frequency:</strong> Daily standups, weekly status reports, monthly executive briefings.</li>
<li><strong>Escalation paths:</strong> When and how to escalate issues and decisions.</li>
</ul>
<p>Not all stakeholders need the same information. Executives need high-level status (green/yellow/red). Team members need detailed task assignments. Customers need deliverable updates and timelines.</p>

<h3>Effective Meeting Management</h3>
<p>Meetings are the most common — and most abused — communication tool. Make them effective:</p>
<ul>
<li><strong>Only hold meetings that need meetings:</strong> If an email or message suffices, don't schedule a meeting.</li>
<li><strong>Clear agenda:</strong> Every meeting invitation should include what will be discussed and what decisions need to be made.</li>
<li><strong>Right attendees:</strong> Only invite people who need to be there. A meeting with 3 people is more productive than one with 15.</li>
<li><strong>Time-boxed:</strong> Start on time, end on time. If the discussion runs long, schedule a follow-up.</li>
<li><strong>Action items:</strong> Every meeting should end with documented decisions and action items with owners and due dates.</li>
<li><strong>Follow up:</strong> Send a summary within 24 hours. If action items aren't tracked, they won't happen.</li>
</ul>

<h3>Written Communication</h3>
<p>Clear writing prevents misunderstandings:</p>
<ul>
<li><strong>Subject lines:</strong> Make them specific. "Project X: Decision Needed on Budget Increase by Friday" is better than "Update."</li>
<li><strong>Structure:</strong> Lead with the most important information. Use headers, bullet points, and bold text for scannability.</li>
<li><strong>One topic per message:</strong> Don't mix unrelated topics in a single email. Separate subjects get faster responses.</li>
<li><strong>Clear asks:</strong> State exactly what you need from the recipient and by when. "Please review the attached proposal and provide feedback by Thursday."</li>
<li><strong>Appropriate tone:</strong> Professional but not cold. Direct but not rude. Consider cultural differences in communication styles.</li>
</ul>

<h3>Managing Stakeholder Expectations</h3>
<p>Expectations shape perception. If a stakeholder expects the project to finish in March and it finishes in April, they perceive failure — even if April was the planned date all along.</p>
<ul>
<li><strong>Set expectations early:</strong> Define scope, timeline, and constraints in the project charter.</li>
<li><strong>Communicate regularly:</strong> Surprises are the enemy of stakeholder satisfaction. Regular updates prevent surprises.</li>
<li><strong>Be honest about problems:</strong> Hiding issues erodes trust. Report problems early with proposed solutions.</li>
<li><strong>Manage upward:</strong> Help your sponsor and executives understand the project's status and constraints.</li>
<li><strong>Document agreements:</strong> Verbal agreements are forgotten. Follow up important conversations with written summaries.</li>
</ul>

<h3>Conflict Resolution</h3>
<p>Conflict is natural in any project where people with different perspectives work together. The goal is not to avoid conflict but to resolve it constructively:</p>
<ul>
<li><strong>Collaborate (win-win):</strong> Work together to find a solution that satisfies both parties. Best for important issues where relationships matter.</li>
<li><strong>Compromise (lose-lose):</strong> Both parties give something up. Quick but may leave both dissatisfied.</li>
<li><strong>Smooth/Accentuate the positive:</strong> Emphasize areas of agreement. Useful when the issue is minor and the relationship is more important than the outcome.</li>
<li><strong>Force (win-lose):</strong> Impose your position. Necessary in emergencies but damages relationships.</li>
<li><strong>Withdraw (lose-lose):** Avoid the conflict. Temporary fix at best; the issue will resurface.</li>
</ul>
<p>Address conflicts early. Small disagreements escalate into major disputes if ignored.</p>

<h3>Virtual Team Communication</h3>
<p>Remote and distributed teams face unique communication challenges:</p>
<ul>
<li><strong>Time zones:</strong> Schedule meetings at times that work for all locations. Record meetings for those who can't attend.</li>
<li><strong>Technology:</strong> Use video calls for important discussions (face-to-face builds trust). Use chat for quick questions. Use project management tools for task tracking.</li>
<li><strong>Over-communication:</strong> In virtual settings, more communication is better than less. Ambiguity increases with distance.</li>
<li><strong>Team building:</strong> Virtual teams need deliberate relationship building. Informal virtual coffee chats, shared channels for non-work topics.</li>
</ul>

<h3>Cultural Communication Considerations</h3>
<p>In Africa's diverse cultural landscape, communication styles vary:</p>
<ul>
<li><strong>Direct vs. indirect:</strong> Some cultures value direct communication; others prefer indirect, relationship-based approaches.</li>
<li><strong>Hierarchy:</strong> In some cultures, questioning authority is uncomfortable. Create safe spaces for honest feedback.</li>
<li><strong>Language:</strong> When team members speak different languages, use simple language, avoid idioms, and confirm understanding.</li>
<li><strong>Non-verbal:</strong> In face-to-face settings, body language and tone convey meaning beyond words.</li>
</ul>

<h3>Practical Exercise: Communication Plan</h3>
<ol>
<li>Create a communication plan for your project: who needs what information, how often, and through which channels.</li>
<li>Write a one-page status report template.</li>
<li>Design a meeting agenda template with sections for discussion, decisions, and action items.</li>
<li>Identify a potential conflict in your project and develop a resolution approach.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>A communication plan defines who gets what information, when, and through which channel.</li>
<li>Effective meetings have clear agendas, right attendees, time limits, and documented action items.</li>
<li>Clear written communication leads with the most important information and includes specific asks.</li>
<li>Set expectations early, communicate regularly, and be honest about problems to maintain stakeholder trust.</li>
<li>Address conflicts early using the appropriate style — collaboration is best for important issues.</li>
<li>Virtual teams need deliberate over-communication and relationship building.</li>
<li>Cultural awareness improves communication effectiveness in diverse teams.</li>
</ul>
`,
  },
  // ─── LESSON 7 ────────────────────────────────────────────────
  {
    title: 'Agile Project Management: Scrum & Kanban',
    order: 7,
    durationMinutes: 90,
    content: `
<h2>Adapting to Change</h2>
<p>In a world where requirements change rapidly, customer feedback is continuous, and innovation is constant, traditional sequential project management often falls short. Agile project management provides an alternative — working in short iterations, delivering value frequently, and adapting based on feedback. This lesson covers the two most popular Agile frameworks: Scrum and Kanban.</p>

<h3>The Agile Manifesto</h3>
<p>Agile was formalized in 2001 by 17 software developers who wrote the Agile Manifesto — four values that prioritize:</p>
<ol>
<li><strong>Individuals and interactions</strong> over processes and tools.</li>
<li><strong>Working software</strong> over comprehensive documentation.</li>
<li><strong>Customer collaboration</strong> over contract negotiation.</li>
<li><strong>Responding to change</strong> over following a plan.</li>
</ol>
<p>Note the wording: "over" does not mean "instead of." Processes, documentation, contracts, and plans still matter — but when there's a trade-off, the items on the left take priority.</p>

<h3>Scrum Framework</h3>
<p>Scrum is the most widely used Agile framework. It provides structure through defined roles, events, and artifacts:</p>
<p><strong>Roles:</strong></p>
<ul>
<li><strong>Product Owner:</strong> Owns the product backlog, prioritizes work, and represents the customer's interests. Makes decisions about what to build.</li>
<li><strong>Scrum Master:</strong> Facilitates the Scrum process, removes obstacles, and coaches the team on Scrum practices. Protects the team from external interruptions.</li>
<li><strong>Development Team:</strong> Cross-functional, self-organizing team that does the work. Typically 3-9 members.</li>
</ul>

<p><strong>Events (Ceremonies):</strong></p>
<ul>
<li><strong>Sprint Planning:</strong> At the start of each sprint (1-4 weeks), the team selects items from the product backlog to work on. They create a sprint goal and break items into tasks.</li>
<li><strong>Daily Standup:</strong> 15-minute daily meeting where team members share what they did, what they'll do, and what's blocking them.</li>
<li><strong>Sprint Review:</strong> At the end of each sprint, the team demonstrates completed work to stakeholders and collects feedback.</li>
<li><strong>Sprint Retrospective:</strong> After the review, the team reflects on what went well, what didn't, and what to improve in the next sprint.</li>
</ul>

<p><strong>Artifacts:</strong></p>
<ul>
<li><strong>Product Backlog:</strong> The prioritized list of all work to be done on the product. Owned by the Product Owner. Continuously refined.</li>
<li><strong>Sprint Backlog:</strong> The items selected for the current sprint, plus the plan for delivering them.</li>
<li><strong>Increment:</strong> The sum of all completed backlog items at the end of a sprint. It must be in a usable condition.</li>
</ul>

<h3>Story Points and Velocity</h3>
<p>Scrum estimates work using story points rather than hours:</p>
<ul>
<li><strong>Story points:</strong> Relative measure of effort. A 1-point story is the simplest work; an 8-point story is much more complex. The team agrees on what "1 point" means through reference stories.</li>
<li><strong>Planning poker:</strong> Estimation technique where team members simultaneously reveal their estimates. Differences spark discussion that improves accuracy.</li>
<li><strong>Velocity:</strong> The number of story points the team completes per sprint. After 3-4 sprints, velocity stabilizes and can be used to forecast when the backlog will be complete.</li>
</ul>

<h3>Kanban Framework</h3>
<p>Kanban is simpler than Scrum — it focuses on visualizing workflow and limiting work-in-progress:</p>
<ul>
<li><strong>Visual board:</strong> Columns representing workflow stages (To Do, In Progress, Review, Done). Work items move across the board as they progress.</li>
<li><strong>Work-in-Progress (WIP) limits:</strong> Maximum number of items allowed in each column. Limits prevent multitasking, reduce context switching, and expose bottlenecks.</li>
<li><strong>Pull system:</strong> New work is "pulled" into the system only when there's capacity (a column has space under its WIP limit). This prevents overload.</li>
<li><strong>Continuous flow:</strong> No fixed iterations. Work flows continuously from left to right. Measure throughput (items completed per week) to track progress.</li>
</ul>

<h3>Scrum vs. Kanban: When to Use Which</h3>
<ul>
<li><strong>Use Scrum when:</strong> You have a product with a defined direction, you want regular cadence and ceremonies, the team benefits from structure, and you can commit to sprint-length iterations.</li>
<li><strong>Use Kanban when:</strong> You have continuous, unpredictable work (support, operations), you need to respond to urgent requests quickly, your work varies in size and priority, or you want to improve existing processes without major changes.</li>
<li><strong>Use both:</strong> Scrumban combines Scrum's structure with Kanban's flexibility. Use Scrum sprints for product development and Kanban for ongoing maintenance.</li>
</ul>

<h3>User Stories</h3>
<p>In Agile, requirements are expressed as user stories — short descriptions of features from the user's perspective:</p>
<p><strong>Format:</strong> "As a [type of user], I want [goal] so that [reason]."</p>
<p>Examples:</p>
<ul>
<li>"As a customer, I want to search for products so that I can find what I need quickly."</li>
<li>"As an admin, I want to export reports so that I can share them with stakeholders."</li>
<li>"As a mobile user, I want to reset my password so that I can regain access if I forget it."</li>
</ul>
<p>User stories include acceptance criteria — specific conditions that must be true for the story to be considered complete.</p>

<h3>Agile Estimation and Forecasting</h3>
<ul>
<li><strong>Velocity-based forecasting:</strong> If your team averages 30 story points per sprint and has 120 points remaining, you need approximately 4 more sprints.</li>
<li><strong>Burn-down charts:</strong> Show remaining work decreasing over time. A line that flattens indicates the team isn't completing work.</li>
<li><strong>Burn-up charts:</strong> Show completed work and total scope. Scope increase (rising total line) explains why the burn-down isn't decreasing.</li>
<li><strong>Cumulative flow diagrams:</strong> Show the amount of work in each stage over time. Widening bands indicate bottlenecks.</li>
</ul>

<h3>Scaling Agile</h3>
<p>When multiple Agile teams work on the same product, coordination is needed:</p>
<ul>
<li><strong>Scrum of Scrums:</strong> Representatives from each team meet regularly to coordinate dependencies and priorities.</li>
<li><strong>SAFe (Scaled Agile Framework):</strong> A comprehensive framework for large-scale Agile development. Includes Program Increment planning, release trains, and portfolio management.</li>
<li><strong>LeSS (Large-Scale Scrum):</strong> Minimal additional structure on top of Scrum for multiple teams.</li>
</ul>

<h3>Practical Exercise: Set Up an Agile Project</h3>
<ol>
<li>Create a product backlog with 10-15 user stories for a simple project.</li>
<li>Estimate the stories using story points (t-shirt sizes: XS, S, M, L, XL).</li>
<li>Prioritize the backlog using MoSCoW (Must have, Should have, Could have, Won't have).</li>
<li>Create a sprint plan for the first 2-week sprint.</li>
<li>Design a Kanban board with appropriate columns and WIP limits.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Agile prioritizes individuals over processes, working output over documentation, customer collaboration over contracts, and responding to change over following plans.</li>
<li>Scrum provides structure through roles (Product Owner, Scrum Master, Team), events (planning, standup, review, retrospective), and artifacts (product backlog, sprint backlog, increment).</li>
<li>Story points estimate relative effort; velocity measures team capacity for forecasting.</li>
<li>Kanban focuses on visualizing workflow, limiting WIP, and continuous flow — simpler than Scrum but powerful for operational work.</li>
<li>User stories express requirements from the user's perspective with acceptance criteria.</li>
<li>Choose Scrum for structured product development, Kanban for continuous operational work, or combine both.</li>
</ul>
`,
  },
  // ─── LESSON 8 ────────────────────────────────────────────────
  {
    title: 'Project Closure, Lessons Learned & Career Paths',
    order: 8,
    durationMinutes: 90,
    content: `
<h2>Finishing Strong</h2>
<p>Many projects drag on past their planned end date, or end without proper closure. Project closure is not just the absence of work — it is a deliberate process that ensures deliverables are accepted, knowledge is captured, resources are released, and the project is formally concluded. A strong closure sets up future projects for success.</p>

<h3>The Closure Checklist</h3>
<p>Before declaring a project complete, verify:</p>
<ul>
<li><strong>All deliverables accepted:</strong> Stakeholders have reviewed and accepted all deliverables. Obtain formal sign-off.</li>
<li><strong>All objectives met:</strong> Verify that the project achieved its SMART objectives. If not, document why and what was accomplished.</li>
<li><strong>Contract closure:</strong> All vendor contracts are complete. Final payments made. Performance documented.</li>
<li><strong>Financial closure:</strong> All project costs are accounted for. Budget is reconciled. Contingency funds are released.</li>
<li><strong>Administrative closure:</strong> All project documentation is organized and archived. Team members are released to other projects.</li>
<li><strong>Legal and regulatory compliance:</strong> All required permits, approvals, and compliance requirements are documented.</li>
</ul>

<h3>Lessons Learned</h3>
<p>The most valuable output of any project is knowledge — what worked, what didn't, and what should be done differently next time:</p>
<ul>
<li><strong>Conduct a retrospective:</strong> Gather the team and stakeholders for an honest discussion. Create a safe environment where people can speak freely.</li>
<li><strong>Document what went well:</strong> What should be repeated in future projects? What practices were effective?</li>
<li><strong>Document what didn't go well:</strong> What problems occurred? What would the team do differently?</li>
<li><strong>Document recommendations:</strong> Specific, actionable suggestions for future projects.</li>
<li><strong>Share the knowledge:</strong> Lessons learned that stay in a file are worthless. Share them through presentations, knowledge bases, and mentoring.</li>
</ul>
<p><strong>The retrospective format (for both project closure and sprint retrospectives):</strong></p>
<ul>
<li>What went well? (Keep doing these)</li>
<li>What didn't go well? (Stop doing these)</li>
<li>What should we try? (Start doing these)</li>
</ul>

<h3>Knowledge Management</h3>
<p>Organizational knowledge is a valuable asset. Capture and share it:</p>
<ul>
<li><strong>Project documentation archive:</strong> Organize all project documents in a central, searchable location.</li>
<li><strong>Templates and checklists:</strong> Create reusable templates from successful projects — project charter, status report, risk register, change request form.</li>
<li><strong>Best practices database:</strong> Document proven approaches for common project types.</li>
<li><strong>Mentoring:</strong> Experienced project managers should mentor newcomers. Knowledge transfer happens best through human interaction.</li>
</ul>

<h3>Celebrating Success</h3>
<p>Acknowledging achievement is not a luxury — it is essential for team morale and future performance:</p>
<ul>
<li><strong>Recognize contributions:</strong> Publicly acknowledge team members who went above and beyond.</li>
<li><strong>Celebrate milestones:</strong> Don't wait for the final delivery — celebrate sprint completions, major milestones, and problem resolutions.</li>
<li><strong>Share success stories:</strong> Tell the organization about the project's outcomes. This builds the team's reputation and the project manager's credibility.</li>
<li><strong>Thank stakeholders:</strong> Express gratitude to sponsors, customers, and team members for their support.</li>
</ul>

<h3>Post-Project Review</h3>
<p>After formal closure, conduct a post-project review to assess overall success:</p>
<ul>
<li><strong>Was the project successful?</strong> Compare actual outcomes against objectives, budget, and timeline.</li>
<li><strong>What was the ROI?</strong> For business projects, calculate the return on investment. Was the benefit worth the cost?</li>
<li><strong>Stakeholder satisfaction:</strong> Survey stakeholders to gauge their satisfaction with the project's outcomes and the project management process.</li>
<li><strong>Team satisfaction:</strong> Survey team members about their experience. High team satisfaction predicts better performance on future projects.</li>
</ul>

<h3>Project Management Career Paths</h3>
<p>Project management opens diverse career opportunities:</p>
<ul>
<li><strong>Project Manager:</strong> Manages individual projects from initiation to closure. Works across industries — IT, construction, healthcare, finance.</li>
<li><strong>Program Manager:</strong> Manages related projects as a group (program), coordinating dependencies and shared resources across multiple projects.</li>
<li><strong>Portfolio Manager:</strong> Manages an organization's entire portfolio of projects and programs, ensuring alignment with strategic goals.</li>
<li><strong>Scrum Master:</strong> Facilitates Agile processes for a single team. A specialization within Agile project management.</li>
<li><strong>Agile Coach:</strong> Helps organizations adopt and improve Agile practices across multiple teams.</li>
<li><strong>PMO Director:</strong> Leads the Project Management Office — the organizational function that standardizes project management processes and provides governance.</li>
<li><strong>Consultant:</strong> Advises organizations on project management practices, methodology selection, and process improvement.</li>
</ul>

<h3>Certifications and Professional Development</h3>
<p>Certifications validate your knowledge and increase your market value:</p>
<ul>
<li><strong>PMP (Project Management Professional):</strong> The most recognized global certification. Requires 36-60 months of project management experience and a 180-question exam.</li>
<li><strong>CAPM (Certified Associate in Project Management):</strong> Entry-level PMI certification. Good for those with less experience.</li>
<li><strong>PRINCE2 (Projects in Controlled Environments):</strong> Process-based methodology popular in the UK, Europe, and Africa. Foundation and Practitioner levels.</li>
<li><strong>Scrum Master (CSM/PSM):</strong> Certified Scrum Master or Professional Scrum Master. Requires training and exam.</li>
<li><strong>Google Project Management Certificate:</strong> Online certificate program covering Agile and traditional project management. Good for beginners.</li>
</ul>

<h3>Skills That Set You Apart</h3>
<p>Beyond technical project management skills, these differentiate great project managers:</p>
<ul>
<li><strong>Emotional intelligence:</strong> Understanding and managing your own emotions and those of others.</li>
<li><strong>Negotiation:</strong> Resolving conflicts, managing expectations, and securing resources.</li>
<li><strong>Business acumen:</strong> Understanding how your project fits into the organization's strategy and financial goals.</li>
<li><strong>Leadership:</strong> Inspiring and motivating a team, not just directing tasks.</li>
<li><strong>Adaptability:</strong> Adjusting your approach based on the situation — different projects, teams, and stakeholders need different approaches.</li>
</ul>

<h3>Practical Exercise: Close a Project</h3>
<ol>
<li>Create a project closure checklist for your project.</li>
<li>Conduct a lessons learned session (with yourself or a team) and document findings.</li>
<li>Create a project archive with all documentation organized and indexed.</li>
<li>Write a one-page post-project review assessing overall success.</li>
<li>Identify 3 things you would do differently on your next project.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Project closure is a deliberate process: verify deliverables, close contracts, reconcile finances, and release resources.</li>
<li>Lessons learned are the most valuable project output — capture what worked, what didn't, and what to do differently.</li>
<li>Knowledge management (templates, best practices, mentoring) turns individual learning into organizational capability.</li>
<li>Celebrate success and recognize contributions — it builds morale and team performance.</li>
<li>Project management offers diverse career paths: project manager, program manager, portfolio manager, Scrum Master, Agile coach, consultant.</li>
<li>Certifications (PMP, PRINCE2, CSM) validate knowledge and increase market value.</li>
<li>Beyond technical skills, emotional intelligence, negotiation, business acumen, and adaptability set great project managers apart.</li>
</ul>
`,
  },
];

async function main() {
  console.log('Seeding Course 7: Project Management Essentials...');

  const existing = await prisma.course.findUnique({ where: { slug: 'project-management' } });
  if (existing) {
    console.log('Course 7 already exists. Updating lessons...');
    await prisma.quizQuestion.deleteMany({ where: { quiz: { lesson: { courseId: existing.id } } } });
    await prisma.quiz.deleteMany({ where: { lesson: { courseId: existing.id } } });
    await prisma.lesson.deleteMany({ where: { courseId: existing.id } });
    await prisma.course.update({
      where: { id: existing.id },
      data: {
        title: 'Project Management Essentials',
        description: 'A comprehensive, practical course that teaches you to plan, execute, and deliver projects successfully. From initiation and planning to risk management, Agile methodologies, and project closure, this course covers the full project life cycle. Designed for aspiring project managers, team leads, and anyone who wants to deliver results on time, within budget, and to quality standards. Includes Scrum, Kanban, stakeholder management, and career development guidance.',
        category: 'ProfessionalSkills',
        durationHours: 20,
        level: 'Beginner',
        certificateType: 'Free Certificate',
      }
    });
    for (const lesson of COURSE7_LESSONS) {
      await prisma.lesson.create({
        data: {
          courseId: existing.id,
          title: lesson.title,
          order: lesson.order,
          durationMinutes: lesson.durationMinutes,
          content: lesson.content,
          contentSw: '',
          quiz: {
            create: {
              title: `${lesson.title} Quiz`,
              passingScore: 70,
              questions: {
                create: [
                  {
                    question: 'What is the primary reason projects fail?',
                    options: [
                      { id: 'a', text: 'Lack of funding' },
                      { id: 'b', text: 'Unclear objectives and poor planning' },
                      { id: 'c', text: 'Too many team members' },
                      { id: 'd', text: 'Technology failures' },
                    ],
                    correctOption: 'b',
                    explanation: 'Unclear objectives and poor planning are the leading causes of project failure.',
                  },
                  {
                    question: 'What does the triple constraint refer to?',
                    options: [
                      { id: 'a', text: 'Scope, time, and cost' },
                      { id: 'b', text: 'People, process, and technology' },
                      { id: 'c', text: 'Planning, execution, and closure' },
                      { id: 'd', text: 'Risk, quality, and communication' },
                    ],
                    correctOption: 'a',
                    explanation: 'The triple constraint states that scope, time, and cost are interdependent — changing one affects the others.',
                  },
                ],
              },
            },
          },
        },
      });
    }
    console.log('Course 7 updated successfully.');
  } else {
    const course = await prisma.course.create({
      data: {
        title: 'Project Management Essentials',
        slug: 'project-management',
        description: 'A comprehensive, practical course that teaches you to plan, execute, and deliver projects successfully. From initiation and planning to risk management, Agile methodologies, and project closure, this course covers the full project life cycle. Designed for aspiring project managers, team leads, and anyone who wants to deliver results on time, within budget, and to quality standards. Includes Scrum, Kanban, stakeholder management, and career development guidance.',
        category: 'ProfessionalSkills',
        provider: 'Job AI Technologies',
        durationHours: 20,
        level: 'Beginner',
        certificateType: 'Free Certificate',
        imageUrl: '/images/courses/project-management.jpg',
        lessons: {
          create: COURSE7_LESSONS.map((lesson) => ({
            title: lesson.title,
            order: lesson.order,
            durationMinutes: lesson.durationMinutes,
            content: lesson.content,
            contentSw: '',
            quiz: {
              create: {
                title: `${lesson.title} Quiz`,
                passingScore: 70,
                questions: {
                  create: [
                    {
                      question: 'What is the primary reason projects fail?',
                      options: [
                        { id: 'a', text: 'Lack of funding' },
                        { id: 'b', text: 'Unclear objectives and poor planning' },
                        { id: 'c', text: 'Too many team members' },
                        { id: 'd', text: 'Technology failures' },
                      ],
                      correctOption: 'b',
                      explanation: 'Unclear objectives and poor planning are the leading causes of project failure.',
                    },
                    {
                      question: 'What does the triple constraint refer to?',
                      options: [
                        { id: 'a', text: 'Scope, time, and cost' },
                        { id: 'b', text: 'People, process, and technology' },
                        { id: 'c', text: 'Planning, execution, and closure' },
                        { id: 'd', text: 'Risk, quality, and communication' },
                      ],
                      correctOption: 'a',
                      explanation: 'The triple constraint states that scope, time, and cost are interdependent — changing one affects the others.',
                    },
                  ],
                },
              },
            },
          })),
        },
      },
    });
    console.log(`Course 7 created with ${COURSE7_LESSONS.length} lessons.`);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
