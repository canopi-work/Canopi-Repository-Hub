  // ---------- detail pages (static content) ----------
  const DETAIL_PAGES = {
    'kb-sop-detail': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-sops">SOPs</a> &raquo; Offboarding SOP</div>
      <h1>Offboarding SOP <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Process Owner:</strong> Angela Tino, Executive Operations Lead &middot; <strong>Accountable Executive:</strong> Bionka Randolph, CEO/Founder</p>
      <p class="detail-meta"><strong>Last Updated:</strong> July 22, 2026 &middot; <strong>Review Cadence:</strong> Quarterly</p>
      <h2>Purpose</h2>
      <p>This SOP documents how Canopi handles an employee's departure &mdash; whether by resignation or involuntary termination &mdash; covering notice, exit interview, equipment and access revocation, and closing out company records, so every departure is handled consistently and securely.</p>
      <h2>Scope</h2>
      <p>Begins once Bionka Randolph confirms an employee's departure and their last day. Ends once all equipment and access is recovered, records are updated, and the exit interview is complete. Does not cover hiring or onboarding &mdash; see the Hiring &amp; Recruitment SOP and New Hire Onboarding SOP for those.</p>
      <h2>Team Reference</h2>
      <ul>
        <li>Executive Team: Bionka Randolph (CEO/Founder), Angela Tino (Executive Operations Lead)</li>
        <li>Engineering Team: Jagun Rimes (Head of Engineering), Alvin Chana (Software Engineer), John Dorlus (Senior Engineer)</li>
        <li>Product Team: Dixon Lin (Head of Product), Puja Khirodkar (Senior Product Manager), Sebastian Mesa (UI/UX Designer)</li>
      </ul>
      <h2>Process Flow (Summary)</h2>
      <ol>
        <li>Employee gives notice, or Bionka Randolph makes an involuntary termination decision</li>
        <li>Bionka confirms the last day and informs Angela, triggering offboarding</li>
        <li>Angela schedules an exit interview with the departing employee</li>
        <li>Bionka conducts the exit interview and documents notes</li>
        <li>Bionka collects equipment and revokes general access (Slack, email, tools)</li>
        <li>If Engineering: Jagun Rimes revokes repo / dev environment access</li>
        <li>If Product: Dixon Lin revokes Figma / design tool access</li>
        <li>Angela updates the directory, org chart, and meeting invites</li>
        <li>Bionka documents the employee's final vested equity status</li>
      </ol>
      <h2>RACI Matrix</h2>
      <table class="table"><thead><tr><th>Step</th><th>Responsible</th><th>Accountable</th><th>Informed</th></tr></thead>
      <tbody>
        <tr><td>Notice of departure</td><td>Employee / Bionka Randolph</td><td>Bionka Randolph</td><td>Angela Tino</td></tr>
        <tr><td>Schedule exit interview</td><td>Angela Tino</td><td>Bionka Randolph</td><td>Bionka Randolph</td></tr>
        <tr><td>Collect equipment &amp; revoke general access</td><td>Bionka Randolph</td><td>Bionka Randolph</td><td>Angela Tino</td></tr>
        <tr><td>Revoke engineering-specific access</td><td>Jagun Rimes</td><td>Bionka Randolph</td><td>Angela Tino</td></tr>
        <tr><td>Update directory &amp; org chart</td><td>Angela Tino</td><td>Angela Tino</td><td>&mdash;</td></tr>
        <tr><td>Document final equity status</td><td>Bionka Randolph</td><td>Bionka Randolph</td><td>Angela Tino</td></tr>
      </tbody></table>
      <h2>Exceptions and Edge Cases</h2>
      <table class="table"><thead><tr><th>Scenario</th><th>What to Do</th></tr></thead>
      <tbody>
        <tr><td>Involuntary termination</td><td>Access revocation and equipment collection happen immediately, rather than waiting out a notice period.</td></tr>
        <tr><td>Resignation with &lt;1 week's notice</td><td>Bionka assesses case-by-case whether remaining time is workable.</td></tr>
        <tr><td>Departing employee holds vested equity</td><td>Bionka documents vested equity as of last day; no final paycheck, as compensation is equity-only.</td></tr>
      </tbody></table>
      <h2>Related Documents</h2>
      <ul>
        <li>Hiring &amp; Recruitment SOP</li>
        <li>New Hire Onboarding &amp; Equipment Setup SOP</li>
        <li>Employee Handbook (notice period policy, if formalized)</li>
      </ul>
    `,
    'kb-sop-hiring': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-sops">SOPs</a> &raquo; Hiring &amp; Recruitment SOP</div>
      <h1>Hiring &amp; Recruitment SOP <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Process Owner:</strong> Angela Tino &middot; <strong>Accountable Executive:</strong> Bionka Randolph, CEO/Founder</p>
      <p class="detail-meta"><strong>Last Updated:</strong> July 22, 2026 &middot; <strong>Review Cadence:</strong> Quarterly, or upon company growth</p>
      <h2>Purpose</h2>
      <p>This SOP documents how Canopi identifies, screens, interviews, and hires new team members across Engineering, Product, and Executive. It exists to ensure a consistent, repeatable hiring process as the company grows.</p>
      <h2>Scope</h2>
      <p>Covers the full hiring lifecycle from job posting through offer and confirmed start date. Onboarding and equipment setup once a candidate accepts is covered separately in the <a href="#kb-sop-onboarding">New Hire Onboarding SOP</a>.</p>
      <h2>Process Flow (Summary)</h2>
      <ol>
        <li>Requesting Team Head identifies a hiring need and requests approval to hire</li>
        <li>Bionka or Angela posts the opening on LinkedIn</li>
        <li>Bionka or Angela screens incoming candidates; Angela shares a shortlist with Bionka</li>
        <li>Angela contacts qualified candidates and schedules a 1st round interview with Bionka</li>
        <li>Bionka conducts the 1st round; if approved, candidate moves to a 2nd round with the relevant Team Head or panel</li>
        <li>Team feedback is collected and shared with Bionka, who makes the final hiring decision</li>
        <li>Candidate is informed, documents are collected, and a start date is confirmed to Angela &mdash; triggering onboarding</li>
      </ol>
      <h2>RACI Matrix</h2>
      <table class="table"><thead><tr><th>Step</th><th>Responsible</th><th>Accountable</th><th>Informed</th></tr></thead>
      <tbody>
        <tr><td>Post job opening</td><td>Bionka / Angela</td><td>Bionka Randolph</td><td>Requesting Team Head</td></tr>
        <tr><td>1st round interview</td><td>Bionka Randolph</td><td>Bionka Randolph</td><td>Angela Tino</td></tr>
        <tr><td>2nd round interview / panel</td><td>Team Head or Panel</td><td>Bionka Randolph</td><td>Angela Tino</td></tr>
        <tr><td>Hiring decision</td><td>Bionka Randolph</td><td>Bionka Randolph</td><td>Interviewing Team Head(s)</td></tr>
        <tr><td>Offer &amp; document collection</td><td>Bionka / Angela</td><td>Bionka Randolph</td><td>Angela Tino</td></tr>
      </tbody></table>
      <h2>Exceptions and Edge Cases</h2>
      <table class="table"><thead><tr><th>Scenario</th><th>What to Do</th></tr></thead>
      <tbody>
        <tr><td>Panel vs. single interviewer for 2nd round</td><td>Judgment call by Bionka and/or the relevant Team Head; not yet formalized.</td></tr>
        <tr><td>Role outside Engineering or Product</td><td>Bionka handles both rounds directly, with Angela supporting screening and scheduling.</td></tr>
      </tbody></table>
      <h2>Related Documents</h2>
      <ul><li><a href="#kb-sop-onboarding">New Hire Onboarding &amp; Equipment Setup SOP</a></li></ul>
    `,
    'kb-sop-onboarding': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-sops">SOPs</a> &raquo; New Hire Onboarding SOP</div>
      <h1>New Hire Onboarding &amp; Equipment Setup SOP <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Process Owner:</strong> Angela Tino &middot; <strong>Accountable Executive:</strong> Bionka Randolph, CEO/Founder</p>
      <p class="detail-meta"><strong>Last Updated:</strong> July 22, 2026 &middot; <strong>Review Cadence:</strong> Quarterly, or as tooling changes</p>
      <h2>Purpose</h2>
      <p>Documents the steps taken once a candidate accepts an offer, from document collection through system access and first-week setup, so every new hire has a consistent, complete start experience.</p>
      <h2>Scope</h2>
      <p>Begins once Bionka confirms a candidate has accepted and a start date is set. Ends once the new hire has email, Slack, directory records, and recurring meeting access in place. Interview process itself is covered by the <a href="#kb-sop-hiring">Hiring &amp; Recruitment SOP</a>.</p>
      <div class="callout">Open gap: Engineering and Product team-specific equipment/software setup (dev environment access, design tool licenses) is not yet fully documented &mdash; confirm with Jagun Rimes and Dixon Lin.</div>
      <h2>Process Flow (Summary)</h2>
      <ol>
        <li>Bionka or Angela confirms candidate acceptance and requests required documents</li>
        <li>Bionka informs Angela of the confirmed start date</li>
        <li>Angela sets up the new hire's email signature and sends company directory forms</li>
        <li>Bionka sets up and sends Slack access</li>
        <li>Angela sends invitations to recurring weekly team meetings</li>
        <li>[Gap] Relevant Team Head sets up team-specific equipment/tool access</li>
      </ol>
      <h2>RACI Matrix</h2>
      <table class="table"><thead><tr><th>Step</th><th>Responsible</th><th>Accountable</th><th>Informed</th></tr></thead>
      <tbody>
        <tr><td>Set up email signature &amp; directory forms</td><td>Angela Tino</td><td>Angela Tino</td><td>New Hire</td></tr>
        <tr><td>Set up Slack access</td><td>Bionka Randolph</td><td>Bionka Randolph</td><td>New Hire, Angela Tino</td></tr>
        <tr><td>Team-specific equipment/tool setup</td><td>Relevant Team Head</td><td>Relevant Team Head</td><td>Angela Tino</td></tr>
      </tbody></table>
      <h2>Related Documents</h2>
      <ul><li><a href="#kb-sop-hiring">Hiring &amp; Recruitment SOP</a></li></ul>
    `,
    'kb-sop-itaccess': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-sops">SOPs</a> &raquo; IT/System Access Request SOP</div>
      <h1>IT / System Access Request SOP <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Process Owner:</strong> Angela Tino &middot; <strong>Accountable Executive:</strong> Bionka Randolph, CEO/Founder</p>
      <p class="detail-meta"><strong>Last Updated:</strong> July 22, 2026 &middot; <strong>Review Cadence:</strong> Quarterly, or as new tools are adopted</p>
      <h2>Purpose</h2>
      <p>Documents how employees request access to internal tools/systems outside of standard new-hire provisioning, who approves and grants that access, and how access is tracked.</p>
      <h2>Tool Category Reference</h2>
      <table class="table"><thead><tr><th>Category</th><th>Examples</th><th>Approver</th></tr></thead>
      <tbody>
        <tr><td>Company-wide / Admin / Financial</td><td>Slack, email &amp; calendar, LinkedIn Recruiter, billing</td><td>Bionka Randolph</td></tr>
        <tr><td>Engineering</td><td>Code repo, cloud/infra, CI/CD, dev environments</td><td>Jagun Rimes</td></tr>
        <tr><td>Product / Design</td><td>Figma, analytics tools, design licenses</td><td>Dixon Lin</td></tr>
      </tbody></table>
      <h2>Process Flow (Summary)</h2>
      <ol>
        <li>Employee posts a request in #access-requests naming the tool and reason</li>
        <li>Request is routed to the appropriate approver by tool category</li>
        <li>Approver reviews and approves in the Slack thread, then grants access directly in the tool</li>
        <li>Angela Tino logs the granted access in the central Access Tracker</li>
        <li>Requester is notified in the thread that access is ready</li>
      </ol>
      <h2>Exceptions and Edge Cases</h2>
      <table class="table"><thead><tr><th>Scenario</th><th>What to Do</th></tr></thead>
      <tbody>
        <tr><td>Tool doesn't fit an existing category</td><td>Default to Bionka Randolph as approver until added to the reference table.</td></tr>
        <tr><td>Primary approver unavailable</td><td>Bionka Randolph can act as fallback approver for any category.</td></tr>
      </tbody></table>
      <h2>Related Documents</h2>
      <ul>
        <li><a href="#kb-sop-onboarding">New Hire Onboarding &amp; Equipment Setup SOP</a></li>
        <li><a href="#kb-sop-detail">Offboarding SOP</a></li>
      </ul>
    `,
    'kb-sop-perfreview': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-sops">SOPs</a> &raquo; Performance Review &amp; Feedback Cycle SOP</div>
      <h1>Performance Review &amp; Feedback Cycle SOP <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Process Owner:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026 &middot; <strong>Review Cadence:</strong> Quarterly</p>
      <h2>Purpose</h2>
      <p>Canopi's first formal performance review process: a quarterly, 360-style feedback cycle combining self-assessment, peer feedback, and manager review. The goal is growth and feedback, not a formal rating or a tie to compensation/promotion.</p>
      <h2>Process Flow (Summary)</h2>
      <ol>
        <li>Angela Tino kicks off the quarterly cycle and notifies all employees</li>
        <li>Each employee completes a self-assessment; peers submit feedback</li>
        <li>The employee's manager compiles self-assessment, peer feedback, and their own observations</li>
        <li>Manager delivers the review in a 1:1 conversation</li>
        <li>Manager or Angela documents summary notes for the record</li>
      </ol>
      <h2>Exceptions and Edge Cases</h2>
      <table class="table"><thead><tr><th>Scenario</th><th>What to Do</th></tr></thead>
      <tbody>
        <tr><td>Employee in role &lt;6 weeks at cycle start</td><td>Skip formal review; do a lightweight check-in instead, join full cycle next quarter.</td></tr>
        <tr><td>Reviewing a Team Head</td><td>Bionka Randolph acts as manager; peer feedback from the other Team Head and Angela Tino.</td></tr>
        <tr><td>Reviewing Bionka Randolph (CEO/Founder)</td><td>Self-reflection plus informal peer input from Jagun, Dixon, and Angela &mdash; not a formal manager-led review.</td></tr>
      </tbody></table>
      <h2>Related Documents</h2>
      <ul><li>Meetings &gt; One-on-One Agendas</li></ul>
    `,
    'kb-sop-pto': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-sops">SOPs</a> &raquo; PTO / Leave Request SOP</div>
      <h1>PTO / Leave Request SOP <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Process Owner:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026</p>
      <p class="detail-meta"><strong>Review Cadence:</strong> Revisit if/when Canopi moves to cash compensation</p>
      <h2>Purpose</h2>
      <p>Documents how employees communicate planned time away from work. Because compensation is currently equity-only with no cash salary, there is no PTO balance to accrue, request, or approve &mdash; this process exists purely so the team can anticipate someone's absence, not to seek permission.</p>
      <h2>Process Flow (Summary)</h2>
      <ol>
        <li>Employee decides to take time off &mdash; no approval required</li>
        <li>Employee informs Bionka Randolph of planned leave dates, with as much advance notice as possible</li>
        <li>Angela Tino logs the leave on the shared team calendar</li>
        <li>If needed, employee coordinates coverage with their Team Head</li>
      </ol>
      <h2>Exceptions and Edge Cases</h2>
      <table class="table"><thead><tr><th>Scenario</th><th>What to Do</th></tr></thead>
      <tbody>
        <tr><td>Extended leave (2+ weeks)</td><td>Give Bionka as much advance notice as possible and loop in the Team Head for coverage planning.</td></tr>
        <tr><td>Emergency / no advance notice possible</td><td>Inform Bionka as soon as able &mdash; this is a notification, not a request.</td></tr>
      </tbody></table>
      <h2>Related Documents</h2>
      <ul><li><a href="#kb-sop-detail">Offboarding SOP</a></li></ul>
    `,
    'kb-policy-detail': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-policies">Policies</a> &raquo; Code of Conduct</div>
      <h1>Code of Conduct <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino, Executive Operations Lead &middot; <strong>Last Updated:</strong> July 22, 2026</p>
      <p class="detail-meta"><strong>Applies To:</strong> All Canopi team members, regardless of role, team, or classification</p>
      <h2>1. Purpose</h2>
      <p>This Code of Conduct sets out how everyone at Canopi is expected to treat each other, our candidates, and anyone else we work with &mdash; not a list of rules for their own sake, but a way to keep Canopi a place where people can do good work without friction getting in the way.</p>
      <h2>2. Core Values</h2>
      <ul>
        <li>Respect &mdash; disagreement is normal and healthy; disrespect isn't.</li>
        <li>Ownership &mdash; do what you say you'll do, and own the outcome.</li>
        <li>Transparency &mdash; default to sharing context and reasoning, not gatekeeping it.</li>
        <li>Growth mindset &mdash; treat feedback and mistakes as information, not verdicts.</li>
        <li>Integrity &mdash; do the right thing even when no one's watching.</li>
      </ul>
      <h2>3. Unacceptable Behaviors</h2>
      <p>Harassment or discrimination of any kind; retaliation against anyone raising a concern in good faith; bullying or undermining a colleague's work; misuse or unauthorized disclosure of confidential information; dishonesty in company matters.</p>
      <h2>4. Remote Work Conduct</h2>
      <p>As a remote-first team, most interactions happen over Slack and video calls &mdash; the same standard of respect and professionalism applies there as anywhere else. Give colleagues the benefit of the doubt in text, and move to a call if something feels tense or unclear.</p>
      <h2>5. Reporting a Concern</h2>
      <p>Anyone who experiences or witnesses a violation is encouraged to report it. In most cases, raise it with Bionka Randolph or Angela Tino; if the concern involves one of them directly, raise it with the other, or with a Team Head not involved in the situation.</p>
      <h2>6. Enforcement</h2>
      <p>Responses will be proportionate to what happened, ranging from a direct conversation and coaching up to termination, depending on severity. Bionka Randolph is accountable for how violations are ultimately handled.</p>
      <h2>Related Documents</h2>
      <ul>
        <li>Employee Handbook (Equal Opportunity, Confidentiality &amp; IP, Acceptable Use)</li>
        <li><a href="#kb-sop-detail">Offboarding SOP</a></li>
      </ul>
    `,
    'kb-faq-detail': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-faqs">FAQs</a> &raquo; New Hire FAQ</div>
      <h1>New Hire FAQ <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino, Executive Operations Lead &middot; <strong>Last Updated:</strong> July 22, 2026</p>
      <p class="section-lead">Welcome to Canopi! This FAQ pulls together the questions you're most likely to have in your first few weeks.</p>
      <h2>Getting Started</h2>
      <p><strong>Q: What should I expect in my first week?</strong><br>A: Before your start date, Bionka sends required documents and sets up Slack access; Angela sets up your email signature, directory forms, and adds you to your team's recurring meetings.</p>
      <p><strong>Q: I need access to a tool that wasn't part of my initial setup?</strong><br>A: Post in #access-requests with the tool name and reason &mdash; see the IT/System Access Request SOP.</p>
      <h2>Compensation &amp; Equity</h2>
      <p><strong>Q: How am I compensated?</strong><br>A: Canopi's current compensation model is equity-only &mdash; there's no cash salary at this stage. Your specific terms are in your individual agreement.</p>
      <h2>Time Off</h2>
      <p><strong>Q: How do I request time off?</strong><br>A: No approval needed &mdash; since compensation is equity-only, there's no PTO balance to draw down. Give Bionka as much advance notice as you can.</p>
      <h2>Communication &amp; Working Hours</h2>
      <p><strong>Q: Do I need to be online at specific hours?</strong><br>A: No company-wide fixed schedule &mdash; agree reasonable working-hours overlap directly with your Team Head.</p>
      <h2>Who Do I Contact</h2>
      <table class="table"><thead><tr><th>For This...</th><th>Contact</th></tr></thead>
      <tbody>
        <tr><td>General questions, directory forms, meeting invites</td><td>Angela Tino</td></tr>
        <tr><td>Equipment, Slack/email access</td><td>Bionka Randolph</td></tr>
        <tr><td>Requesting access to a new tool</td><td>#access-requests</td></tr>
        <tr><td>Engineering-specific tools/access</td><td>Jagun Rimes</td></tr>
        <tr><td>Product/design-specific tools/access</td><td>Dixon Lin</td></tr>
      </tbody></table>
    `,
    'kb-policy-handbook': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-policies">Policies</a> &raquo; Employee Handbook</div>
      <h1>Employee Handbook <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026</p>
      <p class="detail-meta"><strong>Status:</strong> Starter draft, not yet in effect &mdash; not yet reviewed by an employment attorney</p>
      <h2>Welcome to Canopi</h2>
      <p>Canopi is a small, fast-moving SaaS company, and how we work together matters as much as what we build. This handbook gives everyone a shared understanding of expectations, policies, and resources &mdash; a living document that grows with the company.</p>
      <h2>Employment Classification &mdash; Open Item</h2>
      <p>A genuinely open question, not a policy decision: team members aren't yet formally classified (W-2, 1099, or co-founder/advisor under equity agreements), and compensation is currently equity-only. This affects Compensation &amp; Equity and the at-will language below.</p>
      <h2>Equal Opportunity</h2>
      <p>Canopi does not discriminate on the basis of race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, veteran status, or any other protected status. Report concerns to Bionka Randolph or Angela Tino.</p>
      <h2>Work Arrangements</h2>
      <p>Canopi is remote-first with no fixed office-hours requirement; team members maintain reasonable working-hours overlap with their Team Head.</p>
      <h2>Compensation &amp; Equity</h2>
      <p>Current compensation is equity-only, with terms documented in each team member's individual agreement rather than in this handbook.</p>
      <h2>Time Off &amp; Leave</h2>
      <p>No formal PTO balance or accrual &mdash; team members take time as needed and give Bionka Randolph advance notice. See the <a href="#kb-sop-pto">PTO / Leave Request SOP</a>.</p>
      <h2>Confidentiality &amp; Intellectual Property</h2>
      <p>Team members protect confidential company, customer, and product information during and after their time at Canopi; work product belongs to Canopi per individual agreements.</p>
      <h2>Nature of Employment</h2>
      <p>Intended to be at-will for classified employees; contractors, co-founders, or advisors follow their individual agreement terms. To be finalized once the classification question is resolved.</p>
      <h2>Related Documents</h2>
      <ul>
        <li><a href="#kb-policy-detail">Code of Conduct</a></li>
        <li><a href="#kb-sop-pto">PTO / Leave Request SOP</a></li>
      </ul>
    `,
    'kb-policy-eeo': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-policies">Policies</a> &raquo; Equal Opportunity / Anti-Harassment Policy</div>
      <h1>Equal Opportunity / Anti-Harassment Policy <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026 &middot; requires legal review before adoption</p>
      <h2>Purpose</h2>
      <p>States Canopi's commitment to equal opportunity and a workplace free from harassment and discrimination, and how concerns are raised, handled, and resolved.</p>
      <h2>Equal Opportunity Statement</h2>
      <p>Canopi provides equal opportunity across recruitment, hiring, promotion, compensation, evaluation, and termination, without discrimination on any protected status.</p>
      <h2>Reporting a Concern</h2>
      <p>Report to Bionka Randolph or Angela Tino; if the concern involves one of them directly, report to the other or to an uninvolved Team Head. No formal HR function or anonymous channel exists yet.</p>
      <h2>Non-Retaliation</h2>
      <p>Canopi will not tolerate retaliation against anyone who reports a concern in good faith or participates in an investigation.</p>
      <h2>Consequences</h2>
      <p>Violations result in a response proportionate to what happened, from a direct conversation up to termination. Bionka Randolph is accountable for how violations are resolved.</p>
      <h2>Related Documents</h2>
      <ul>
        <li><a href="#kb-policy-handbook">Employee Handbook</a></li>
        <li><a href="#kb-policy-detail">Code of Conduct</a></li>
        <li><a href="#kb-sop-detail">Offboarding SOP</a></li>
      </ul>
    `,
    'kb-policy-remotework': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-policies">Policies</a> &raquo; Remote Work / WFH Policy</div>
      <h1>Remote Work / Work-From-Home Policy <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026</p>
      <h2>Purpose</h2>
      <p>Canopi is remote-first and distributed &mdash; this policy sets out what that means in practice: workspaces, hours, communication, and security expectations.</p>
      <h2>Work Location Expectations</h2>
      <p>Work from a reasonably quiet, private space with reliable internet. Working from outside the country you were hired in should be raised with Bionka Randolph first, given tax/legal implications.</p>
      <h2>Working Hours &amp; Availability</h2>
      <p>No company-wide fixed hours; maintain reasonable overlap with your Team Head and stay responsive during your own agreed hours.</p>
      <h2>Data Security</h2>
      <p>Keep devices locked when unattended, use secured Wi-Fi, and report a lost/stolen/compromised device or account to Bionka Randolph immediately.</p>
      <h2>Related Documents</h2>
      <ul>
        <li><a href="#kb-policy-handbook">Employee Handbook</a></li>
        <li><a href="#kb-sop-onboarding">New Hire Onboarding &amp; Equipment Setup SOP</a></li>
        <li><a href="#kb-sop-itaccess">IT/System Access Request SOP</a></li>
        <li><a href="#kb-sop-pto">PTO / Leave Request SOP</a></li>
      </ul>
    `,
    'kb-policy-nda': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-policies">Policies</a> &raquo; Confidentiality &amp; NDA Policy</div>
      <h1>Confidentiality &amp; NDA Policy <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026 &middot; not a substitute for signed agreement language</p>
      <h2>Purpose</h2>
      <p>Sets out what counts as confidential at Canopi, what's expected of team members handling it, and how NDAs are used with external parties.</p>
      <h2>What Counts as Confidential</h2>
      <p>Source code and technical architecture; customer data; financial/fundraising/cap-table information; business strategy and roadmap; hiring and performance information.</p>
      <h2>Team Member Obligations</h2>
      <p>Protect confidential information during and after your time at Canopi; don't disclose it outside the company or use it for anything other than Canopi's business without Bionka's approval.</p>
      <h2>NDAs with External Parties</h2>
      <p>Bionka Randolph approves NDAs for candidates, vendors, and partners; Angela Tino coordinates the paperwork.</p>
      <h2>Related Documents</h2>
      <ul>
        <li><a href="#kb-policy-handbook">Employee Handbook</a></li>
        <li><a href="#kb-policy-detail">Code of Conduct</a></li>
        <li><a href="#kb-sop-detail">Offboarding SOP</a></li>
      </ul>
    `,
    'kb-policy-acceptableuse': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-policies">Policies</a> &raquo; Acceptable Use Policy</div>
      <h1>Acceptable Use Policy <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026</p>
      <h2>Purpose</h2>
      <p>Sets out what's acceptable when using Canopi's devices, software, and accounts &mdash; including personal devices used to access company systems.</p>
      <h2>Company Devices &amp; Accounts</h2>
      <p>Devices are for Canopi work; don't install unauthorized software, share credentials, or use personal accounts for company work. Request new tool access through the IT/System Access Request SOP.</p>
      <h2>Prohibited Uses</h2>
      <p>Illegal activity, harassment or discrimination via company systems, accessing data beyond your role, pirated software, and personal commercial use of company resources.</p>
      <h2>Equipment Loss, Theft, or Compromise</h2>
      <p>Report a lost, stolen, or compromised device or account to Bionka Randolph immediately.</p>
      <h2>Related Documents</h2>
      <ul>
        <li><a href="#kb-policy-remotework">Remote Work / Work-From-Home Policy</a></li>
        <li><a href="#kb-sop-itaccess">IT/System Access Request SOP</a></li>
        <li><a href="#kb-sop-onboarding">New Hire Onboarding &amp; Equipment Setup SOP</a></li>
        <li><a href="#kb-sop-detail">Offboarding SOP</a></li>
        <li><a href="#kb-policy-detail">Code of Conduct</a></li>
      </ul>
    `,
    'kb-faq-itequipment': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-faqs">FAQs</a> &raquo; IT &amp; Equipment FAQ</div>
      <h1>IT &amp; Equipment FAQ <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="section-lead">Quick answers to the IT and equipment questions that come up most.</p>
      <h2>Getting Equipment</h2>
      <p><strong>Q: What equipment do I get when I start?</strong><br>A: Standard equipment is provisioned via the <a href="#kb-sop-onboarding">New Hire Onboarding SOP</a>. Broken or replacement equipment goes to Bionka Randolph.</p>
      <h2>Getting Access to Tools</h2>
      <p><strong>Q: I need access to a tool I don't have?</strong><br>A: Post in #access-requests. Company-wide/admin/financial tools go through Bionka; engineering through Jagun Rimes; product/design through Dixon Lin. See the <a href="#kb-sop-itaccess">IT/System Access Request SOP</a>.</p>
      <h2>Security</h2>
      <p><strong>Q: Password manager / 2FA?</strong><br>A: Strongly recommended, though not mandatory yet. Use 2FA wherever available, especially for customer data, code, or financial systems.</p>
      <h2>Offboarding</h2>
      <p><strong>Q: What happens to my equipment and access when I leave?</strong><br>A: Equipment is returned and general access revoked by Bionka; Engineering/Product access is additionally revoked by Jagun or Dixon. See the <a href="#kb-sop-detail">Offboarding SOP</a>.</p>
      <h2>Related Documents</h2>
      <ul>
        <li><a href="#kb-sop-itaccess">IT/System Access Request SOP</a></li>
        <li><a href="#kb-sop-onboarding">New Hire Onboarding &amp; Equipment Setup SOP</a></li>
        <li><a href="#kb-sop-detail">Offboarding SOP</a></li>
        <li><a href="#kb-policy-acceptableuse">Acceptable Use Policy</a></li>
        <li><a href="#kb-policy-remotework">Remote Work / Work-From-Home Policy</a></li>
      </ul>
    `,
    'kb-bp-docwriting': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-best-practices">Best Practices</a> &raquo; Internal Documentation Writing Guidelines</div>
      <h1>Internal Documentation Writing Guidelines <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026</p>
      <h2>Purpose</h2>
      <p>As the repository grows and more people contribute, pages written by different people should still feel like they belong to the same system.</p>
      <h2>General Principles</h2>
      <ul>
        <li>Write for someone with no context &mdash; a new hire should follow a page without asking someone to explain it.</li>
        <li>Be concrete: name the actual person or role rather than "the manager."</li>
        <li>Say what's unresolved instead of glossing over it.</li>
        <li>Keep pages evergreen so updating one fact doesn't require rewriting the page.</li>
      </ul>
      <h2>Document Types &amp; Standard Sections</h2>
      <p>Two structures cover almost everything: SOPs (step-by-step processes) and policies (standing rules). Defaults include Purpose, Scope, Team Reference, RACI Matrix, Process Flow, Detailed Steps, Exceptions and Edge Cases, Open Items to Finalize, and Related Documents.</p>
      <h2>Tone &amp; Voice</h2>
      <p>Plain language over formal-sounding language; short, direct sentences; it's fine for a page to have personality.</p>
      <h2>Related Documents</h2>
      <ul><li>SOP / Process Doc Template (Resources &gt; Templates)</li></ul>
    `,
    'kb-bp-meetingetiquette': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-best-practices">Best Practices</a> &raquo; Meeting Etiquette</div>
      <h1>Meeting Etiquette <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026</p>
      <h2>Before the Meeting: Agendas</h2>
      <p>Every recurring meeting should have an agenda shared in advance. An item should be a specific topic or decision, not "catch up." If it could be a Slack message instead, skip the meeting.</p>
      <h2>During the Meeting</h2>
      <p>Start and end on time; stick to the agenda; one conversation at a time; designate a note-taker at the start.</p>
      <h2>Meeting Types Quick Reference</h2>
      <table class="table"><thead><tr><th>Meeting Type</th><th>Agenda Owner</th><th>Note-Taker</th></tr></thead>
      <tbody>
        <tr><td>Leadership</td><td>Bionka Randolph</td><td>Angela Tino</td></tr>
        <tr><td>Team (standups, sync)</td><td>Relevant Team Head</td><td>Rotates</td></tr>
        <tr><td>One-on-Ones</td><td>Manager</td><td>Optional</td></tr>
      </tbody></table>
      <h2>Related Documents</h2>
      <ul>
        <li>Standard Minutes Template (Resources &gt; Templates)</li>
        <li><a href="#kb-bp-slackemail">Slack / Email Communication Norms</a></li>
      </ul>
    `,
    'kb-bp-slackemail': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#kb">Knowledge Base</a> &raquo; <a href="#kb-best-practices">Best Practices</a> &raquo; Slack / Email Communication Norms</div>
      <h1>Slack / Email Communication Norms <span class="tag tag-accent title-tag">Published v1</span></h1>
      <p class="detail-meta"><strong>Prepared By:</strong> Angela Tino &middot; <strong>Last Updated:</strong> July 22, 2026</p>
      <h2>Choosing the Right Channel</h2>
      <p>Slack for day-to-day team communication; email for external comms and lasting records; a call for anything sensitive or going back-and-forth without resolving.</p>
      <h2>Slack Norms</h2>
      <p>Use channels over DMs when useful to others; use threads to reply; set your status when away; messages don't need an immediate reply outside working hours.</p>
      <h2>Suggested Channel Structure</h2>
      <table class="table"><thead><tr><th>Channel</th><th>Purpose</th></tr></thead>
      <tbody>
        <tr><td>#general</td><td>Company-wide announcements</td></tr>
        <tr><td>#access-requests</td><td>Requesting tool/system access</td></tr>
        <tr><td>#engineering</td><td>Engineering team discussion</td></tr>
        <tr><td>#product</td><td>Product team discussion</td></tr>
      </tbody></table>
      <h2>Related Documents</h2>
      <ul>
        <li><a href="#kb-bp-meetingetiquette">Meeting Etiquette</a></li>
        <li><a href="#kb-policy-remotework">Remote Work / Work-From-Home Policy</a></li>
        <li><a href="#kb-sop-itaccess">IT/System Access Request SOP</a></li>
      </ul>
    `,
    'projects-active': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#projects">Projects</a> &raquo; Active Projects</div>
      <h1>Active Projects</h1>
      <p class="section-lead">Every in-flight project at a glance. This table is live &mdash; it embeds the shared Excel tracker directly, so anyone with edit access to that spreadsheet can update it and see the change reflected here automatically, without touching this page.</p>
      <div class="embed-wrap">
        <iframe title="Project Tracker" width="1050" height="600" frameborder="0" scrolling="no"
          src="https://canopi407-my.sharepoint.com/personal/angela_canopi_work/_layouts/15/Doc.aspx?sourcedoc={bc97f609-beff-425e-8611-8f5856bbd65f}&amp;action=embedview&amp;wdAllowInteractivity=False&amp;Item='Project%20Tracker'!A1%3AJ28&amp;wdHideGridlines=True&amp;wdDownloadButton=True&amp;wdInConfigurator=True"></iframe>
      </div>
      <p><a href="https://canopi407-my.sharepoint.com/personal/angela_canopi_work/_layouts/15/Doc.aspx?sourcedoc={bc97f609-beff-425e-8611-8f5856bbd65f}&amp;action=default" target="_blank" rel="noopener" class="btn btn-primary">Update Tracker</a></p>
      <p class="detail-meta">To update: open the Project Tracker file in Excel (OneDrive) via the button above and edit directly &mdash; changes appear here automatically for everyone viewing this page, no site edits needed.</p>
    `,
    'project-detail': `
      <div class="breadcrumb"><a href="#home">Home</a> &raquo; <a href="#projects">Projects</a> &raquo; <a href="#projects-active">Active Projects</a> &raquo; Example Project</div>
      <h1>Example Project: Repository Site Rollout <span class="tag tag-accent title-tag">On Track</span></h1>
      <p class="detail-meta"><strong>Owner:</strong> Angela Tino &middot; <strong>Target Date:</strong> TBD</p>
      <p class="section-lead">This is a template page showing the expected structure for an active project. Replace each section with real content when adding an actual project.</p>
      <h2>Project Charter</h2>
      <p>A short summary of what this project is, why it exists, and what success looks like.</p>
      <p style="font-style:italic">"Build and launch an internal team repository site covering SOPs, policies, projects, and meeting notes, replacing scattered docs across personal drives."</p>
      <h2>Roadmap Items In Progress</h2>
      <ul>
        <li>Knowledge Base section &mdash; complete</li>
        <li>Projects section &mdash; in progress</li>
        <li>Meetings and Resources sections &mdash; not started</li>
      </ul>
      <h2>Active Sprint / Board</h2>
      <p>Link to the live sprint board (Jira, Linear, Trello, etc.) &mdash; point this at wherever day-to-day task tracking actually happens.</p>
      <h2>Risk &amp; Blocker Log</h2>
      <table class="table"><thead><tr><th>Risk / Blocker</th><th>Owner</th><th>Status</th><th>Mitigation</th></tr></thead>
      <tbody>
        <tr><td>Waiting on admin access to Power Platform</td><td>Angela Tino</td><td><span class="tag tag-outline">At Risk</span></td><td>Escalated to CEO for access grant</td></tr>
      </tbody></table>
    `,
  };

  // ---------- empty "no data yet, contribute" pages ----------
  // These used to link straight out to (empty) SharePoint folders. Now they're
  // real internal pages with a Contribute CTA to the intake form, so the site
  // never sends someone to a folder that turns out to have nothing in it.
  const CONTRIBUTE_PAGES = [
    { route: 'projects-completed-retro', title: 'Retrospectives / Post-Mortems', crumb: [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Completed Projects', route: 'projects-completed' }, { label: 'Retrospectives / Post-Mortems' }] },
    { route: 'projects-completed-casestudies', title: 'Case Studies', crumb: [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Completed Projects', route: 'projects-completed' }, { label: 'Case Studies' }] },
    { route: 'projects-documentation-requirements', title: 'Requirements Docs & Acceptance Criteria', crumb: [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Documentation', route: 'projects-documentation' }, { label: 'Requirements Docs & Acceptance Criteria' }] },
    { route: 'meetings-team-crossteam', title: 'Cross-Team (Product × Engineering) Sync Notes', crumb: [{ label: 'Home', route: 'home' }, { label: 'Meetings', route: 'meetings' }, { label: 'Team Meetings', route: 'meetings-team' }, { label: 'Cross-Team Sync Notes' }] },
    { route: 'team-executive-shared', title: 'Executive Team Shared Resources', crumb: [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Executive Team', route: 'team-executive' }, { label: 'Shared Resources' }] },
    { route: 'team-executive-notes-allhands', title: 'All-Hands Meeting Notes', crumb: [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Executive Team', route: 'team-executive' }, { label: 'Meeting Notes', route: 'team-executive-notes' }, { label: 'All-Hands Meeting Notes' }] },
    { route: 'team-executive-notes-budget', title: 'Budget & Headcount Planning', crumb: [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Executive Team', route: 'team-executive' }, { label: 'Meeting Notes', route: 'team-executive-notes' }, { label: 'Budget & Headcount Planning' }] },
    { route: 'team-executive-notes-okr', title: 'Quarterly Planning / OKR Review', crumb: [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Executive Team', route: 'team-executive' }, { label: 'Meeting Notes', route: 'team-executive-notes' }, { label: 'Quarterly Planning / OKR Review' }] },
    { route: 'team-executive-notes-execsync', title: 'Weekly Exec Sync', crumb: [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Executive Team', route: 'team-executive' }, { label: 'Meeting Notes', route: 'team-executive-notes' }, { label: 'Weekly Exec Sync' }] },
    { route: 'team-product-notes-sync', title: 'Product Team Sync Notes', crumb: [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Product Team', route: 'team-product' }, { label: 'Meeting Notes', route: 'team-product-notes' }, { label: 'Product Team Sync Notes' }] },
    { route: 'team-engineering-notes-standup', title: 'Engineering Standup / Sprint Planning & Retro Notes', crumb: [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Engineering Team', route: 'team-engineering' }, { label: 'Meeting Notes', route: 'team-engineering-notes' }, { label: 'Engineering Standup / Sprint Planning & Retro Notes' }] },
  ];
  RECURRING_1ON1_PAIRS.forEach(([label, slug]) => {
    const safeLabel = escapeHtml(label);
    CONTRIBUTE_PAGES.push({
      route: 'meetings-1on1-recurring-' + slug,
      title: safeLabel,
      plainTitle: label,
      crumb: [{ label: 'Home', route: 'home' }, { label: 'Meetings', route: 'meetings' }, { label: 'One-on-One Minutes', route: 'meetings-1on1' }, { label: 'Recurring 1:1 Notes', route: 'meetings-1on1-recurring' }, { label: safeLabel }],
    });
  });
  const isPrivateRoute = (route) => route.indexOf('meetings-1on1') === 0;
  // Pages that start empty: list what members have uploaded, or show the empty state.
  const UPLOAD_ONLY_PAGES = {};
  CONTRIBUTE_PAGES.forEach((p) => {
    TITLES[p.route] = p.plainTitle || p.title;
    if (isPrivateRoute(p.route)) {
      DETAIL_PAGES[p.route] = emptyStateHTML(p.crumb, p.title);
      return;
    }
    UPLOAD_ONLY_PAGES[p.route] = () => uploadsFor(p.route).length
      ? crumb(p.crumb) + '<h1>' + p.title + '</h1>' + uploadsSectionHTML(p.route, true)
      : emptyStateHTML(p.crumb, p.title, p.route);
  });

