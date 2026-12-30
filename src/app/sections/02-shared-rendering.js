  // ---------- helpers ----------
  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function icon(d, size) {
    size = size || 20;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  }
  function withIcon(c) { return Object.assign({}, c, { icon: ICONS[c.label] || ICON_DEFAULT }); }
  function crumb(items) {
    return '<div class="breadcrumb">' + items.map((it, idx) => {
      const piece = it.route ? '<a href="#' + it.route + '">' + it.label + '</a>' : '<span>' + it.label + '</span>';
      return piece + (idx < items.length - 1 ? ' &raquo; ' : '');
    }).join('') + '</div>';
  }
  function sectionCardHTML(c) {
    const iconHTML = icon(c.icon || ICON_DEFAULT);
    if (c.external) {
      return '<a href="' + c.href + '" target="_blank" rel="noopener" class="section-card">' + iconHTML + c.label +
        '<span class="section-card-external">SharePoint &#8599;</span></a>';
    }
    return '<a href="#' + c.route + '" class="section-card">' + iconHTML + c.label + '</a>';
  }
  function sectionIndexHTML(crumbItems, title, lead, cards) {
    return crumb(crumbItems) + '<h1>' + title + '</h1>' +
      '<p class="section-lead">' + lead + '</p>' +
      '<div class="section-cards">' + cards.map(sectionCardHTML).join('') + '</div>';
  }
  function docRowHTML(d) {
    if (builtinHidden(d)) return '';
    const shown = Object.assign({}, d, { title: builtinTitleHTML(d) });
    return docRowInnerHTML(shown, builtinAdminHTML(d));
  }
  function docRowInnerHTML(d, adminHTML) {
    let link;
    if (d.route) link = '<a href="#' + d.route + '"><span>' + d.title + '</span></a>';
    else if (d.hrefExternal && SHAREPOINT_KEY_BY_HREF[d.href]) {
      const key = SHAREPOINT_KEY_BY_HREF[d.href];
      const copy = uploadedCopyOf(SHAREPOINT_DOCS[key]);
      link = '<a href="#' + (copy ? VIEW_PREFIX + copy.id : DOC_PREFIX + key) + '"><span>' + d.title + '</span></a>';
    }
    else if (d.hrefExternal) link = '<a href="' + d.href + '" target="_blank" rel="noopener"><span>' + d.title + '</span></a>';
    else if (d.hrefDownload) link = '<a href="' + d.href + '" download><span>' + d.title + '</span></a>';
    else link = '<span class="plain">' + d.title + '</span>';
    const tag = d.tag ? '<span class="tag ' + d.tagClass + '">' + d.tag + '</span>' : '';
    return '<div class="doclist-row">' + link + (adminHTML ? '<span class="upload-meta">' + tag + adminHTML + '</span>' : tag) + '</div>';
  }
  function docListHTML(crumbItems, title, lead, rows) {
    return crumb(crumbItems) + '<h1>' + title + '</h1>' +
      '<p class="section-lead">' + lead + '</p>' +
      '<div class="doclist">' + rows.map(docRowHTML).join('') + '</div>';
  }
  function docListSectionHTML(heading, rows) {
    return '<h2>' + heading + '</h2><div class="doclist">' + rows.map(docRowHTML).join('') + '</div>';
  }

  // 1:1 pair pages keep the intake form: uploads are visible to every member,
  // and those notes must stay private to the two people involved.
  const CONTRIBUTE_FORM_URL = 'https://forms.cloud.microsoft/r/8cPduYGSqV';
  function uploadButtonHTML(route, label) {
    return '<button type="button" class="btn btn-primary" data-upload="' + (route || '') + '">' + icon(ICON_UPLOAD, 16) + (label || 'Add a file or link') + '</button>';
  }
  function emptyStateHTML(crumbItems, title, uploadRoute) {
    const body = uploadRoute
      ? 'Nothing has been added here yet. Upload a document or add a link (Loom, YouTube, Notion, Google Docs&hellip;) and it&rsquo;ll show up here for the whole team.'
      : 'Nothing has been added here yet. If you have a document for this section, contribute it and it&rsquo;ll get added.';
    const action = uploadRoute
      ? uploadButtonHTML(uploadRoute)
      : '<a href="' + CONTRIBUTE_FORM_URL + '" target="_blank" rel="noopener" class="btn btn-primary">Contribute</a>';
    return crumb(crumbItems) + '<h1>' + title + '</h1>' +
      '<div class="empty-state">' +
        '<span class="empty-state-icon">' + icon(ICON_FOLDER_OPEN, 30) + '</span>' +
        '<p class="empty-state-title">No available data</p>' +
        '<p class="empty-state-body">' + body + '</p>' +
        action +
      '</div>';
  }

