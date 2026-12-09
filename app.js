(() => {
  const works = window.RSR_WORKS || [];
  const stills = window.RSR_STILLS || [];
  const bts = window.RSR_BTS || [];
  const reels = window.RSR_IG_REELS || [];
  const services = window.RSR_SERVICES || [];
  const caseStudies = window.RSR_CASE_STUDIES || [];
  const divisions = window.RSR_DIVISIONS || {};

  const modal = document.getElementById('mediaModal');
  const modalBody = document.getElementById('modalBody');
  const modalFoot = document.getElementById('modalFoot');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function openModal() {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalBody.innerHTML = '';
    document.body.style.overflow = '';
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeModal();
  });

  function openWork(item) {
    if (item.type === 'youtube' && item.id) {
      modalBody.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${escapeHtml(item.title)}"></iframe>`;
      modalFoot.innerHTML = `
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <div style="font-size:0.82rem;color:#9da3b0;">${escapeHtml(item.role)} • ${escapeHtml(item.client)}</div>
        </div>
        <a class="btn btn-outline" href="${item.url}" target="_blank" rel="noopener">Open on YouTube ↗</a>
      `;
      openModal();
    } else if (item.type === 'showcase') {
      modalBody.innerHTML = `<img src="${item.thumb}" alt="${escapeHtml(item.title)}" />`;
      modalFoot.innerHTML = `
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <div style="font-size:0.82rem;color:#9da3b0;">${escapeHtml(item.role)} • ${escapeHtml(item.client)}</div>
        </div>
        <a class="btn btn-primary" href="${item.url}">Request Screener / Enquiry →</a>
      `;
      openModal();
    } else {
      window.open(item.url, '_blank', 'noopener');
    }
  }

  // Expose helper for inline case study play triggers
  window.openYouTubeModal = (id, title, subtitle, url) => {
    openWork({ type: 'youtube', id, title, role: subtitle, client: 'RSR FILMS', url });
  };

  // Detailed 16:9 Studio Visuals for All 8 Services matching Rahul's exact specifications
  const serviceIcons = {
    // 01: Film & Video Production — ARRI-style Cinema Camera Rig
    '01': `<svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g01" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5cf7b"/><stop offset="100%" stop-color="#b88424"/></linearGradient>
      </defs>
      <path d="M58 34H112V44H58V34Z" fill="#1d2230" stroke="url(#g01)" stroke-width="2"/>
      <rect x="46" y="46" width="84" height="52" rx="7" fill="#141822" stroke="url(#g01)" stroke-width="2.4"/>
      <circle cx="62" cy="57" r="3.5" fill="#e24646"/>
      <rect x="74" y="58" width="44" height="28" rx="4" fill="#0b0d13" stroke="rgba(224,179,84,0.45)" stroke-width="1.5"/>
      <circle cx="96" cy="72" r="9" fill="#181d2b" stroke="url(#g01)" stroke-width="1.8"/>
      <circle cx="96" cy="72" r="4" fill="rgba(224,179,84,0.35)"/>
      <rect x="130" y="54" width="24" height="36" rx="3" fill="#1c2130" stroke="url(#g01)" stroke-width="2"/>
      <path d="M154 48L182 39V105L154 96V48Z" fill="#12151f" stroke="url(#g01)" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="142" cy="72" rx="4" ry="12" stroke="#f5cf7b" stroke-width="1.4"/>
      <rect x="30" y="58" width="16" height="28" rx="4" fill="#1b202e" stroke="url(#g01)" stroke-width="2"/>
      <path d="M68 98L56 118M112 98L124 118" stroke="rgba(224,179,84,0.5)" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    // 02: Cinematography — FX3-style Compact Cinema Camera on 3-Axis Gimbal
    '02': `<svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g02" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5cf7b"/><stop offset="100%" stop-color="#b88424"/></linearGradient>
      </defs>
      <path d="M110 86V116M96 116H124" stroke="url(#g02)" stroke-width="4" stroke-linecap="round"/>
      <path d="M70 86H150C156 86 160 80 160 72V44" stroke="url(#g02)" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="160" cy="44" r="6" fill="#161a26" stroke="#f5cf7b" stroke-width="2"/>
      <circle cx="110" cy="86" r="7" fill="#161a26" stroke="#f5cf7b" stroke-width="2"/>
      <rect x="74" y="34" width="62" height="38" rx="6" fill="#141822" stroke="url(#g02)" stroke-width="2.3"/>
      <rect x="136" y="42" width="22" height="22" rx="3" fill="#1d2230" stroke="#f5cf7b" stroke-width="2"/>
      <circle cx="104" cy="53" r="12" fill="#0b0d13" stroke="url(#g02)" stroke-width="2"/>
      <circle cx="104" cy="53" r="5" fill="rgba(224,179,84,0.35)"/>
      <rect x="86" y="25" width="36" height="9" rx="3" fill="#1f2535" stroke="#e0b354" stroke-width="1.6"/>
    </svg>`,
    // 03: Photography — Mirrorless Camera with Top Hot-Shoe Flash & Glow
    '03': `<svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="flashGlow" cx="50%" cy="22%" r="48%"><stop offset="0%" stop-color="#ffe7a3" stop-opacity="0.72"/><stop offset="100%" stop-color="#e0b354" stop-opacity="0"/></radialGradient>
      </defs>
      <circle cx="110" cy="30" r="46" fill="url(#flashGlow)"/>
      <rect x="94" y="14" width="32" height="22" rx="4" fill="#1b202e" stroke="#f5cf7b" stroke-width="2.2"/>
      <rect x="100" y="19" width="20" height="10" rx="2" fill="#ffe7a3" opacity="0.88"/>
      <rect x="103" y="36" width="14" height="10" fill="#141822" stroke="#e0b354" stroke-width="1.8"/>
      <path d="M56 54C56 49 60 46 65 46H84L90 38H130L136 46H155C160 46 164 49 164 54V102C164 107 160 110 155 110H65C60 110 56 107 56 102V54Z" fill="#141822" stroke="#e0b354" stroke-width="2.4"/>
      <circle cx="110" cy="79" r="22" fill="#0b0d13" stroke="#f5cf7b" stroke-width="2.5"/>
      <circle cx="110" cy="79" r="13" stroke="#e0b354" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="110" cy="79" r="6" fill="rgba(224,179,84,0.35)"/>
      <circle cx="147" cy="58" r="3" fill="#e0b354"/>
    </svg>`,
    // 04: Video Editing — Premiere Pro NLE Timeline + Monitors
    '04': `<svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="10" width="192" height="110" rx="8" fill="#11141e" stroke="#e0b354" stroke-width="2"/>
      <rect x="22" y="18" width="84" height="46" rx="4" fill="#090b10" stroke="rgba(255,255,255,0.16)"/>
      <rect x="114" y="18" width="84" height="46" rx="4" fill="#090b10" stroke="rgba(224,179,84,0.4)"/>
      <polygon points="151,33 166,41 151,49" fill="#f5cf7b"/>
      <rect x="24" y="24" width="22" height="14" rx="2" fill="#635bff" opacity="0.8"/>
      <text x="27" y="34" fill="#fff" font-size="9" font-weight="bold" font-family="sans-serif">Pr</text>
      <rect x="22" y="72" width="176" height="40" rx="4" fill="#090b10" stroke="rgba(255,255,255,0.1)"/>
      <rect x="28" y="77" width="46" height="9" rx="2" fill="#5c7cfa"/>
      <rect x="78" y="77" width="64" height="9" rx="2" fill="#9775fa"/>
      <rect x="146" y="77" width="44" height="9" rx="2" fill="#5c7cfa"/>
      <rect x="28" y="90" width="84" height="8" rx="2" fill="#20c997"/>
      <rect x="116" y="90" width="74" height="8" rx="2" fill="#e0b354"/>
      <rect x="38" y="101" width="136" height="6" rx="2" fill="#3bc9db" opacity="0.65"/>
      <line x1="104" y1="68" x2="104" y2="114" stroke="#ff5252" stroke-width="2"/>
      <polygon points="99,68 109,68 104,74" fill="#ff5252"/>
    </svg>`,
    // 05: Colour Grading — DaVinci Resolve UI (Viewer + Scopes + 3 Color Wheels)
    '05': `<svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="10" width="192" height="110" rx="8" fill="#11141e" stroke="#e0b354" stroke-width="2"/>
      <rect x="22" y="18" width="114" height="46" rx="4" fill="#090b10" stroke="rgba(224,179,84,0.35)"/>
      <path d="M26 56C46 36 74 44 96 28C112 36 124 44 132 52V60H26V56Z" fill="rgba(224,179,84,0.28)"/>
      <rect x="142" y="18" width="56" height="46" rx="4" fill="#090b10" stroke="rgba(255,255,255,0.14)"/>
      <path d="M148 54L156 36L164 48L174 28L182 46L192 38" stroke="#51cf66" stroke-width="1.6"/>
      <path d="M148 56L158 42L168 50L178 34L192 48" stroke="#ff6b6b" stroke-width="1.4" opacity="0.8"/>
      <circle cx="52" cy="92" r="19" fill="#090b10" stroke="#ff6b6b" stroke-width="2.4"/>
      <circle cx="110" cy="92" r="19" fill="#090b10" stroke="#51cf66" stroke-width="2.4"/>
      <circle cx="168" cy="92" r="19" fill="#090b10" stroke="#4dabf7" stroke-width="2.4"/>
      <circle cx="55" cy="89" r="4" fill="#f5cf7b"/><circle cx="107" cy="94" r="4" fill="#f5cf7b"/><circle cx="171" cy="90" r="4" fill="#f5cf7b"/>
    </svg>`,
    // 06: Social Media Management — Floating YouTube, Instagram & LinkedIn Icons
    '06': `<svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="igG" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#feda75"/><stop offset="45%" stop-color="#d62976"/><stop offset="100%" stop-color="#4f5bd5"/></linearGradient>
      </defs>
      <!-- YouTube floating card -->
      <g transform="translate(26,38) rotate(-8)">
        <rect width="54" height="38" rx="10" fill="#ff0033" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
        <polygon points="22,12 36,19 22,26" fill="#ffffff"/>
      </g>
      <!-- Instagram floating card -->
      <g transform="translate(83,18)">
        <rect width="54" height="54" rx="14" fill="url(#igG)" stroke="rgba(255,255,255,0.4)" stroke-width="1.6"/>
        <rect x="11" y="11" width="32" height="32" rx="9" stroke="#fff" stroke-width="2.6"/>
        <circle cx="27" cy="27" r="7.5" stroke="#fff" stroke-width="2.6"/>
        <circle cx="36" cy="18" r="2.2" fill="#fff"/>
      </g>
      <!-- LinkedIn floating card -->
      <g transform="translate(142,46) rotate(8)">
        <rect width="48" height="48" rx="11" fill="#0a66c2" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
        <text x="12" y="34" fill="#fff" font-size="24" font-weight="800" font-family="sans-serif">in</text>
      </g>
      <!-- Engagement pulse bar -->
      <rect x="52" y="96" width="116" height="20" rx="10" fill="rgba(224,179,84,0.14)" stroke="rgba(224,179,84,0.45)"/>
      <circle cx="68" cy="106" r="4" fill="#51cf66"/>
      <path d="M80 106H154" stroke="#f5cf7b" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    // 07: DIT & Data Management — Laptop + Two Connected External Drives (MASTER & BACKUP)
    '07': `<svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Laptop -->
      <rect x="64" y="10" width="92" height="54" rx="5" fill="#141822" stroke="#e0b354" stroke-width="2.2"/>
      <rect x="70" y="16" width="80" height="42" rx="3" fill="#090b10"/>
      <path d="M78 27H116M78 35H138M78 43H104" stroke="#f5cf7b" stroke-width="2" stroke-linecap="round"/>
      <path d="M126 30L132 36L142 24" stroke="#51cf66" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M52 66H168L160 73H60L52 66Z" fill="#232836" stroke="rgba(224,179,84,0.45)"/>
      <!-- USB/Thunderbolt Cables -->
      <path d="M84 73V85H58V91" stroke="#e0b354" stroke-width="2" stroke-linecap="round"/>
      <path d="M136 73V85H162V91" stroke="#f5cf7b" stroke-width="2" stroke-linecap="round"/>
      <!-- Drive 1: MASTER -->
      <rect x="18" y="91" width="82" height="28" rx="6" fill="#151924" stroke="#e0b354" stroke-width="2"/>
      <circle cx="30" cy="105" r="3" fill="#51cf66"/>
      <text x="40" y="109" fill="#f5cf7b" font-size="10" font-weight="700" font-family="monospace">MASTER</text>
      <!-- Drive 2: BACKUP -->
      <rect x="120" y="91" width="82" height="28" rx="6" fill="#151924" stroke="#f5cf7b" stroke-width="2"/>
      <circle cx="132" cy="105" r="3" fill="#51cf66"/>
      <text x="142" y="109" fill="#f5cf7b" font-size="10" font-weight="700" font-family="monospace">BACKUP</text>
    </svg>`,
    // 08: Website Design & Development — Clean PDF -> Laptop + Phone Visual (No People, No Text Labels)
    '08': `<svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- PDF card on left -->
      <rect x="16" y="34" width="42" height="56" rx="5" fill="#e9e6de" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
      <rect x="22" y="42" width="22" height="9" rx="2" fill="#d63a3a"/>
      <rect x="22" y="57" width="30" height="4" rx="2" fill="#999"/>
      <rect x="22" y="65" width="24" height="4" rx="2" fill="#bbb"/>
      <rect x="22" y="73" width="28" height="9" rx="2" fill="#ccc"/>
      <!-- Gold transition arrow -->
      <path d="M64 62H78M74 57L79 62L74 67" stroke="#f5cf7b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Glowing Laptop on right -->
      <rect x="86" y="22" width="96" height="62" rx="6" fill="#141822" stroke="#e0b354" stroke-width="2.2"/>
      <rect x="92" y="28" width="84" height="50" rx="3" fill="#090b10"/>
      <rect x="97" y="34" width="42" height="6" rx="2" fill="#f5cf7b"/>
      <rect x="97" y="44" width="32" height="4" rx="2" fill="rgba(255,255,255,0.4)"/>
      <rect x="97" y="54" width="24" height="8" rx="4" fill="#e0b354"/>
      <rect x="145" y="34" width="26" height="36" rx="4" fill="rgba(224,179,84,0.22)" stroke="rgba(224,179,84,0.5)"/>
      <path d="M78 86H190L183 93H85L78 86Z" fill="#232836" stroke="rgba(224,179,84,0.45)"/>
      <!-- Smartphone overlapping bottom right -->
      <rect x="166" y="46" width="36" height="64" rx="7" fill="#0b0d13" stroke="#f5cf7b" stroke-width="2.2"/>
      <rect x="171" y="54" width="26" height="46" rx="3" fill="#141822"/>
      <rect x="174" y="60" width="20" height="5" rx="2" fill="#f5cf7b"/>
      <rect x="174" y="69" width="16" height="3" rx="1.5" fill="rgba(255,255,255,0.45)"/>
      <rect x="174" y="84" width="20" height="7" rx="3.5" fill="#e0b354"/>
    </svg>`
  };

  // Render All 8 Services Grid (4x2 centered layout; clicks highlight 3D active card)
  const servicesMount = document.getElementById('servicesGrid8');
  function renderServices(divisionKey = 'all') {
    if (!servicesMount) return;
    const list = divisionKey === 'all'
      ? services
      : services.filter((s) => s.division === divisionKey);
    servicesMount.innerHTML = '';
    list.forEach((s) => {
      const a = document.createElement('a');
      a.className = 'service-visual-card';
      a.href = s.href;
      a.innerHTML = `
        <div class="service-thumb">
          <div class="service-icon-stage">${serviceIcons[s.num] || ''}</div>
          <span class="service-num-pill">${s.num}</span>
        </div>
        <div class="service-card-body">
          <div class="service-card-head">
            <h3>${escapeHtml(s.title)}</h3>
            <span class="service-arrow">→</span>
          </div>
          <p>${escapeHtml(s.desc)}</p>
          <div class="service-tags">
            ${s.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      `;
      a.addEventListener('pointerdown', () => {
        servicesMount.querySelectorAll('.service-visual-card').forEach((c) => c.classList.remove('is-selected'));
        a.classList.add('is-selected');
      });
      servicesMount.appendChild(a);
    });
  }

  // Render Works Grid
  const worksGrid = document.getElementById('worksGrid');
  const countAll = document.getElementById('countAll');
  const workSearch = document.getElementById('workSearch');
  const maxHomeWorks = worksGrid ? Number(worksGrid.dataset.limit || 0) : 0;
  let activeWorkFilter = 'all';
  let activeDitSub = 'all';
  const isDitMovie = (w) => /\bmovie\b/i.test(w.role);
  const isDitDoc = (w) => /documentary/i.test(w.role);
  const isDitWebSeries = (w) => /web series/i.test(w.role);
  const isDitMusicVideo = (w) => /music video/i.test(w.role);
  let ditSubBar = null;
  const controlsWrap = document.querySelector('.portfolio-controls');
  if (controlsWrap && worksGrid) {
    ditSubBar = document.createElement('div');
    ditSubBar.id = 'ditSubFilterBar';
    ditSubBar.className = 'dit-subbar';
    ditSubBar.hidden = true;
    const allDit = works.filter((w) => w.category === 'dit');
    const cMov = allDit.filter(isDitMovie).length;
    const cDoc = allDit.filter(isDitDoc).length;
    const cWeb = allDit.filter(isDitWebSeries).length;
    const cMv = allDit.filter(isDitMusicVideo).length;
    const cTvc = allDit.length - cMov - cDoc - cWeb - cMv;
    ditSubBar.innerHTML = `
      <span class="dit-subbar-label">DIT:</span>
      <button type="button" class="subfilter-btn active" data-dit-sub="all">All DIT (${allDit.length})</button>
      <button type="button" class="subfilter-btn" data-dit-sub="movies">Movies (${cMov})</button>
      <button type="button" class="subfilter-btn" data-dit-sub="documentary">Documentary (${cDoc})</button>
      <button type="button" class="subfilter-btn" data-dit-sub="web-series">Web Series (${cWeb})</button>
      <button type="button" class="subfilter-btn" data-dit-sub="music-videos">Music Videos (${cMv})</button>
      <button type="button" class="subfilter-btn" data-dit-sub="tvc">TVC (${cTvc})</button>
    `;
    controlsWrap.appendChild(ditSubBar);
    ditSubBar.querySelectorAll('[data-dit-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ditSubBar.querySelectorAll('[data-dit-sub]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeDitSub = btn.dataset.ditSub;
        renderWorks('dit', workSearch ? workSearch.value : '');
      });
    });
  }

  if (countAll) countAll.textContent = String(works.length);

  function renderWorks(filter = activeWorkFilter, query = '') {
    if (!worksGrid) return;
    activeWorkFilter = filter;
    if (ditSubBar) ditSubBar.hidden = filter !== 'dit';
    const q = query.trim().toLowerCase();

    let items;
    if (filter === 'photography') {
      worksGrid.innerHTML = '';
      const list = maxHomeWorks > 0 && !q ? stills.slice(0, 40) : stills;
      list.forEach((p, idx) => {
        const card = document.createElement('article');
        card.className = 'work-card';
        card.tabIndex = 0;
        const isFullPhoto = /(collab-|red-editorial-|shoot-|wp-photo-|C7Y|CysF|Cypu|CygO)/.test(p.img);
        const isScenic = /shoot-(09|10|11|12|13)|wp-photo-/.test(p.img);
        card.innerHTML = `
          <div class="work-thumb" style="aspect-ratio:4/3;">
            <img src="${p.img}" alt="RSR Films Photography ${idx + 1}" loading="lazy" decoding="async" style="${isScenic ? 'object-position:50% 42%;' : (isFullPhoto ? 'object-position:50% 18%;' : 'transform:scale(1.08);object-position:50% 22%;')}" />
            <span class="play-badge">VIEW STILL ↗</span>
          </div>
          <div class="work-body">
            <span class="work-role">Photography</span>
            <h3 class="work-title">Editorial &amp; Portrait Still #${String(idx + 1).padStart(2, '0')}</h3>
            <span class="work-client">RSR FILMS • Stills Archive</span>
          </div>
        `;
        const openStill = () => {
          modalBody.innerHTML = `<img src="${p.img}" alt="RSR Films Photography ${idx + 1}" />`;
          modalFoot.innerHTML = `
            <div><strong>Photography Still #${String(idx + 1).padStart(2, '0')}</strong> <span style="color:#9da3b0;">• RSR Films</span></div>
            <a class="btn btn-outline" href="${p.url}" target="_blank" rel="noopener">View on Instagram ↗</a>
          `;
          openModal();
        };
        card.addEventListener('click', openStill);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openStill();
          }
        });
        worksGrid.appendChild(card);
      });
      return;
    }

    if (filter === 'all') {
      items = works;
    } else if (filter === 'dit') {
      items = works.filter((w) => w.category === 'dit');
      if (activeDitSub === 'movies') items = items.filter(isDitMovie);
      else if (activeDitSub === 'documentary') items = items.filter(isDitDoc);
      else if (activeDitSub === 'web-series') items = items.filter(isDitWebSeries);
      else if (activeDitSub === 'music-videos') items = items.filter(isDitMusicVideo);
      else if (activeDitSub === 'tvc') items = items.filter((w) => !isDitMovie(w) && !isDitDoc(w) && !isDitWebSeries(w) && !isDitMusicVideo(w));
    } else {
      items = works.filter((w) => {
        const cats = Array.isArray(w.categories) ? w.categories : [w.category];
        return cats.includes(filter);
      });
    }

    if (q) {
      items = items.filter((w) =>
        `${w.title} ${w.client} ${w.role}`.toLowerCase().includes(q)
      );
    }

    if (maxHomeWorks > 0 && !q) {
      items = items.slice(0, 12);
    }

    worksGrid.innerHTML = '';
    if (!items.length) {
      worksGrid.innerHTML = `<p class="muted">No matching works found for this filter.</p>`;
      return;
    }

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'work-card';
      card.tabIndex = 0;
      const badgeText = item.type === 'youtube'
        ? '▶ PLAY REEL'
        : (item.url.includes('instagram.com') ? '↗ WATCH ON IG' : '↗ OPEN OTT');
      card.innerHTML = `
        <div class="work-thumb">
          <img src="${item.thumb}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" />
          <span class="play-badge">${badgeText}</span>
        </div>
        <div class="work-body">
          <span class="work-role">${escapeHtml(item.role)}</span>
          <h3 class="work-title">${escapeHtml(item.title)}</h3>
          <span class="work-client">${escapeHtml(item.client)}</span>
        </div>
      `;
      card.addEventListener('click', () => openWork(item));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openWork(item);
        }
      });
      worksGrid.appendChild(card);
    });
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderWorks(btn.dataset.filter, workSearch ? workSearch.value : '');
    });
  });
  if (workSearch) {
    workSearch.addEventListener('input', () => renderWorks(activeWorkFilter, workSearch.value));
  }

  // Render Case Studies
  const caseMount = document.getElementById('caseStudiesMount');
  if (caseMount) {
    const maxCases = Number(caseMount.dataset.limit || caseStudies.length);
    caseStudies.slice(0, maxCases).forEach((cs) => {
      const block = document.createElement('article');
      block.className = 'case-card';
      block.innerHTML = `
        <div>
          <span class="eyebrow">${escapeHtml(cs.eyebrow)}</span>
          <h3>${escapeHtml(cs.title)}</h3>
          <p class="muted">${escapeHtml(cs.summary)}</p>
          <div class="case-meta-list">
            <div class="case-meta-row"><span>Client</span><span>${escapeHtml(cs.client)}</span></div>
            <div class="case-meta-row"><span>Services</span><span>${escapeHtml(cs.services)}</span></div>
            <div class="case-meta-row"><span>Deliverables</span><span>${escapeHtml(cs.deliverables)}</span></div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-primary case-play-btn">Watch Full Film ▶</button>
            <a href="case-study.html" class="btn btn-outline">All Case Studies →</a>
          </div>
        </div>
        <div class="case-media">
          <img src="${cs.thumb}" alt="${escapeHtml(cs.title)}" loading="lazy" />
          <span class="play-badge">▶ WATCH FILM</span>
        </div>
      `;
      const play = () => openWork({ type: 'youtube', id: cs.youtubeId, title: cs.title, role: cs.services, client: cs.client, url: cs.url });
      block.querySelector('.case-play-btn').addEventListener('click', play);
      block.querySelector('.case-media').addEventListener('click', play);
      caseMount.appendChild(block);
    });
  }

  // Instagram Reels
  const reelsLinks = document.getElementById('reelsLinks');
  if (reelsLinks) {
    reels.forEach((r) => {
      const a = document.createElement('a');
      a.className = 'reel-pill';
      a.href = r.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = `${r.title} ↗`;
      reelsLinks.appendChild(a);
    });
  }

  // Photography Stills Rhythmic Bands:
  // 1. Green Dress Bento -> 2. Black Blazer Solo -> 3. Tank/Sunset/Orange Bento ->
  // 4. Indoor White Shirt Bento -> 5. Moody/Pink/Brand Stills -> 6. Red Editorial Bento -> 7. Archival Stills
  const stillsCollage = document.getElementById('stillsCollage');
  const stillsGrid = document.getElementById('stillsGrid');
  if (stillsCollage || stillsGrid) {
    let stillSerial = 1;
    const bindStillLightbox = (el, p, label, title) => {
      el.addEventListener('click', () => {
        modalBody.innerHTML = `<img src="${p.img}" alt="${title}" />`;
        modalFoot.innerHTML = `
          <div><strong>${title}</strong> <span style="color:#9da3b0;">• RSR Films</span></div>
          <a class="btn btn-outline" href="${p.url}" target="_blank" rel="noopener">View on Instagram ↗</a>
        `;
        openModal();
      });
    };

    const buildCollageCard = (p, spanClass, labelPrefix) => {
      const n = stillSerial++;
      const tag = `${labelPrefix} #${String(n).padStart(2, '0')}`;
      const isScenic = /shoot-(09|10|11|12|13)/.test(p.img);
      const card = document.createElement('div');
      card.className = `collage-card ${spanClass || ''}`.trim();
      card.innerHTML = `
        <img src="${p.img}" alt="RSR Films ${tag}" loading="lazy" decoding="async" style="${isScenic ? 'object-position:50% 42%;' : ''}" />
        <div class="photo-overlay">
          <span>${tag}</span>
          <span>VIEW ↗</span>
        </div>
      `;
      bindStillLightbox(card, p, tag, `Photography Still #${String(n).padStart(2, '0')}`);
      return card;
    };

    const buildGridCard = (p) => {
      const n = stillSerial++;
      const tag = `STILL #${String(n).padStart(2, '0')}`;
      const isCleanPhoto = /(shoot-|wp-photo-|C7Y|CysF|Cypu|CygO|red-editorial-|collab-)/.test(p.img);
      const isScenic = /shoot-(09|10|11|12|13)|wp-photo-/.test(p.img);
      const card = document.createElement('div');
      card.className = isCleanPhoto ? 'photo-card' : 'photo-card still-crop';
      card.innerHTML = `
        <img src="${p.img}" alt="RSR Films ${tag}" loading="lazy" decoding="async" style="${isScenic ? 'object-position:50% 42%;' : (isCleanPhoto ? 'object-position:50% 18%;' : '')}" />
        <div class="photo-overlay">
          <span>${tag}</span>
          <span>VIEW ↗</span>
        </div>
      `;
      bindStillLightbox(card, p, tag, `Photography Still #${String(n).padStart(2, '0')}`);
      return card;
    };

    const greenItems = stills.slice(0, 7);        // collab-01..07
    const blackSolo = stills.slice(7, 8);         // shoot-08
    const outdoorItems = stills.slice(8, 13);     // shoot-11, 12, 09, 13, 10
    const whiteShirtItems = stills.slice(13, 19); // shoot-04, 03, 05, 02, 07, 06
    const conceptBreakItems = stills.slice(19, 35); // Moody/Pink/TVC/Wepsite (16 frames = 4x4)
    const redItems = stills.slice(35, 40);        // red-editorial-01..05
    const archivalItems = stills.slice(40);       // remaining archival frames

    if (stillsCollage) {
      const greenSpans = ['span-2x2', 'span-tall', 'span-tall', '', '', '', ''];
      greenItems.forEach((p, idx) => stillsCollage.appendChild(buildCollageCard(p, greenSpans[idx], 'FEATURED')));

      const parent = stillsCollage.parentElement;
      const anchor = stillsGrid || null;

      // Black Solo Spotlight
      blackSolo.forEach((p) => {
        const solo = buildCollageCard(p, 'stills-black-spotlight', 'FEATURED');
        parent.insertBefore(solo, anchor);
      });

      // Tank, Sunset & Orange Outdoor Bento
      const outdoorCollage = document.createElement('div');
      outdoorCollage.className = 'collage-grid collage-band';
      ['span-2x2', '', '', '', ''].forEach((sp, i) => {
        if (outdoorItems[i]) outdoorCollage.appendChild(buildCollageCard(outdoorItems[i], sp, 'STILL'));
      });
      parent.insertBefore(outdoorCollage, anchor);

      // Indoor Sitting White Shirt Model Bento Collage
      const whiteShirtCollage = document.createElement('div');
      whiteShirtCollage.className = 'collage-grid collage-band';
      ['span-2x2', 'span-tall', 'span-tall', 'span-wide', '', ''].forEach((sp, i) => {
        if (whiteShirtItems[i]) whiteShirtCollage.appendChild(buildCollageCard(whiteShirtItems[i], sp, 'STILL'));
      });
      parent.insertBefore(whiteShirtCollage, anchor);

      // Visual Concept Break Grid (Moody, B&W, Pink Studio & Brand TVC)
      const breakGrid = document.createElement('div');
      breakGrid.className = 'photo-grid collage-band';
      conceptBreakItems.forEach((p) => breakGrid.appendChild(buildGridCard(p)));
      parent.insertBefore(breakGrid, anchor);

      // Red Editorial Bento Collage (Separated cleanly after Concept Break)
      const redCollage = document.createElement('div');
      redCollage.className = 'collage-grid collage-band';
      ['span-2x2', '', '', '', ''].forEach((sp, i) => {
        if (redItems[i]) redCollage.appendChild(buildCollageCard(redItems[i], sp, 'FEATURED'));
      });
      parent.insertBefore(redCollage, anchor);
    }

    if (stillsGrid) {
      archivalItems.forEach((p) => stillsGrid.appendChild(buildGridCard(p)));
    }
  }

  // BTS Grid (Supports both photos and native MP4 clips)
  const btsGrid = document.getElementById('btsGrid');
  if (btsGrid) {
    const maxBts = Number(btsGrid.dataset.limit || bts.length);
    bts.slice(0, maxBts).forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'photo-card';
      if (p.video) {
        card.innerHTML = `
          <video class="bts-lazy-video" src="${p.video}" poster="${p.img}" loop muted playsinline preload="none" style="width:100%;height:100%;object-fit:cover;display:block;"></video>
          <span class="play-badge" style="opacity:1;">▶ MP4 BTS</span>
          <div class="photo-overlay">
            <span>BTS VIDEO #${String(idx + 1).padStart(2, '0')}</span>
            <span>PLAY ↗</span>
          </div>
        `;
        card.addEventListener('click', () => {
          modalBody.innerHTML = `<video src="${p.video}" poster="${p.img}" controls autoplay playsinline loop style="width:100%;height:100%;max-height:78vh;background:#000;"></video>`;
          modalFoot.innerHTML = `<div><strong>${escapeHtml(p.caption)}</strong> <span style="color:#9da3b0;">• RSR Films BTS MP4</span></div>`;
          openModal();
        });
      } else {
        card.innerHTML = `
          <img src="${p.img}" alt="${escapeHtml(p.caption)}" loading="lazy" decoding="async" />
          <div class="photo-overlay">
            <span>BTS #${String(idx + 1).padStart(2, '0')}</span>
            <span>EXPAND ↗</span>
          </div>
        `;
        card.addEventListener('click', () => {
          modalBody.innerHTML = `<img src="${p.img}" alt="${escapeHtml(p.caption)}" />`;
          modalFoot.innerHTML = `<div><strong>${escapeHtml(p.caption)}</strong> <span style="color:#9da3b0;">• RSR Films BTS</span></div>`;
          openModal();
        });
      }
      btsGrid.appendChild(card);
    });
  }

  // Division Focus Switcher (Client-specific tailored view on index.html)
  const divisionButtons = document.querySelectorAll('.division-pill');
  function applyDivision(key, pushUrl = false) {
    const cfg = divisions[key] || divisions.all;
    if (!cfg) return;

    divisionButtons.forEach((b) => b.classList.toggle('active', b.dataset.division === key));

    const heroKicker = document.getElementById('heroKicker');
    const heroLine1 = document.getElementById('heroLine1');
    const heroLine2 = document.getElementById('heroLine2');
    const heroLine3 = document.getElementById('heroLine3');
    const heroRoles = document.getElementById('heroRoles');
    if (heroKicker) heroKicker.textContent = cfg.kicker;
    if (heroLine1) heroLine1.textContent = cfg.line1;
    if (heroLine2) heroLine2.textContent = cfg.line2;
    if (heroLine3) heroLine3.textContent = cfg.line3 || '';
    if (heroRoles) heroRoles.textContent = cfg.roles;

    // Show/hide home sections cleanly for the selected client intent
    document.querySelectorAll('[data-section-id]').forEach((sec) => {
      const id = sec.dataset.sectionId;
      sec.classList.toggle('is-hidden', !cfg.showSections.includes(id));
    });

    renderServices(key);

    if (worksGrid) {
      const targetBtn = document.querySelector(`.filter-btn[data-filter="${cfg.portfolioFilter}"]`);
      if (targetBtn) {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        targetBtn.classList.add('active');
      }
      renderWorks(cfg.portfolioFilter);
    }

    if (pushUrl) {
      const url = new URL(window.location.href);
      if (key === 'all') url.searchParams.delete('focus');
      else url.searchParams.set('focus', key);
      window.history.replaceState({}, '', url);
    }
  }

  if (divisionButtons.length) {
    divisionButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyDivision(btn.dataset.division, true));
    });
  }

  // Contact form (Email, WhatsApp, Copy Brief)
  const form = document.getElementById('inquiryForm');
  const formStatus = document.getElementById('formStatus');
  const copyBriefBtn = document.getElementById('copyBriefBtn');
  const whatsappBtn = document.getElementById('whatsappBriefBtn');

  function buildBriefText() {
    const fd = new FormData(form);
    return [
      'Project Inquiry for RSR FILMS (rsrfilms.in)',
      `Name: ${fd.get('name') || '-'}`,
      `Company / Brand: ${fd.get('company') || '-'}`,
      `Service Needed: ${fd.get('service') || '-'}`,
      `Email / Phone: ${fd.get('contact') || '-'}`,
      `Timeline: ${fd.get('timeline') || '-'}`,
      `Details: ${fd.get('details') || '-'}`
    ].join('\n');
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const subject = encodeURIComponent(`[rsrfilms.in] Inquiry — ${form.service.value}`);
      const body = encodeURIComponent(buildBriefText());
      window.location.href = `mailto:rsrfilmsmail@gmail.com?subject=${subject}&body=${body}`;
      if (formStatus) formStatus.textContent = 'Opening your email app with the project brief…';
    });
  }
  if (whatsappBtn && form) {
    whatsappBtn.addEventListener('click', () => {
      if (!form.reportValidity()) return;
      const text = encodeURIComponent(buildBriefText());
      window.open(`https://wa.me/918700369077?text=${text}`, '_blank', 'noopener');
      if (formStatus) formStatus.textContent = 'Opening WhatsApp with your project brief…';
    });
  }
  if (copyBriefBtn && form) {
    copyBriefBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildBriefText());
        if (formStatus) formStatus.textContent = 'Brief copied! Send it to rsrfilmsmail@gmail.com or (+91) 8700369077.';
      } catch {
        if (formStatus) formStatus.textContent = 'Copy unavailable — please email rsrfilmsmail@gmail.com directly.';
      }
    });
  }

  // Reveal animations (GPU-friendly opacity + transform transition)
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 80px 0px' }
  );
  reveals.forEach((el) => io.observe(el));

  // Lazy play BTS video only while visible on screen so initial page scroll stays 120fps
  const btsVideos = document.querySelectorAll('.bts-lazy-video');
  if (btsVideos.length) {
    const vio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (entry.isIntersecting) vid.play().catch(() => {});
          else vid.pause();
        });
      },
      { threshold: 0.15 }
    );
    btsVideos.forEach((v) => vio.observe(v));
  }

  // Zero-reflow 120fps Hero Parallax Engine (cached Hero height, compositor transform/opacity only)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroEl = document.getElementById('hero');
  if (!reduceMotion && heroEl) {
    let heroH = heroEl.offsetHeight || 700;
    let lastP = -1;
    let ticking = false;
    window.addEventListener('resize', () => { heroH = heroEl.offsetHeight || 700; }, { passive: true });
    function updateHeroScroll() {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const p = Math.max(0, Math.min(1, y / Math.max(heroH * 0.85, 1)));
      if (Math.abs(p - lastP) > 0.002) {
        lastP = p;
        heroEl.style.setProperty('--hero-p', p.toFixed(3));
      }
    }
    window.addEventListener('scroll', () => {
      if (!ticking && (window.scrollY || 0) <= heroH * 1.15) {
        ticking = true;
        window.requestAnimationFrame(updateHeroScroll);
      }
    }, { passive: true });
    updateHeroScroll();
  }

  // Responsive scale for embedded live Tash Films Creations laptop & iPhone iframes
  function scaleLiveMockups() {
    document.querySelectorAll('.laptop-viewport').forEach((laptopVp) => {
      if (!laptopVp.clientWidth) return;
      const fr = laptopVp.querySelector('iframe');
      if (fr) fr.style.transform = `scale(${(laptopVp.clientWidth / 1280).toFixed(4)})`;
    });
    document.querySelectorAll('.iphone-viewport').forEach((phoneVp) => {
      if (!phoneVp.clientWidth) return;
      const fr = phoneVp.querySelector('iframe');
      if (fr) fr.style.transform = `scale(${(phoneVp.clientWidth / 500).toFixed(4)})`;
    });
  }
  window.addEventListener('resize', scaleLiveMockups);
  scaleLiveMockups();
  // On mobile viewports, iframes use pointer-events:none so touch scroll never traps; tapping opens full interactive preview
  document.querySelectorAll('.laptop-live-shell, .iphone-mockup').forEach((deviceEl) => {
    deviceEl.addEventListener('click', () => {
      if (window.innerWidth <= 760) {
        window.open('demos/tashfilms/index.html', '_blank', 'noopener');
      }
    });
  });

  // Interactive Website Showcase vs macOS App Showcase Toggle inside #website-dev
  document.querySelectorAll('[data-web-pane]').forEach((paneGroup) => {
    // No-op guard; handled by switcher buttons below
  });
  document.querySelectorAll('.web-app-switch').forEach((switchBar) => {
    const card = switchBar.closest('.compare-card');
    if (!card) return;
    const webPane = card.querySelector('[data-showcase-pane="website"]');
    const appPane = card.querySelector('[data-showcase-pane="app"]');
    switchBar.querySelectorAll('[data-switch-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchBar.querySelectorAll('[data-switch-target]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.switchTarget;
        if (webPane) webPane.hidden = target !== 'website';
        if (appPane) appPane.hidden = target !== 'app';
        scaleLiveMockups();
      });
    });
  });

  // Interactive RSR DIT Assist macOS Workstation Renderer (inline inside WebDev App tab + Home #ditSoftware + dit-assist.html)
  const ditAssistMounts = [
    document.getElementById('ditAssistMount'),
    document.getElementById('ditAssistHomeMount'),
    document.getElementById('ditAssistInlineMount')
  ].filter(Boolean);
  const ditModules = window.RSR_DIT_ASSIST_MODULES || [];

  if (ditAssistMounts.length && ditModules.length) {
    const telemetryMeta = {
      offload: { speed: '2.4 GB/s • Offloading A004', pct: 64, endPct: 98, barLabel: 'Offloading A004_C018.mov → MASTER & BACKUP (XXHash64)...' },
      proxy: { speed: 'Apple Silicon Metal GPU • Active', pct: 48, endPct: 88, barLabel: 'Transcoding ProRes 422 + LogC4 → Rec.709 LUT + Burn-In...' },
      project: { speed: 'Auto Hierarchy • Creating Folders', pct: 72, endPct: 100, barLabel: 'Generating 01_Raw_Footage / 02_Transcode & Wrap Report...' },
      security: { speed: 'NVMe & CFexpress • Scanning', pct: 80, endPct: 100, barLabel: 'Checking Mount Health & Frame Checksums (0 Errors)...' },
      share: { speed: 'HTTPS P2P Tunnel • Sending', pct: 55, endPct: 100, barLabel: 'Streaming Encrypted Dailies Direct to Post Team...' }
    };

    ditAssistMounts.forEach((mount) => {
      let currentIdx = 0;
      let autoCycleTimer = null;

      const renderDitWindow = (activeId, isManual = false) => {
        if (isManual && autoCycleTimer) {
          clearInterval(autoCycleTimer);
          autoCycleTimer = null;
        }
        const modIdx = Math.max(0, ditModules.findIndex((m) => m.id === activeId));
        currentIdx = modIdx;
        const mod = ditModules[modIdx] || ditModules[0];
        const meta = telemetryMeta[mod.id] || telemetryMeta.offload;
        const sideHtml = ditModules
          .map((m, i) => `<button type="button" class="pro-side-btn ${m.id === mod.id ? 'active' : ''}" data-dit-tab="${m.id}"><span>0${i + 1}</span><span>${escapeHtml(m.tab)}</span></button>`)
          .join('');
        const cardsHtml = mod.metrics
          .map((row) => `<div class="pro-tele-card"><span>${escapeHtml(row.k)}</span><strong>${escapeHtml(row.v)}</strong></div>`)
          .join('');

        const isHomeCompact = mount.id === 'ditAssistHomeMount';
        const isInline = mount.id === 'ditAssistInlineMount';
        const appScreenHtml = `
          <div class="pro-mac-shell">
            <div class="pro-mac-bezel">
              <div class="pro-mac-viewport">
                <div class="pro-app-topbar">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <div class="mac-dots"><span></span><span></span><span></span></div>
                    <span style="font-family:var(--font-mono);font-size:0.66rem;color:var(--text-muted);">RSR DIT Assist — macOS v0.1.0</span>
                  </div>
                  <span class="pro-app-status">● ${escapeHtml(meta.speed)}</span>
                </div>
                <div class="pro-app-body">
                  <div class="pro-app-sidebar">
                    <div class="pro-app-brand">
                      <img src="assets/rsr-dit-assist-logo.png" alt="RSR DIT Assist" />
                      <span>DIT Assist</span>
                    </div>
                    ${sideHtml}
                  </div>
                  <div class="pro-app-canvas">
                    <div>
                      <div class="pro-canvas-head">
                        <div>
                          <span class="work-role">${escapeHtml(mod.badge)}</span>
                          <h4>${escapeHtml(mod.title)}</h4>
                        </div>
                      </div>
                      <p class="pro-canvas-desc">${escapeHtml(mod.summary)}</p>
                    </div>
                    <div class="pro-progress-wrap">
                      <div class="pro-progress-meta"><span>${escapeHtml(meta.barLabel)}</span><span class="pro-pct-val">${meta.pct}%</span></div>
                      <div class="pro-progress-track"><div class="pro-progress-fill" style="width:${meta.pct}%;"></div></div>
                    </div>
                    <div class="pro-telemetry-grid">${cardsHtml}</div>
                    <div class="pro-app-foot">
                      <span style="font-family:var(--font-mono);font-size:0.64rem;color:var(--muted);">Step 0${modIdx + 1}/0${ditModules.length} • Live Pipeline • Rust + Swift</span>
                      ${isInline ? `<a href="dit-assist.html" class="btn btn-primary" style="padding:6px 12px;font-size:0.74rem;">Full App Specs →</a>` : ''}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="laptop-base"></div>
          </div>
        `;

        if (isInline) {
          mount.innerHTML = appScreenHtml;
        } else {
          mount.innerHTML = `
            <div class="software-grid">
              ${appScreenHtml}
              <div>
                <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
                  <img src="assets/rsr-dit-assist-logo.png" alt="RSR DIT Assist Logo" style="width:58px;height:58px;border-radius:14px;border:1px solid var(--line-gold);" />
                  <div>
                    <span class="eyebrow" style="margin-bottom:2px;">IN-HOUSE MACOS SOFTWARE</span>
                    <h3 style="margin:0;font-size:1.35rem;">RSR DIT Assist</h3>
                  </div>
                </div>
                <p class="muted" style="font-size:0.92rem;">
                  Built specifically for macOS by <strong>Rahul Singh Rathore (RSR FILMS)</strong> using a native <strong>Rust core</strong>, <strong>Apple Silicon Swift Media Engine</strong>, and <strong>Metal GPU</strong> pipeline—tested across demanding commercial, automotive TVC, and OTT workflows.
                </p>
                <div class="camera-badges">
                  <span>XXHash64 • MD5 • SHA-256 • MHL</span>
                  <span>ProRes • Avid MXF • H.264 / HEVC</span>
                  <span>ARRI • RED • Sony • Canon • DJI • Apple Log</span>
                </div>
                <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:12px;">
                  ${isHomeCompact ? `<a href="dit-assist.html" class="btn btn-primary">Explore Full Mac App Specs →</a>` : `<a href="https://wa.me/918700369077?text=Hi%20RSR%20Films%2C%20I%20want%20a%20live%20demo%20of%20RSR%20DIT%20Assist%20(macOS)." target="_blank" rel="noopener" class="btn btn-primary">Request Live Mac Demo ↗</a>`}
                  <a href="portfolio.html?filter=dit" class="btn btn-outline">54 Verified DIT Credits →</a>
                </div>
              </div>
            </div>
          `;
        }

        // Smooth deterministic progress advance per step
        const barEl = mount.querySelector('.pro-progress-fill');
        const pctEl = mount.querySelector('.pro-pct-val');
        if (barEl && pctEl) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              barEl.style.width = `${meta.endPct}%`;
              pctEl.textContent = `${meta.endPct}%`;
            });
          });
        }

        mount.querySelectorAll('[data-dit-tab]').forEach((btn) => {
          btn.addEventListener('click', () => renderDitWindow(btn.dataset.ditTab, true));
        });
      };

      renderDitWindow(ditModules[0].id, false);
      autoCycleTimer = setInterval(() => {
        if (!mount.closest('[hidden]')) {
          currentIdx = (currentIdx + 1) % ditModules.length;
          renderDitWindow(ditModules[currentIdx].id, false);
        }
      }, 3600);
    });
  }

  // Initial render + check ?focus= query param
  const params = new URLSearchParams(window.location.search);
  const initialFocus = params.get('focus');
  const initialFilter = params.get('filter');
  if (divisionButtons.length && initialFocus && divisions[initialFocus]) {
    applyDivision(initialFocus, false);
  } else {
    renderServices('all');
    if (initialFilter) {
      const btn = document.querySelector(`.filter-btn[data-filter="${initialFilter}"]`);
      if (btn) {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      }
      renderWorks(initialFilter);
    } else {
      renderWorks('all');
    }
  }
})();
