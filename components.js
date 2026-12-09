(() => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const navItems = [
    { href: 'index.html', label: 'Home', key: 'index.html' },
    { href: 'about.html', label: 'About', key: 'about.html' },
    { href: 'services.html', label: 'Services', key: 'services.html' },
    { href: 'portfolio.html', label: 'Portfolio', key: 'portfolio.html' },
    { href: 'website-development.html', label: 'Website Dev', key: 'website-development.html' },
    { href: 'process.html', label: 'Process', key: 'process.html' },
    { href: 'contact.html', label: 'Contact', key: 'contact.html' }
  ];

  // Intro Logo Splash (Pixel-exact smooth flight into top-left header logo with zero jolt)
  const splashTarget = document.getElementById('introSplash');
  if (splashTarget) {
    document.body.classList.add('is-intro-docking');
    splashTarget.className = 'intro-splash';
    splashTarget.innerHTML = `<img src="assets/rsr-logo-gold.png" alt="RSR Films" class="intro-logo" id="introLogoImg" />`;

    const logoEl = document.getElementById('introLogoImg');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (logoEl) {
          logoEl.style.opacity = '1';
          logoEl.style.transform = 'scale(1)';
        }
      });
    });

    const dockSplash = () => {
      if (splashTarget.dataset.docking) return;
      splashTarget.dataset.docking = '1';

      const targetLogo = document.querySelector('.brand-logo');
      if (logoEl && targetLogo) {
        const from = logoEl.getBoundingClientRect();
        const to = targetLogo.getBoundingClientRect();
        if (from.width > 0 && to.width > 0) {
          const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
          const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
          const scale = to.width / from.width;
          splashTarget.classList.add('docking');
          logoEl.style.transition = 'transform 1.05s cubic-bezier(0.22, 1, 0.36, 1), filter 0.8s ease';
          logoEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          logoEl.style.filter = 'drop-shadow(0 0 14px rgba(224,179,84,0.34))';
          const finish = () => {
            document.body.classList.remove('is-intro-docking');
            splashTarget.style.transition = 'opacity 0.25s ease';
            splashTarget.style.opacity = '0';
            setTimeout(() => splashTarget.remove(), 260);
          };
          logoEl.addEventListener('transitionend', (e) => {
            if (e.propertyName === 'transform') finish();
          }, { once: true });
          setTimeout(finish, 1120);
          return;
        }
      }
      document.body.classList.remove('is-intro-docking');
      splashTarget.remove();
    };

    const startTimer = () => setTimeout(dockSplash, 680);
    if (document.readyState === 'complete') startTimer();
    else window.addEventListener('load', startTimer, { once: true });
    splashTarget.addEventListener('click', dockSplash);
  }

  // Header Injection
  const headerMount = document.getElementById('siteHeader');
  if (headerMount) {
    const linksHtml = navItems
      .map((item) => {
        const active = path === item.key || (path === '' && item.key === 'index.html');
        return `<a href="${item.href}" class="${active ? 'active' : ''}">${item.label}</a>`;
      })
      .join('');

    headerMount.className = 'site-header';
    headerMount.innerHTML = `
      <div class="nav-inner">
        <a href="index.html" class="brand" aria-label="RSR Films Home">
          <img src="assets/rsr-logo-gold.png" alt="RSR Films Logo" class="brand-logo" />
        </a>
        <nav class="nav-links" aria-label="Primary Navigation">
          ${linksHtml}
          <a href="contact.html" class="nav-cta">Let's Talk</a>
        </nav>
        <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false">
          <span></span><span></span>
        </button>
      </div>
      <div class="mobile-drawer" id="mobileDrawer">
        ${linksHtml}
        <a href="contact.html" class="nav-cta" style="text-align:center;">Let's Talk</a>
      </div>
    `;

    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  // Footer Injection (Storyboard #11 layout with authentic RSR Films details)
  const footerMount = document.getElementById('siteFooter');
  if (footerMount) {
    footerMount.className = 'site-footer';
    footerMount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <img src="assets/rsr-logo-gold.png" alt="RSR Films" class="footer-logo" />
            <p class="footer-desc">
              Established in 2021 by Rahul Singh Rathore, RSR FILMS delivers cinema production, DIT, post-production, and modern digital experiences.
            </p>
            <div class="footer-socials">
              <a class="social-chip" href="https://www.instagram.com/rsrfilmsofficial/" target="_blank" rel="noopener">Instagram</a>
              <a class="social-chip" href="https://www.youtube.com/@rsrfilmsofficial" target="_blank" rel="noopener">YouTube</a>
              <a class="social-chip" href="mailto:rsrfilmsmail@gmail.com">Email</a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Quick Links</h4>
            <div class="footer-links">
              <a href="index.html">Home</a>
              <a href="about.html">About Us</a>
              <a href="services.html">Services</a>
              <a href="portfolio.html">Portfolio (81 Works)</a>
              <a href="case-study.html">Case Studies</a>
              <a href="process.html">Our Process</a>
              <a href="contact.html">Contact</a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Specialized Wings</h4>
            <div class="footer-links">
              <a href="index.html?focus=production">Film &amp; Line Production</a>
              <a href="index.html?focus=dit-post">DIT &amp; Post-Production Lab</a>
              <a href="dit-assist.html">RSR DIT Assist (macOS App)</a>
              <a href="index.html?focus=photo-social">Cinematography &amp; Photography</a>
              <a href="website-development.html">Website Dev</a>
              <a href="services.html#grading">Colour Grading</a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Get in Touch</h4>
            <div class="footer-links">
              <a href="tel:+918700369077">(+91) 8700369077</a>
              <a href="tel:+919205758008">(+91) 9205758008</a>
              <a href="mailto:rsrfilmsmail@gmail.com">rsrfilmsmail@gmail.com</a>
              <span>RSR Film, Haldwani Mor, Greater Noida, UP - 201306</span>
              <span>RSR Films, Vishwakarma Colony, New Delhi - 110044</span>
            </div>
            <div style="margin-top:16px;">
              <a href="contact.html" class="btn btn-primary" style="padding:10px 16px;font-size:0.84rem;">Start a Project →</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} RSR FILMS — Rahul Singh Rathore. All Rights Reserved.</span>
          <span><a href="https://rsrfilms.in">rsrfilms.in</a></span>
        </div>
      </div>
    `;
  }

  // Modal Injection
  if (!document.getElementById('mediaModal')) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'mediaModal';
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="modal-backdrop" id="modalBackdrop"></div>
      <div class="modal-box">
        <button class="modal-close" id="modalClose" aria-label="Close modal">✕</button>
        <div class="modal-body" id="modalBody"></div>
        <div class="modal-foot" id="modalFoot"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  // Floating Direct WhatsApp Auto-Message Button across all pages
  if (!document.getElementById('waFloatBtn')) {
    const wa = document.createElement('a');
    wa.id = 'waFloatBtn';
    wa.className = 'wa-float';
    const isWeb = path === 'website-development.html';
    const msg = isWeb
      ? "Hi RSR Films, I'd like to book a Free Consultation for Website Design & Development (7-Day Launch)."
      : "Hi RSR Films, I visited rsrfilms.in and would like to discuss a project / book a free consultation.";
    wa.href = `https://wa.me/918700369077?text=${encodeURIComponent(msg)}`;
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.innerHTML = `<span>💬</span><span>WhatsApp Us</span>`;
    document.body.appendChild(wa);
  }
})();
