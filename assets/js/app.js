/* asitsarkar.com — rendering & interactions */
(function () {
  const A = window.AKS;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const pad = (n) => String(n).padStart(2, '0');
  const bySlug = Object.fromEntries(A.projects.map((p) => [p.slug, p]));
  const catLabel = Object.fromEntries(A.FILTERS.map((f) => [f.id, f.label]));

  /* ---------- Reveal observer (defined first: used by renderers) ---------- */
  let io = null;
  function observeRev() { $$('.rev:not(.in)').forEach((el) => (io ? io.observe(el) : el.classList.add('in'))); }
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 });
  }
  const nav = $('#nav'), burger = $('#burger'), drawer = $('#drawer');
  function closeDrawer() { drawer.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }

  const pill = (status) => {
    const s = A.STATUS[status] || A.STATUS['repo-only'];
    return `<span class="pill ${s.tone}"><i></i>${esc(s.label)}</span>`;
  };
  const ext = (href, label) => (href ? `<a class="ext" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>` : '');

  /* ---------- Snapshot counters (computed, not hard-coded) ---------- */
  const stats = [
    { n: '20', suf: '+', l: 'Years in tech, sales & entrepreneurship', s: 'CV · 2000s – present' },
    { n: String(A.projects.filter((p) => A.STATUS[p.status].tone === 'live').length), suf: '', l: 'Live, reachable web projects', s: 'Checked ' + A.LAST_CHECKED },
    { n: String(A.certificates.length), suf: '', l: 'AI & tech certificates', s: 'See certificates below' },
    { n: '5', suf: '+', l: 'Years managing community media', s: 'Facebook pages, groups, YouTube' },
    { n: String(A.projects.filter((p) => p.category === 'ai').length), suf: '', l: 'AI-powered or AI-assisted builds', s: 'Each labelled by real capability' }
  ];
  $('#snap').innerHTML = stats.map((s) => `<div><div class="n">${s.n}${s.suf ? `<small>${s.suf}</small>` : ''}</div><div class="l">${esc(s.l)}</div><span class="s">${esc(s.s)}</span></div>`).join('');

  /* ---------- Journey ---------- */
  $('#journey').innerHTML = A.journey.map((j) => `<li><div class="y">${esc(j.y)}</div><div><h3>${esc(j.t)}</h3><p>${esc(j.d)}</p></div></li>`).join('');

  /* ---------- Featured work ---------- */
  const featured = A.projects.filter((p) => p.featured);
  $('#featured').innerHTML = featured.map((p, i) => `
    <article class="feat rev" tabindex="0" role="button" data-slug="${p.slug}" aria-label="Open case study: ${esc(p.title)}">
      <div class="no">${pad(i + 1)}</div>
      <div>
        <div class="kicker">${esc(p.kicker)}</div>
        <h3>${esc(p.title)}</h3>
        <div class="links-row">${pill(p.status)}</div>
      </div>
      <div class="col-r">
        <p class="sum">${esc(p.summary)}</p>
        <div class="chips">${(p.stack || []).map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
        <div class="links-row">${ext(p.live, 'Open live site ↗')}${ext(p.source, 'Source ↗')}<span class="ext" aria-hidden="true">Case study</span></div>
      </div>
      <div class="go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>
    </article>`).join('');

  /* ---------- Catalogue ---------- */
  const counts = {};
  A.projects.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
  $('#filters').innerHTML = A.FILTERS.map((f) => `<button type="button" data-f="${f.id}" aria-pressed="${f.id === 'all'}">${esc(f.label)}<span class="count">${f.id === 'all' ? A.projects.length : (counts[f.id] || 0)}</span></button>`).join('');
  function renderCatalogue(f) {
    const list = A.projects.filter((p) => f === 'all' || p.category === f);
    $('#catalogue').innerHTML = list.map((p) => `
      <article class="card" tabindex="0" role="button" data-slug="${p.slug}" aria-label="Open details: ${esc(p.title)}">
        <div class="top"><div><div class="kicker">${esc(p.kicker)} · ${esc(catLabel[p.category] || '')}</div><h3>${esc(p.title)}</h3></div>${pill(p.status)}</div>
        <p>${esc(p.summary)}</p>
        <div class="foot">${ext(p.live, 'Live ↗')}${ext(p.source, 'Source ↗')}<span class="ev">${esc(p.evidence)}</span></div>
      </article>`).join('');
  }
  renderCatalogue('all');
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-f]'); if (!b) return;
    $$('#filters button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderCatalogue(b.dataset.f);
  });

  /* ---------- Case study sheet ---------- */
  const sheet = $('#caseModal');
  let lastFocus = null;
  function openCase(slug) {
    const p = bySlug[slug]; if (!p) return;
    lastFocus = document.activeElement;
    const i = A.projects.indexOf(p);
    const row = (k, v) => (v ? `<div class="cs"><div class="k">${k}</div><div>${v}</div></div>` : '');
    const body = `
      <div class="no">${pad(i + 1)} / ${A.projects.length} · ${esc(catLabel[p.category] || '')}</div>
      <h2>${esc(p.title)}</h2>
      <div class="meta">${pill(p.status)}<span>Evidence: ${esc(p.evidence)}</span><span>Last checked: ${esc(A.LAST_CHECKED)}</span></div>
      <p class="lede">${esc(p.summary)}</p>
      ${row('Problem', p.problem ? `<p>${esc(p.problem)}</p>` : '')}
      ${row('My role', p.role ? `<ul class="dots">${p.role.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : '')}
      ${row('Approach', p.approach ? `<p>${esc(p.approach)}</p>` : '')}
      ${row('Key features', p.features ? `<ul class="dots">${p.features.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : '')}
      ${row('Stack', p.stack && p.stack.length ? `<div class="chips">${p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>` : '')}
      ${row('AI', p.ai ? `<p>${esc(p.ai)}</p>` : '')}
      ${row('Note', p.note ? `<p>${esc(p.note)}</p>` : '')}
      ${row('Links', `<div class="links-row">${ext(p.live, 'Open live site ↗')}${ext(p.source, 'Source code ↗')}${ext(p.source2, 'Second repository ↗')}</div>` || '')}
      ${p.media && p.media.length ? `<div class="cs"><div class="k">Media</div><div class="videos" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">${p.media.map((id) => videoCard(A.videos.find((v) => v.id === id))).join('')}</div></div>` : ''}
      <div class="actions"><button class="btn btn-line" type="button" data-close>Close</button></div>`;
    $('.sheet', sheet).innerHTML = body;
    sheet.classList.add('open'); document.body.style.overflow = 'hidden';
    $('.sheet', sheet).scrollTop = 0;
    $('.x', sheet).focus();
  }
  function closeCase() {
    sheet.classList.remove('open'); document.body.style.overflow = '';
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-slug]');
    if (t && !e.target.closest('a')) openCase(t.dataset.slug);
  });
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.dataset.slug) { e.preventDefault(); openCase(document.activeElement.dataset.slug); }
  });
  $$('[data-close]', sheet).forEach((b) => b.addEventListener('click', closeCase));
  $('.bd', sheet).addEventListener('click', closeCase);

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox');
  function openImage(src, cap) {
    lastFocus = document.activeElement;
    $('.lb-body', lb).innerHTML = `<img src="${esc(src)}" alt="${esc(cap)}">`;
    $('.cap', lb).textContent = cap || '';
    lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('.x', lb).focus();
  }
  function openVideo(src, poster, cap) {
    lastFocus = document.activeElement;
    $('.lb-body', lb).innerHTML = `<video controls autoplay playsinline poster="${esc(poster || '')}" src="${esc(src)}"></video>`;
    $('.cap', lb).textContent = cap || '';
    lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('.x', lb).focus();
  }
  function closeLb() {
    $('.lb-body', lb).innerHTML = ''; lb.classList.remove('open'); document.body.style.overflow = '';
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  $('.x', lb).addEventListener('click', closeLb);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (lb.classList.contains('open')) closeLb();
    else if (sheet.classList.contains('open')) closeCase();
    else closeDrawer();
  });
  window.AKS.openVideo = (id) => { const v = A.videos.find((x) => x.id === id); if (v) openVideo(v.src, v.poster, v.title); };

  /* ---------- AI map ---------- */
  $('#aiGrid').innerHTML = A.aiSystems.map((a) => `<div class="ai-card rev" data-tone="${a.tone}"><span class="kind">${esc(a.kind)}</span><h3>${esc(a.name)}</h3><p>${esc(a.text)}</p><div class="prov">${esc(a.provider)}</div></div>`).join('');

  /* ---------- Skills ---------- */
  $('#skillsGrid').innerHTML = A.skills.map((g) => `<div class="skill rev"><h3>${esc(g.group)}</h3><ul>${g.items.map((s) => `<li><span>${esc(s.n)}${s.p ? ` <a class="ext" style="font-size:10.5px;margin-left:6px;white-space:nowrap" href="#" data-slug-go="${s.p}">proof</a>` : ''}</span><span class="lv" data-r="${esc(s.l.split(' ·')[0])}">${esc(s.l)}</span></li>`).join('')}</ul></div>`).join('');
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-slug-go]'); if (t) { e.preventDefault(); openCase(t.dataset.slugGo); } });
  $('#techCloud').innerHTML = ['Next.js', 'Supabase', 'Razorpay', 'Tailwind CSS', 'ChatGPT', 'Claude AI', 'Gemini', 'Runway ML', 'VS Code', 'GitHub', 'Vercel', 'Excel / Sheets', 'Meta Ads', 'LinkedIn', 'Voice recording'].map((t) => `<span class="tag">${esc(t)}</span>`).join('');

  /* ---------- Services ---------- */
  $('#servicesGrid').innerHTML = A.services.map((s, i) => `<div class="srv rev"><div class="no">${pad(i + 1)}</div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><div class="pills">${s.p.map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</div></div>`).join('');

  /* ---------- Certificates ---------- */
  $('#certsGrid').innerHTML = A.certificates.map((c) => `<button class="cert rev" type="button" data-img="${esc(c.full)}" data-cap="${esc(c.name + ' — ' + c.issuer)}"><img src="${esc(c.img)}" alt="${esc(c.alt)}" loading="lazy" width="1200" height="849"><span class="cap"><span><strong>${esc(c.name)}<span class="iss">${esc(c.issuer)}</span></strong></span><span>${esc(c.date)}</span></span></button>`).join('');
  $('#certsGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-img]'); if (b) openImage(b.dataset.img, b.dataset.cap); });

  /* ---------- Creative gallery ---------- */
  $('#gTabs').innerHTML = A.imageFilters.map((f) => `<button type="button" data-g="${f.id}" aria-pressed="${f.id === 'all'}">${esc(f.label)}</button>`).join('');
  function renderGallery(f) {
    $('#galleryGrid').innerHTML = A.images.filter((i) => f === 'all' || i.cat === f).map((i) => `
      <button class="shot rev" type="button" data-full="${esc(i.full)}" data-cap="${esc(i.title + ' — ' + i.sub)}">
        <img src="${esc(i.src)}" alt="${esc(i.alt)}" loading="lazy" width="${i.w}" height="${i.h}">
        <span class="cap"><strong>${esc(i.title)}</strong><span>${esc(i.sub)}</span></span>
      </button>`).join('');
    observeRev();
  }
  renderGallery('all');
  $('#gTabs').addEventListener('click', (e) => { const b = e.target.closest('button[data-g]'); if (!b) return; $$('#gTabs button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderGallery(b.dataset.g); });
  $('#galleryGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-full]'); if (b) openImage(b.dataset.full, b.dataset.cap); });

  /* ---------- Videos ---------- */
  function videoCard(v) {
    if (!v) return '';
    return `<button class="video-card rev${v.captionBurn ? ' has-caption' : ''}" type="button" data-vid="${esc(v.id)}" aria-label="Play video: ${esc(v.title)}">
      <img src="${esc(v.poster)}" alt="${esc(v.alt)}" loading="lazy">
      <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="meta"><strong>${esc(v.title)}</strong><span>${esc(v.sub)} · ${esc(v.catLabel)}</span></span>
    </button>`;
  }
  $('#videosGrid').innerHTML = A.videos.map(videoCard).join('');
  $('#videosGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-vid]'); if (b) window.AKS.openVideo(b.dataset.vid); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-vid]'); if (b && !b.closest('#videosGrid') && !b.closest('.sheet')) window.AKS.openVideo(b.dataset.vid); });

  /* ---------- Community ---------- */
  $('#communityGrid').innerHTML = A.community.map((c) => { const inner = `<img src="${esc(c.img)}" alt="${esc(c.alt)}" loading="lazy" width="1280" height="466"><div class="b"><div class="pl">${esc(c.platform)}</div><h3>${esc(c.name)}${c.url ? '<span class="ext" aria-hidden="true">↗</span>' : ''}</h3><div class="m">${esc(c.meta)}</div><span class="bd">${esc(c.badge)}</span></div>`; return c.url ? `<a class="comm-card rev" href="${esc(c.url)}" target="_blank" rel="noopener" aria-label="${esc(c.name)} on YouTube (opens in new tab)">${inner}</a>` : `<div class="comm-card rev">${inner}</div>`; }).join('');

  /* ---------- Reviews (verbatim) ---------- */
  const avColors = ['#c8f26a', '#e9b949', '#8fd3ff', '#f4a3c0', '#b9a7ff', '#9ee6c2'];
  $('#reviewsGrid').innerHTML = A.reviews.map((r, i) => `<figure class="review rev"><div class="stars" aria-label="5 out of 5">★★★★★</div><q>${esc(r.q)}</q><figcaption class="who"><span class="av" style="background:${avColors[i % avColors.length]}">${esc(r.i)}</span><span><strong>${esc(r.n)}</strong><span>${esc(r.r)}</span></span></figcaption></figure>`).join('');

  /* ---------- Nav / drawer / dock ---------- */
  window.addEventListener('scroll', () => nav.classList.toggle('on', window.scrollY > 40), { passive: true });
  nav.classList.toggle('on', window.scrollY > 40);
  burger.addEventListener('click', () => { const o = drawer.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); });
  drawer.addEventListener('click', (e) => { if (e.target.tagName === 'A') closeDrawer(); });

  const dockItems = $$('.dock a');
  const sections = dockItems.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  const linkBySec = {}; dockItems.forEach((a) => { linkBySec[a.getAttribute('href').slice(1)] = a; });
  function onScroll() {
    const y = window.scrollY + window.innerHeight * 0.4; let cur = null;
    sections.forEach((s) => { if (s.offsetTop <= y) cur = s.id; });
    dockItems.forEach((a) => a.classList.toggle('active', a === linkBySec[cur]));
    const navLinks = $$('.nav-links a');
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Reveal ---------- */
  observeRev();

  /* ---------- Contact form → mailto (no fake "sent" state) ---------- */
  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const subject = `Project enquiry: ${f.service.value || 'General'}`;
    const body = `Name: ${f.name.value}\nEmail: ${f.email.value}\nService: ${f.service.value}\n\n${f.message.value}`;
    window.location.href = `mailto:asitsa@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('#formNote').textContent = 'Opening your email app with this message pre-filled…';
  });
})();
