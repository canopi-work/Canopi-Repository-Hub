  // ---------- home ----------
  function greetingFor(date) {
    const hour = date.getHours();
    return hour < 12 ? 'Good morning.' : hour < 18 ? 'Good afternoon.' : 'Good evening.';
  }

  function recentlyViewedList() {
    try { return JSON.parse(localStorage.getItem('canopi_recently_viewed') || '[]'); }
    catch (e) { return []; }
  }
  function recordRecentlyViewed(route) {
    if (route === 'home' || !TITLES[route]) return;
    const title = TITLES[route];
    const items = [{ title, route }, ...recentlyViewedList().filter((i) => i.route !== route)].slice(0, 6);
    try { localStorage.setItem('canopi_recently_viewed', JSON.stringify(items)); } catch (e) {}
  }

  function timeAgo(iso) {
    const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return mins + ' min ago';
    const hours = Math.floor(mins / 60);
    if (hours < 24) return hours + (hours === 1 ? ' hour ago' : ' hours ago');
    const days = Math.floor(hours / 24);
    if (days === 1) return 'Yesterday';
    if (days < 7) return days + ' days ago';
    return formatDate(iso);
  }

  // The five newest files and links anyone has added, newest first.
  function recentUpdatesHTML() {
    if (!UPLOADS.length) {
      return '<div class="panel"><div class="panel-empty">Nothing added yet. New files and links will show up here as soon as someone adds them.</div></div>';
    }
    return UPLOADS.slice(0, 5).map((d, i) => {
      const who = uploaderName(d);
      return '<a href="#' + VIEW_PREFIX + d.id + '" class="update-row' + (i === 0 ? ' featured' : '') + '">' +
        '<span class="update-avatar" title="' + escapeHtml(d.uploader_email || who) + '">' + escapeHtml(who[0].toUpperCase()) + '</span>' +
        '<span class="update-title">' + escapeHtml(d.title) +
          '<span class="update-sub">' + escapeHtml(who) + ' added to ' + escapeHtml(TITLES[d.section] || d.section) + '</span></span>' +
        '<span class="update-meta" title="' + escapeHtml(new Date(d.created_at).toLocaleString()) + '">' + timeAgo(d.created_at) + '</span></a>';
    }).join('');
  }

  // Pull the latest list so additions from other members appear without a reload.
  async function refreshRecentUpdates() {
    if (!document.getElementById('recent-updates')) return;
    await loadUploads();
    const el = document.getElementById('recent-updates');
    if (el) el.innerHTML = recentUpdatesHTML();
  }
  setInterval(() => { if (!document.hidden) refreshRecentUpdates(); }, 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshRecentUpdates(); });

  function homeHTML() {

    const viewed = recentlyViewedList();
    const viewedHTML = viewed.length
      ? viewed.map((v) => '<a href="#' + v.route + '" class="viewed-row">' + v.title + '</a>').join('')
      : '<div class="panel-empty">Nothing viewed yet</div>';

    return `
      <p style="font-family:var(--font-heading);font-size:26px;font-weight:600;margin:0 0 var(--space-6)">${greetingFor(new Date())}</p>
      <div class="search-wrap">
        <span class="search-icon">${icon('M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3', 16)}</span>
        <input type="text" id="search-input" class="search-input" placeholder="Search SOPs, projects, meeting notes, resources...">
        <div id="search-results"></div>
      </div>
      <p class="eyebrow">Quick access</p>
      <div class="quick-grid">
        <a href="#kb" class="quick-tile quick-tile-kb">${icon('M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z', 26)}Knowledge Base</a>
        <a href="#projects" class="quick-tile quick-tile-projects">${icon('M2 7h20v14H2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16', 26)}Projects</a>
        <a href="#meetings" class="quick-tile quick-tile-meetings">${icon('M3 4h18v18H3z M16 2v4M8 2v4M3 10h18', 24)}Meeting Notes</a>
        <a href="#team-spaces" class="quick-tile quick-tile-teamspaces">${icon(ICON_USERS, 24)}Team Spaces</a>
        <a href="#resources" class="quick-tile quick-tile-resources">${icon('M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z', 24)}Resources</a>
      </div>
      <div class="two-col">
        <div>
          <p class="eyebrow">Recent updates</p>
          <div class="update-list" id="recent-updates">${recentUpdatesHTML()}</div>
          <p class="eyebrow">Company announcements</p>
          <div class="panel"><div class="panel-empty">Add an announcement here</div></div>
        </div>
        <div>
          <p class="eyebrow">Recently viewed</p>
          <div class="panel">${viewedHTML}</div>
        </div>
      </div>
    `;
  }

  // ---------- router ----------
  const contentEl = document.getElementById('content');
  const navEl = document.getElementById('sidebar-nav');

  navEl.innerHTML = NAV.map((n) =>
    '<a href="#' + n.key + '" data-nav-key="' + n.key + '"><span class="dot"></span>' + n.label + '</a>'
  ).join('');

  function currentRoute() {
    const r = (location.hash || '#home').slice(1);
    return TITLES[r] !== undefined || r === 'home' || r.indexOf(VIEW_PREFIX) === 0 || SHAREPOINT_DOCS[r.slice(DOC_PREFIX.length)] && r.indexOf(DOC_PREFIX) === 0 ? r : 'home';
  }

  function setActiveNav(route) {
    if (route.indexOf(VIEW_PREFIX) === 0) {
      const d = findUpload(route.slice(VIEW_PREFIX.length));
      route = d ? d.section : 'home';
    } else if (route.indexOf(DOC_PREFIX) === 0) {
      route = SHAREPOINT_DOCS[route.slice(DOC_PREFIX.length)].section;
    }
    navEl.querySelectorAll('a').forEach((a) => {
      const key = a.getAttribute('data-nav-key');
      const active = key === 'home' ? route === 'home' : (route === key || route.indexOf(key + '-') === 0);
      a.classList.toggle('active', active);
    });
  }

  function render() {
    const route = currentRoute();
    let html;
    const spDoc = route.indexOf(DOC_PREFIX) === 0 ? SHAREPOINT_DOCS[route.slice(DOC_PREFIX.length)] : null;
    const spCopy = spDoc && uploadedCopyOf(spDoc);
    const viewId = route.indexOf(VIEW_PREFIX) === 0 ? route.slice(VIEW_PREFIX.length) : spCopy ? spCopy.id : null;
    if (viewId) html = viewerHTML(viewId);
    else if (spDoc) html = sharePointViewerHTML(spDoc);
    else if (route === 'home') html = homeHTML();
    else if (route === 'tasks') html = tasksPageHTML();
    else if (SECTION_INDEXES[route]) html = SECTION_INDEXES[route]();
    else if (DOC_LISTS[route]) html = DOC_LISTS[route]() + (UPLOAD_ROUTES.indexOf(route) !== -1 && !LOGBOOK_ROUTES[route] ? uploadsSectionHTML(route) : '');
    else if (UPLOAD_ONLY_PAGES[route]) html = UPLOAD_ONLY_PAGES[route]();
    else if (DETAIL_PAGES[route]) html = DETAIL_PAGES[route];
    else html = homeHTML();

    contentEl.innerHTML = html;
    const viewed = viewId && findUpload(viewId);
    document.title = route === 'home' ? 'Canopi Repository' : (viewed ? viewed.title : spDoc ? spDoc.title : TITLES[route] || 'Canopi Repository') + ' \u2014 Canopi Repository';
    setActiveNav(route);
    window.scrollTo(0, 0);
    recordRecentlyViewed(route);
    wireSearch();
    if (viewId) fillFilePreview(viewId);
    if (route === 'home') refreshRecentUpdates();
    if (route === 'tasks') refreshTasks();
  }

  function searchResultHTML(item) {
    if (item.external && SHAREPOINT_KEY_BY_HREF[item.href]) {
      item = Object.assign({}, item, { route: DOC_PREFIX + SHAREPOINT_KEY_BY_HREF[item.href], external: false });
    }
    const meta = (item.meta || '') + (item.comingSoon ? ' — Coming soon' : item.download ? ' — download' : item.external ? ' — opens SharePoint' : '');
    const inner = '<span class="search-result-title">' + item.title + '</span>' +
      (meta ? '<span class="search-result-meta">' + meta + '</span>' : '');
    if (item.comingSoon) return '<span class="search-result-row search-result-disabled">' + inner + '</span>';
    if (item.route) return '<a href="#' + item.route + '" class="search-result-row">' + inner + '</a>';
    if (item.download) return '<a href="' + item.href + '" download class="search-result-row">' + inner + '</a>';
    return '<a href="' + item.href + '" target="_blank" rel="noopener" class="search-result-row">' + inner + '</a>';
  }

  function wireSearch() {
    const input = document.getElementById('search-input');
    if (!input) return;
    const resultsEl = document.getElementById('search-results');
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { resultsEl.innerHTML = ''; return; }
      const uploaded = UPLOADS.map((d) => ({ title: escapeHtml(d.title), meta: sectionPath(d.section) + ' \u203a ' + itemType(d), route: VIEW_PREFIX + d.id }));
      const builtIn = SEARCH_INDEX.filter((i) => !builtinHidden(i)).map((i) => Object.assign({}, i, { title: builtinTitleHTML(i) }));
      const matches = builtIn.concat(uploaded).filter((i) => (i.title + ' ' + (i.keywords || '') + ' ' + (i.meta || '')).toLowerCase().indexOf(q) !== -1).slice(0, 20);
      if (!matches.length) {
        resultsEl.innerHTML = '<div class="search-results"><div class="search-empty">No matches</div></div>';
        return;
      }
      resultsEl.innerHTML = '<div class="search-results">' + matches.map(searchResultHTML).join('') + '</div>';
    });
  }

  contentEl.innerHTML = '<p class="section-lead">Loading&hellip;</p>';
  window.CanopiAuth.onReady(async (session) => {
    CURRENT_USER = session.user;
    renderAccount();
    await Promise.all([loadUploads(), loadIsAdmin(), loadOverrides()]);
    subscribeToTasks();
    window.addEventListener('hashchange', render);
    render();
  });
})();
