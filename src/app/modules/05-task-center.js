  // ---------- member uploads and links (Supabase) ----------
  // Files live in the private "documents" storage bucket; links (Loom, YouTube,
  // Notion, ...) are just a URL. Each one has a row in the documents table saying
  // which page (route) it belongs to, and opens in the viewer at #view-<id>.
  // Any doc-list page and any empty page accepts them, except the private 1:1 pages.
  const MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // matches the bucket limit in supabase/schema.sql
  const VIEW_PREFIX = 'view-';
  const UPLOAD_ROUTES = Object.keys(DOC_LISTS).concat(Object.keys(UPLOAD_ONLY_PAGES)).filter((r) => !isPrivateRoute(r));
  const SECTION_PREFIXES = { kb: 'Knowledge Base', projects: 'Projects', meetings: 'Meetings', resources: 'Resources', team: 'Team Spaces' };
  const SECTION_ROOTS = { 'Knowledge Base': 'kb', Projects: 'projects', Meetings: 'meetings', Resources: 'resources', 'Team Spaces': 'team-spaces' };
  let UPLOADS = [];
  let CURRENT_USER = null;
  let IS_ADMIN = false;

  // ---------- admin changes to built-in items ----------
  // Items written into this file (the "Published v1" rows) can't be edited from
  // the site, so an admin's renames and deletions are stored in the
  // builtin_overrides table and applied whenever a list is drawn. To bring a
  // deleted item back, delete its row from builtin_overrides in Supabase.
  let BUILTIN_OVERRIDES = {};
  function htmlToText(html) { const t = document.createElement('textarea'); t.innerHTML = html; return t.value; }
  function builtinKey(d) { return d.href || (d.route ? 'route:' + d.route : 'title:' + htmlToText(d.title)); }
  function builtinOverride(d) { return BUILTIN_OVERRIDES[builtinKey(d)]; }
  function builtinHidden(d) { const o = builtinOverride(d); return !!(o && o.hidden); }
  function builtinTitleHTML(d) { const o = builtinOverride(d); return o && o.title ? escapeHtml(o.title) : d.title; }
  function builtinAdminHTML(d) {
    if (!IS_ADMIN) return '';
    const key = escapeHtml(builtinKey(d));
    const o = builtinOverride(d);
    const title = escapeHtml(o && o.title ? o.title : htmlToText(d.title));
    return '<button type="button" class="link-button upload-rename" data-builtin-rename="' + key + '" data-builtin-title="' + title + '">Rename</button>' +
      '<button type="button" class="link-button upload-delete" data-builtin-delete="' + key + '" data-builtin-title="' + title + '">Delete</button>';
  }
  async function loadOverrides() {
    const { data, error } = await db.from('builtin_overrides').select('key, title, hidden');
    if (error) return; // table not created yet: show items as written
    BUILTIN_OVERRIDES = {};
    data.forEach((o) => { BUILTIN_OVERRIDES[o.key] = o; });
  }
  async function saveOverride(key, patch) {
    const { error } = await db.from('builtin_overrides').upsert(Object.assign({ key }, patch));
    if (error) return error;
    await loadOverrides();
    render();
    return null;
  }

  function sectionGroup(route) { return SECTION_PREFIXES[route.split('-')[0]] || 'Other'; }
  function sectionPath(route) { return sectionGroup(route) + ' › ' + (TITLES[route] || route); }
  function uploadsFor(route) { return UPLOADS.filter((d) => d.section === route); }
  function findUpload(id) { return UPLOADS.find((u) => u.id === id); }
  function canDelete(d) { return IS_ADMIN || (CURRENT_USER && d.uploaded_by === CURRENT_USER.id); }

  async function loadUploads() {
    const { data, error } = await db.from('documents').select('*').order('created_at', { ascending: false });
    if (error) { console.error('Could not load uploads', error); return; }
    UPLOADS = data;
  }
  async function loadIsAdmin() {
    const { data } = await db.rpc('is_admin');
    IS_ADMIN = data === true;
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function formatSize(bytes) {
    if (!bytes && bytes !== 0) return '';
    return bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + ' KB' : (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }
  // Display name from a work email: "angela@canopi.work" -> "Angela", "john.d@canopi.work" -> "John D."
  function personName(email) {
    if (!email) return '';
    return email.split('@')[0].split(/[._-]+/).filter(Boolean)
      .map((part) => part.length === 1 ? part.toUpperCase() + '.' : part[0].toUpperCase() + part.slice(1))
      .join(' ');
  }
  function uploaderName(d) { return personName(d.uploader_email) || 'a member'; }

  // ---------- what a link or file looks like in the viewer ----------
  function parseUrl(s) {
    try { const u = new URL(s); return /^https?:$/.test(u.protocol) ? u : null; } catch (e) { return null; }
  }
  // Known sites get an embeddable player/preview URL; anything else is opened in a new tab.
  function linkEmbed(urlString) {
    const u = parseUrl(urlString);
    if (!u) return null;
    const host = u.hostname.replace(/^www\./, '');
    const parts = u.pathname.split('/').filter(Boolean);
    let m;
    if (host === 'youtu.be' && parts[0]) return { provider: 'YouTube', type: 'Video', src: 'https://www.youtube-nocookie.com/embed/' + parts[0], video: true };
    if (/(^|\.)youtube\.com$/.test(host)) {
      const id = u.searchParams.get('v') || (['shorts', 'embed', 'live'].indexOf(parts[0]) !== -1 ? parts[1] : null);
      return id ? { provider: 'YouTube', type: 'Video', src: 'https://www.youtube-nocookie.com/embed/' + id, video: true } : { provider: 'YouTube', type: 'Link' };
    }
    if (/(^|\.)loom\.com$/.test(host)) {
      return (parts[0] === 'share' || parts[0] === 'embed') && parts[1]
        ? { provider: 'Loom', type: 'Video', src: 'https://www.loom.com/embed/' + parts[1], video: true }
        : { provider: 'Loom', type: 'Link' };
    }
    if (host === 'vimeo.com' && /^\d+$/.test(parts[0] || '')) {
      return { provider: 'Vimeo', type: 'Video', src: 'https://player.vimeo.com/video/' + parts[0] + (parts[1] ? '?h=' + encodeURIComponent(parts[1]) : ''), video: true };
    }
    if (host === 'docs.google.com' && (m = u.pathname.match(/^\/(document|presentation|spreadsheets)\/d\/([\w-]+)/))) {
      const names = { document: 'Google Doc', presentation: 'Google Slides', spreadsheets: 'Google Sheet' };
      return { provider: 'Google', type: names[m[1]], src: 'https://docs.google.com/' + m[1] + '/d/' + m[2] + '/preview' };
    }
    if (host === 'drive.google.com' && (m = u.pathname.match(/^\/file\/d\/([\w-]+)/))) {
      return { provider: 'Google Drive', type: 'File', src: 'https://drive.google.com/file/d/' + m[1] + '/preview' };
    }
    if (/(^|\.)notion\.(site|so)$/.test(host)) {
      return { provider: 'Notion', type: 'Notion', src: u.href, note: 'Only Notion pages that are published to the web (Share › Publish) show here. Otherwise use Open in Notion.' };
    }
    if (/(^|\.)figma\.com$/.test(host) && /^(file|design|proto|board)$/.test(parts[0] || '')) {
      return { provider: 'Figma', type: 'Figma', src: 'https://www.figma.com/embed?embed_host=canopi&url=' + encodeURIComponent(u.href) };
    }
    if (/\.pdf$/i.test(u.pathname)) return { provider: host, type: 'PDF', src: u.href };
    return { provider: host, type: 'Link' };
  }
  function fileKind(d) {
    const name = (d.file_name || '').toLowerCase();
    const mime = d.mime_type || '';
    if (mime === 'application/pdf' || /\.pdf$/.test(name)) return 'PDF';
    if (/^image\//.test(mime)) return 'Image';
    if (/^video\//.test(mime)) return 'Video';
    if (/^audio\//.test(mime)) return 'Audio';
    if (/\.(docx?|rtf)$/.test(name)) return 'Word';
    if (/\.(xlsx?|csv)$/.test(name)) return 'Excel';
    if (/\.(pptx?)$/.test(name)) return 'PowerPoint';
    return 'File';
  }
  function itemType(d) { return d.url ? (linkEmbed(d.url) || { type: 'Link' }).type : fileKind(d); }

  function uploadRowHTML(d) {
    return '<div class="doclist-row upload-row">' +
      '<a href="#' + VIEW_PREFIX + d.id + '"><span>' + escapeHtml(d.title) + '</span></a>' +
      '<span class="upload-meta"><span class="tag tag-outline">' + escapeHtml(itemType(d)) + '</span>' +
        escapeHtml(uploaderName(d)) +
        (d.size_bytes ? ' &middot; ' + formatSize(d.size_bytes) : '') +
        (canDelete(d) ? '<button type="button" class="link-button upload-rename" data-doc-rename="' + d.id + '">Rename</button>' +
          '<button type="button" class="link-button upload-delete" data-doc-delete="' + d.id + '">Delete</button>' : '') +
      '</span></div>';
  }
  // The date written in a title, as YYYY-MM-DD: "26-09-17 Weekly…" and "2026-09-17 Weekly…" both give 2026-09-17.
  function titleDate(title) {
    const m = /(?:^|\D)(\d{4}|\d{2})-(\d{1,2})-(\d{1,2})(?!\d)/.exec(title || '');
    if (!m) return '';
    const pad = (n) => (n.length < 2 ? '0' : '') + n;
    return (m[1].length === 2 ? '20' + m[1] : m[1]) + '-' + pad(m[2]) + '-' + pad(m[3]);
  }
  // Newest first by the date in the title; items without one go last, newest upload first.
  function byTitleDateDesc(a, b) {
    const da = titleDate(a.title), db_ = titleDate(b.title);
    if (da !== db_) return !da ? 1 : !db_ ? -1 : da < db_ ? 1 : -1;
    return String(b.created_at || '').localeCompare(String(a.created_at || ''));
  }

  // A dated log (e.g. weekly minutes): built-in entries and member uploads in one
  // list, newest date first.
  const LOGBOOK_ROUTES = { 'meetings-team-weekly': true };
  function logbookHTML(crumbItems, title, lead, route, builtIn) {
    const copies = copyIdsOfSharePointDocs();
    const rows = builtIn.map((d) => ({ title: d.title, html: docRowHTML(d) }))
      .concat(uploadsFor(route).filter((d) => !copies[d.id]).map((d) => ({ title: d.title, created_at: d.created_at, html: uploadRowHTML(d) })))
      .sort(byTitleDateDesc);
    return crumb(crumbItems) + '<h1>' + title + '</h1>' +
      '<p class="section-lead">' + lead + '</p>' +
      '<div class="doclist">' + rows.map((r) => r.html).join('') + '</div>' +
      '<div class="upload-actions">' + uploadButtonHTML(route) + '</div>';
  }

  function uploadsSectionHTML(route, standalone) {
    const copies = copyIdsOfSharePointDocs();
    const docs = uploadsFor(route).filter((d) => !copies[d.id]).sort(byTitleDateDesc);
    const list = docs.length
      ? '<div class="doclist">' + docs.map(uploadRowHTML).join('') + '</div>'
      : '<p class="section-lead">Nothing added here yet.</p>';
    return (standalone ? '' : '<h2>Added by the team</h2>') + list +
      '<div class="upload-actions">' + uploadButtonHTML(route) + '</div>';
  }

  // ---------- viewer page (#view-<id>) ----------
  function frameHTML(src, video) {
    return '<div class="viewer-frame' + (video ? ' viewer-video' : '') + '"><iframe src="' + escapeHtml(src) + '"' +
      ' allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media" allowfullscreen' +
      ' referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
  }
  function noPreviewHTML(text) {
    return '<div class="empty-state viewer-empty"><span class="empty-state-icon">' + icon(ICON_DEFAULT, 30) + '</span>' +
      '<p class="empty-state-body">' + text + '</p></div>';
  }

  function viewerHTML(id) {
    const d = findUpload(id);
    if (!d) {
      return crumb([{ label: 'Home', route: 'home' }, { label: 'Not found' }]) + '<h1>Not found</h1>' +
        '<p class="section-lead">This item doesn&rsquo;t exist anymore, or it was deleted.</p>';
    }
    const group = sectionGroup(d.section);
    const embed = d.url ? linkEmbed(d.url) : null;
    const actions = d.url
      ? '<a class="btn btn-primary" href="' + escapeHtml(d.url) + '" target="_blank" rel="noopener">Open in ' + escapeHtml(embed.provider) + ' &#8599;</a>'
      : '<button type="button" class="btn btn-primary" data-doc-download="' + d.id + '">Download</button>';
    return crumb([
      { label: 'Home', route: 'home' },
      { label: group, route: SECTION_ROOTS[group] },
      { label: escapeHtml(TITLES[d.section] || d.section), route: d.section },
      { label: escapeHtml(d.title) },
    ]) +
      '<h1>' + escapeHtml(d.title) + '</h1>' +
      '<p class="detail-meta"><span class="tag tag-outline">' + escapeHtml(itemType(d)) + '</span> Added by ' + escapeHtml(uploaderName(d)) + ' on ' + formatDate(d.created_at) +
        (d.size_bytes ? ' &middot; ' + formatSize(d.size_bytes) : '') + '</p>' +
      '<div class="viewer-actions">' + actions +
        (canDelete(d) ? '<button type="button" class="btn btn-secondary" data-doc-rename="' + d.id + '">Rename</button>' +
          '<button type="button" class="btn btn-secondary" data-doc-delete="' + d.id + '">Delete</button>' : '') +
      '</div>' +
      '<div id="viewer">' + (d.url
        ? (embed.src ? frameHTML(embed.src, embed.video) + (embed.note ? '<p class="viewer-note">' + embed.note + '</p>' : '')
                     : noPreviewHTML('This link can&rsquo;t be previewed inside the site. Use the button above to open it.'))
        : '<p class="section-lead">Loading preview&hellip;</p>') +
      '</div>';
  }

  // SharePoint refuses to be shown inside other sites, so a SharePoint document is
  // viewed here once someone uploads a copy with the same title to the same section.
  function normTitle(t) { return String(t).toLowerCase().replace(/\.[a-z0-9]{2,5}$/, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function uploadedCopyOf(doc) {
    return UPLOADS.find((u) => u.section === doc.section && normTitle(u.title) === normTitle(doc.title));
  }
  function copyIdsOfSharePointDocs() {
    const ids = {};
    Object.keys(SHAREPOINT_DOCS).forEach((k) => { const c = uploadedCopyOf(SHAREPOINT_DOCS[k]); if (c) ids[c.id] = true; });
    return ids;
  }

  function sharePointViewerHTML(doc) {
    const group = sectionGroup(doc.section);
    return crumb([
      { label: 'Home', route: 'home' },
      { label: group, route: SECTION_ROOTS[group] },
      { label: escapeHtml(TITLES[doc.section] || doc.section), route: doc.section },
      { label: escapeHtml(doc.title) },
    ]) +
      '<h1>' + builtinTitleHTML({ href: doc.href, title: escapeHtml(doc.title) }) + '</h1>' +
      '<p class="detail-meta"><span class="tag tag-outline">' + doc.kind + '</span> Stored in SharePoint</p>' +
      '<div class="empty-state viewer-empty">' +
        '<span class="empty-state-icon">' + icon(ICON_UPLOAD, 30) + '</span>' +
        '<p class="empty-state-title">Not viewable here yet</p>' +
        '<p class="empty-state-body">SharePoint doesn&rsquo;t allow its documents to be shown inside other sites. ' +
          'Upload a PDF copy and it&rsquo;ll open right here for every signed-in member.</p>' +
        '<div class="viewer-actions viewer-actions-center">' +
          '<button type="button" class="btn btn-primary" data-upload="' + doc.section + '" data-upload-title="' + escapeHtml(doc.title) + '">' + icon(ICON_UPLOAD, 16) + 'Upload PDF copy</button>' +
          '<a class="btn btn-secondary" href="' + escapeHtml(doc.href) + '" target="_blank" rel="noopener">Open in SharePoint &#8599;</a>' +
        '</div>' +
        '<p class="viewer-note">To get a PDF: open it in SharePoint, then File &rsaquo; Save As (or Export) &rsaquo; Download as PDF.</p>' +
      '</div>';
  }

  // Uploaded files need a signed link before they can be shown; fill the preview in once we have it.
  async function fillFilePreview(id) {
    const d = findUpload(id);
    const el = document.getElementById('viewer');
    if (!d || d.url || !el) return;
    const kind = fileKind(d);
    const office = ['Word', 'Excel', 'PowerPoint'].indexOf(kind) !== -1;
    if (['PDF', 'Image', 'Video', 'Audio'].indexOf(kind) === -1 && !office) {
      el.innerHTML = noPreviewHTML('There&rsquo;s no preview for this file type. Use Download to open it.');
      return;
    }
    const { data, error } = await db.storage.from('documents').createSignedUrl(d.file_path, 60 * 60);
    if (!document.getElementById('viewer')) return; // navigated away meanwhile
    if (error) { el.innerHTML = noPreviewHTML('Couldn&rsquo;t load the preview: ' + escapeHtml(error.message)); return; }
    const src = data.signedUrl;
    if (kind === 'PDF') el.innerHTML = frameHTML(src);
    else if (kind === 'Image') el.innerHTML = '<img class="viewer-image" src="' + escapeHtml(src) + '" alt="' + escapeHtml(d.title) + '">';
    else if (kind === 'Video') el.innerHTML = '<video class="viewer-media" src="' + escapeHtml(src) + '" controls></video>';
    else if (kind === 'Audio') el.innerHTML = '<audio class="viewer-media" src="' + escapeHtml(src) + '" controls></audio>';
    // Word/Excel/PowerPoint: Microsoft's free web viewer, fed a link that expires in an hour.
    else el.innerHTML = frameHTML('https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(src));
  }

  async function downloadUpload(id) {
    const d = findUpload(id);
    if (!d || !d.file_path) return;
    const { data, error } = await db.storage.from('documents').createSignedUrl(d.file_path, 60, { download: d.file_name });
    if (error) { alert('Could not download that file: ' + error.message); return; }
    location.assign(data.signedUrl);
  }

  async function deleteUpload(id) {
    const d = findUpload(id);
    if (!d || !confirm('Delete “' + d.title + '”? This can’t be undone.')) return;
    const { error } = await db.from('documents').delete().eq('id', id);
    if (error) { alert('Could not delete: ' + error.message); return; }
    if (d.file_path) await db.storage.from('documents').remove([d.file_path]);
    await loadUploads();
    if (location.hash.slice(1) === VIEW_PREFIX + id) location.hash = d.section;
    else render();
  }

  async function uploadOne(file, section, title, owner) {
    const safeName = file.name.replace(/[^\w.\-]+/g, '_');
    const path = CURRENT_USER.id + '/' + crypto.randomUUID() + '/' + safeName;
    let error = (await db.storage.from('documents').upload(path, file, { contentType: file.type || 'application/octet-stream' })).error;
    if (!error) {
      error = (await db.from('documents').insert(Object.assign({
        section, title, file_path: path, file_name: file.name,
        mime_type: file.type || null, size_bytes: file.size,
      }, owner))).error;
      if (error) await db.storage.from('documents').remove([path]);
    }
    return error;
  }

  // ---------- add dialog: upload a file or add a link ----------
  const uploadDialog = document.createElement('dialog');
  uploadDialog.className = 'modal';
  document.body.appendChild(uploadDialog);

  function sectionOptionsHTML(selected) {
    const groups = {};
    UPLOAD_ROUTES.forEach((r) => { (groups[sectionGroup(r)] = groups[sectionGroup(r)] || []).push(r); });
    return Object.keys(groups).map((g) =>
      '<optgroup label="' + g + '">' +
      groups[g].sort((a, b) => TITLES[a].localeCompare(TITLES[b])).map((r) =>
        '<option value="' + r + '"' + (r === selected ? ' selected' : '') + '>' + escapeHtml(TITLES[r]) + '</option>'
      ).join('') + '</optgroup>'
    ).join('');
  }

  function openUploadDialog(route, presetTitle) {
    uploadDialog.innerHTML =
      '<form class="upload-form" id="upload-form">' +
        '<h2>Add to the repository</h2>' +
        '<div class="segmented" role="tablist">' +
          '<button type="button" role="tab" class="active" data-mode="file">' + icon(ICON_UPLOAD, 15) + 'Upload a file</button>' +
          '<button type="button" role="tab" data-mode="link">' + icon(ICON_LINK, 15) + 'Add a link</button>' +
        '</div>' +
        '<label class="field"><span>Section</span><select name="section" required>' +
          (route ? '' : '<option value="" selected disabled>Choose where it belongs&hellip;</option>') +
          sectionOptionsHTML(route) + '</select></label>' +
        '<label class="dropzone" id="upload-dropzone" data-for="file">' +
          '<input type="file" name="file" multiple required>' +
          icon(ICON_UPLOAD, 26) +
          '<span class="dropzone-label">Drop files here, or click to choose</span>' +
          '<span class="dropzone-hint">PDF, Word, Excel, PowerPoint, images, video &mdash; up to 50 MB</span>' +
        '</label>' +
        '<label class="field" data-for="link" hidden><span>Link</span><input type="url" name="url" placeholder="https://www.loom.com/share/&hellip;"></label>' +
        '<p class="field-hint" data-for="link" hidden>Plays or previews right in the site: Loom, YouTube, Vimeo, Google Docs/Slides/Sheets/Drive, published Notion pages, Figma, and PDF links. Anything else opens in a new tab.</p>' +
        '<label class="field" id="title-field"><span>Title</span><input type="text" name="title" maxlength="200" required placeholder="e.g. 26-10-01 Weekly Team Meeting Minutes" value="' + escapeHtml(presetTitle || '') + '"></label>' +
        '<p class="field-hint" id="multi-hint" hidden>Each file is titled with its file name. To replace a SharePoint document, name the file the same as it appears on the site.</p>' +
        '<p class="form-message" id="upload-message"></p>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-secondary" data-upload-cancel>Cancel</button>' +
          '<button type="submit" class="btn btn-primary" id="upload-submit">Upload</button>' +
        '</div>' +
      '</form>';
    const form = uploadDialog.querySelector('form');
    const zone = uploadDialog.querySelector('#upload-dropzone');
    const label = zone.querySelector('.dropzone-label');
    const message = uploadDialog.querySelector('#upload-message');
    const submit = uploadDialog.querySelector('#upload-submit');
    let mode = 'file';

    uploadDialog.querySelectorAll('[data-mode]').forEach((tab) => tab.addEventListener('click', () => {
      mode = tab.getAttribute('data-mode');
      uploadDialog.querySelectorAll('[data-mode]').forEach((t) => t.classList.toggle('active', t === tab));
      uploadDialog.querySelectorAll('[data-for]').forEach((el) => { el.hidden = el.getAttribute('data-for') !== mode; });
      form.file.required = mode === 'file';
      form.url.required = mode === 'link';
      const many = mode === 'file' && form.file.files.length > 1;
      uploadDialog.querySelector('#title-field').hidden = many;
      uploadDialog.querySelector('#multi-hint').hidden = !many;
      form.title.required = !many;
      submit.textContent = mode === 'link' ? 'Add link' : many ? 'Upload ' + form.file.files.length + ' files' : 'Upload';
      message.textContent = '';
      (mode === 'file' ? zone : form.url).focus();
    }));

    function titleFromFileName(name) { return name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').trim(); }
    // One file: editable title. Several files: each is titled from its file name.
    function pickFiles(files) {
      if (!files.length) return;
      const many = files.length > 1;
      const total = Array.prototype.reduce.call(files, (n, f) => n + f.size, 0);
      label.textContent = many ? files.length + ' files selected (' + formatSize(total) + ')' : files[0].name + ' (' + formatSize(files[0].size) + ')';
      zone.classList.add('has-file');
      uploadDialog.querySelector('#title-field').hidden = many;
      uploadDialog.querySelector('#multi-hint').hidden = !many;
      form.title.required = !many;
      if (!many && !form.title.value.trim()) form.title.value = titleFromFileName(files[0].name);
      submit.textContent = many ? 'Upload ' + files.length + ' files' : 'Upload';
    }
    form.file.addEventListener('change', () => pickFiles(form.file.files));
    ['dragenter', 'dragover'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); zone.classList.add('dragging'); }));
    ['dragleave', 'drop'].forEach((t) => zone.addEventListener(t, () => zone.classList.remove('dragging')));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      if (!e.dataTransfer.files.length) return;
      form.file.files = e.dataTransfer.files;
      pickFiles(form.file.files);
    });
    // Suggest a title as soon as a link is pasted, but never overwrite one the member typed.
    let suggestedTitle = '';
    form.url.addEventListener('input', () => {
      const current = form.title.value.trim();
      if (current && current !== suggestedTitle) return;
      const embed = linkEmbed(form.url.value.trim());
      suggestedTitle = embed ? embed.provider + ' ' + embed.type.toLowerCase() : '';
      form.title.value = suggestedTitle;
    });
    uploadDialog.querySelector('[data-upload-cancel]').addEventListener('click', () => uploadDialog.close());

    function setDisabled(disabled) {
      form.querySelectorAll('button, input, select').forEach((el) => { el.disabled = disabled; });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const section = form.section.value;
      const title = form.title.value.trim();
      const owner = { uploaded_by: CURRENT_USER.id, uploader_email: CURRENT_USER.email };
      let error;

      if (mode === 'link') {
        const u = parseUrl(form.url.value.trim());
        if (!u) { message.textContent = 'Enter a full link starting with https://'; return; }
        setDisabled(true);
        message.textContent = 'Saving…';
        error = (await db.from('documents').insert(Object.assign({ section, title, url: u.href }, owner))).error;
      } else {
        const files = Array.prototype.slice.call(form.file.files);
        if (!files.length) { message.textContent = 'Choose a file to upload.'; return; }
        const tooBig = files.filter((f) => f.size > MAX_UPLOAD_BYTES);
        if (tooBig.length) { message.textContent = 'Over 50 MB: ' + tooBig.map((f) => f.name).join(', '); return; }
        setDisabled(true);
        const failed = [];
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          message.textContent = files.length > 1 ? 'Uploading ' + (i + 1) + ' of ' + files.length + '\u2026' : 'Uploading\u2026';
          const fileError = await uploadOne(file, section, files.length > 1 ? titleFromFileName(file.name) : title, owner);
          if (fileError) failed.push(file.name + ' (' + fileError.message + ')');
        }
        if (failed.length) {
          await loadUploads();
          setDisabled(false);
          message.textContent = 'Couldn\u2019t upload: ' + failed.join('; ');
          return;
        }
      }
      if (error) {
        setDisabled(false);
        message.textContent = 'Couldn\u2019t add the link: ' + error.message;
        return;
      }
      uploadDialog.close();
      await loadUploads();
      const here = location.hash.slice(1);
      if (here === section || here.indexOf(DOC_PREFIX) === 0) render();
      else location.hash = section;
    });

    uploadDialog.showModal();
  }

  document.addEventListener('click', (e) => {
    const up = e.target.closest('[data-upload]');
    if (up) { e.preventDefault(); openUploadDialog(up.getAttribute('data-upload'), up.getAttribute('data-upload-title')); return; }
    const del = e.target.closest('[data-doc-delete]');
    if (del) { e.preventDefault(); deleteUpload(del.getAttribute('data-doc-delete')); return; }
    const dl = e.target.closest('[data-doc-download]');
    if (dl) { e.preventDefault(); downloadUpload(dl.getAttribute('data-doc-download')); return; }
    const ren = e.target.closest('[data-doc-rename]');
    if (ren) { e.preventDefault(); openRenameDialog(ren.getAttribute('data-doc-rename')); return; }
    const bren = e.target.closest('[data-builtin-rename]');
    if (bren) { e.preventDefault(); openBuiltinRenameDialog(bren.getAttribute('data-builtin-rename'), bren.getAttribute('data-builtin-title')); return; }
    const bdel = e.target.closest('[data-builtin-delete]');
    if (bdel) {
      e.preventDefault();
      if (!confirm('Delete \u201c' + bdel.getAttribute('data-builtin-title') + '\u201d from the site? An admin can bring it back from Supabase.')) return;
      saveOverride(bdel.getAttribute('data-builtin-delete'), { hidden: true }).then((err) => { if (err) alert('Couldn\u2019t delete: ' + err.message); });
    }
  });

  function openBuiltinRenameDialog(key, currentTitle) {
    uploadDialog.innerHTML =
      '<form class="upload-form">' +
        '<h2>Rename</h2>' +
        '<label class="field"><span>Title</span><input type="text" name="title" maxlength="200" required value="' + escapeHtml(currentTitle) + '"></label>' +
        '<p class="form-message" id="rename-message"></p>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-secondary" data-upload-cancel>Cancel</button>' +
          '<button type="submit" class="btn btn-primary">Save</button>' +
        '</div>' +
      '</form>';
    const form = uploadDialog.querySelector('form');
    uploadDialog.querySelector('[data-upload-cancel]').addEventListener('click', () => uploadDialog.close());
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = form.title.value.trim();
      if (!title) return;
      form.querySelectorAll('button, input').forEach((el) => { el.disabled = true; });
      const err = await saveOverride(key, { title });
      if (err) {
        form.querySelectorAll('button, input').forEach((el) => { el.disabled = false; });
        uploadDialog.querySelector('#rename-message').textContent = 'Couldn\u2019t save: ' + err.message;
        return;
      }
      uploadDialog.close();
    });
    uploadDialog.showModal();
    form.title.select();
  }

  // The uploader or an admin can change an item's title and section (supabase/schema.sql allows just those two).
  function openRenameDialog(id) {
    const d = findUpload(id);
    if (!d) return;
    uploadDialog.innerHTML =
      '<form class="upload-form">' +
        '<h2>Rename</h2>' +
        '<label class="field"><span>Title</span><input type="text" name="title" maxlength="200" required value="' + escapeHtml(d.title) + '"></label>' +
        '<label class="field"><span>Section</span><select name="section" required>' + sectionOptionsHTML(d.section) + '</select></label>' +
        '<p class="field-hint">The file itself doesn&rsquo;t change; only how it&rsquo;s listed on the site.</p>' +
        '<p class="form-message" id="rename-message"></p>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-secondary" data-upload-cancel>Cancel</button>' +
          '<button type="submit" class="btn btn-primary">Save</button>' +
        '</div>' +
      '</form>';
    const form = uploadDialog.querySelector('form');
    const message = uploadDialog.querySelector('#rename-message');
    uploadDialog.querySelector('[data-upload-cancel]').addEventListener('click', () => uploadDialog.close());
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = form.title.value.trim();
      if (!title) { message.textContent = 'The title can\u2019t be empty.'; return; }
      form.querySelectorAll('button, input, select').forEach((el) => { el.disabled = true; });
      const { data, error } = await db.from('documents').update({ title, section: form.section.value }).eq('id', id).select('id');
      if (error || !data || !data.length) {
        form.querySelectorAll('button, input, select').forEach((el) => { el.disabled = false; });
        message.textContent = 'Couldn\u2019t save: ' + (error ? error.message : 'only the uploader or an admin can rename this.');
        return;
      }
      uploadDialog.close();
      await loadUploads();
      render();
    });
    uploadDialog.showModal();
    form.title.select();
  }

  function renderAccount() {
    document.getElementById('sidebar-account').innerHTML =
      uploadButtonHTML('', 'Add file or link') +
      '<div class="sidebar-user" title="' + escapeHtml(CURRENT_USER.email) + '">' + escapeHtml(CURRENT_USER.email) + '</div>' +
      '<button type="button" class="link-button sidebar-signout" id="change-password">Change password</button>' +
      '<button type="button" class="link-button sidebar-signout" id="sign-out">Sign out</button>';
    document.getElementById('change-password').addEventListener('click', openPasswordDialog);
    document.getElementById('sign-out').addEventListener('click', () => window.CanopiAuth.signOut());
  }

  // Members start with a temporary password from an admin and change it here.
  function openPasswordDialog() {
    uploadDialog.innerHTML =
      '<form class="upload-form">' +
        '<h2>Change password</h2>' +
        '<label class="field"><span>New password</span><input type="password" name="password" autocomplete="new-password" minlength="8" required></label>' +
        '<label class="field"><span>Confirm new password</span><input type="password" name="confirm" autocomplete="new-password" minlength="8" required></label>' +
        '<p class="form-message" id="password-message"></p>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-secondary" data-upload-cancel>Cancel</button>' +
          '<button type="submit" class="btn btn-primary">Save password</button>' +
        '</div>' +
      '</form>';
    const form = uploadDialog.querySelector('form');
    const message = uploadDialog.querySelector('#password-message');
    uploadDialog.querySelector('[data-upload-cancel]').addEventListener('click', () => uploadDialog.close());
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.password.value !== form.confirm.value) { message.textContent = 'The two passwords don\u2019t match.'; return; }
      form.querySelectorAll('button, input').forEach((el) => { el.disabled = true; });
      const { error } = await db.auth.updateUser({ password: form.password.value });
      if (error) {
        form.querySelectorAll('button, input').forEach((el) => { el.disabled = false; });
        message.textContent = 'Couldn\u2019t change it: ' + error.message;
        return;
      }
      form.innerHTML = '<h2>Password changed</h2><p class="section-lead">Use your new password next time you sign in.</p>' +
        '<div class="modal-actions"><button type="button" class="btn btn-primary" data-upload-cancel>Done</button></div>';
      form.querySelector('[data-upload-cancel]').addEventListener('click', () => uploadDialog.close());
    });
    uploadDialog.showModal();
    form.password.focus();
  }

