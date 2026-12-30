  // ---------- SharePoint documents shown inside the site ----------
  // Word/Excel/PowerPoint/PDF share links from the lists above open on an
  // in-site viewer page (#doc-<key>) using SharePoint's embedded view, instead
  // of a new tab. Folder links still open SharePoint, since folders can't be embedded.
  const SHAREPOINT_DOC_KINDS = { w: 'Word', x: 'Excel', p: 'PowerPoint', b: 'PDF' };
  const DOC_PREFIX = 'doc-';
  const SHAREPOINT_DOCS = {}; // key -> { title, href, section, kind }
  const SHAREPOINT_KEY_BY_HREF = {};
  function sharePointKind(href) {
    const m = /^https:\/\/[\w-]+\.sharepoint\.com\/:(\w):\//.exec(href || '');
    if (m) return SHAREPOINT_DOC_KINDS[m[1]] || null;
    if (/^https:\/\/[\w-]+\.sharepoint\.com\/.*\.(docx?|xlsx?|pptx?|pdf)(\?|$)/i.test(href || '')) {
      const ext = /\.(\w+)(\?|$)/.exec(href.split('?')[0] + '?')[1].toLowerCase();
      return { doc: 'Word', docx: 'Word', xls: 'Excel', xlsx: 'Excel', ppt: 'PowerPoint', pptx: 'PowerPoint', pdf: 'PDF' }[ext];
    }
    return null;
  }
  function shortKey(text) {
    let h = 5381;
    for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  [
    [MEETINGS_TEAM_WEEKLY, 'meetings-team-weekly'],
    [RESOURCE_INVESTOR_DOCS, 'resources-investor'],
    [RESOURCE_INVESTOR_DECKS, 'resources-investor'],
    [TEAM_PRODUCT_SHARED, 'team-product-shared'],
    [TEAM_ENGINEERING_SHARED, 'team-engineering-shared'],
    [PROJECTS_DOCUMENTATION_ADRS, 'projects-documentation-adrs'],
    [PROJECTS_DOCUMENTATION_STAKEHOLDER, 'projects-documentation-raci'],
    [PROJECTS_DOCUMENTATION_TECHDESIGN, 'projects-documentation-techdesign'],
    [PROJECTS_COMPLETED_MARKET_RESEARCH, 'projects-completed-lessons'],
    [PROJECTS_COMPLETED_ARCHIVE, 'projects-completed-archive'],
  ].forEach(([list, section]) => list.forEach((item) => {
    const kind = sharePointKind(item.href);
    if (!kind) return;
    const key = shortKey(item.href);
    SHAREPOINT_DOCS[key] = { title: item.title, href: item.href, section, kind };
    SHAREPOINT_KEY_BY_HREF[item.href] = key;
  }));

  // Recurring 1:1 pairs — [display label (plain text), route slug]
  const RECURRING_1ON1_PAIRS = [
    ['Bionka<>Anj', 'bionka-anj'],
    ['Bionka<>Dixon', 'bionka-dixon'],
    ['Bionka<>Jagun', 'bionka-jagun'],
    ['Dixon<>Puja', 'dixon-puja'],
    ['Dixon<>Sebastian', 'dixon-sebastian'],
    ['Jagun<>John', 'jagun-john'],
    ['Jagun<>Alvin', 'jagun-alvin'],
  ];

  const ICON_DEFAULT = 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6';
  const ICON_USERS = 'M16 3.13a4 4 0 0 1 0 7.75 M13 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M22.5 21v-2a4 4 0 0 0-3-3.87 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8';
  const ICON_CALENDAR = 'M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z';
  const ICON_FOLDER_OPEN = 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3z M3 8v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9';
  const ICON_UPLOAD = 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12';
  const ICON_PLUS = 'M12 5v14 M5 12h14';
  const ICON_LINK = 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71';
  const ICONS = {
    'Active Projects': 'M22 12h-4l-3 9L9 3l-3 9H2',
    'Completed Projects': 'M21.801 10A10 10 0 1 1 17 3.335 M9 11l3 3L22 4',
    'Templates': 'M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01',
    'Documentation': ICON_DEFAULT + ' M16 13H8 M16 17H8 M10 9H8',
    'Team Meetings': ICON_USERS,
    'One-on-One Minutes': 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    'Forms': 'M9 12h6 M9 16h6 M9 8h1 M8 4h8a1 1 0 0 1 1 1v1H7V5a1 1 0 0 1 1-1z M6 4h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
    'Brand Assets': 'M3 3h18v18H3z M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z M21 15l-5-5L5 21',
    'Shared Documents': 'M10 13a5 5 0 0 0 7.54.54l1.72-1.72a5 5 0 0 0-7.07-7.07l-.94.94 M14 11a5 5 0 0 0-7.54-.54L4.74 12.18a5 5 0 0 0 7.07 7.07l.94-.94',
    'Investor Relations': 'M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6',
    'Executive Team': 'M20 7h-3V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M8 7V5h8v2',
    'Product Team': 'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.27 6.96 12 12l8.73-5.04 M12 22.08V12',
    'Engineering Team': 'm18 16 4-4-4-4 M6 8l-4 4 4 4 M14.5 4l-5 16',
    'Project Archive': 'M21 8v13H3V8 M1 3h22v5H1z M10 12h4',
    'Retrospectives / Post-Mortems': 'M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5',
    'Market Research': 'M9 18h6 M10 22h4 M15.09 14c.18-.98.65-1.74 1.41-2.5A6 6 0 1 0 6.6 12.5c.79.76 1.23 1.53 1.41 2.5',
    'Case Studies': 'M3 3v18h18 M18 17V9 M13 17V5 M8 17v-3',
    'Architecture Decision Records (ADRs)': 'M6 3v12 M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 9a9 9 0 0 1-9 9',
    'Technical Design Docs': ICON_DEFAULT + ' M16 13H8 M16 17H8 M10 9H8',
    "Stakeholder's Records": ICON_USERS,
    'Requirements Docs & Acceptance Criteria': 'M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
    'Cross-Team (Product × Engineering) Sync Notes': ICON_USERS,
    'Weekly Team Meeting Notes': ICON_CALENDAR,
    'Meeting Notes': ICON_CALENDAR,
    'Shared Resources': ICON_FOLDER_OPEN,
    'Executive Team Shared Resources': ICON_FOLDER_OPEN,
    'Product Team Shared Resources': ICON_FOLDER_OPEN,
    'Engineering Team Shared Resources': ICON_FOLDER_OPEN,
    'All-Hands Meeting Notes': ICON_USERS,
    'Budget & Headcount Planning': 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
    'Quarterly Planning / OKR Review': 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    'Weekly Exec Sync': ICON_CALENDAR,
    'Product Team Sync Notes': ICON_USERS,
    'Engineering Standup / Sprint Planning & Retro Notes': 'm18 16 4-4-4-4 M6 8l-4 4 4 4 M14.5 4l-5 16',
    'SOPs': 'M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
    'Process Documentation': ICON_DEFAULT + ' M16 13H8 M16 17H8 M10 9H8',
    'Policies': 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    'Best Practices': 'M9 18h6 M10 22h4 M15.09 14c.18-.98.65-1.74 1.41-2.5A6 6 0 1 0 6.6 12.5c.79.76 1.23 1.53 1.41 2.5',
    'FAQs': 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 2-3 4 M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 17h.01',
  };

  const TITLES = {
    home: 'Home', kb: 'Knowledge Base', 'kb-sops': 'SOPs', 'kb-sop-detail': 'Offboarding SOP',
    'kb-policies': 'Policies', 'kb-policy-detail': 'Code of Conduct', 'kb-faqs': 'FAQs',
    'kb-faq-detail': 'New Hire FAQ', 'kb-process-docs': 'Process Documentation', 'kb-best-practices': 'Best Practices',
    'kb-sop-hiring': 'Hiring & Recruitment SOP', 'kb-sop-itaccess': 'IT/System Access Request SOP',
    'kb-sop-onboarding': 'New Hire Onboarding SOP', 'kb-sop-perfreview': 'Performance Review & Feedback Cycle SOP',
    'kb-sop-pto': 'PTO / Leave Request SOP',
    'kb-policy-handbook': 'Employee Handbook', 'kb-policy-eeo': 'Equal Opportunity / Anti-Harassment Policy',
    'kb-policy-remotework': 'Remote Work / WFH Policy', 'kb-policy-nda': 'Confidentiality & NDA Policy',
    'kb-policy-acceptableuse': 'Acceptable Use Policy', 'kb-faq-itequipment': 'IT & Equipment FAQ',
    'kb-bp-docwriting': 'Internal Documentation Writing Guidelines', 'kb-bp-meetingetiquette': 'Meeting Etiquette',
    'kb-bp-slackemail': 'Slack / Email Communication Norms',
    projects: 'Projects', 'projects-active': 'Active Projects',
    'project-detail': 'Example Project: Repository Site Rollout', meetings: 'Meetings',
    resources: 'Resources', 'team-spaces': 'Team Spaces', tasks: 'Tasks',
    'projects-completed': 'Completed Projects', 'projects-templates': 'Project Templates', 'projects-documentation': 'Documentation',
    'meetings-team': 'Team Meetings', 'meetings-1on1': 'One-on-One Minutes',
    'resources-templates': 'Templates', 'resources-forms': 'Forms', 'resources-shared': 'Shared Documents',
    'resources-investor': 'Investor Relations',
    'team-executive': 'Executive Team', 'team-product': 'Product Team', 'team-engineering': 'Engineering Team',
    'team-executive-notes': 'Executive Team Meeting Notes', 'team-product-notes': 'Product Team Meeting Notes', 'team-engineering-notes': 'Engineering Team Meeting Notes',
    'team-product-shared': 'Product Team Shared Resources',
    'projects-completed-lessons': 'Market Research',
    'projects-documentation-adrs': 'Architecture Decision Records (ADRs)',
    'projects-documentation-raci': "Stakeholder's Records",
    'meetings-1on1-recurring': 'Recurring 1:1 Notes',
    'meetings-team-weekly': 'Weekly Team Meeting Notes',
    'projects-completed-archive': 'Project Archive',
    'projects-documentation-techdesign': 'Technical Design Docs',
    'team-engineering-shared': 'Engineering Team Shared Resources',
  };

