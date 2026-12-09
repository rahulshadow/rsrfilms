(() => {
  const config = window.TASH_CONFIG || {};
  const cameraReels = window.TASH_CAMERA_REELS || [];
  const btsItems = window.TASH_BTS || [];
  const brands = window.TASH_BRANDS || [];
  const services = window.TASH_SERVICES || [];
  const works = window.TASH_WORKS || [];
  const highlights = window.TASH_HIGHLIGHTS || [];

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  // ========================================================================
  // 1. CREATIVE FILM-REEL OPENING PRELOADER + CAMERA ZOOM-OUT
  // ========================================================================
  const preloader = document.getElementById("reelPreloader");
  const reelCounter = document.getElementById("reelCounter");
  const reelProgressFill = document.getElementById("reelProgressFill");
  const skipIntroBtn = document.getElementById("skipIntroBtn");
  const replayIntroBtn = document.getElementById("replayIntroBtn");
  let introTimer = null;

  function finishIntro() {
    if (introTimer) {
      clearInterval(introTimer);
      introTimer = null;
    }
    if (preloader) preloader.classList.add("is-opening");
    document.body.classList.remove("is-intro-active");
    document.body.classList.add("is-hero-ready");

    setTimeout(() => {
      if (preloader) preloader.classList.add("is-done");
    }, 650);
  }

  function startIntro() {
    if (!preloader) {
      document.body.classList.remove("is-intro-active");
      document.body.classList.add("is-hero-ready");
      return;
    }

    if (introTimer) clearInterval(introTimer);
    document.body.classList.add("is-intro-active");
    document.body.classList.remove("is-hero-ready");
    preloader.classList.remove("is-opening", "is-done");

    let frame = 0;
    const totalFrames = 24;
    if (reelCounter) reelCounter.textContent = "00 / 24 FPS";
    if (reelProgressFill) reelProgressFill.style.width = "0%";

    introTimer = setInterval(() => {
      frame += 1;
      const pct = Math.round((frame / totalFrames) * 100);
      if (reelCounter) reelCounter.textContent = `${String(frame).padStart(2, "0")} / 24 FPS`;
      if (reelProgressFill) reelProgressFill.style.width = `${pct}%`;

      if (frame >= totalFrames) {
        finishIntro();
      }
    }, 60);
  }

  if (skipIntroBtn) skipIntroBtn.addEventListener("click", finishIntro);
  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (window.location.search.includes("showcase=1")) {
        if (preloader) preloader.remove();
        document.body.classList.remove("is-intro-active");
        document.body.classList.add("is-hero-ready");
      } else {
        startIntro();
      }
    });
  }

  const isShowcaseMode = window.location.search.includes("showcase=1");
  if (isShowcaseMode) {
    if (preloader) preloader.remove();
    document.body.classList.remove("is-intro-active");
    document.body.classList.add("is-hero-ready");
  } else {
    startIntro();
  }

  // Hero Crossfading Production Slider + Subtle Mouse Parallax
  const heroSlidesWrap = document.getElementById("heroSlides");
  const heroSection = document.getElementById("hero");
  const heroSlides = heroSlidesWrap ? Array.from(heroSlidesWrap.querySelectorAll(".hero-slide")) : [];
  const heroSlideDots = document.getElementById("heroSlideDots");
  const heroSlideCaption = document.getElementById("heroSlideCaption");
  let heroSlideIdx = 0;
  let heroSlideTimer = null;

  function showHeroSlide(idx) {
    if (!heroSlides.length) return;
    heroSlideIdx = ((idx % heroSlides.length) + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle("active", i === heroSlideIdx));
    if (heroSlideCaption) {
      heroSlideCaption.textContent = heroSlides[heroSlideIdx].dataset.caption || "4K ANAMORPHIC • 24FPS";
    }
    if (heroSlideDots) {
      heroSlideDots.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === heroSlideIdx));
    }
  }

  if (heroSlideDots && heroSlides.length) {
    heroSlideDots.innerHTML = heroSlides
      .map((_, i) => `<button type="button" class="hero-dot ${i === 0 ? "active" : ""}" aria-label="Show hero frame ${i + 1}"></button>`)
      .join("");
    heroSlideDots.querySelectorAll(".hero-dot").forEach((dot, i) => {
      dot.addEventListener("click", () => {
        showHeroSlide(i);
        resetHeroTimer();
      });
    });
  }

  function resetHeroTimer() {
    if (heroSlideTimer) clearInterval(heroSlideTimer);
    if (heroSlides.length > 1) {
      heroSlideTimer = setInterval(() => showHeroSlide(heroSlideIdx + 1), 4600);
    }
  }
  resetHeroTimer();

  if (heroSection && heroSlidesWrap) {
    heroSection.addEventListener("mousemove", (e) => {
      if (!document.body.classList.contains("is-hero-ready")) return;
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroSlidesWrap.style.transform = `scale(1.06) translate3d(${(-nx * 16).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0)`;
    });
  }

  // ========================================================================
  // 2. SCROLL-DRIVEN 3D CAMERA RIG -> MONITOR DISPLAY -> ZOOM OUT TO BTS
  // ========================================================================
  const cameraStage = document.getElementById("cameraStage");
  const camRig3d = document.getElementById("camRig3d");
  const magReelLeft = document.getElementById("magReelLeft");
  const magReelRight = document.getElementById("magReelRight");
  const monitorScreen = document.getElementById("monitorScreen");
  const monitorClipCode = document.getElementById("monitorClipCode");
  const monitorSpecs = document.getElementById("monitorSpecs");
  const stagePhaseLabel = document.getElementById("stagePhaseLabel");
  const stageTimecode = document.getElementById("stageTimecode");
  const stageHintText = document.getElementById("stageHintText");
  const stageProgressBar = document.getElementById("stageProgressBar");
  const btsBackdropWall = document.getElementById("btsBackdropWall");
  const btsWallGrid = document.getElementById("btsWallGrid");
  const phasePills = document.querySelectorAll(".phase-pill");

  // Populate Dedicated Permanent BTS Photos & Video Reels Gallery (#btsGalleryGrid)
  const btsGalleryGrid = document.getElementById("btsGalleryGrid");
  if (btsGalleryGrid && btsItems.length) {
    btsGalleryGrid.innerHTML = btsItems
      .map(
        (b, idx) => `
      <article class="bts-gallery-card reveal" tabindex="0" data-bts-idx="${idx}" style="border-top: 2px solid ${escapeHtml(b.accent)};">
        <div class="bts-gallery-media">
          <img src="${escapeHtml(b.thumb || "assets/hero-set.jpg")}" alt="${escapeHtml(b.title)}" loading="lazy" />
          <div class="bts-gallery-overlay">
            <span class="work-cat-badge">${escapeHtml(b.unit)}</span>
            <span class="work-open-badge">${b.ytId ? "▶ WATCH BTS ↗" : "EXPAND ↗"}</span>
          </div>
          <span class="bts-thumb-badge">${escapeHtml(b.badge || b.tag)}</span>
        </div>
        <div class="bts-gallery-body">
          <span class="work-role">${escapeHtml(b.tag)}</span>
          <h3>${escapeHtml(b.title)}</h3>
          <p>${escapeHtml(b.detail)}</p>
        </div>
      </article>
    `
      )
      .join("");

    btsGalleryGrid.querySelectorAll(".bts-gallery-card").forEach((card) => {
      const openBts = () => {
        const b = btsItems[parseInt(card.dataset.btsIdx || "0", 10)];
        if (!b) return;
        openProjectModal({
          title: b.title,
          client: "Tash Films Creations — Behind The Scenes",
          categoryLabel: b.tag,
          role: b.unit,
          accent: b.accent,
          monogram: b.badge || "BTS",
          thumb: b.thumb,
          fallbackThumb: "assets/hero-set.jpg",
          ytId: b.ytId || "",
          tagline: b.detail,
          highlights: [b.unit, b.tag, b.badge || "On-Set Production"]
        });
      };
      card.addEventListener("click", openBts);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openBts();
        }
      });
    });
  }

  // Populate BTS Backdrop Wall with real thumbnails & badges
  if (btsWallGrid && btsItems.length) {
    btsWallGrid.innerHTML = btsItems
      .map(
        (b) => `
      <article class="bts-wall-card" style="border-top: 2px solid ${escapeHtml(b.accent)};">
        <div class="bts-wall-thumb">
          <img src="${escapeHtml(b.thumb || "assets/hero-set.jpg")}" alt="${escapeHtml(b.title)}" loading="lazy" />
          <span class="bts-thumb-badge">${escapeHtml(b.badge || b.tag)}</span>
        </div>
        <div class="bts-wall-body">
          <div class="bts-wall-card-top">
            <span style="color:${escapeHtml(b.accent)};">${escapeHtml(b.unit)}</span>
            <span style="color:#9ca3af;">${escapeHtml(b.tag)}</span>
          </div>
          <h4>${escapeHtml(b.title)}</h4>
          <p>${escapeHtml(b.detail)}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  let activeMonitorCat = "all";
  let filteredReels = cameraReels;
  let activeClipIdx = 0;
  let manualClipOverride = false;

  const monitorScrubber = document.getElementById("monitorScrubber");
  const monitorCatBtns = document.querySelectorAll(".mcat-btn");

  function getFilteredReels() {
    if (activeMonitorCat === "all") return cameraReels;
    return cameraReels.filter((c) => c.catKey === activeMonitorCat);
  }

  let scrubberButtons = [];
  let monImgEl = null;
  let monTagEl = null;
  let monTitleEl = null;
  let monSubtitleEl = null;

  function attachThumbFallback(img, fallbackSrc) {
    if (!img || !fallbackSrc) return;
    img.dataset.fallback = fallbackSrc;
    if (img.dataset.boundFallback) return;
    img.dataset.boundFallback = "1";
    const swap = () => {
      if (img.dataset.swapped) return;
      img.dataset.swapped = "1";
      img.src = img.dataset.fallback || fallbackSrc;
    };
    img.addEventListener("error", swap);
    img.addEventListener("load", () => {
      if (img.naturalWidth > 0 && img.naturalWidth <= 120) swap();
    });
  }

  function buildMonitorScrubber() {
    if (!monitorScrubber) return;
    monitorScrubber.innerHTML = filteredReels
      .map(
        (c, i) =>
          `<button type="button" class="scrub-chip ${i === activeClipIdx ? "active" : ""}" data-scrub-idx="${i}">${escapeHtml(c.monogram)} · ${escapeHtml(c.title.split("—")[0].trim())}</button>`
      )
      .join("");
    scrubberButtons = Array.from(monitorScrubber.querySelectorAll(".scrub-chip"));
    scrubberButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        manualClipOverride = true;
        const idx = parseInt(btn.dataset.scrubIdx || "0", 10);
        renderMonitorClip(idx);
      });
    });
  }

  function updateScrubberActive(idx) {
    if (!monitorScrubber || !scrubberButtons.length) return;
    scrubberButtons.forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
    });
    const activeBtn = scrubberButtons[idx];
    if (activeBtn) {
      const targetLeft = activeBtn.offsetLeft - monitorScrubber.clientWidth / 2 + activeBtn.clientWidth / 2;
      monitorScrubber.scrollLeft = Math.max(0, targetLeft);
    }
  }

  function ensureMonitorDom() {
    if (!monitorScreen || monImgEl) return;
    monitorScreen.innerHTML = `
      <img class="monitor-screen-img" src="" alt="" />
      <div class="monitor-screen-scrim"></div>
      <span class="monitor-screen-tag"></span>
      <div class="monitor-screen-info">
        <h3></h3>
        <p></p>
      </div>
    `;
    monImgEl = monitorScreen.querySelector(".monitor-screen-img");
    monTagEl = monitorScreen.querySelector(".monitor-screen-tag");
    monTitleEl = monitorScreen.querySelector(".monitor-screen-info h3");
    monSubtitleEl = monitorScreen.querySelector(".monitor-screen-info p");
  }

  function renderMonitorClip(idx, rebuildScrubber = false) {
    filteredReels = getFilteredReels();
    if (!filteredReels.length || !monitorScreen) return;
    ensureMonitorDom();
    if (rebuildScrubber || scrubberButtons.length !== filteredReels.length) {
      buildMonitorScrubber();
    }

    const safeIdx = ((idx % filteredReels.length) + filteredReels.length) % filteredReels.length;
    activeClipIdx = safeIdx;
    const clip = filteredReels[safeIdx];

    if (monitorClipCode) {
      monitorClipCode.textContent = `CLIP ${String(safeIdx + 1).padStart(2, "0")} / ${String(filteredReels.length).padStart(2, "0")}`;
    }
    if (monitorSpecs) monitorSpecs.textContent = clip.specs;

    monitorScreen.style.background = `radial-gradient(circle at 75% 25%, ${clip.accent}45, transparent 58%), linear-gradient(145deg, #131823, #07090e)`;
    if (monImgEl) {
      delete monImgEl.dataset.swapped;
      attachThumbFallback(monImgEl, clip.fallbackThumb);
      monImgEl.alt = clip.title;
      monImgEl.src = clip.thumb || clip.fallbackThumb;
    }
    if (monTagEl) monTagEl.textContent = clip.category;
    if (monTitleEl) monTitleEl.textContent = clip.title;
    if (monSubtitleEl) monSubtitleEl.textContent = clip.subtitle;
    updateScrubberActive(safeIdx);
  }

  monitorCatBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      manualClipOverride = true;
      activeMonitorCat = btn.dataset.mcat || "all";
      monitorCatBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderMonitorClip(0, true);
    });
  });

  renderMonitorClip(0, true);

  const clipPrevBtn = document.getElementById("clipPrevBtn");
  const clipNextBtn = document.getElementById("clipNextBtn");
  const clipInspectBtn = document.getElementById("clipInspectBtn");

  if (clipPrevBtn) {
    clipPrevBtn.addEventListener("click", () => {
      manualClipOverride = true;
      renderMonitorClip(activeClipIdx - 1);
    });
  }
  if (clipNextBtn) {
    clipNextBtn.addEventListener("click", () => {
      manualClipOverride = true;
      renderMonitorClip(activeClipIdx + 1);
    });
  }
  if (clipInspectBtn) {
    clipInspectBtn.addEventListener("click", () => {
      const clip = filteredReels[activeClipIdx];
      const work = works.find((w) => w.id === clip.workId) || works[0];
      if (work) openProjectModal(work);
    });
  }

  // Click phase pills (or BTS nav links) to jump cleanly to that scroll position in cameraStage
  function jumpToCameraPhase(phaseValue) {
    if (!cameraStage) return;
    manualClipOverride = false;
    const targetProgress = parseFloat(phaseValue || "0");
    const maxScroll = cameraStage.offsetHeight - window.innerHeight;
    const targetY = cameraStage.offsetTop + maxScroll * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  phasePills.forEach((pill) => {
    pill.addEventListener("click", () => jumpToCameraPhase(pill.dataset.phase));
  });

  document.querySelectorAll("[data-jump-phase]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      jumpToCameraPhase(link.dataset.jumpPhase);
    });
  });

  // Delta-time normalized 120fps RAF loop (zero DOM thrashing, pauses when offscreen)
  const followFocusWheel = document.getElementById("followFocusWheel");
  let targetProgress = 0;
  let currentProgress = 0;
  let mouseAimX = 0;
  let mouseAimY = 0;
  let curMouseX = 0;
  let curMouseY = 0;
  let lastNow = 0;
  let lastPhaseIdx = -1;
  let lastTimecode = "";
  let stageInView = true;

  if (cameraStage) {
    cameraStage.addEventListener("mousemove", (e) => {
      const r = cameraStage.getBoundingClientRect();
      mouseAimX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      mouseAimY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    cameraStage.addEventListener("mouseleave", () => {
      mouseAimX = 0;
      mouseAimY = 0;
    });
  }

  let rigRafId = null;
  function scheduleRig() {
    if (!rigRafId && stageInView && !isShowcaseMode) {
      rigRafId = requestAnimationFrame(animateCameraRig);
    }
  }

  function updateStageTarget() {
    if (!cameraStage || isShowcaseMode) return;
    const rect = cameraStage.getBoundingClientRect();
    stageInView = rect.bottom >= -120 && rect.top <= window.innerHeight + 120;
    const scrollable = Math.max(1, cameraStage.offsetHeight - window.innerHeight);
    targetProgress = clamp(-rect.top / scrollable, 0, 1);
    if (stageInView) scheduleRig();
  }

  if (!isShowcaseMode) {
    window.addEventListener("scroll", () => {
      manualClipOverride = false;
      updateStageTarget();
    }, { passive: true });
    window.addEventListener("resize", updateStageTarget);
    updateStageTarget();
  }

  function animateCameraRig(now = 0) {
    rigRafId = null;
    const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 1 / 60;
    lastNow = now;

    if (!stageInView || isShowcaseMode) return;

    const smoothFactor = 1 - Math.exp(-13 * dt);
    const mouseFactor = 1 - Math.exp(-9 * dt);
    currentProgress = lerp(currentProgress, targetProgress, smoothFactor);
    curMouseX = lerp(curMouseX, mouseAimX, mouseFactor);
    curMouseY = lerp(curMouseY, mouseAimY, mouseFactor);

    const p = currentProgress;
    const floatY = Math.sin(now * 0.0014) * 3.5;

    if (stageProgressBar) {
      stageProgressBar.style.transform = `scaleX(${p.toFixed(4)})`;
    }

    // Spin 35mm film reels & follow focus wheel proportionally to scroll
    const reelDeg = p * 980;
    if (magReelLeft) magReelLeft.style.transform = `rotate3d(0, 0, 1, ${reelDeg.toFixed(1)}deg)`;
    if (magReelRight) magReelRight.style.transform = `rotate3d(0, 0, 1, ${(reelDeg * 1.15).toFixed(1)}deg)`;
    if (followFocusWheel) followFocusWheel.style.transform = `rotate3d(0, 0, 1, ${(p * 720).toFixed(1)}deg)`;

    // Timecode ticks with scroll (only mutate DOM when text actually changes)
    if (stageTimecode) {
      const secs = Math.floor(p * 24);
      const frames = Math.floor((p * 576) % 24);
      const nextTc = `TC 01:00:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
      if (nextTc !== lastTimecode) {
        lastTimecode = nextTc;
        stageTimecode.textContent = nextTc;
      }
    }

    // 3-Phase 3D Camera Choreography
    let rotY = 0;
    let rotX = 0;
    let transZ = 0;
    let transY = 0;
    let scale = 1;
    let camOpacity = 1;
    let btsOpacity = 0;
    let btsScale = 0.94;
    let nextPhase = 0;

    if (p < 0.22) {
      const t = p / 0.22;
      rotY = lerp(-24, -4, t);
      rotX = lerp(9, 2, t);
      transZ = lerp(-60, 45, t);
      scale = lerp(0.84, 1.03, t);
      nextPhase = 0;
    } else if (p < 0.72) {
      const t = (p - 0.22) / 0.5;
      rotY = lerp(-4, 5, t);
      rotX = lerp(2, -2, t);
      transZ = lerp(45, 30, t);
      scale = lerp(1.03, 1.0, t);
      nextPhase = 1;
    } else {
      const t = (p - 0.72) / 0.28;
      rotY = lerp(5, 18, t);
      rotX = lerp(-2, 10, t);
      transZ = lerp(30, -320, t);
      transY = lerp(0, 140, t);
      scale = lerp(1.0, 0.48, t);
      camOpacity = clamp(1 - t / 0.58, 0, 1);
      btsOpacity = clamp(t / 0.45, 0, 1);
      btsScale = lerp(0.94, 1.0, btsOpacity);
      nextPhase = 2;
    }

    if (nextPhase !== lastPhaseIdx) {
      lastPhaseIdx = nextPhase;
      setActivePhasePill(nextPhase);
      if (nextPhase === 0) {
        if (stagePhaseLabel) stagePhaseLabel.textContent = "PHASE 01 // CAMERA DOLLY IN";
        if (stageHintText) stageHintText.textContent = "Scrolling zooms camera in & cycles projects immediately";
      } else if (nextPhase === 1) {
        if (stagePhaseLabel) stagePhaseLabel.textContent = "PHASE 02 // CAMERA DISPLAY REEL";
        if (stageHintText) stageHintText.textContent = "Projects playing inside camera monitor — keep scrolling for BTS zoom-out";
      } else {
        if (stagePhaseLabel) stagePhaseLabel.textContent = "PHASE 03 // CAMERA ZOOM OUT → BTS";
        if (stageHintText) stageHintText.textContent = "Behind-the-Scenes production units revealed";
      }
    }

    // Cycle projects smoothly from the start of camera zoom-in (p = 0 -> 0.72)
    if (p < 0.72 && !manualClipOverride && filteredReels.length) {
      const clipT = clamp(p / 0.72, 0, 0.9999);
      const clipIndex = Math.min(
        filteredReels.length - 1,
        Math.floor(clipT * filteredReels.length)
      );
      if (clipIndex !== activeClipIdx) renderMonitorClip(clipIndex);
    }

    if (camRig3d) {
      const finalRotY = rotY + curMouseX * 4.5;
      const finalRotX = rotX - curMouseY * 3.0;
      camRig3d.style.transform = `translate3d(0, ${(transY + floatY).toFixed(1)}px, ${transZ.toFixed(1)}px) rotateY(${finalRotY.toFixed(2)}deg) rotateX(${finalRotX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      camRig3d.style.opacity = camOpacity.toFixed(3);
      camRig3d.style.pointerEvents = camOpacity > 0.25 ? "auto" : "none";
    }

    if (btsBackdropWall) {
      btsBackdropWall.style.opacity = btsOpacity.toFixed(3);
      btsBackdropWall.style.transform = `translate3d(0, 0, 0) scale(${btsScale.toFixed(3)})`;
      btsBackdropWall.classList.toggle("is-visible", btsOpacity > 0.55);
    }

    scheduleRig();
  }

  function setActivePhasePill(index) {
    phasePills.forEach((pill, i) => {
      pill.classList.toggle("active", i === index);
    });
  }

  scheduleRig();

  // ========================================================================
  // 3. BRAND TICKER, HIGHLIGHTS, SERVICES & FILTERABLE PORTFOLIO
  // ========================================================================
  const ticker = document.getElementById("brandsTicker");
  if (ticker && brands.length) {
    const items = [...brands, ...brands];
    ticker.innerHTML = items
      .map((b) => `<span>${escapeHtml(b)}</span><span class="dot">•</span>`)
      .join("");
  }

  const highlightsEl = document.getElementById("highlightsPills");
  if (highlightsEl) {
    highlightsEl.innerHTML = highlights
      .map(
        (h, idx) =>
          `<button type="button" class="highlight-chip highlight-chip-btn" data-hl-idx="${idx}" title="${escapeHtml(h.title || h.tag)}">${escapeHtml(h.icon)} ${escapeHtml(h.label)} ↗</button>`
      )
      .join("");

    highlightsEl.querySelectorAll(".highlight-chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = highlights[parseInt(btn.dataset.hlIdx || "0", 10)];
        if (!h) return;
        openProjectModal({
          title: h.title || h.label,
          client: "Tash Films Creations — Production Slate",
          categoryLabel: h.tag,
          role: "IG Story Highlight",
          accent: "#d4a24c",
          monogram: h.label.toUpperCase(),
          thumb: h.thumb || "assets/bts-palace.jpg",
          fallbackThumb: "assets/bts-palace.jpg",
          ytId: h.ytId || "",
          tagline: `Official production highlight from @tashfilms.creations — choose where to watch below.`,
          highlights: [h.tag, "Verified Production", "@tashfilms.creations"]
        });
      });
    });
  }

  // Clean baseline render (no mouse-tilt glitching on cards)

  const servicesGrid = document.getElementById("servicesGrid");
  if (servicesGrid) {
    servicesGrid.innerHTML = services
      .map(
        (s) => `
      <article class="service-card reveal">
        <div class="service-thumb">
          <img src="${escapeHtml(s.thumb || "assets/hero-set.jpg")}" alt="${escapeHtml(s.title)}" loading="lazy" />
        </div>
        <div class="service-body">
          <span class="service-index">${escapeHtml(s.index)}</span>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.description)}</p>
          <div class="service-tags">
            ${s.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  const countAll = document.getElementById("countAll");
  const countTvc = document.getElementById("countTvc");
  const countOtt = document.getElementById("countOtt");
  const countMusic = document.getElementById("countMusic");

  if (countAll) countAll.textContent = String(works.length);
  if (countTvc) countTvc.textContent = String(works.filter((w) => w.category === "tvc").length);
  if (countOtt) countOtt.textContent = String(works.filter((w) => w.category === "ott").length);
  if (countMusic) countMusic.textContent = String(works.filter((w) => w.category === "music").length);

  const worksGrid = document.getElementById("worksGrid");
  const modal = document.getElementById("projectModal");
  const modalVisual = document.getElementById("modalVisual");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  const modalBackdrop = document.getElementById("modalBackdrop");

  function renderWorks(filter = "all") {
    if (!worksGrid) return;
    const filtered = filter === "all" ? works : works.filter((w) => w.category === filter);
    worksGrid.innerHTML = "";

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "work-card";
      card.tabIndex = 0;
      const accent = item.accent || "#d4a24c";

      card.innerHTML = `
        <div class="work-poster" style="background: radial-gradient(circle at 80% 20%, ${accent}38, transparent 58%), linear-gradient(155deg, #161923, #0b0d12);">
          <img class="work-poster-thumb" src="${escapeHtml(item.thumb || item.fallbackThumb || "assets/bts-studio.svg")}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <div class="work-poster-scrim"></div>
          <div class="work-poster-top">
            <span class="work-cat-badge">${escapeHtml(item.categoryLabel)}</span>
            <span class="work-open-badge">${item.ytId ? "▶ VIDEO / DETAILS ↗" : "DETAILS ↗"}</span>
          </div>
          <div class="work-monogram">${escapeHtml(item.monogram)}</div>
        </div>
        <div class="work-body">
          <span class="work-role">${escapeHtml(item.role)}</span>
          <h3 class="work-title">${escapeHtml(item.title)}</h3>
          <p class="work-tagline">${escapeHtml(item.tagline)}</p>
        </div>
      `;
      attachThumbFallback(card.querySelector(".work-poster-thumb"), item.fallbackThumb || "assets/bts-studio.svg");

      card.addEventListener("click", () => openProjectModal(item));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(item);
        }
      });

      worksGrid.appendChild(card);
    });
  }

  function openProjectModal(item) {
    if (!modal || !modalVisual || !modalContent) return;
    const accent = item.accent || "#d4a24c";
    const ytBtn = item.ytId
      ? `<a class="btn btn-primary" href="https://www.youtube.com/watch?v=${escapeHtml(item.ytId)}" target="_blank" rel="noopener">Watch on YouTube ↗</a>`
      : "";
    modalVisual.style.background = `linear-gradient(155deg, rgba(16,20,29,0.55), rgba(7,8,11,0.92)), url('${escapeHtml(item.thumb || item.fallbackThumb || "assets/hero-set.jpg")}') center/cover`;
    modalVisual.innerHTML = `
      <span class="work-cat-badge">${escapeHtml(item.categoryLabel)} · ${escapeHtml(item.client)}</span>
      <div class="work-monogram" style="margin-top: 0.9rem;">${escapeHtml(item.monogram)}</div>
    `;
    modalContent.innerHTML = `
      <span class="work-role">${escapeHtml(item.role)}</span>
      <h3 id="modalTitle" style="margin: 0.35rem 0 0.6rem; font-size: 1.4rem;">${escapeHtml(item.title)}</h3>
      <p style="margin: 0; color: #9ca3af;">${escapeHtml(item.tagline)}</p>
      <div class="modal-highlights">
        ${(item.highlights || []).map((h) => `<span>${escapeHtml(h)}</span>`).join("")}
      </div>
      <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
        ${ytBtn}
        <a class="btn ${item.ytId ? "btn-ghost" : "btn-primary"}" href="${escapeHtml(config.instagramUrl || "https://www.instagram.com/tashfilms.creations/")}" target="_blank" rel="noopener">View on Instagram ↗</a>
        <a class="btn btn-outline" href="#contact" id="modalBookBtn">Inquire Similar Project</a>
      </div>
    `;

    const modalBookBtn = document.getElementById("modalBookBtn");
    if (modalBookBtn) {
      modalBookBtn.addEventListener("click", closeModal);
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderWorks(btn.dataset.filter || "all");
    });
  });

  // Make all "Trusted By Iconic Brands & Labels" pills clickable to open their project modal
  document.querySelectorAll(".client-pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const workId = btn.dataset.workId;
      const work = works.find((w) => w.id === workId);
      if (work) openProjectModal(work);
    });
  });

  renderWorks("all");

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Booking Form
  const bookingForm = document.getElementById("bookingForm");
  const formStatus = document.getElementById("formStatus");
  if (bookingForm && formStatus) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const email = document.getElementById("clientEmail").value.trim();
      const type = document.getElementById("projectType").value;
      const city = document.getElementById("shootCity").value.trim() || "TBD";
      const brief = document.getElementById("projectBrief").value.trim();

      if (!name || !email || !brief) {
        formStatus.textContent = "Please fill in your name, email, and project brief.";
        return;
      }

      const subject = encodeURIComponent(`[Production Inquiry] ${type} — ${name}`);
      const body = encodeURIComponent(
        `Name / Agency: ${name}\nEmail: ${email}\nFormat: ${type}\nTarget Locations: ${city}\n\nBrief:\n${brief}`
      );
      const mailtoHref = `mailto:${config.email || "hello@tashfilmscreations.com"}?subject=${subject}&body=${body}`;

      formStatus.innerHTML = `Brief ready! <a href="${mailtoHref}" style="color:#f3d285;text-decoration:underline;">Open in Email Client ↗</a>`;
    });
  }

  // Intersection reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
