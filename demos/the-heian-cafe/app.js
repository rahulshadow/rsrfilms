(() => {
  'use strict';

  const MENU_ITEMS = [
    {
      id: 'heian-signature-cup',
      name: 'Heian Signature Cold Coffee',
      category: 'cold',
      badge: 'Signature Cup',
      price: 219,
      photo: 'assets/brand/heian-cups-hero.jpg',
      customizable: true,
      sizes: [
        { label: 'Blossom Dome Cup', delta: 0 },
        { label: 'Warm Kraft Sleeve', delta: 0 },
        { label: 'Frosted Bottle', delta: 60 }
      ],
      tag: 'House Blend • Oat or Dairy',
      desc: 'Slow-whisked specialty roast cold coffee served in our illustrated blossom dome cup with sustainable bamboo straw.'
    },
    {
      id: 'uji-strawberry-matcha',
      name: 'Uji Strawberry Matcha Cloud',
      category: 'cold',
      badge: 'First-Harvest Uji',
      price: 239,
      photo: 'assets/menu-uji-matcha.jpg',
      customizable: true,
      sizes: [
        { label: 'Layered Iced Glass', delta: 0 },
        { label: '+Double Matcha Whisk', delta: 45 },
        { label: '+Kuromitsu Boba', delta: 45 }
      ],
      tag: 'Ceremonial Matcha',
      desc: 'Stone-milled Kyoto Uji matcha poured over crushed strawberry compote and silky chilled oat milk.'
    },
    {
      id: 'yuzu-espresso-tonic',
      name: 'Yuzu & Valencia Espresso Tonic',
      category: 'twist',
      badge: 'Citrus Twist',
      price: 199,
      photo: 'assets/menu-yuzu-espresso.jpg',
      customizable: true,
      sizes: [
        { label: 'Sparkling Yuzu', delta: 0 },
        { label: 'Rosemary Botanical', delta: -10 },
        { label: 'Cranberry Pull', delta: 0 }
      ],
      tag: 'Bright 9-Bar Pull',
      desc: 'Crisp chilled yuzu citrus & tonic layered beneath a velvety double espresso pull with fresh rosemary.'
    },
    {
      id: 'kyoto-stoneware-latte',
      name: 'Kyoto Ceramic Latte & Matcha Duo',
      category: 'coffee',
      badge: 'Stoneware Pour',
      price: 189,
      photo: 'assets/menu-hot-rosetta.jpg',
      customizable: true,
      sizes: [
        { label: 'Silk Café Latte (₹189)', delta: 0 },
        { label: 'Hot Uji Matcha (₹209)', delta: 20 },
        { label: 'Flat White (₹199)', delta: 10 },
        { label: 'Cortado (₹169)', delta: -20 }
      ],
      tag: 'Hand-Glazed Mug',
      desc: 'Hand-poured rosetta microfoam or warm whisked ceremonial matcha served in handmade Japanese stoneware.'
    },
    {
      id: 'single-origin-pour',
      name: 'Heian Single-Origin Pour-Over & Mocha',
      category: 'coffee',
      badge: 'Roaster Pick',
      price: 219,
      photo: 'assets/brand/heian-counter.jpg',
      customizable: true,
      sizes: [
        { label: 'V60 Pour-Over (₹219)', delta: 0 },
        { label: 'Dark Belgian Mocha (₹229)', delta: 10 },
        { label: 'Roasted Hazelnut Melt (₹229)', delta: 10 }
      ],
      tag: 'Light-Medium Roast',
      desc: 'Floral single-origin filter pour brewed to order at the oak counter, or velvety Belgian chocolate & hazelnut melts.'
    },
    {
      id: 'shokupan-club-sando',
      name: 'Toasted Shokupan Club Sando & Dip',
      category: 'bites',
      badge: 'Kitchen Plate',
      price: 229,
      photo: 'assets/menu-bakery-sando.jpg',
      customizable: true,
      sizes: [
        { label: 'Herb Cheddar Toast', delta: 0 },
        { label: 'Avocado & Truffle Corn', delta: 30 }
      ],
      tag: 'Speckled Ceramic Plate',
      desc: 'Crisp golden toasted Japanese milk-bread club triangles served with whipped herb dip and light sea salt crisps.'
    },
    {
      id: 'matcha-glaze-scones',
      name: 'Kyoto Matcha Scones & Tartine Plate',
      category: 'bites',
      badge: 'Morning Bake',
      price: 199,
      photo: 'assets/menu-matcha-scones.jpg',
      customizable: true,
      sizes: [
        { label: 'Pair of 2 Scones', delta: 0 },
        { label: '+Cultured Butter & Jam', delta: 40 }
      ],
      tag: 'Baked Every Morning',
      desc: 'Flaky warm matcha-glazed buttermilk scones straight from our glass bakery case — pairs with V60 coffee.'
    },
    {
      id: 'heian-roast-pouch',
      name: 'Heian House Roast Whole Beans (250g)',
      category: 'pantry',
      badge: 'Pantry Shelf',
      price: 499,
      photo: 'assets/menu-pantry-goods.jpg',
      customizable: true,
      sizes: [
        { label: 'Whole Beans', delta: 0 },
        { label: 'Espresso Fine Grind', delta: 0 },
        { label: 'Pour-Over Medium', delta: 0 }
      ],
      tag: 'Roasted Weekly',
      desc: 'Unbleached kraft valve pouch featuring our signature house espresso & filter roast with caramel almond notes.'
    },
    {
      id: 'heian-canvas-tote',
      name: 'Heian Botanical Cotton Tote & Mug Set',
      category: 'pantry',
      badge: 'Heian Goods',
      price: 549,
      photo: 'assets/brand/heian-roastery-lounge.jpg',
      customizable: true,
      sizes: [
        { label: 'Canvas Tote Only (₹549)', delta: 0 },
        { label: '+Stoneware Mug Set (₹848)', delta: 299 }
      ],
      tag: 'Limited Batch',
      desc: 'Heavyweight unbleached organic cotton tote screen-printed with The Heian Café botanical crest.'
    }
  ];

  const BOTTLE_COLLECTION = [
    {
      id: 'heian-shelf-mug',
      kind: 'mug',
      callout: 'Heian Hand-Glazed Ceramic Mug',
      meta: 'Stoneware 320ml',
      name: 'Heian Hand-Glazed Blossom Ceramic Mug',
      subtitle: 'Cream & olive speckled stoneware mug from our oak display rack',
      price: 399,
      baseTop: '#f5efe6',
      baseBot: '#d9cbb7',
      accent: '#231c16'
    },
    {
      id: 'heian-shelf-tote',
      kind: 'tote',
      callout: 'Heian Organic Cotton Hanging Tote',
      meta: '12oz Heavy Canvas',
      name: 'Heian Organic Cotton Hanging Tote Bag',
      subtitle: 'Natural unbleached cotton tote bag hanging on our cedar wall rail',
      price: 549,
      baseTop: '#f3ebd9',
      baseBot: '#d6c6ad',
      accent: '#4f6b48'
    },
    {
      id: 'heian-shelf-roast-pack',
      kind: 'pouch',
      callout: 'House Roast Bag & Uji Matcha Tin',
      meta: '250g Roast + 50g Tin',
      name: 'Heian Pantry Roast Bag & Uji Matcha Tin',
      subtitle: 'Unbleached kraft valve coffee bag & ceremonial Kyoto matcha tin',
      price: 499,
      baseTop: '#cfa97e',
      baseBot: '#9e7246',
      accent: '#7a4c28'
    }
  ];

  const BREW_DRINKS = {
    hot: {
      isIced: false,
      step3Sub: 'Ceremonial milk & crema harmony',
      tempHot: ['92°C', '93°C', '64°C', '62°C'],
      bar: ['9.0 Bar', '9.0 Bar', 'Velvet Texture', 'Complete'],
      live: [
        'Stage 01 — Fresh 18g dose tamped and warmed.',
        'Stage 02 — Steady golden extraction building body.',
        'Stage 03 — Steamed microfoam pouring rosetta petals.',
        'Ready to serve — Warm stoneware service.'
      ]
    },
    mocha: {
      isIced: true,
      step3Sub: 'Shaken Belgian cacao & crystal ice layers',
      tempHot: ['88°C', '14°C', '4°C', '3°C'],
      bar: ['Cacao Whisk', 'Dark Pull', 'Shaken Chill', 'Complete'],
      live: [
        'Stage 01 — Dark Belgian cocoa & espresso shot whisked smooth.',
        'Stage 02 — Chilled cocoa-espresso base filling dome cup.',
        'Stage 03 — Velvet chocolate crema & crystal ice cascade.',
        'Ready to serve — Straw slips in cleanly.'
      ],
      layers: ['#4c2b1a', '#7c4e32', '#c8a684'],
      streamColorEarly: '#4e2c1b',
      streamColorLate: '#a77b54',
      foamColor: '#e7d2b9',
      drizzleColor: '#3a1e11'
    },
    classic: {
      isIced: true,
      step3Sub: 'Spun café frappe foam & caramel ribbons',
      tempHot: ['90°C', '10°C', '4°C', '3°C'],
      bar: ['Roast Blend', 'Velvet Spin', 'Silky Foam', 'Complete'],
      live: [
        'Stage 01 — Fresh-chilled signature roast blended with raw cane.',
        'Stage 02 — Smooth golden cold coffee rising with aerated foam.',
        'Stage 03 — Chilled micro-foam & caramel ribbons settling.',
        'Ready to serve — Bamboo straw slips in cleanly.'
      ],
      layers: ['#cfa473', '#96633b', '#54321c'],
      streamColorEarly: '#7a4b28',
      streamColorLate: '#d9b589',
      foamColor: '#f5e7d4',
      drizzleColor: '#7a4923'
    },
    special: {
      isIced: true,
      step3Sub: 'Double ristretto base & Madagascar vanilla cloud',
      tempHot: ['91°C', '8°C', '3°C', '2°C'],
      bar: ['Double Pull', 'Cold Infuse', 'Vanilla Cloud', 'Complete'],
      live: [
        'Stage 01 — Intense double ristretto pulled over crushed ice.',
        'Stage 02 — Deep roasted espresso base rising cleanly.',
        'Stage 03 — Thick vanilla-bean cream cascading over dark roast.',
        'Ready to serve — Heian House Special finished.'
      ],
      layers: ['#efe3d1', '#8e5a34', '#2e190d'],
      streamColorEarly: '#351c0f',
      streamColorLate: '#f0e2ce',
      foamColor: '#fbf5ec',
      drizzleColor: '#56311a'
    }
  };

  const BREW_STAGES = [
    {
      heading: 'Stage 01 — Precision Burr Mill',
      desc: 'Single-origin beans are weighed to 18g and milled fresh into warm roasted notes of cedarwood, cocoa, and sweet almond.'
    },
    {
      heading: 'Stage 02 — Controlled Infusion',
      desc: 'Gentle pre-infusion blooms the roast for 7 seconds before extracting tiger-striped golden crema or chilled base layers.'
    },
    {
      heading: 'Stage 03 — Silk Pour & Microfoam',
      desc: 'Warm textured milk, Belgian cocoa, or Madagascar vanilla cloud folds seamlessly into the vessel with calm balance.'
    },
    {
      heading: 'Stage 04 — The Heian Pour',
      desc: 'Finished to the brim before adding the bamboo straw — ready at our cedar counter or sealed for takeaway.'
    }
  ];

  const state = {
    orderMode: 'dine-in',
    activeCategory: 'all',
    brewMode: 'hot',
    brewStepIdx: 0,
    brewTarget: 0.12,
    brewProgress: 0.12,
    brewReplayUntil: 0,
    strawProgress: 0,
    lastFrameMs: 0,
    selectedBottleIdx: 0,
    tray: [],
    gstRate: 5,
    scrollY: 0,
    scrollProgress: 0,
    pointerX: 0,
    pointerY: 0,
    cupYaw: 0.22,
    isCupDragging: false,
    cupDragStartX: 0,
    bottleYaw: 0.3,
    isBottleDragging: false,
    bottleDragStartX: 0,
    brewVisible: false,
    bottleVisible: false
  };

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- Load Transparent Brand Artwork Sprites ---------- */
  let mascotSpriteCanvas = null;
  let scriptLogoSprite = null;

  function loadTransparentSprite(src, bgBrightnessCutoff, onReady) {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      if (!w || !h) return;
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      octx.drawImage(img, 0, 0);
      const imgData = octx.getImageData(0, 0, w, h);
      const data = imgData.data;

      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const isBgPixel = (idx4) => {
        const r = data[idx4];
        const g = data[idx4 + 1];
        const b = data[idx4 + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const brightness = (r + g + b) / 3;
        return brightness > bgBrightnessCutoff && (maxC - minC) < 38;
      };

      const pushIfBg = (x, y) => {
        if (x < 0 || x >= w || y < 0 || y >= h) return;
        const p = y * w + x;
        if (visited[p]) return;
        if (isBgPixel(p * 4)) {
          visited[p] = 1;
          queue[tail++] = p;
        }
      };

      for (let x = 0; x < w; x++) { pushIfBg(x, 0); pushIfBg(x, h - 1); }
      for (let y = 0; y < h; y++) { pushIfBg(0, y); pushIfBg(w - 1, y); }

      while (head < tail) {
        const p = queue[head++];
        data[p * 4 + 3] = 0;
        const px = p % w;
        const py = (p / w) | 0;
        pushIfBg(px + 1, py);
        pushIfBg(px - 1, py);
        pushIfBg(px, py + 1);
        pushIfBg(px, py - 1);
      }

      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const p = y * w + x;
          if (visited[p]) continue;
          const nearBg = visited[p - 1] || visited[p + 1] || visited[p - w] || visited[p + w];
          if (nearBg && isBgPixel(p * 4)) data[p * 4 + 3] = 90;
        }
      }
      octx.putImageData(imgData, 0, 0);
      onReady(off);
    };
  }

  loadTransparentSprite('assets/brand/heian-mascot-crop.jpg', 165, (s) => { mascotSpriteCanvas = s; });
  loadTransparentSprite('assets/brand/heian-script-crop.jpg', 175, (s) => { scriptLogoSprite = s; });

  function drawScriptSignature(ctx, x, y, drawWidth, squishX = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(squishX, 1);
    if (scriptLogoSprite) {
      const aspect = scriptLogoSprite.height / scriptLogoSprite.width;
      const drawH = drawWidth * aspect;
      ctx.drawImage(scriptLogoSprite, -drawWidth / 2, -drawH / 2, drawWidth, drawH);
    } else {
      ctx.fillStyle = '#231c16';
      ctx.font = 'italic 600 18px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('The Heian Café', 0, 4);
    }
    ctx.restore();
  }

  function setupHiDPICanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(Math.round(rect.width), 240);
    const h = Math.max(Math.round(rect.height), 220);
    const targetW = w * dpr;
    const targetH = h * dpr;
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width: w, height: h };
  }

  /* ---------- Hero Frame Gallery Switcher ---------- */
  const heroMainImg = document.getElementById('heroMainImg');
  const heroFrameBadge = document.getElementById('heroFrameBadge');
  const heroFrameTitle = document.getElementById('heroFrameTitle');

  document.querySelectorAll('.hero-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.hero-thumb-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (heroMainImg) heroMainImg.src = btn.dataset.heroImg || '';
      if (heroFrameBadge) heroFrameBadge.textContent = btn.dataset.heroBadge || '';
      if (heroFrameTitle) heroFrameTitle.textContent = btn.dataset.heroTitle || '';
    });
  });

  /* ---------- Draw Heian Blossom Mascot Crest ---------- */
  function drawHeianBotanicalCrest(ctx, x, y, radius, squishX = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(squishX, 1);

    if (mascotSpriteCanvas) {
      const drawW = radius * 2.15;
      const aspect = mascotSpriteCanvas.height / mascotSpriteCanvas.width;
      const drawH = drawW * aspect;
      ctx.drawImage(mascotSpriteCanvas, -drawW / 2, -drawH / 2, drawW, drawH);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
      ctx.fillStyle = '#efe5d6';
      ctx.fill();
      ctx.fillStyle = '#231c16';
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.round(radius * 0.34)}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillText('HEIAN', 0, 4);
    }

    ctx.restore();
  }

  /* ---------- Opening Calligraphy Signature Intro (Pure Vector 3D Nib Trace) ---------- */
  const introEl = document.getElementById('heianIntro');
  const introStage = document.getElementById('heianIntroStage');
  const introLeaves = document.getElementById('heianIntroLeaves');
  const introNib = document.getElementById('heianNibGroup');
  const maskFinishRect = document.getElementById('heianMaskFinish');
  const skipIntroBtn = document.getElementById('skipIntroBtn');
  let introCancelled = false;

  const dismissIntro = () => {
    introCancelled = true;
    if (!introEl || introEl.classList.contains('is-exiting')) return;
    introEl.classList.add('is-exiting');
  };

  if (introEl) {
    const maskStrokes = Array.from(introEl.querySelectorAll('.sig-mask-stroke')).map((path) => {
      const len = path.getTotalLength ? Math.max(4, path.getTotalLength()) : 120;
      const zone = Number(path.dataset.zone || 0);
      path.style.strokeDasharray = `${len + 4}`;
      path.style.strokeDashoffset = `${len + 4}`;
      return { path, len, zone };
    });

    const totalLen = maskStrokes.reduce((acc, s) => acc + s.len, 0) || 1;
    let cum = 0;
    const timeline = maskStrokes.map((s) => {
      const start = cum / totalLen;
      cum += s.len;
      const end = cum / totalLen;
      return { ...s, start, end };
    });

    const drawDurationMs = 1580;
    const holdDurationMs = 820;
    const t0 = performance.now();
    let leavesTriggered = false;

    const tickIntro = (now) => {
      if (introCancelled) return;
      const elapsed = now - t0;
      const rawP = Math.min(1, Math.max(0, elapsed / drawDurationMs));
      // Smooth global calligraphy pace
      const p = rawP < 1 ? (1 - Math.pow(1 - rawP, 1.32)) : 1;

      let activePt = null;
      for (let i = 0; i < timeline.length; i += 1) {
        const st = timeline[i];
        if (p >= st.end) {
          st.path.style.strokeDashoffset = '0';
        } else if (p > st.start) {
          const localP = Math.min(1, (p - st.start) / Math.max(0.0001, st.end - st.start));
          st.path.style.strokeDashoffset = `${(st.len + 4) * (1 - localP)}`;
          if (st.path.getPointAtLength) {
            activePt = st.path.getPointAtLength(localP * st.len);
          }
        }
      }

      if (introStage) {
        const settle = 1 - Math.min(1, rawP);
        if (activePt) {
          const nx = (activePt.x / 900 - 0.5) * 2; // -1..1
          const ny = (activePt.y / 470 - 0.5) * 2;
          const rotY = nx * 9 * (0.35 + 0.65 * settle);
          const rotX = -ny * 7 * (0.35 + 0.65 * settle) + 6 * settle;
          const sc = 0.94 + 0.06 * rawP;
          introStage.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        } else if (rawP >= 1) {
          introStage.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)';
        }
      }

      if (introNib) {
        if (activePt && rawP < 0.98) {
          introNib.setAttribute('opacity', rawP < 0.06 ? String(rawP / 0.06) : '0.96');
          introNib.setAttribute('transform', `translate(${activePt.x.toFixed(1)}, ${activePt.y.toFixed(1)}) rotate(-26)`);
        } else {
          introNib.setAttribute('opacity', '0');
        }
      }

      if (rawP >= 0.62 && !leavesTriggered) {
        leavesTriggered = true;
        introLeaves?.classList.add('is-bloomed');
      }

      if (maskFinishRect) {
        const finOp = rawP > 0.85 ? Math.min(1, (rawP - 0.85) / 0.14) : 0;
        maskFinishRect.setAttribute('opacity', finOp.toFixed(3));
      }

      if (elapsed < drawDurationMs + holdDurationMs) {
        requestAnimationFrame(tickIntro);
      } else {
        dismissIntro();
      }
    };

    const qsEdit = new URLSearchParams(window.location.search).get('edit') === '1';
    if (qsEdit) {
      dismissIntro();
    } else {
      requestAnimationFrame(tickIntro);
    }
    skipIntroBtn?.addEventListener('click', dismissIntro);
    introEl.addEventListener('click', (e) => {
      if (e.target === introEl) dismissIntro();
    });
  }

  /* ---------- 1. Two-Way Scroll-Choreographed 3D Heian Cup (Hero <-> Craft Lock) ---------- */
  const heroCanvas = document.getElementById('hero3dCanvas');
  const floatingLayer = document.getElementById('floating3dLayer');
  const heroSpacer = document.getElementById('heroStageSpacer');
  const craftSpacer = document.getElementById('craftStageSpacer');

  const beans = Array.from({ length: 14 }, (_, i) => ({
    angle: (i / 14) * Math.PI * 2,
    radius: 124 + (i % 3) * 30,
    yOffset: ((i % 5) - 2) * 36,
    speed: 0.35 + (i % 4) * 0.09,
    size: 8.5 + (i % 3) * 2.8,
    tilt: (i * 0.7) % Math.PI
  }));

  function renderHero3D(timeSec) {
    if (!heroCanvas || !floatingLayer) return;
    const { ctx, width, height } = setupHiDPICanvas(heroCanvas);
    ctx.clearRect(0, 0, width, height);

    const craftEl = document.getElementById('craft');
    const craftTop = craftEl ? craftEl.offsetTop : height * 0.9;
    const heroRect = heroSpacer ? heroSpacer.getBoundingClientRect() : { left: width * 0.65, width: 260, top: height * 0.2, height: 420 };
    const craftRect = craftSpacer ? craftSpacer.getBoundingClientRect() : { left: width * 0.2, width: 260, top: height * 0.4, height: 420, bottom: height };

    const isMobile = width < 960;
    const targetReachY = Math.max(craftTop - (isMobile ? 76 : height * 0.14), 1);
    const scrollRatio = clamp(state.scrollY / targetReachY, 0, 1);

    // Once scrolled past Craft (#craftStageSpacer leaves screen upward), cup naturally scrolls off with Craft
    if (craftRect.bottom < -180 && scrollRatio >= 0.98) {
      floatingLayer.style.opacity = '0';
      return;
    }
    floatingLayer.style.opacity = '1';

    const heroCenterX = heroRect.left + heroRect.width * 0.5;
    const craftCenterX = craftRect.left + craftRect.width * 0.5;
    const cx = lerp(heroCenterX, craftCenterX, scrollRatio) + (isMobile ? 0 : state.pointerX * 10);

    // Interpolate from Hero slot to Craft slot, then stay pinned directly inside Craft stage's live Y!
    const heroCenterY = heroRect.top + heroRect.height * 0.5;
    const craftCenterY = craftRect.top + craftRect.height * 0.5;
    const cy = lerp(heroCenterY, craftCenterY, scrollRatio) + Math.sin(timeSec * 1.4) * 5 + (isMobile ? 0 : state.pointerY * 7);

    const baseScale = isMobile ? 0.66 : 0.98;
    const cupScale = baseScale * lerp(1, 0.95, scrollRatio);
    const yaw = state.cupYaw + (state.isCupDragging ? 0 : timeSec * 0.52) + scrollRatio * Math.PI * 2.2 + state.pointerX * 0.3;
    const tiltDeg = lerp(-0.06, 0.08, scrollRatio) + state.pointerY * 0.08;

    const aura = ctx.createRadialGradient(cx, cy, 18, cx, cy, 220 * cupScale);
    aura.addColorStop(0, 'rgba(184, 147, 82, 0.26)');
    aura.addColorStop(0.6, 'rgba(79, 107, 72, 0.08)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, 220 * cupScale, 0, Math.PI * 2);
    ctx.fill();

    const drawBean = (bx, by, scale, rot, alpha) => {
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(rot);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;
      const g = ctx.createRadialGradient(-3, -3, 1, 0, 0, 14);
      g.addColorStop(0, '#8d532c');
      g.addColorStop(0.65, '#43210f');
      g.addColorStop(1, '#1e0d05');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, 12, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-9, 0);
      ctx.bezierCurveTo(-3, -2.8, 3, 2.8, 9, 0);
      ctx.strokeStyle = '#180903';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    };

    const projectedBeans = beans.map((b) => {
      const a = b.angle + timeSec * b.speed + scrollRatio * 4.2;
      const x3 = Math.cos(a) * b.radius * cupScale;
      const z3 = Math.sin(a) * b.radius * cupScale;
      const y3 = (b.yOffset + Math.sin(a * 2 + timeSec) * 10) * cupScale;
      const persp = 440 / (440 + z3);
      return {
        x: cx + x3 * persp,
        y: cy + y3 * persp,
        z: z3,
        scale: (b.size / 12) * persp * cupScale,
        rot: b.tilt + a,
        alpha: clamp(0.45 + persp * 0.55, 0.25, 0.95)
      };
    });

    projectedBeans.filter((b) => b.z > 0).forEach((b) => drawBean(b.x, b.y, b.scale, b.rot, b.alpha));

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tiltDeg);
    ctx.scale(cupScale, cupScale);

    ctx.fillStyle = 'rgba(35, 28, 22, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 144, 72, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wooden Straw
    ctx.save();
    ctx.rotate(0.08);
    const strawGrad = ctx.createLinearGradient(-5, 0, 5, 0);
    strawGrad.addColorStop(0, '#c69a68');
    strawGrad.addColorStop(0.5, '#dfc095');
    strawGrad.addColorStop(1, '#9e7244');
    ctx.fillStyle = strawGrad;
    ctx.beginPath();
    ctx.roundRect(-5, -198, 10, 96, 4);
    ctx.fill();
    ctx.restore();

    const topW = 74;
    const botW = 49;
    const cupTopY = -98;
    const cupBotY = 112;

    const cupGrad = ctx.createLinearGradient(-topW, 0, topW, 0);
    cupGrad.addColorStop(0, '#ded2c0');
    cupGrad.addColorStop(0.3, '#faf6ee');
    cupGrad.addColorStop(0.66, '#efe5d6');
    cupGrad.addColorStop(1, '#cbb9a1');

    ctx.beginPath();
    ctx.moveTo(-topW, cupTopY);
    ctx.lineTo(topW, cupTopY);
    ctx.lineTo(botW, cupBotY);
    ctx.quadraticCurveTo(0, cupBotY + 14, -botW, cupBotY);
    ctx.closePath();
    ctx.fillStyle = cupGrad;
    ctx.fill();

    ctx.save();
    ctx.clip();

    const wrapped = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    const frontFacing = Math.cos(wrapped);
    if (frontFacing > -0.15) {
      const fx = Math.sin(wrapped) * (topW * 0.66);
      const squish = clamp(frontFacing, 0.14, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = clamp((frontFacing + 0.15) * 1.1, 0, 0.96);
      drawHeianBotanicalCrest(ctx, fx, 0, 39, squish);
      ctx.translate(fx, 68);
      ctx.scale(squish, 1);
      ctx.fillStyle = '#293524';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('THE HEIAN CAFÉ', 0, 0);
      ctx.restore();
    }

    const backYaw = Math.atan2(Math.sin(yaw + Math.PI), Math.cos(yaw + Math.PI));
    const backFacing = Math.cos(backYaw);
    if (backFacing > -0.15) {
      const bx = Math.sin(backYaw) * (topW * 0.66);
      const bSquish = clamp(backFacing, 0.14, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = clamp((backFacing + 0.15) * 1.1, 0, 0.96);
      ctx.translate(bx, 10);
      ctx.scale(bSquish, 1);
      ctx.fillStyle = '#231c16';
      ctx.textAlign = 'center';
      ctx.font = 'italic 600 20px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('The Heian Café', 0, -4);
      ctx.fillStyle = '#5a4d41';
      ctx.font = '600 9.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('SPECIALTY COFFEE', 0, 15);
      ctx.fillStyle = '#8c5a34';
      ctx.font = 'italic 500 10.5px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Crafted in Calm', 0, 32);
      ctx.restore();
    }

    const cylShade = ctx.createLinearGradient(-topW, 0, topW, 0);
    cylShade.addColorStop(0, 'rgba(92, 65, 38, 0.3)');
    cylShade.addColorStop(0.18, 'rgba(92, 65, 38, 0.04)');
    cylShade.addColorStop(0.36, 'rgba(255, 255, 255, 0.22)');
    cylShade.addColorStop(0.55, 'rgba(255, 255, 255, 0)');
    cylShade.addColorStop(0.84, 'rgba(92, 65, 38, 0.08)');
    cylShade.addColorStop(1, 'rgba(72, 48, 26, 0.34)');
    ctx.fillStyle = cylShade;
    ctx.fillRect(-topW, cupTopY, topW * 2, cupBotY - cupTopY + 18);

    ctx.restore();

    ctx.strokeStyle = 'rgba(138, 102, 70, 0.34)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, cupTopY - 2, topW - 4, Math.PI, 0);
    ctx.closePath();
    const domeGrad = ctx.createRadialGradient(-20, cupTopY - 34, 6, 0, cupTopY - 10, topW);
    domeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
    domeGrad.addColorStop(0.75, 'rgba(255, 255, 255, 0.24)');
    domeGrad.addColorStop(1, 'rgba(217, 161, 102, 0.22)');
    ctx.fillStyle = domeGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, cupTopY, topW + 4, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.restore();

    projectedBeans.filter((b) => b.z <= 0).forEach((b) => drawBean(b.x, b.y, b.scale, b.rot, b.alpha));
  }

  /* ---------- 2. Scroll-Linked Smooth Liquid Pour Ritual Canvas ---------- */
  const brewCanvas = document.getElementById('brewCanvas');
  const brewLab = document.getElementById('brew-lab');

  function updateBrewRitualUI() {
    const p = clamp(state.brewProgress, 0, 1);
    const stageIdx = p < 0.28 ? 0 : p < 0.56 ? 1 : p < 0.84 ? 2 : 3;
    state.brewStepIdx = stageIdx;
    const stage = BREW_STAGES[stageIdx];
    const drink = BREW_DRINKS[state.brewMode] || BREW_DRINKS.hot;
    const h = document.getElementById('brewHeading');
    const d = document.getElementById('brewDesc');
    const lbl = document.getElementById('brewLiveLabel');
    const pct = document.getElementById('brewPercent');
    const tmp = document.getElementById('brewTemp');
    const prs = document.getElementById('brewPressure');
    const sub3 = document.getElementById('step3Sub');

    if (h) h.textContent = stage.heading;
    if (d) d.textContent = stage.desc;
    if (lbl) lbl.textContent = drink.live[stageIdx];
    if (pct) pct.textContent = `${Math.round(p * 100)}%`;
    if (tmp) tmp.textContent = drink.tempHot[stageIdx];
    if (prs) prs.textContent = drink.bar[stageIdx];
    if (sub3) sub3.textContent = drink.step3Sub;
    document.querySelectorAll('#brewSteps .brew-step').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === stageIdx);
    });
  }

  function renderBrewCanvas(timeSec) {
    if (!brewCanvas || !state.brewVisible) return;
    const { ctx, width, height } = setupHiDPICanvas(brewCanvas);
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.58;
    const cupScale = Math.min(1, height / 245, width / 230);
    const fillRatio = clamp(0.06 + state.brewProgress * 0.88, 0.06, 0.94);
    const drink = BREW_DRINKS[state.brewMode] || BREW_DRINKS.hot;
    const isIced = drink.isIced;

    ctx.fillStyle = 'rgba(35, 28, 22, 0.1)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 78 * cupScale, 60 * cupScale, 10 * cupScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(cupScale, cupScale);

    if (isIced) {
      // Clear Dome Cup: fills bottom-to-top with scroll; bamboo straw drops ONLY after drink is filled!
      const topW = 54;
      const botW = 36;
      const cupTopY = -56;
      const cupBotY = 68;
      const topLiquidY = cupBotY - fillRatio * (cupBotY - cupTopY - 8);

      const defineCupPath = () => {
        ctx.beginPath();
        ctx.moveTo(-topW, cupTopY);
        ctx.lineTo(topW, cupTopY);
        ctx.lineTo(botW, cupBotY);
        ctx.quadraticCurveTo(0, cupBotY + 10, -botW, cupBotY);
        ctx.closePath();
      };

      defineCupPath();
      ctx.save();
      ctx.clip();

      ctx.fillStyle = 'rgba(250, 246, 239, 0.88)';
      ctx.fillRect(-topW, cupTopY, topW * 2, 140);

      // Drink-specific Cold Coffee / Mocha / House Special Layers
      const liqGrad = ctx.createLinearGradient(0, topLiquidY, 0, cupBotY + 10);
      liqGrad.addColorStop(0, drink.layers[0]);
      liqGrad.addColorStop(0.52, drink.layers[1]);
      liqGrad.addColorStop(1, drink.layers[2]);
      ctx.fillStyle = liqGrad;
      ctx.fillRect(-topW, topLiquidY, topW * 2, cupBotY - topLiquidY + 18);

      // Frothy foam crest + swirl on Classic / Mocha / Special
      if (state.brewProgress > 0.35) {
        ctx.fillStyle = drink.foamColor;
        ctx.beginPath();
        ctx.ellipse(0, topLiquidY + 2, topW * 0.78, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = drink.drizzleColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-26, topLiquidY + 14);
        ctx.quadraticCurveTo(-8, topLiquidY + 28, 12, topLiquidY + 18);
        ctx.quadraticCurveTo(28, topLiquidY + 12, 34, topLiquidY + 26);
        ctx.stroke();
      }

      // Translucent ice cubes floating near liquid crest
      if (state.brewProgress > 0.25) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.44)';
        ctx.fillRect(-24, topLiquidY + 7, 16, 15);
        ctx.fillRect(6, topLiquidY + 11, 15, 14);
      }

      // Subtle internal lower portion of bamboo straw once dropped inside finished cup
      const strawT = state.brewProgress >= 0.93 ? clamp(state.strawProgress, 0, 1) : 0;
      if (strawT > 0.02) {
        const easeDrop = 1 - Math.pow(1 - strawT, 3);
        const dropOffsetY = (1 - easeDrop) * -135;
        ctx.save();
        ctx.rotate(0.11);
        ctx.translate(0, dropOffsetY);
        ctx.globalAlpha = 0.72;
        ctx.fillStyle = '#ba8c5a';
        ctx.beginPath();
        ctx.roundRect(-3.4, cupTopY - 2, 6.8, 114, 3);
        ctx.fill();
        ctx.restore();
      }

      // Blended Heian Blossom Mascot print on Iced Cup
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = 0.84;
      drawHeianBotanicalCrest(ctx, 0, 10, 25, 1);
      ctx.restore();

      ctx.restore(); // end cup clip

      defineCupPath();
      ctx.strokeStyle = 'rgba(138, 102, 70, 0.36)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Pouring liquid ribbon from top-left carafe into OPEN cup (0% -> 89%: ZERO lid/straw stick!)
      if (state.brewProgress > 0.08 && state.brewProgress < 0.89) {
        const streamAlpha = Math.min((state.brewProgress - 0.08) * 9, 1) * Math.min((0.89 - state.brewProgress) * 9, 1);
        const wobble = Math.sin(timeSec * 8) * 1.6;
        const streamColor = state.brewProgress > 0.55 ? drink.streamColorLate : drink.streamColorEarly;
        ctx.save();
        ctx.globalAlpha = streamAlpha * 0.92;
        ctx.beginPath();
        ctx.moveTo(-54, -118);
        ctx.bezierCurveTo(-24, -112, -10 + wobble * 0.4, -76, wobble * 0.3, topLiquidY + 3);
        ctx.strokeStyle = streamColor;
        ctx.lineWidth = 6.2;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Delicate glossy highlight inside curved pour ribbon + splash ripple on liquid surface
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.35)';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.fillStyle = drink.foamColor;
        ctx.beginPath();
        ctx.ellipse(wobble * 0.3, topLiquidY + 2, 13, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Clear Dome Lid descends smoothly ONLY once pour completes (88% -> 94%)
      if (state.brewProgress >= 0.88) {
        const lidT = clamp((state.brewProgress - 0.88) / 0.06, 0, 1);
        const easeLid = 1 - Math.pow(1 - lidT, 3);
        const lidOffsetY = (1 - easeLid) * -36;
        ctx.save();
        ctx.globalAlpha = easeLid;
        ctx.translate(0, lidOffsetY);
        ctx.beginPath();
        ctx.arc(0, cupTopY - 2, topW - 3, Math.PI, 0);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.44)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.82)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      // Upper Natural Bamboo Straw: strictly ZERO straw until fill & dome lid finish (>= 94%)
      if (state.strawProgress > 0.02 && state.brewProgress >= 0.93) {
        const easeDrop = 1 - Math.pow(1 - clamp(state.strawProgress, 0, 1), 3);
        const dropOffsetY = (1 - easeDrop) * -135;
        const tipTopY = -126 + dropOffsetY;
        const domeEnterY = cupTopY - 2;
        if (domeEnterY > tipTopY) {
          ctx.save();
          ctx.rotate(0.11);
          const strawGrad = ctx.createLinearGradient(-3.5, 0, 3.5, 0);
          strawGrad.addColorStop(0, '#b38350');
          strawGrad.addColorStop(0.5, '#d9b180');
          strawGrad.addColorStop(1, '#9d6e3d');
          ctx.fillStyle = strawGrad;
          ctx.beginPath();
          ctx.roundRect(-3.6, tipTopY, 7.2, domeEnterY - tipTopY + 4, 3);
          ctx.fill();
          ctx.restore();
        }
      }
    } else {
      // Saucer base for Warm Cream Ceramic Pour
      ctx.fillStyle = '#e5dac8';
      ctx.beginPath();
      ctx.ellipse(0, 74, 70, 11, 0, 0, Math.PI * 2);
      ctx.fill();

      const isPouring = state.brewProgress > 0.12 && state.brewProgress < 0.9;
      const topLiquidY = 66 - fillRatio * 116;
      if (isPouring) {
        const streamAlpha = Math.min((state.brewProgress - 0.12) * 8, 1) * Math.min((0.9 - state.brewProgress) * 8, 1);
        const wobble = Math.sin(timeSec * 8) * 1.8;
        ctx.save();
        ctx.globalAlpha = streamAlpha;
        ctx.beginPath();
        ctx.moveTo(wobble, -125);
        ctx.lineTo(wobble * 0.3, topLiquidY + 4);
        ctx.strokeStyle = state.brewProgress > 0.5 ? '#edd7ba' : '#7a4923';
        ctx.lineWidth = state.brewProgress > 0.5 ? 8 : 5.5;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }

      ctx.beginPath();
      ctx.moveTo(-56, -56);
      ctx.lineTo(56, -56);
      ctx.lineTo(42, 66);
      ctx.quadraticCurveTo(0, 78, -42, 66);
      ctx.closePath();

      ctx.save();
      ctx.clip();

      ctx.fillStyle = '#f8f2e7';
      ctx.fillRect(-62, -62, 124, 148);

      const liqGrad = ctx.createLinearGradient(0, topLiquidY, 0, 76);
      liqGrad.addColorStop(0, '#c89b6d');
      liqGrad.addColorStop(0.45, '#8a5531');
      liqGrad.addColorStop(1, '#3e2313');
      ctx.fillStyle = liqGrad;
      ctx.fillRect(-60, topLiquidY, 120, 140);

      ctx.fillStyle = '#f5ece0';
      ctx.beginPath();
      ctx.ellipse(0, topLiquidY, 52, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      ctx.beginPath();
      ctx.moveTo(-56, -56);
      ctx.lineTo(56, -56);
      ctx.lineTo(42, 66);
      ctx.quadraticCurveTo(0, 78, -42, 66);
      ctx.closePath();
      ctx.strokeStyle = '#9e6b43';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(52, 2, 20, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.strokeStyle = '#9e6b43';
      ctx.lineWidth = 4.5;
      ctx.stroke();
    }

    ctx.restore();
  }

  /* ---------- 3. 3D Rotating Shelf Mugs, Canvas Tote Bag & Pantry Pouch Canvas ---------- */
  const bottleCanvas = document.getElementById('bottleCanvas');
  function renderBottle3D(timeSec) {
    if (!bottleCanvas || !state.bottleVisible) return;
    const { ctx, width, height } = setupHiDPICanvas(bottleCanvas);
    ctx.clearRect(0, 0, width, height);

    const item = BOTTLE_COLLECTION[state.selectedBottleIdx];
    const cx = width * 0.5;
    const cy = height * 0.54 + Math.sin(timeSec * 1.35) * 5;
    const yaw = state.bottleYaw + (state.isBottleDragging ? 0 : timeSec * 0.48);

    const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, 175);
    aura.addColorStop(0, 'rgba(184, 147, 82, 0.22)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, 175, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy);

    // Shadow
    ctx.fillStyle = 'rgba(35, 28, 22, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 134, 62, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    const wrapped = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    const facing = Math.cos(wrapped);
    const backYaw = Math.atan2(Math.sin(yaw + Math.PI), Math.cos(yaw + Math.PI));
    const backFacing = Math.cos(backYaw);

    if (item.kind === 'mug') {
      // Two-tone speckled Slate-Blue & Oatmeal Stoneware Mug (matching rack ceramic shelves)
      const handleX = Math.sin(yaw + Math.PI * 0.5) * 62;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(handleX, 12, 24 * Math.abs(Math.cos(yaw)), 36, 0, 0, Math.PI * 2);
      ctx.strokeStyle = '#6c7c87';
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.restore();

      const mugGrad = ctx.createLinearGradient(-64, 0, 64, 0);
      mugGrad.addColorStop(0, '#5a6a76');
      mugGrad.addColorStop(0.32, '#8697a3');
      mugGrad.addColorStop(0.68, '#6e808d');
      mugGrad.addColorStop(1, '#485762');

      ctx.beginPath();
      ctx.roundRect(-62, -68, 124, 166, [12, 12, 28, 28]);
      ctx.fillStyle = mugGrad;
      ctx.fill();
      ctx.save();
      ctx.clip();

      // Natural raw unglazed speckled oatmeal stoneware bottom foot (matching rack photo mugs)
      const footGrad = ctx.createLinearGradient(-64, 54, 64, 98);
      footGrad.addColorStop(0, '#e3d6c4');
      footGrad.addColorStop(1, '#cbbba4');
      ctx.fillStyle = footGrad;
      ctx.fillRect(-64, 54, 128, 50);

      if (facing > -0.15) {
        const fx = Math.sin(wrapped) * 44;
        const squish = clamp(facing, 0.15, 1);
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        ctx.globalAlpha = clamp((facing + 0.15) * 1.1, 0, 0.96);
        drawScriptSignature(ctx, fx, -4, 96, squish);
        ctx.restore();
      }
      if (backFacing > -0.15) {
        const bx = Math.sin(backYaw) * 44;
        const bSq = clamp(backFacing, 0.15, 1);
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        ctx.globalAlpha = clamp((backFacing + 0.15) * 1.1, 0, 0.96);
        drawHeianBotanicalCrest(ctx, bx, -2, 30, bSq);
        ctx.restore();
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(72, 87, 98, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, -68, 62, 14, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#8d9da8';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -66, 52, 10, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#4f2c17';
      ctx.fill();
    } else if (item.kind === 'tote') {
      // 3D Organic Cotton Hanging Tote Bag rotating with signature calligraphy crest
      const widthScale = Math.max(0.28, Math.abs(facing));
      const bagW = 148 * widthScale;

      ctx.save();
      ctx.strokeStyle = '#d9ccb6';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-bagW * 0.34, -46);
      ctx.quadraticCurveTo(-bagW * 0.26, -138, 0, -138);
      ctx.quadraticCurveTo(bagW * 0.26, -138, bagW * 0.34, -46);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(138, 102, 70, 0.28)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      const bagGrad = ctx.createLinearGradient(-bagW * 0.5, 0, bagW * 0.5, 0);
      bagGrad.addColorStop(0, '#d8c9b0');
      bagGrad.addColorStop(0.35, '#f6efe2');
      bagGrad.addColorStop(0.75, '#ece0cc');
      bagGrad.addColorStop(1, '#c8b698');

      ctx.beginPath();
      ctx.roundRect(-bagW * 0.5, -50, bagW, 166, 12);
      ctx.fillStyle = bagGrad;
      ctx.fill();
      ctx.save();
      ctx.clip();

      if (facing >= 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        ctx.globalAlpha = clamp(widthScale * 1.15, 0.15, 0.96);
        drawScriptSignature(ctx, 0, 26, 114, widthScale);
        ctx.restore();
      } else {
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        ctx.globalAlpha = clamp(widthScale * 1.15, 0.15, 0.96);
        drawHeianBotanicalCrest(ctx, 0, 26, 40, widthScale);
        ctx.restore();
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(138, 102, 70, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else {
      // 3D Kraft House Roast Bag & Uji Matcha Tin with calligraphy "The Heian Café" logo
      const bagScaleX = Math.max(0.32, Math.abs(facing));
      const bagW = 122 * bagScaleX;
      const kraftGrad = ctx.createLinearGradient(-bagW * 0.5, 0, bagW * 0.5, 0);
      kraftGrad.addColorStop(0, '#a67b51');
      kraftGrad.addColorStop(0.35, '#d6b084');
      kraftGrad.addColorStop(0.7, '#c2986b');
      kraftGrad.addColorStop(1, '#8c6239');

      ctx.beginPath();
      ctx.roundRect(-bagW * 0.5, -86, bagW, 198, [10, 10, 14, 14]);
      ctx.fillStyle = kraftGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(92, 60, 28, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Uji Matcha Green Tin beside kraft bag
      ctx.save();
      ctx.translate(Math.sin(yaw) * 44 + 28 * Math.cos(yaw), 42);
      ctx.fillStyle = '#5a7852';
      ctx.beginPath();
      ctx.roundRect(-24, -44, 48, 92, 8);
      ctx.fill();
      ctx.fillStyle = '#d9cbb7';
      ctx.beginPath();
      ctx.roundRect(-25, -48, 50, 12, 4);
      ctx.fill();
      ctx.restore();

      // Branded Calligraphy Label on kraft pouch
      ctx.save();
      ctx.translate(0, 6);
      ctx.scale(bagScaleX, 1);
      ctx.fillStyle = '#faf6ef';
      ctx.beginPath();
      ctx.roundRect(-46, -54, 92, 104, 8);
      ctx.fill();
      drawScriptSignature(ctx, 0, -4, 78, 1);
      ctx.font = '600 8px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#4f6b48';
      ctx.textAlign = 'center';
      ctx.fillText('HOUSE ROAST • 250G', 0, 36);
      ctx.restore();
    }

    ctx.restore();
  }

  /* ---------- Observe Canvases to Skip Offscreen RAF Work ---------- */
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === brewCanvas) state.brewVisible = entry.isIntersecting;
        if (entry.target === bottleCanvas) state.bottleVisible = entry.isIntersecting;
      });
    }, { rootMargin: '140px' });
    if (brewCanvas) obs.observe(brewCanvas);
    if (bottleCanvas) obs.observe(bottleCanvas);
  } else {
    state.brewVisible = state.bottleVisible = true;
  }

  /* ---------- Drag Controls on 3D Floating Cup Stages & Bottle ---------- */
  window.addEventListener('pointermove', (e) => {
    state.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    state.pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    if (state.isCupDragging) {
      state.cupYaw += (e.clientX - state.cupDragStartX) * 0.014;
      state.cupDragStartX = e.clientX;
    }
    if (state.isBottleDragging) {
      state.bottleYaw += (e.clientX - state.bottleDragStartX) * 0.016;
      state.bottleDragStartX = e.clientX;
    }
  });
  heroSpacer?.addEventListener('pointerdown', (e) => {
    state.isCupDragging = true;
    state.cupDragStartX = e.clientX;
  });
  craftSpacer?.addEventListener('pointerdown', (e) => {
    state.isCupDragging = true;
    state.cupDragStartX = e.clientX;
  });
  bottleCanvas?.addEventListener('pointerdown', (e) => {
    state.isBottleDragging = true;
    state.bottleDragStartX = e.clientX;
  });
  window.addEventListener('pointerup', () => {
    state.isCupDragging = false;
    state.isBottleDragging = false;
  });

  /* ---------- Wishlist & Stock State ---------- */
  const WISHLIST_KEY = 'heian_wishlist_v1';
  let outOfStockIds = [];
  let wishlist = [];
  try {
    wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
    if (!Array.isArray(wishlist)) wishlist = [];
  } catch {
    wishlist = [];
  }

  const isWishlisted = (id) => wishlist.some((w) => w.id === id);

  function toggleWishlistItem(entry) {
    if (isWishlisted(entry.id)) {
      wishlist = wishlist.filter((w) => w.id !== entry.id);
    } else {
      wishlist.push(entry);
    }
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    renderBottleCards();
    renderMenu();
    renderWishlistPanel();
    renderProfileDropdown();
  }

  /* ---------- Bottle Cards & Menu Grid Rendering ---------- */
  const bottleCardsEl = document.getElementById('bottleCards');
  function renderBottleCards() {
    if (!bottleCardsEl) return;
    bottleCardsEl.innerHTML = BOTTLE_COLLECTION.map((b, idx) => {
      const oos = outOfStockIds.includes(b.id);
      return `
      <div class="bottle-row ${idx === state.selectedBottleIdx ? 'is-selected' : ''}" data-bottle-idx="${idx}">
        <div>
          <h4>${b.name} ${oos ? '<span class="menu-badge" style="background:rgba(185,56,44,0.14);color:#9c2b21;">OUT OF STOCK</span>' : ''}</h4>
          <small>${b.subtitle}</small>
        </div>
        <div class="bottle-row-actions">
          <strong class="menu-price">₹${b.price}</strong>
          <button type="button" class="wishlist-heart-btn ${isWishlisted(b.id) ? 'is-liked' : ''}" data-wish-bottle="${idx}" title="Save to Wishlist">${isWishlisted(b.id) ? '♥' : '♡'}</button>
          <button type="button" class="add-btn" data-add-bottle="${idx}" ${oos ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>${oos ? 'Sold Out' : '+ Add'}</button>
        </div>
      </div>`;
    }).join('');

    bottleCardsEl.querySelectorAll('.bottle-row').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-add-bottle]') || e.target.closest('[data-wish-bottle]')) return;
        state.selectedBottleIdx = Number(row.dataset.bottleIdx);
        const headingEl = document.getElementById('shelfItemHeading');
        if (headingEl) headingEl.textContent = BOTTLE_COLLECTION[state.selectedBottleIdx].callout;
        renderBottleCards();
      });
    });
    bottleCardsEl.querySelectorAll('[data-wish-bottle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = BOTTLE_COLLECTION[Number(btn.dataset.wishBottle)];
        toggleWishlistItem({ id: b.id, name: b.name, price: b.price, meta: b.meta || 'Shelf Merch' });
      });
    });
    bottleCardsEl.querySelectorAll('[data-add-bottle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = BOTTLE_COLLECTION[Number(btn.dataset.addBottle)];
        addToTray({ key: item.id, name: item.name, price: item.price, meta: item.meta || 'Shelf Merch' });
      });
    });
  }

  const menuGrid = document.getElementById('menuGrid');
  const selectedSizes = {};
  MENU_ITEMS.forEach((m) => { selectedSizes[m.id] = 0; });

  function renderMenu() {
    if (!menuGrid) return;
    const filtered = state.activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((i) => i.category === state.activeCategory);

    menuGrid.innerHTML = filtered.map((item) => {
      const sizeIdx = selectedSizes[item.id] || 0;
      const delta = item.customizable ? item.sizes[sizeIdx].delta : 0;
      const finalPrice = item.price + delta;
      const oos = outOfStockIds.includes(item.id);
      return `
        <article class="menu-card" data-menu-id="${item.id}">
          <div>
            <div class="menu-card__photo"><img src="${item.photo}" alt="${item.name}" loading="lazy" /></div>
            <div class="menu-card__top">
              <span class="menu-badge" ${oos ? 'style="background:rgba(185,56,44,0.14);color:#9c2b21;"' : ''}>${oos ? 'Out of Stock' : item.badge}</span>
              <span class="menu-price">₹${finalPrice}</span>
            </div>
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            ${item.customizable && !oos ? `
              <div class="menu-customizer">
                ${item.sizes.map((s, idx) => `
                  <button type="button" class="size-chip ${idx === sizeIdx ? 'is-active' : ''}" data-size-item="${item.id}" data-size-idx="${idx}">
                    ${s.label}${s.delta > 0 ? ` +₹${s.delta}` : ''}
                  </button>`).join('')}
              </div>` : ''}
          </div>
          <div class="menu-card__foot">
            <span class="menu-tag">${item.tag}</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <button type="button" class="wishlist-heart-btn ${isWishlisted(item.id) ? 'is-liked' : ''}" data-wish-menu="${item.id}" title="Save to Wishlist">${isWishlisted(item.id) ? '♥' : '♡'}</button>
              <button type="button" class="add-btn" data-add-menu="${item.id}" ${oos ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>${oos ? 'Out of Stock' : '+ Add to Tray'}</button>
            </div>
          </div>
        </article>`;
    }).join('');

    menuGrid.querySelectorAll('[data-wish-menu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = MENU_ITEMS.find((m) => m.id === btn.dataset.wishMenu);
        if (item) toggleWishlistItem({ id: item.id, name: item.name, price: item.price, meta: item.badge });
      });
    });
    menuGrid.querySelectorAll('[data-size-item]').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectedSizes[chip.dataset.sizeItem] = Number(chip.dataset.sizeIdx);
        renderMenu();
      });
    });
    menuGrid.querySelectorAll('[data-add-menu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = MENU_ITEMS.find((m) => m.id === btn.dataset.addMenu);
        if (!item) return;
        const sizeObj = item.customizable ? item.sizes[selectedSizes[item.id] || 0] : null;
        const finalPrice = item.price + (sizeObj ? sizeObj.delta : 0);
        const meta = sizeObj ? sizeObj.label : item.badge;
        addToTray({ key: `${item.id}:${meta}`, name: item.name, price: finalPrice, meta });
      });
    });
  }

  /* ---------- Order Tray & Service Mode ---------- */
  const trayDrawer = document.getElementById('trayDrawer');
  const openTray = () => {
    trayDrawer?.classList.add('is-open');
    trayDrawer?.setAttribute('aria-hidden', 'false');
  };
  const closeTray = () => {
    trayDrawer?.classList.remove('is-open');
    trayDrawer?.setAttribute('aria-hidden', 'true');
  };

  function addToTray(entry) {
    const existing = state.tray.find((t) => t.key === entry.key);
    if (existing) existing.qty += 1;
    else state.tray.push({ ...entry, qty: 1 });
    updateTrayUI();
    openTray();
  }

  function updateTrayUI() {
    const trayCountEl = document.getElementById('trayCount');
    const trayItemsEl = document.getElementById('trayItems');
    const trayTotalEl = document.getElementById('trayTotal');
    const trayGstEl = document.getElementById('trayGstRow');

    const totalItems = state.tray.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = state.tray.reduce((sum, i) => sum + i.qty * i.price, 0);
    const discount = subtotal >= 399 ? Math.round(subtotal * 0.15) : 0;
    const taxable = subtotal - discount;
    const gstAmount = +(taxable * (state.gstRate / 100)).toFixed(2);
    const grandTotal = +(taxable + gstAmount).toFixed(2);

    if (trayCountEl) {
      trayCountEl.textContent = String(totalItems);
      trayCountEl.hidden = totalItems === 0;
    }
    renderProfileDropdown();
    if (trayGstEl) {
      trayGstEl.innerHTML = `<span>Taxable ₹${taxable}${discount > 0 ? ' (15% off)' : ''}</span><span>GST (${state.gstRate}%) ₹${gstAmount.toFixed(2)}</span>`;
    }
    if (trayTotalEl) trayTotalEl.textContent = `₹${grandTotal.toFixed(2)}`;
    if (!trayItemsEl) return;

    if (state.tray.length === 0) {
      trayItemsEl.innerHTML = '<p class="tray-empty">Your tray is calm and empty. Select a pour, Uji matcha, or bakery plate from the menu.</p>';
      return;
    }

    trayItemsEl.innerHTML = state.tray.map((item, idx) => `
      <div class="tray-row">
        <div>
          <strong>${item.name}</strong>
          <small>${item.meta} • ₹${item.price}</small>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="-1">−</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="1">+</button>
        </div>
      </div>`).join('');

    trayItemsEl.querySelectorAll('.qty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.qtyIdx);
        const delta = Number(btn.dataset.delta);
        state.tray[idx].qty += delta;
        if (state.tray[idx].qty <= 0) state.tray.splice(idx, 1);
        updateTrayUI();
      });
    });
  }

  function setOrderMode(mode) {
    state.orderMode = mode;
    document.querySelectorAll('[data-order-mode]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.orderMode === mode);
    });
    const slotLabel = document.getElementById('traySlotLabel');
    const slotSelect = document.getElementById('traySlotSelect');
    if (slotLabel && slotSelect) {
      if (mode === 'takeaway') {
        slotLabel.textContent = 'Express Counter Pickup Slot';
        slotSelect.innerHTML = `
          <option value="Counter Pickup in 10 mins">Counter Pickup in 10 mins</option>
          <option value="Counter Pickup in 20 mins">Counter Pickup in 20 mins</option>
          <option value="Curbside Pickup">Cedar Entrance Express Pickup</option>`;
      } else {
        slotLabel.textContent = 'Arrival / Table Seating';
        slotSelect.innerHTML = `
          <option value="Arrive in 15 mins • Oak Table">Arrive in 15 mins • Oak Table</option>
          <option value="Arrive in 30 mins • Window Corner">Arrive in 30 mins • Window Corner</option>
          <option value="Already Seated • Prep Now">Already Seated • Prep Now</option>`;
      }
    }
  }

  document.getElementById('openTrayBtn')?.addEventListener('click', openTray);
  document.getElementById('closeTrayBtn')?.addEventListener('click', closeTray);
  document.getElementById('trayBackdrop')?.addEventListener('click', closeTray);
  document.querySelectorAll('[data-order-mode]').forEach((btn) => {
    btn.addEventListener('click', () => setOrderMode(btn.dataset.orderMode));
  });

  document.querySelectorAll('.filter-btn[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.category;
      document.querySelectorAll('.filter-btn[data-category]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderMenu();
    });
  });

  /* ---------- Printed Studio Menu Modal ---------- */
  const printedModal = document.getElementById('printedMenuModal');
  const togglePrintedModal = (open) => {
    if (!printedModal) return;
    printedModal.classList.toggle('is-open', open);
    printedModal.setAttribute('aria-hidden', open ? 'false' : 'true');
  };
  document.getElementById('openPrintedMenuBtn')?.addEventListener('click', () => togglePrintedModal(true));
  document.getElementById('closePrintedMenuBtn')?.addEventListener('click', () => togglePrintedModal(false));
  document.getElementById('printedMenuBackdrop')?.addEventListener('click', () => togglePrintedModal(false));

  /* ---------- Pour Ritual Interactions ---------- */
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.brewMode = btn.dataset.mode;
      // Replay slow bottom-to-top pour + straw drop on drink switch
      state.brewProgress = 0.08;
      state.brewTarget = 0.98;
      state.brewReplayUntil = performance.now() + 2800;
      state.strawProgress = 0;
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      updateBrewRitualUI();
    });
  });
  document.querySelectorAll('#brewSteps .brew-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetProgress = Number(btn.dataset.progress);
      const fallbackProgress = clamp((Number(btn.dataset.step) || 0) * 0.31 + 0.08, 0, 1);
      const desired = Number.isFinite(targetProgress) ? targetProgress : fallbackProgress;
      const span = brewLab ? (brewLab.offsetHeight - window.innerHeight) : 0;
      if (brewLab && span > 80) {
        window.scrollTo({
          top: (brewLab.offsetTop - 80) + desired * span,
          behavior: 'smooth'
        });
      } else {
        state.brewTarget = desired;
        state.brewReplayUntil = performance.now() + 2600;
        if (desired < 0.93) state.strawProgress = 0;
      }
    });
  });

  /* ---------- Live Order Tracking & Submissions ---------- */
  const ACTIVE_ORDER_KEY = 'heian_active_order_id';
  let activeOrderId = localStorage.getItem(ACTIVE_ORDER_KEY) || null;
  const liveOrderBox = document.getElementById('liveOrderBox');

  async function renderLiveOrderTracker() {
    if (!activeOrderId || !liveOrderBox || !window.HeianOrderSync) return;
    const esc = window.HeianOrderSync.escapeHtml;
    const order = await window.HeianOrderSync.getOrder(activeOrderId);
    if (!order || order.status === 'COMPLETED') {
      if (order && order.status === 'COMPLETED') {
        localStorage.removeItem(ACTIVE_ORDER_KEY);
        activeOrderId = null;
      }
      liveOrderBox.hidden = true;
      return;
    }

    liveOrderBox.hidden = false;
    liveOrderBox.className = 'live-order-box';
    const codeBadge = order.pickupCode ? `<div style="margin-top:6px;"><b>Pickup / Serve Code:</b> <span style="padding:2px 8px;border-radius:6px;background:rgba(158,107,67,0.18);letter-spacing:0.15em;font-weight:700;">${esc(order.pickupCode)}</span></div>` : '';
    const canCancel = order.status === 'PENDING' || order.status === 'ACCEPTED';
    const cancelBtn = canCancel ? `<button type="button" class="size-chip" id="cancelActiveOrderBtn" style="margin-top:8px;border-color:rgba(185,56,44,0.4);color:#9c2b21;">✕ Cancel Order</button>` : '';

    if (order.status === 'PENDING') {
      const secs = Math.max(0, Math.ceil((order.expiresAt - Date.now()) / 1000));
      liveOrderBox.innerHTML = `
        <strong>⏳ Waiting for Bar Confirmation (${esc(order.id)})</strong>
        <div>Your ${esc(order.orderMode.toUpperCase())} order is live at The Heian Café. Auto-cancels in <b>${secs}s</b> if unconfirmed.</div>
        ${codeBadge}${cancelBtn}`;
    } else if (order.status === 'ACCEPTED' || order.status === 'PREPARING') {
      liveOrderBox.classList.add('is-accepted');
      liveOrderBox.innerHTML = `
        <strong>✅ Accepted by The Heian Café (${esc(order.id)})</strong>
        <div>Status: <b>${esc(order.status)}</b> • Being poured &amp; plated fresh.</div>
        ${codeBadge}${cancelBtn}`;
    } else if (order.status === 'READY') {
      liveOrderBox.classList.add('is-accepted');
      liveOrderBox.innerHTML = `
        <strong>☕ Order Ready! (${esc(order.id)})</strong>
        <div>${order.orderMode === 'takeaway' ? 'Share your 4-digit code at the oak counter.' : 'Share your 4-digit code when served.'}</div>
        ${codeBadge}`;
    } else if (order.status === 'CANCELLED') {
      liveOrderBox.classList.add('is-cancelled');
      liveOrderBox.innerHTML = `
        <strong>✕ Order Cancelled (${esc(order.id)})</strong>
        <div>${esc(order.cancelReason || 'Store did not confirm in time.')}</div>`;
    }

    document.getElementById('cancelActiveOrderBtn')?.addEventListener('click', async () => {
      try {
        await window.HeianOrderSync.cancelCustomerOrder(order.id);
        renderLiveOrderTracker();
        if (customerToken) loadCustomerProfile();
      } catch (err) {
        liveOrderBox.insertAdjacentHTML('beforeend', `<div style="color:#9c2b21;margin-top:4px;">${esc(err.message)}</div>`);
      }
    });
  }

  document.getElementById('submitOrderBtn')?.addEventListener('click', async () => {
    const statusEl = document.getElementById('trayOrderStatus');
    if (state.tray.length === 0) {
      if (statusEl) statusEl.textContent = 'Add at least 1 item to your tray before sending your order.';
      return;
    }
    const customerName = document.getElementById('trayCustomerName')?.value.trim() || '';
    const customerPhoneRaw = document.getElementById('trayCustomerPhone')?.value.trim() || '';
    if (customerName.length < 2) {
      if (statusEl) statusEl.textContent = 'Please enter your name (at least 2 characters).';
      document.getElementById('trayCustomerName')?.focus();
      return;
    }
    if (customerPhoneRaw.replace(/\D/g, '').length < 10) {
      if (statusEl) statusEl.textContent = 'Please enter a valid 10-digit mobile number.';
      document.getElementById('trayCustomerPhone')?.focus();
      return;
    }

    const outlet = document.getElementById('trayOutletSelect')?.value || 'North Campus • Hudson Lane';
    const slotBase = document.getElementById('traySlotSelect')?.value || 'Immediate';
    const subtotal = state.tray.reduce((s, i) => s + i.qty * i.price, 0);
    const discount = subtotal >= 399 ? Math.round(subtotal * 0.15) : 0;

    try {
      const order = await window.HeianOrderSync.createOrder({
        customerName,
        customerPhone: customerPhoneRaw,
        orderMode: state.orderMode,
        slot: `${outlet} • ${slotBase}`,
        items: state.tray.map((i) => ({ ...i })),
        subtotal,
        discount,
        total: subtotal - discount
      });
      activeOrderId = order.id;
      localStorage.setItem(ACTIVE_ORDER_KEY, activeOrderId);
      state.tray = [];
      updateTrayUI();
      if (statusEl) statusEl.textContent = `Order ${order.id} sent to The Heian Café! Waiting for confirmation...`;
      renderLiveOrderTracker();
    } catch {
      if (statusEl) statusEl.textContent = 'Unable to submit order right now. Please try again.';
    }
  });

  document.getElementById('reserveForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const feedback = document.getElementById('reserveFeedback');
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    if (name.length < 2 || phone.replace(/\D/g, '').length < 10) {
      if (feedback) feedback.textContent = 'Please enter a valid guest name and 10-digit mobile number.';
      return;
    }
    try {
      const res = await window.HeianOrderSync.createReservation({
        name,
        phone,
        outlet: String(data.get('outlet') || 'North Campus • Hudson Lane'),
        guests: String(data.get('guests') || '2 Guests'),
        preferredTime: String(data.get('time') || '17:30'),
        note: String(data.get('note') || '')
      });
      if (feedback) feedback.textContent = `Reservation ${res.id} received for ${res.name} (${res.guests} at ${res.preferredTime}, ${res.outlet}).`;
      e.target.reset();
    } catch {
      if (feedback) feedback.textContent = 'Could not send reservation right now. Please try again.';
    }
  });

  /* ---------- Mobile Nav & Scroll Progress ---------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileMenuBtn?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    });
  });

  const headerEl = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgressBar');
  function updateScrollState() {
    state.scrollY = window.scrollY || window.pageYOffset;
    const maxDoc = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const ratio = clamp(state.scrollY / maxDoc, 0, 1);
    if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (headerEl) headerEl.classList.toggle('is-scrolled', state.scrollY > 24);

    if (brewLab && performance.now() > state.brewReplayUntil) {
      const span = brewLab.offsetHeight - window.innerHeight;
      if (span > 80) {
        state.brewTarget = clamp((state.scrollY - (brewLab.offsetTop - 80)) / span, 0, 1);
      } else {
        const rect = brewLab.getBoundingClientRect();
        const startY = window.innerHeight * 0.86;
        const endY = 92;
        const sweep = Math.max(startY - endY, 180);
        state.brewTarget = clamp((startY - rect.top) / sweep, 0.08, 1);
      }
    }
  }
  window.addEventListener('scroll', updateScrollState, { passive: true });

  /* ---------- Profile, OTP Auth & Account Modal ---------- */
  const CUST_TOKEN_KEY = 'heian_customer_token';
  const PREFERRED_OUTLET_KEY = 'heian_preferred_outlet';
  let customerToken = localStorage.getItem(CUST_TOKEN_KEY) || '';
  let currentProfile = null;
  let activeProfileTab = 'orders';

  const profileModal = document.getElementById('profileModal');
  const profileTriggerBtn = document.getElementById('profileTriggerBtn');
  const profileDropdown = document.getElementById('profileDropdown');
  const profileLoginForm = document.getElementById('profileLoginForm');

  function renderWishlistPanel() {
    const wishEl = document.getElementById('profileWishlistBox');
    if (!wishEl || !window.HeianOrderSync) return;
    const esc = window.HeianOrderSync.escapeHtml;
    if (wishlist.length === 0) {
      wishEl.innerHTML = '<p class="tray-empty">Your wishlist is empty. Tap ♡ on any item to save it here.</p>';
      return;
    }
    wishEl.innerHTML = wishlist.map((w) => `
      <div class="profile-order-item">
        <div class="profile-order-top"><strong>${esc(w.name)}</strong><strong>₹${Number(w.price)}</strong></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
          <small style="color:var(--text-muted);">${esc(w.meta)}</small>
          <div style="display:flex;gap:8px;">
            <button type="button" class="size-chip" data-wish-move="${esc(w.id)}">+ Move to Tray</button>
            <button type="button" class="size-chip" data-wish-del="${esc(w.id)}">Remove</button>
          </div>
        </div>
      </div>`).join('');
    wishEl.querySelectorAll('[data-wish-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = wishlist.find((x) => x.id === btn.dataset.wishMove);
        if (!w) return;
        toggleProfileModal(false);
        addToTray({ key: `${w.id}:${w.meta}`, name: w.name, price: w.price, meta: w.meta });
      });
    });
    wishEl.querySelectorAll('[data-wish-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = wishlist.find((x) => x.id === btn.dataset.wishDel);
        if (w) toggleWishlistItem(w);
      });
    });
  }

  function renderSettingsPanel() {
    const setEl = document.getElementById('profileSettingsBox');
    if (!setEl || !window.HeianOrderSync) return;
    const esc = window.HeianOrderSync.escapeHtml;
    const savedOutlet = localStorage.getItem(PREFERRED_OUTLET_KEY) || 'North Campus • Hudson Lane';
    if (!customerToken || !currentProfile) {
      setEl.innerHTML = '<p class="tray-empty">Login with mobile OTP to save your default lounge &amp; auto-fill details.</p>';
      return;
    }
    setEl.innerHTML = `
      <div style="display:grid;gap:10px;font-size:0.86rem;">
        <div><strong>Guest Name:</strong> ${esc(currentProfile.name)}</div>
        <div><strong>Verified Mobile:</strong> ${esc(currentProfile.phone)}</div>
        <label style="display:grid;gap:4px;">
          <span style="color:var(--text-muted);font-size:0.78rem;">Default Lounge</span>
          <select id="prefOutletSelect" style="padding:9px;border-radius:10px;border:1px solid var(--border);background:var(--bg-soft);">
            <option value="North Campus • Hudson Lane" ${savedOutlet.includes('North') ? 'selected' : ''}>North Campus • Hudson Lane</option>
            <option value="South Campus • Satya Niketan" ${savedOutlet.includes('South') ? 'selected' : ''}>South Campus • Satya Niketan</option>
          </select>
        </label>
      </div>`;
    document.getElementById('prefOutletSelect')?.addEventListener('change', (e) => {
      localStorage.setItem(PREFERRED_OUTLET_KEY, e.target.value);
      const trayOutlet = document.getElementById('trayOutletSelect');
      if (trayOutlet) trayOutlet.value = e.target.value;
    });
  }

  function switchProfileTab(tabName, authMode = 'login') {
    activeProfileTab = tabName;
    document.querySelectorAll('#profileModalTabs [data-ptab]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.ptab === tabName);
    });
    const ordersEl = document.getElementById('profileOrdersList');
    const wishEl = document.getElementById('profileWishlistBox');
    const setEl = document.getElementById('profileSettingsBox');
    const aboutEl = document.getElementById('profileAboutBox');
    const summaryBox = document.getElementById('profileSummaryBox');
    const titleEl = document.getElementById('profileModalTitle');

    if (ordersEl) ordersEl.hidden = tabName !== 'orders';
    if (wishEl) wishEl.hidden = tabName !== 'wishlist';
    if (setEl) setEl.hidden = tabName !== 'settings';
    if (aboutEl) aboutEl.hidden = tabName !== 'about';

    const showAuthForm = !customerToken && (tabName === 'orders' || tabName === 'settings');
    if (profileLoginForm) profileLoginForm.hidden = !showAuthForm;
    if (summaryBox) summaryBox.hidden = !customerToken || tabName !== 'orders';

    const hintEl = document.getElementById('profileAuthHint');
    const subBtn = document.getElementById('profileAuthSubmitBtn');
    if (authMode === 'signup') {
      if (titleEl) titleEl.textContent = 'Create The Heian Café Account';
      if (hintEl) hintEl.textContent = 'Sign up with your name and 10-digit mobile number to save favorites & track pours.';
      if (subBtn) subBtn.textContent = 'Send OTP';
    } else {
      if (titleEl) titleEl.textContent = tabName === 'wishlist' ? 'My Saved Wishlist' : tabName === 'about' ? 'About The Heian Café' : tabName === 'settings' ? 'Profile Settings' : 'Account & Orders';
      if (hintEl) hintEl.textContent = 'Enter your name and 10-digit mobile number to receive a 4-digit verification OTP.';
      if (subBtn) subBtn.textContent = 'Send OTP';
    }
    if (tabName === 'wishlist') renderWishlistPanel();
    if (tabName === 'settings') renderSettingsPanel();
  }

  function renderProfileDropdown() {
    if (!profileDropdown || !window.HeianOrderSync) return;
    const esc = window.HeianOrderSync.escapeHtml;
    const trayItemsCount = state.tray.reduce((s, i) => s + i.qty, 0);
    const isLoggedIn = Boolean(customerToken && currentProfile);
    profileTriggerBtn?.classList.toggle('is-logged-in', isLoggedIn);

    const authSection = isLoggedIn
      ? `<div class="dropdown-head"><strong>${esc(currentProfile.name)}</strong><small>${esc(currentProfile.phone)} • Signed In</small></div>`
      : `<button type="button" class="dropdown-item" data-dd-act="login"><span>Login</span><small>OTP</small></button>
         <button type="button" class="dropdown-item" data-dd-act="signup"><span>Create Account</span><small>New</small></button>
         <div class="dropdown-divider"></div>`;

    profileDropdown.innerHTML = `
      ${authSection}
      <button type="button" class="dropdown-item" data-dd-act="tray"><span>My Tray</span><small>${trayItemsCount}</small></button>
      <button type="button" class="dropdown-item" data-dd-act="orders"><span>My Orders</span><small>${isLoggedIn ? (currentProfile.totalOrders || 0) : ''}</small></button>
      ${isLoggedIn ? '<button type="button" class="dropdown-item" data-dd-act="settings"><span>Profile Settings</span></button>' : ''}
      <button type="button" class="dropdown-item" data-dd-act="wishlist"><span>Wishlist</span><small>${wishlist.length}</small></button>
      <button type="button" class="dropdown-item" data-dd-act="about"><span>About The Heian Café</span></button>
      ${isLoggedIn ? '<div class="dropdown-divider"></div><button type="button" class="dropdown-item is-danger" data-dd-act="logout"><span>Log Out</span></button>' : ''}
    `;

    profileDropdown.querySelectorAll('[data-dd-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.ddAct;
        closeProfileDropdown();
        if (act === 'tray') openTray();
        else if (act === 'login') toggleProfileModal(true, 'orders', 'login');
        else if (act === 'signup') toggleProfileModal(true, 'orders', 'signup');
        else if (act === 'orders') toggleProfileModal(true, 'orders');
        else if (act === 'wishlist') toggleProfileModal(true, 'wishlist');
        else if (act === 'settings') toggleProfileModal(true, 'settings');
        else if (act === 'about') toggleProfileModal(true, 'about');
        else if (act === 'logout') signOutCustomer();
      });
    });
  }

  function closeProfileDropdown() {
    if (!profileDropdown) return;
    profileDropdown.hidden = true;
    profileTriggerBtn?.setAttribute('aria-expanded', 'false');
  }

  profileTriggerBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!profileDropdown) return;
    const willOpen = profileDropdown.hidden;
    renderProfileDropdown();
    profileDropdown.hidden = !willOpen;
    profileTriggerBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  });

  document.addEventListener('click', (e) => {
    if (profileDropdown && !profileDropdown.hidden && !e.target.closest('.profile-menu-wrap')) closeProfileDropdown();
  });

  const toggleProfileModal = (open, tab = 'orders', authMode = 'login') => {
    if (!profileModal) return;
    profileModal.classList.toggle('is-open', open);
    profileModal.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      switchProfileTab(tab, authMode);
      if (customerToken) loadCustomerProfile();
    }
  };

  document.querySelectorAll('#profileModalTabs [data-ptab]').forEach((btn) => {
    btn.addEventListener('click', () => switchProfileTab(btn.dataset.ptab));
  });
  document.getElementById('closeProfileBtn')?.addEventListener('click', () => toggleProfileModal(false));
  document.getElementById('profileBackdrop')?.addEventListener('click', () => toggleProfileModal(false));

  function signOutCustomer() {
    customerToken = '';
    currentProfile = null;
    localStorage.removeItem(CUST_TOKEN_KEY);
    const summaryBox = document.getElementById('profileSummaryBox');
    const listEl = document.getElementById('profileOrdersList');
    if (summaryBox) summaryBox.hidden = true;
    if (listEl) listEl.innerHTML = '';
    switchProfileTab(activeProfileTab);
    renderProfileDropdown();
  }

  async function loadCustomerProfile() {
    if (!customerToken || !window.HeianOrderSync) return;
    const esc = window.HeianOrderSync.escapeHtml;
    const summaryBox = document.getElementById('profileSummaryBox');
    const listEl = document.getElementById('profileOrdersList');
    try {
      const data = await window.HeianOrderSync.getCustomerOrders(customerToken);
      if (!data || !data.profile) return;
      currentProfile = data.profile;
      const trayName = document.getElementById('trayCustomerName');
      const trayPhone = document.getElementById('trayCustomerPhone');
      if (trayName && !trayName.value) trayName.value = data.profile.name || '';
      if (trayPhone && !trayPhone.value) trayPhone.value = data.profile.phone || '';
      renderProfileDropdown();
      switchProfileTab(activeProfileTab);

      if (summaryBox) {
        summaryBox.hidden = activeProfileTab !== 'orders';
        summaryBox.innerHTML = `
          <div class="profile-summary-banner">
            <div>
              <strong>Welcome, ${esc(data.profile.name)}</strong>
              <div style="font-size:0.8rem;color:var(--text-muted);">${esc(data.profile.phone)} • Total Orders: ${data.profile.totalOrders}</div>
            </div>
            <button type="button" class="btn btn--outline btn--sm" id="customerSignOutBtn">Log Out</button>
          </div>`;
        document.getElementById('customerSignOutBtn')?.addEventListener('click', signOutCustomer);
      }

      if (listEl) {
        const orders = data.orders || [];
        if (orders.length === 0) {
          listEl.innerHTML = '<p class="tray-empty">No past orders yet.</p>';
        } else {
          listEl.innerHTML = orders.map((o) => `
            <div class="profile-order-item">
              <div class="profile-order-top">
                <strong>${esc(o.id)} • ${esc(o.orderMode.toUpperCase())}</strong>
                <span class="menu-badge">${esc(o.status)}</span>
              </div>
              <div style="color:var(--text-muted);margin-bottom:6px;">${esc(o.slot)} • ${new Date(o.createdAt).toLocaleString('en-IN')}</div>
              <div>${(o.items || []).map((i) => `${Number(i.qty)}× ${esc(i.name)}`).join(', ')}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                <strong>Total: ₹${Number(o.grandTotal || o.total).toFixed(2)}</strong>
                <button type="button" class="size-chip" data-reorder-id="${esc(o.id)}">Reorder</button>
              </div>
            </div>`).join('');
          listEl.querySelectorAll('[data-reorder-id]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const ord = orders.find((x) => x.id === btn.dataset.reorderId);
              if (!ord) return;
              (ord.items || []).forEach((it) => {
                const ex = state.tray.find((t) => t.key === it.key);
                if (ex) ex.qty += it.qty;
                else state.tray.push({ ...it });
              });
              updateTrayUI();
              toggleProfileModal(false);
              openTray();
            });
          });
        }
      }
    } catch {
      signOutCustomer();
    }
  }

  let otpStepRequested = false;
  profileLoginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('profileNameInput')?.value.trim() || '';
    const phone = document.getElementById('profilePhoneInput')?.value.trim() || '';
    const otpRow = document.getElementById('profileOtpRow');
    const otpInput = document.getElementById('profileOtpInput');
    const submitBtn = document.getElementById('profileAuthSubmitBtn');
    const fb = document.getElementById('profileLoginFeedback');

    if (!otpStepRequested) {
      const res = await window.HeianOrderSync.sendCustomerOtp(name, phone);
      if (!res.ok) {
        if (fb) fb.textContent = res.error || 'Enter a valid 10-digit mobile number.';
        return;
      }
      otpStepRequested = true;
      if (otpRow) otpRow.hidden = false;
      if (otpInput) { otpInput.value = ''; otpInput.focus(); }
      if (submitBtn) submitBtn.textContent = 'Verify OTP & Login';
      if (fb) {
        fb.textContent = res.realSmsSent
          ? `OTP sent via ${res.provider.toUpperCase()} SMS to +91 ${res.phone}.`
          : `Demo mode: OTP for ${res.phone} is ${res.demoOtp}`;
      }
      return;
    }

    const vres = await window.HeianOrderSync.verifyCustomerOtp(name, phone, otpInput?.value.trim() || '');
    if (!vres.ok) {
      if (fb) fb.textContent = vres.error || 'Invalid OTP code.';
      return;
    }
    otpStepRequested = false;
    if (otpRow) otpRow.hidden = true;
    if (submitBtn) submitBtn.textContent = 'Send OTP';
    customerToken = vres.token;
    currentProfile = vres.profile;
    localStorage.setItem(CUST_TOKEN_KEY, customerToken);
    if (fb) fb.textContent = '';
    await loadCustomerProfile();
  });

  async function syncPublicStock() {
    if (!window.HeianOrderSync) return;
    const next = await window.HeianOrderSync.getStockStatus();
    if (JSON.stringify(next) !== JSON.stringify(outOfStockIds)) {
      outOfStockIds = next;
      renderBottleCards();
      renderMenu();
    }
  }

  if (window.HeianOrderSync) {
    window.HeianOrderSync.getPublicSettings().then((s) => {
      if (s && typeof s.gstRate === 'number') {
        state.gstRate = s.gstRate;
        updateTrayUI();
      }
    });
    syncPublicStock();
    window.HeianOrderSync.subscribe(syncPublicStock);
    window.HeianOrderSync.subscribe(renderLiveOrderTracker);
    if (activeOrderId) renderLiveOrderTracker();
    renderProfileDropdown();
    if (customerToken) loadCustomerProfile();
  }

  /* ---------- Theme Switcher (Default Washi Cream <-> Espresso Dark) ---------- */
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  function applyTheme(theme) {
    if (theme === 'espresso') {
      document.documentElement.setAttribute('data-theme', 'espresso');
      if (themeToggleBtn) themeToggleBtn.textContent = '☀ Washi Cream';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeToggleBtn) themeToggleBtn.textContent = '☾ Espresso Mode';
    }
    localStorage.setItem('heian_theme', theme);
  }
  applyTheme(localStorage.getItem('heian_theme') === 'espresso' ? 'espresso' : 'washi');
  themeToggleBtn?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'espresso' ? 'washi' : 'espresso';
    applyTheme(next);
  });

  function tick(nowMs) {
    const dt = state.lastFrameMs ? clamp((nowMs - state.lastFrameMs) * 0.001, 0.001, 0.05) : 0.016;
    state.lastFrameMs = nowMs;
    const alpha = 1 - Math.exp(-2.1 * dt);
    if (Math.abs(state.brewTarget - state.brewProgress) > 0.0005) {
      state.brewProgress += (state.brewTarget - state.brewProgress) * alpha;
      updateBrewRitualUI();
    }
    const curDrink = BREW_DRINKS[state.brewMode] || BREW_DRINKS.hot;
    if (curDrink.isIced && state.brewProgress >= 0.93) {
      state.strawProgress = clamp(state.strawProgress + dt * 1.15, 0, 1);
    } else {
      state.strawProgress = clamp(state.strawProgress - dt * 2.4, 0, 1);
      if (state.brewProgress < 0.89) state.strawProgress = 0;
    }
    const t = nowMs * 0.001;
    renderHero3D(t);
    renderBrewCanvas(t);
    renderBottle3D(t);
    requestAnimationFrame(tick);
  }

  const WA_MESSAGES = {
    menu: {
      hint: 'WhatsApp message pre-loaded with 1–3 quick reply options.',
      text: "Hello Manish (The Heian Cafe),\n\nI'm connecting via The Heian Cafe website. Please let me know about:\n1. Table Reservation / Lounge Visit\n2. Bulk Cold Brew, Catering & Events\n3. Business / Client Inquiry\n\nYou can reply with 1, 2, or 3 — thank you!"
    },
    table: {
      hint: 'Auto-message set for Campus Table Reservation / Lounge Visit.',
      text: "Hello Manish (The Heian Cafe),\n\nI'd like to inquire about a Table Reservation / Lounge Visit:\n• Campus (North / South):\n• Guests & Preferred Time:\n\nLooking forward to your reply!"
    },
    catering: {
      hint: 'Auto-message set for Bulk Cold Brew, Catering & Group Events.',
      text: "Hello Manish (The Heian Cafe),\n\nI'd like details regarding Group Bookings, Bulk Cold Brew, or Events & Pantry Orders.\nPlease share packages & availability!"
    },
    client: {
      hint: 'Auto-message set for Client / Partnership Inquiry.',
      text: "Hello Manish (The Heian Cafe),\n\nI'd like to connect regarding a Client / Partnership Inquiry.\nPlease share a good time to discuss!"
    }
  };

  function initWhatsAppPresets() {
    const pills = document.querySelectorAll('[data-wa-preset]');
    const links = document.querySelectorAll('a[data-wa-link]');
    const hintEl = document.getElementById('waPreviewHint');
    if (!pills.length || !links.length) return;

    const applyPreset = (key) => {
      const cfg = WA_MESSAGES[key] || WA_MESSAGES.menu;
      const href = `https://wa.me/919560584167?text=${encodeURIComponent(cfg.text)}`;
      links.forEach((a) => { a.setAttribute('href', href); });
      pills.forEach((p) => p.classList.toggle('is-active', p.dataset.waPreset === key));
      if (hintEl) hintEl.textContent = cfg.hint;
    };

    pills.forEach((btn) => {
      btn.addEventListener('click', () => applyPreset(btn.dataset.waPreset || 'menu'));
    });
    applyPreset('menu');
  }

  initWhatsAppPresets();

  window.HeianAppApi = {
    getMenuItems: () => MENU_ITEMS,
    renderMenu: () => renderMenu(),
    renderBottleCards: () => renderBottleCards(),
    getBottleCollection: () => BOTTLE_COLLECTION
  };

  renderBottleCards();
  renderMenu();
  updateBrewRitualUI();
  setOrderMode('dine-in');
  updateScrollState();
  requestAnimationFrame(tick);
})();
