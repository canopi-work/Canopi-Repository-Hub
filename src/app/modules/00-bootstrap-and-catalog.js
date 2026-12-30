// Canopi Repository — client-side app. Hash-based routing so every screen
// has a real, shareable, refresh-safe URL on GitHub Pages.
(() => {
  'use strict';

  // auth.js holds the page until someone signs in; without it there is nothing to show.
  if (!window.CanopiAuth) return;
  const db = window.CanopiAuth.client;

  const NAV = [
    { key: 'home', label: 'Home' },
    { key: 'kb', label: 'Knowledge Base' },
    { key: 'projects', label: 'Projects' },
    { key: 'meetings', label: 'Meetings' },
    { key: 'resources', label: 'Resources' },
    { key: 'team-spaces', label: 'Team Spaces' },
    { key: 'tasks', label: 'Tasks' },
  ];

  const SOPS = [
    { title: 'Customer Escalation Handling SOP', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'Expense Reimbursement SOP', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'Hiring & Recruitment SOP', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-sop-hiring' },
    { title: 'Incident Response / Production Escalation SOP', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'IT/System Access Request SOP', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-sop-itaccess' },
    { title: 'New Hire Onboarding & Equipment Setup SOP', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-sop-onboarding' },
    { title: 'Offboarding SOP', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-sop-detail' },
    { title: 'Performance Review & Feedback Cycle SOP', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-sop-perfreview' },
    { title: 'PTO / Leave Request SOP', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-sop-pto' },
    { title: 'Vendor Onboarding & Contract Approval SOP', tag: 'Coming Soon', tagClass: 'tag-outline' },
  ];

  const POLICIES = [
    { title: 'Employee Handbook', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-policy-handbook' },
    { title: 'Code of Conduct', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-policy-detail' },
    { title: 'Equal Opportunity / Anti-Harassment Policy', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-policy-eeo' },
    { title: 'Remote Work / WFH Policy', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-policy-remotework' },
    { title: 'Confidentiality & NDA Policy', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-policy-nda' },
    { title: 'Acceptable Use Policy', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-policy-acceptableuse' },
    { title: 'Compensation & Benefits Overview', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'Data Privacy & Security Policy', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'Expense Reimbursement Policy', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'PTO & Holiday Policy', tag: 'Coming Soon', tagClass: 'tag-outline' },
  ];

  const FAQS = [
    { title: 'New Hire FAQ', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-faq-detail' },
    { title: 'IT & Equipment FAQ', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-faq-itequipment' },
  ];

  const PROCESS_DOCS = [
    'Bug Triage & Prioritization Process', 'Code Review Process and Approval Requirements',
    'Customer Feedback Intake and Routing Process', 'Design Review & Handoff Process',
    'Engineering Release/Deployment Process', 'Product Development Lifecycle',
    'QA / Testing Process Before Release', 'Sprint Planning & Sprint Review Process',
  ].map((title) => ({ title, tag: 'Coming Soon', tagClass: 'tag-outline' }));

  const BEST_PRACTICES = [
    { title: 'Design System Usage Guidelines', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'Engineering Coding Standards & Style Guide', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'Git Branching, Commit Message, and PR Conventions', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'Internal Documentation Writing Guidelines', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-bp-docwriting' },
    { title: 'Meeting Etiquette (Agendas, Note-Taking, Follow-Ups)', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-bp-meetingetiquette' },
    { title: 'Slack / Email Communication Norms', tag: 'Published v1', tagClass: 'tag-accent', route: 'kb-bp-slackemail' },
    { title: 'Writing Effective PRDs / Product Specs', tag: 'Coming Soon', tagClass: 'tag-outline' },
  ];

  const PROJECT_TEMPLATES = [
    { title: 'PRD (Product Requirements Doc) Template', file: 'PRD_Template.docx' },
    { title: 'Project Brief / Charter Template', file: 'Project_Brief_Charter_Template.docx' },
    { title: 'Retrospective Template', file: 'Retrospective_Template.docx' },
    { title: 'Risk Register Template', file: 'Risk_Register_Template.docx' },
    { title: 'Status Report Template', file: 'Status_Report_Template.docx' },
  ].map((t) => ({ title: t.title, tag: 'Published v1', tagClass: 'tag-accent', href: 'public/files/' + t.file }));

  const RESOURCE_TEMPLATES = [
    { title: 'Email templates (candidate outreach, client comms, etc.)', file: 'Email_Templates.docx' },
    { title: 'Standard Minutes Template', file: 'Standard_Minutes_Template.docx' },
    { title: 'Presentation / deck template', file: 'Canopi_Presentation_Template.pptx' },
    { title: 'Proposal template', file: 'Proposal_Template.docx' },
    { title: 'SOP / process doc template', file: 'SOP_Process_Doc_Template.docx' },
    { title: 'PPT Template (Standard)', file: 'PPT_Template_Standard.pptx' },
  ].map((t) => ({ title: t.title, tag: 'Published v1', tagClass: 'tag-accent', href: 'public/files/' + t.file }));

  const RESOURCE_FORMS = [
    { title: 'Equipment request form', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://forms.cloud.microsoft/r/F1nUn2DV3J' },
    { title: 'Exit interview form', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=JY8Tk0GgQkyr868YPlhikF4zfl_hpStNsG8_heHGk7ZUOFRUVEc2V09LUEE2MUZGNFAzTDJZRzNWQyQlQCN0PWcu' },
    { title: 'Expense reimbursement form', tag: 'Coming Soon', tagClass: 'tag-outline' },
    { title: 'IT support ticket form', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=JY8Tk0GgQkyr868YPlhikF4zfl_hpStNsG8_heHGk7ZUNTBIS0I3RFVWWlVLQVdBSUZBQkJGSkJJUCQlQCN0PWcu' },
    { title: 'New hire directory form', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=JY8Tk0GgQkyr868YPlhikF4zfl_hpStNsG8_heHGk7ZUMkJNU0lOM0Y1VzZEQ1ZYWVdNRFE5TERDOCQlQCN0PWcu' },
    { title: 'PTO request form', tag: 'Coming Soon', tagClass: 'tag-outline' },
  ];

  const RESOURCE_INVESTOR_DOCS = [
    { title: 'Investor Question Bank', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/angela_canopi_work/IQAtylX5sBjiTJeXmHdzV5UaAbWP78omt8hgQf8bOlpW4W4?e=IbeVfA' },
    { title: 'Investor Roadmap Q3 2026', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/angela_canopi_work/IQCIrfwE0BQ7RIP4r20hoIOCAWOHMyNYTGiB5x5FcwMa6v8?e=hlYLen' },
    { title: 'Diligence Package', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/angela_canopi_work/IQCxGCsPmMfcQY1tyRHDhPrZAQgHJiWZRvZF0FFGMvZlaFw?e=mbXSUk' },
  ];
  const RESOURCE_INVESTOR_DECKS = [
    { title: '2026 Q2 Pitch Deck', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:p:/g/personal/angela_canopi_work/IQCc4vjhNSQhQ6lilq7PVdOJAVq9R8eFFPnzaROLRJOxGJM?e=KViBj0' },
  ];

  const TEAM_PRODUCT_SHARED = [
    { title: 'Canopi Roadmap Q3 V1', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/dixon_canopi_work/IQDn7t6ygqU9QYhvoBi8MsIbAf_ymwzGpX6DN7luR7-IUwk?e=KC5XGx' },
    { title: 'Canopi Roadmap Q3 V2', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/dixon_canopi_work/IQDwkMJPmZf2Tav1dEXnwygfAZ2fcqGQUcF_HYYi0nNUAW4?e=Raj7c0' },
    { title: 'Canopi Roadmap Q3 V3', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/angela_canopi_work/IQDG2myTs8OHQaqZkTgEYpKDAUZNWtLI3afXJE_z5BP1XXo?e=jTVaju' },
  ];

  const PROJECTS_DOCUMENTATION_ADRS = [
    { title: 'ABi Blueprint V2', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/dixon_canopi_work/IQCc79PHA08sSa0f21nMqyQvARuioOakp--8T6dPJ4vZX50?e=FjTtaP' },
  ];
  const PROJECTS_DOCUMENTATION_STAKEHOLDER = [
    { title: 'ABi SaaS Model', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:x:/g/personal/dixon_canopi_work/IQDPZ4-NrlqLTZaLX3fN-XAbAaIcBJMuTmre9R8yEPaCdTk?e=XG1WsG' },
    { title: '2025 18-Month Consolidated Budget Report', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/angela_canopi_work/IQBMJtIawrfPWVjucXylT8d9AZ468eI6a6mGjnvWDPDzchA?e=QovZGt' },
    { title: '2025 Business and Pricing Model', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/angela_canopi_work/IQAQXOtkXHAbWteHzvTmtZoMAdHSBO-a0Ctef26d77gYPlQ?e=P0qTk4' },
  ];
  const PROJECTS_DOCUMENTATION_TECHDESIGN = [
    { title: 'Data Room Requirements Research', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/angela_canopi_work/IQDxnKiddcNBVr_Y2EXbL2GAAUL5WDYW4C1ZUuWi79DKcN0?e=bWZJEg' },
  ];
  const TEAM_ENGINEERING_SHARED = [
    { title: 'Credential File References', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:f:/g/personal/angela_canopi_work/IgD5CmEP_GVdRrzjBN3Y-YuHAdEt5u5iyHiVZqjxOAtBwFs?e=D3Vhzs' },
    { title: 'Canopi Roadmap Q3 V3', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/g/personal/angela_canopi_work/IQDG2myTs8OHQaqZkTgEYpKDAUZNWtLI3afXJE_z5BP1XXo?e=jTVaju' },
  ];
  const PROJECTS_COMPLETED_MARKET_RESEARCH = [
    { title: 'Market Validation Research', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:w:/r/personal/dixon_canopi_work/Documents/Dixon%20files%20to%20import/Canopi_Market_Validation_Research.docx?d=w8715d85a360748eeb5b1018850dbdd8c&csf=1&web=1&e=e8pGFS' },
  ];
  // Weekly minutes are uploaded through the site now; this holds only entries that live elsewhere.
  const MEETINGS_TEAM_WEEKLY = [];
  const PROJECTS_COMPLETED_ARCHIVE = [
    { title: 'Sales Deck 2025 Q4', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:p:/g/personal/angela_canopi_work/IQCKQX8fw_jIWyxUHQ8hV9UXAWgVurvgJ9SVtT7uZYgJS5A?e=Sen75U' },
    { title: 'Pitch Deck 2025 Q4 V1', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:p:/g/personal/angela_canopi_work/IQAQvAfx5-ztWIUQshIr7VNcAT91emyjVM6tyqnfN4N98Qo?e=IefG7a' },
    { title: 'Pitch Deck 2025 Q4 V2', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:p:/g/personal/angela_canopi_work/IQAz2Wip_-g2X_G9duS9O6hpATD_XASoAPd-aKFVe3bpAqo?e=z649d6' },
    { title: 'Pitch Deck 2026 Q2 V1', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:p:/g/personal/angela_canopi_work/IQALufnsL2qDXp9pXMZzeFj0AUUH8MtU3PnFdFstjChIofI?e=51JWbH' },
    { title: 'Pitch Deck 2026 Q2 V2', tag: 'Published v1', tagClass: 'tag-accent', href: 'https://canopi407-my.sharepoint.com/:p:/g/personal/angela_canopi_work/IQCRCy5Td0w7W8IJTJbInC1cAWGpmZ5I1J7C3U9_x9xkz3A?e=x7wo4p' },
  ];

