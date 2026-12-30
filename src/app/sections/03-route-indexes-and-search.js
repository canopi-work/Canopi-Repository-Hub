  // ---------- section index route table ----------
  const SECTION_INDEXES = {
    kb: () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Knowledge Base' }],
      'Knowledge Base', 'SOPs, process documentation, policies, best practices, and FAQs.',
      [
        { label: 'SOPs', route: 'kb-sops' },
        { label: 'Process Documentation', route: 'kb-process-docs' },
        { label: 'Policies', route: 'kb-policies' },
        { label: 'Best Practices', route: 'kb-best-practices' },
        { label: 'FAQs', route: 'kb-faqs' },
      ].map(withIcon)
    ),
    projects: () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Projects' }],
      'Projects', 'Active and completed projects, plus reusable templates and documentation.',
      [
        { label: 'Active Projects', route: 'projects-active' },
        { label: 'Completed Projects', route: 'projects-completed' },
        { label: 'Templates', route: 'projects-templates' },
        { label: 'Documentation', route: 'projects-documentation' },
      ].map(withIcon)
    ),
    meetings: () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Meetings' }],
      'Meetings', 'Team meetings not tied to a single team, plus 1:1 minutes. Leadership and team-specific notes live under each Team Space.',
      [
        { label: 'Team Meetings', route: 'meetings-team' },
        { label: 'One-on-One Minutes', route: 'meetings-1on1' },
      ].map(withIcon)
    ),
    resources: () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Resources' }],
      'Resources', 'Templates, forms, brand assets, shared documents, and investor relations.',
      [
        withIcon({ label: 'Templates', route: 'resources-templates' }),
        withIcon({ label: 'Forms', route: 'resources-forms' }),
        withIcon({ label: 'Brand Assets', href: 'https://canopi407-my.sharepoint.com/:f:/g/personal/angela_canopi_work/IgC3JSp0HpBOSLVFFR4ujSnPAfpYlcfj-HFJf6T4Uf-6QeU?e=FIoTGv', external: true }),
        withIcon({ label: 'Shared Documents', route: 'resources-shared' }),
        withIcon({ label: 'Investor Relations', route: 'resources-investor' }),
      ]
    ),
    'team-spaces': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Team Spaces' }],
      'Team Spaces', 'Each team has its own documentation, meeting notes, decisions, and shared resources.',
      [
        { label: 'Executive Team', route: 'team-executive' },
        { label: 'Product Team', route: 'team-product' },
        { label: 'Engineering Team', route: 'team-engineering' },
      ].map(withIcon)
    ),
    'projects-completed': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Completed Projects' }],
      'Completed Projects', "Records from finished project work, gathered by category. Anything still empty has a Contribute button to submit a document.",
      [
        { label: 'Project Archive', route: 'projects-completed-archive' },
        { label: 'Retrospectives / Post-Mortems', route: 'projects-completed-retro' },
        { label: 'Market Research', route: 'projects-completed-lessons' },
        { label: 'Case Studies', route: 'projects-completed-casestudies' },
      ].map(withIcon)
    ),
    'projects-documentation': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Documentation' }],
      'Documentation', "Working documentation created by Product and Engineering as projects happen &mdash; ADRs, design docs, stakeholder records, requirements. Anything still empty has a Contribute button to submit a document.",
      [
        { label: 'Architecture Decision Records (ADRs)', route: 'projects-documentation-adrs' },
        { label: 'Technical Design Docs', route: 'projects-documentation-techdesign' },
        { label: "Stakeholder's Records", route: 'projects-documentation-raci' },
        { label: 'Requirements Docs & Acceptance Criteria', route: 'projects-documentation-requirements' },
      ].map(withIcon)
    ),
    'meetings-team': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Meetings', route: 'meetings' }, { label: 'Team Meetings' }],
      'Team Meetings', "Engineering Standup and Product Team Sync notes moved to their respective Team Spaces. What's left here doesn't belong to a single team, and nothing's been added yet.",
      [
        { label: 'Cross-Team (Product × Engineering) Sync Notes', route: 'meetings-team-crossteam' },
        { label: 'Weekly Team Meeting Notes', route: 'meetings-team-weekly' },
      ].map(withIcon)
    ),
    'team-executive': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Executive Team' }],
      'Executive Team', 'Meeting notes and shared resources for the executive team. Visible to every signed-in member.',
      [
        withIcon({ label: 'Meeting Notes', route: 'team-executive-notes' }),
        withIcon({ label: 'Shared Resources', route: 'team-executive-shared' }),
      ]
    ),
    'team-product': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Product Team' }],
      'Product Team', 'Documentation, meeting notes, decisions, and shared resources for the product team.',
      [
        withIcon({ label: 'Meeting Notes', route: 'team-product-notes' }),
        withIcon({ label: 'Shared Resources', route: 'team-product-shared' }),
      ]
    ),
    'team-engineering': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Engineering Team' }],
      'Engineering Team', 'Documentation, meeting notes, decisions, and shared resources for the engineering team.',
      [
        withIcon({ label: 'Meeting Notes', route: 'team-engineering-notes' }),
        withIcon({ label: 'Shared Resources', route: 'team-engineering-shared' }),
      ]
    ),
    'team-executive-notes': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Executive Team', route: 'team-executive' }, { label: 'Meeting Notes' }],
      'Executive Team Meeting Notes', "Nothing's been added yet for any of these &mdash; open one and use Contribute to submit a document.",
      [
        { label: 'All-Hands Meeting Notes', route: 'team-executive-notes-allhands' },
        { label: 'Budget & Headcount Planning', route: 'team-executive-notes-budget' },
        { label: 'Quarterly Planning / OKR Review', route: 'team-executive-notes-okr' },
        { label: 'Weekly Exec Sync', route: 'team-executive-notes-execsync' },
      ].map(withIcon)
    ),
    'team-product-notes': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Product Team', route: 'team-product' }, { label: 'Meeting Notes' }],
      'Product Team Meeting Notes', "Nothing's been added yet &mdash; open it and use Contribute to submit a document.",
      [
        { label: 'Product Team Sync Notes', route: 'team-product-notes-sync' },
      ].map(withIcon)
    ),
    'team-engineering-notes': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Engineering Team', route: 'team-engineering' }, { label: 'Meeting Notes' }],
      'Engineering Team Meeting Notes', "Nothing's been added yet &mdash; open it and use Contribute to submit a document.",
      [
        { label: 'Engineering Standup / Sprint Planning & Retro Notes', route: 'team-engineering-notes-standup' },
      ].map(withIcon)
    ),
    'resources-shared': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Resources', route: 'resources' }, { label: 'Shared Documents' }],
      'Shared Documents', "Each team's Shared Resources folder, gathered here for quick access.",
      [
        { label: 'Executive Team Shared Resources', route: 'team-executive-shared' },
        { label: 'Product Team Shared Resources', route: 'team-product-shared' },
        { label: 'Engineering Team Shared Resources', route: 'team-engineering-shared' },
      ].map(withIcon)
    ),
    'meetings-1on1-recurring': () => sectionIndexHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Meetings', route: 'meetings' }, { label: 'One-on-One Minutes', route: 'meetings-1on1' }, { label: 'Recurring 1:1 Notes' }],
      'Recurring 1:1 Notes', 'Each pair below has its own private folder, visible only to the two people involved. Use Contribute on a pair&rsquo;s page to add its notes folder link.',
      RECURRING_1ON1_PAIRS.map(([label, slug]) => ({ label: escapeHtml(label), route: 'meetings-1on1-recurring-' + slug, icon: ICON_USERS }))
    ),
  };

  // ---------- doc list route table ----------
  const DOC_LISTS = {
    'kb-process-docs': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Knowledge Base', route: 'kb' }, { label: 'Process Documentation' }],
      'Process Documentation', 'How Product and Engineering work actually happens, end to end.',
      PROCESS_DOCS.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass }))
    ),
    'kb-best-practices': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Knowledge Base', route: 'kb' }, { label: 'Best Practices' }],
      'Best Practices', 'Guidelines for how the team works day to day.',
      BEST_PRACTICES.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, route: s.route }))
    ),
    'projects-templates': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Templates' }],
      'Project Templates', 'Reusable starting points for new projects. Click a template to download it.',
      PROJECT_TEMPLATES.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefDownload: true }))
    ),
    'resources-templates': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Resources', route: 'resources' }, { label: 'Templates' }],
      'Templates', 'Reusable document templates. Click a template to download it.',
      RESOURCE_TEMPLATES.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefDownload: true }))
    ),
    'resources-forms': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Resources', route: 'resources' }, { label: 'Forms' }],
      'Forms', 'Fillable forms for common requests.',
      RESOURCE_FORMS.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))
    ),
    'resources-investor': () =>
      crumb([{ label: 'Home', route: 'home' }, { label: 'Resources', route: 'resources' }, { label: 'Investor Relations' }]) +
      '<h1>Investor Relations</h1>' +
      '<p class="section-lead">Documents for current and prospective investors.</p>' +
      docListSectionHTML('Documents', RESOURCE_INVESTOR_DOCS.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))) +
      docListSectionHTML('Presentations', RESOURCE_INVESTOR_DECKS.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))),
    'team-product-shared': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Product Team', route: 'team-product' }, { label: 'Shared Resources' }],
      'Product Team Shared Resources', 'Shared documents for the product team.',
      TEAM_PRODUCT_SHARED.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))
    ),
    'projects-completed-lessons': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Completed Projects', route: 'projects-completed' }, { label: 'Market Research' }],
      'Market Research', 'Market research conducted for Canopi.',
      PROJECTS_COMPLETED_MARKET_RESEARCH.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))
    ),
    'projects-documentation-adrs': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Documentation', route: 'projects-documentation' }, { label: 'Architecture Decision Records (ADRs)' }],
      'Architecture Decision Records (ADRs)', 'Architecture decision records for Canopi projects.',
      PROJECTS_DOCUMENTATION_ADRS.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))
    ),
    'projects-documentation-raci': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Documentation', route: 'projects-documentation' }, { label: "Stakeholder's Records" }],
      "Stakeholder's Records", 'Stakeholder records for Canopi projects.',
      PROJECTS_DOCUMENTATION_STAKEHOLDER.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))
    ),
    'meetings-team-weekly': () => logbookHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Meetings', route: 'meetings' }, { label: 'Team Meetings', route: 'meetings-team' }, { label: 'Weekly Team Meeting Notes' }],
      'Weekly Team Meeting Notes', 'Minutes from the weekly team meeting, newest first.',
      'meetings-team-weekly',
      MEETINGS_TEAM_WEEKLY.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefDownload: !!s.download, hrefExternal: !s.download }))
    ),
    'projects-completed-archive': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Completed Projects', route: 'projects-completed' }, { label: 'Project Archive' }],
      'Project Archive', 'Archived sales and pitch decks.',
      PROJECTS_COMPLETED_ARCHIVE.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))
    ),
    'projects-documentation-techdesign': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Projects', route: 'projects' }, { label: 'Documentation', route: 'projects-documentation' }, { label: 'Technical Design Docs' }],
      'Technical Design Docs', 'Technical design and research docs for Canopi projects.',
      PROJECTS_DOCUMENTATION_TECHDESIGN.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))
    ),
    'team-engineering-shared': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Team Spaces', route: 'team-spaces' }, { label: 'Engineering Team', route: 'team-engineering' }, { label: 'Shared Resources' }],
      'Engineering Team Shared Resources', 'Shared documents for the engineering team.',
      TEAM_ENGINEERING_SHARED.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, href: s.href, hrefExternal: !!s.href }))
    ),
    'meetings-1on1': () =>
      crumb([{ label: 'Home', route: 'home' }, { label: 'Meetings', route: 'meetings' }, { label: 'One-on-One Minutes' }]) +
      '<h1>One-on-One Minutes</h1>' +
      '<p class="section-lead">The minutes template is downloadable here. Recurring notes are organized by pair, private to the two people involved.</p>' +
      '<div class="doclist">' + docRowHTML({ title: '1:1 Minutes Template', tag: 'Published v1', tagClass: 'tag-accent', href: 'public/files/Standard_Minutes_Template.docx', hrefDownload: true }) + '</div>' +
      '<p class="eyebrow" style="margin-top:var(--space-6)">Recurring notes</p>' +
      '<div class="section-cards">' + sectionCardHTML({ label: 'Recurring 1:1 Notes', route: 'meetings-1on1-recurring', icon: ICON_USERS }) + '</div>',
    'kb-sops': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Knowledge Base', route: 'kb' }, { label: 'SOPs' }],
      'SOPs', 'Standard operating procedures. Each one carries a version number and a status badge.',
      SOPS.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, route: s.route }))
    ),
    'kb-policies': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Knowledge Base', route: 'kb' }, { label: 'Policies' }],
      'Policies', 'Company-wide policies covering conduct, compensation, data, and remote work.',
      POLICIES.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, route: s.route }))
    ),
    'kb-faqs': () => docListHTML(
      [{ label: 'Home', route: 'home' }, { label: 'Knowledge Base', route: 'kb' }, { label: 'FAQs' }],
      'FAQs', 'Quick answers for new hires and common IT/equipment questions.',
      FAQS.map((s) => ({ title: s.title, tag: s.tag, tagClass: s.tagClass, route: s.route }))
    ),
  };

  // ---------- search index: every real item on the site, not just section labels ----------
  // Built from the same data arrays that render the pages, so anything added to
  // SOPS/POLICIES/etc. is automatically searchable — nothing to keep in sync by hand.
  const SEARCH_INDEX = [];

  function indexFrom(list, meta, mapDest) {
    list.forEach((item) => {
      const dest = mapDest(item);
      const title = item.title || item.label;
      if (!dest) {
        SEARCH_INDEX.push({ title, meta, comingSoon: true });
        return;
      }
      SEARCH_INDEX.push(Object.assign({ title, meta }, dest));
    });
  }

  indexFrom(SOPS, 'Knowledge Base \u203a SOPs', (s) => s.route ? { route: s.route } : null);
  indexFrom(POLICIES, 'Knowledge Base \u203a Policies', (s) => s.route ? { route: s.route } : null);
  indexFrom(FAQS, 'Knowledge Base \u203a FAQs', (s) => s.route ? { route: s.route } : null);
  indexFrom(PROCESS_DOCS, 'Knowledge Base \u203a Process Documentation', () => null);
  indexFrom(BEST_PRACTICES, 'Knowledge Base \u203a Best Practices', (s) => s.route ? { route: s.route } : null);
  indexFrom(PROJECT_TEMPLATES, 'Projects \u203a Templates', (s) => ({ href: s.href, download: true }));
  indexFrom(RESOURCE_TEMPLATES, 'Resources \u203a Templates', (s) => ({ href: s.href, download: true }));
  indexFrom(RESOURCE_FORMS, 'Resources \u203a Forms', (s) => s.href ? { href: s.href, external: true } : null);
  indexFrom(RESOURCE_INVESTOR_DOCS, 'Resources \u203a Investor Relations \u203a Documents', (s) => s.href ? { href: s.href, external: true } : null);
  indexFrom(RESOURCE_INVESTOR_DECKS, 'Resources \u203a Investor Relations \u203a Presentations', (s) => s.href ? { href: s.href, external: true } : null);
  indexFrom(TEAM_PRODUCT_SHARED, 'Team Spaces \u203a Product Team \u203a Shared Resources', (s) => s.href ? { href: s.href, external: true } : null);
  indexFrom(PROJECTS_DOCUMENTATION_ADRS, 'Projects \u203a Documentation \u203a ADRs', (s) => s.href ? { href: s.href, external: true } : null);
  indexFrom(PROJECTS_DOCUMENTATION_STAKEHOLDER, 'Projects \u203a Documentation \u203a Stakeholder\u2019s Records', (s) => s.href ? { href: s.href, external: true } : null);
  indexFrom(PROJECTS_COMPLETED_MARKET_RESEARCH, 'Projects \u203a Completed Projects \u203a Market Research', (s) => s.href ? { href: s.href, external: true } : null);
  indexFrom(MEETINGS_TEAM_WEEKLY, 'Meetings \u203a Team Meetings \u203a Weekly Team Meeting Notes', (s) => s.href ? (s.download ? { href: s.href, download: true } : { href: s.href, external: true }) : null);
  indexFrom(PROJECTS_COMPLETED_ARCHIVE, 'Projects \u203a Completed Projects \u203a Project Archive', (s) => s.href ? { href: s.href, external: true } : null);
  indexFrom(PROJECTS_DOCUMENTATION_TECHDESIGN, 'Projects \u203a Documentation \u203a Technical Design Docs', (s) => s.href ? { href: s.href, external: true } : null);
  indexFrom(TEAM_ENGINEERING_SHARED, 'Team Spaces \u203a Engineering Team \u203a Shared Resources', (s) => s.href ? { href: s.href, external: true } : null);

  const EXTRA_SEARCH_ITEMS = [
    // section landing pages
    { title: 'Knowledge Base', meta: 'Home', route: 'kb', keywords: 'sop policy faq best practice process documentation' },
    { title: 'Projects', meta: 'Home', route: 'projects', keywords: 'active completed templates documentation' },
    { title: 'Meetings', meta: 'Home', route: 'meetings', keywords: 'team one-on-one 1:1 minutes' },
    { title: 'Resources', meta: 'Home', route: 'resources', keywords: 'templates forms brand assets shared documents' },
    { title: 'Team Spaces', meta: 'Home', route: 'team-spaces', keywords: 'executive product engineering' },
    { title: 'Active Projects', meta: 'Projects', route: 'projects-active', keywords: 'project tracker live excel status owner target date' },
    { title: 'Example Project: Repository Site Rollout', meta: 'Projects \u203a Active Projects', route: 'project-detail', keywords: 'example project repository site rollout charter roadmap risk' },
    // projects > completed (no data yet — contribute pages)
    { title: 'Project Archive', meta: 'Projects \u203a Completed Projects', route: 'projects-completed-archive' },
    { title: 'Retrospectives / Post-Mortems', meta: 'Projects \u203a Completed Projects', route: 'projects-completed-retro' },
    { title: 'Market Research', meta: 'Projects \u203a Completed Projects', route: 'projects-completed-lessons' },
    { title: 'Case Studies', meta: 'Projects \u203a Completed Projects', route: 'projects-completed-casestudies' },
    // projects > documentation (no data yet — contribute pages)
    { title: 'Architecture Decision Records (ADRs)', meta: 'Projects \u203a Documentation', route: 'projects-documentation-adrs' },
    { title: 'Technical Design Docs', meta: 'Projects \u203a Documentation', route: 'projects-documentation-techdesign' },
    { title: "Stakeholder's Records", meta: 'Projects \u203a Documentation', route: 'projects-documentation-raci' },
    { title: 'Requirements Docs & Acceptance Criteria', meta: 'Projects \u203a Documentation', route: 'projects-documentation-requirements' },
    // meetings
    { title: 'Cross-Team (Product \u00d7 Engineering) Sync Notes', meta: 'Meetings \u203a Team Meetings', route: 'meetings-team-crossteam' },
    { title: 'Weekly Team Meeting Notes', meta: 'Meetings \u203a Team Meetings', route: 'meetings-team-weekly' },
    { title: '1:1 Minutes Template', meta: 'Meetings \u203a One-on-One Minutes', href: 'public/files/Standard_Minutes_Template.docx', download: true },
    { title: 'Recurring 1:1 Notes', meta: 'Meetings \u203a One-on-One Minutes', route: 'meetings-1on1-recurring' },
    // resources
    { title: 'Brand Assets', meta: 'Resources', href: 'https://canopi407-my.sharepoint.com/:f:/g/personal/angela_canopi_work/IgC3JSp0HpBOSLVFFR4ujSnPAfpYlcfj-HFJf6T4Uf-6QeU?e=FIoTGv', external: true, keywords: 'logo design brand' },
    { title: 'Executive Team Shared Resources', meta: 'Resources \u203a Shared Documents', route: 'team-executive-shared' },
    { title: 'Product Team Shared Resources', meta: 'Resources \u203a Shared Documents', route: 'team-product-shared' },
    { title: 'Engineering Team Shared Resources', meta: 'Resources \u203a Shared Documents', route: 'team-engineering-shared' },
    // team spaces
    { title: 'Executive Team', meta: 'Team Spaces', route: 'team-executive' },
    { title: 'Product Team', meta: 'Team Spaces', route: 'team-product' },
    { title: 'Engineering Team', meta: 'Team Spaces', route: 'team-engineering' },
    { title: 'Executive Team Meeting Notes', meta: 'Team Spaces \u203a Executive Team', route: 'team-executive-notes' },
    { title: 'Product Team Meeting Notes', meta: 'Team Spaces \u203a Product Team', route: 'team-product-notes' },
    { title: 'Engineering Team Meeting Notes', meta: 'Team Spaces \u203a Engineering Team', route: 'team-engineering-notes' },
    { title: 'All-Hands Meeting Notes', meta: 'Team Spaces \u203a Executive Team', route: 'team-executive-notes-allhands' },
    { title: 'Budget & Headcount Planning', meta: 'Team Spaces \u203a Executive Team', route: 'team-executive-notes-budget' },
    { title: 'Quarterly Planning / OKR Review', meta: 'Team Spaces \u203a Executive Team', route: 'team-executive-notes-okr' },
    { title: 'Weekly Exec Sync', meta: 'Team Spaces \u203a Executive Team', route: 'team-executive-notes-execsync' },
    { title: 'Product Team Sync Notes', meta: 'Team Spaces \u203a Product Team', route: 'team-product-notes-sync' },
    { title: 'Engineering Standup / Sprint Planning & Retro Notes', meta: 'Team Spaces \u203a Engineering Team', route: 'team-engineering-notes-standup' },
  ];
  SEARCH_INDEX.push(...EXTRA_SEARCH_ITEMS);
  RECURRING_1ON1_PAIRS.forEach(([label, slug]) => {
    SEARCH_INDEX.push({ title: escapeHtml(label), keywords: label.toLowerCase(), meta: 'Meetings › One-on-One Minutes › Recurring 1:1 Notes', route: 'meetings-1on1-recurring-' + slug });
  });

