(() => {
  'use strict';

  const ADMIN_TOKEN_KEY = 'heian_admin_token';
  const DRAFT_KEY = 'heian_cms_draft_v1';
  const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const EDIT_GROUPS = [
    {
      id: 'hero',
      title: 'Brand & Hero',
      fields: [
        { key: 'brand_name', label: 'Brand Name', type: 'text' },
        { key: 'brand_tagline', label: 'Header Sub-Tagline', type: 'text' },
        { key: 'hero_eyebrow', label: 'Hero Eyebrow Strip', type: 'text' },
        { key: 'hero_title', label: 'Hero Headline (HTML allowed)', type: 'textarea' },
        { key: 'hero_subtitle', label: 'Hero Description', type: 'textarea' },
        { key: 'hero_cta_primary', label: 'Primary Button Label', type: 'text' },
        { key: 'hero_cta_secondary', label: 'Secondary Button Label', type: 'text' },
        { key: 'metric_1_num', label: 'Metric 1 Number', type: 'text' },
        { key: 'metric_1_label', label: 'Metric 1 Label', type: 'text' },
        { key: 'metric_2_num', label: 'Metric 2 Number', type: 'text' },
        { key: 'metric_2_label', label: 'Metric 2 Label', type: 'text' },
        { key: 'metric_3_num', label: 'Metric 3 Number', type: 'text' },
        { key: 'metric_3_label', label: 'Metric 3 Label', type: 'text' }
      ]
    },
    {
      id: 'sections',
      title: 'Sections & Copy',
      fields: [
        { key: 'craft_tag', label: 'Philosophy Section Tag', type: 'text' },
        { key: 'craft_title', label: 'Philosophy Title', type: 'textarea' },
        { key: 'craft_lead', label: 'Philosophy Lead', type: 'textarea' },
        { key: 'menu_title', label: 'Menu Heading', type: 'text' },
        { key: 'menu_sub', label: 'Menu Subtitle', type: 'textarea' },
        { key: 'shelf_title', label: 'Shelf Merch Title', type: 'text' },
        { key: 'shelf_desc', label: 'Shelf Merch Description', type: 'textarea' },
        { key: 'spaces_title', label: 'Spaces Section Title', type: 'text' },
        { key: 'spaces_sub', label: 'Spaces Subtitle', type: 'textarea' }
      ]
    },
    {
      id: 'visit',
      title: 'Locations & Hours',
      fields: [
        { key: 'visit_tag', label: 'Visit Section Tag', type: 'text' },
        { key: 'visit_title', label: 'Visit Headline (HTML allowed)', type: 'textarea' },
        { key: 'visit_address', label: 'Campus Addresses (HTML allowed)', type: 'textarea' },
        { key: 'visit_hours', label: 'Daily Hours', type: 'text' },
        { key: 'visit_phone', label: 'Barista Phone', type: 'text' },
        { key: 'visit_owner', label: 'Cafe Owner', type: 'text' },
        { key: 'reserve_title', label: 'Reservation Heading', type: 'text' },
        { key: 'reserve_sub', label: 'Reservation Subtext', type: 'textarea' },
        { key: 'footer_title', label: 'Footer Title', type: 'text' },
        { key: 'footer_sub', label: 'Footer Subtext', type: 'text' }
      ]
    }
  ];

  const defaultFields = {};
  const defaultMenu = {};
  let cmsState = { fields: {}, menu: {}, updatedAt: 0 };
  let serverOnline = false;
  let adminToken = sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  let activePanelTab = 'hero';

  function captureDefaults() {
    document.querySelectorAll('[data-cms]').forEach((el) => {
      const k = el.dataset.cms;
      if (!(k in defaultFields)) {
        defaultFields[k] = el.dataset.cmsHtml === '1' ? el.innerHTML.trim() : el.textContent.trim();
      }
    });
    const api = window.HeianAppApi;
    if (api) {
      api.getMenuItems().forEach((item) => {
        defaultMenu[item.id] = {
          name: item.name,
          badge: item.badge,
          price: item.price,
          tag: item.tag,
          desc: item.desc
        };
      });
    }
  }

  function applyCmsToPage(stateObj) {
    const fields = stateObj?.fields || {};
    const menuOvr = stateObj?.menu || {};

    document.querySelectorAll('[data-cms]').forEach((el) => {
      const k = el.dataset.cms;
      const val = fields[k] !== undefined ? fields[k] : defaultFields[k];
      if (val === undefined) return;
      if (el.dataset.cmsHtml === '1') {
        if (el.innerHTML.trim() !== val) el.innerHTML = val;
      } else if (el.textContent.trim() !== val) {
        el.textContent = val;
      }
    });

    const api = window.HeianAppApi;
    if (api) {
      api.getMenuItems().forEach((item) => {
        const def = defaultMenu[item.id] || {};
        const ovr = menuOvr[item.id] || {};
        item.name = ovr.name ?? def.name ?? item.name;
        item.badge = ovr.badge ?? def.badge ?? item.badge;
        item.price = ovr.price !== undefined ? Number(ovr.price) : (def.price ?? item.price);
        item.tag = ovr.tag ?? def.tag ?? item.tag;
        item.desc = ovr.desc ?? def.desc ?? item.desc;
      });
      api.renderMenu();
    }
  }

  async function fetchInitialCms() {
    if (window.location.protocol !== 'file:') {
      try {
        const res = await fetch('/api/cms', { cache: 'no-store' });
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          serverOnline = true;
          const data = await res.json();
          cmsState = { fields: data.fields || {}, menu: data.menu || {}, updatedAt: data.updatedAt || 0 };
          applyCmsToPage(cmsState);
          return;
        }
      } catch {
        // Static / offline mode fallback below
      }
    }
    try {
      const res = await fetch('cms-content.json', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        cmsState = { fields: data.fields || {}, menu: data.menu || {}, updatedAt: data.updatedAt || 0 };
      }
    } catch {
      // Ignore missing static file
    }
    try {
      const localDraft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      if (localDraft && typeof localDraft === 'object') {
        cmsState = {
          fields: { ...cmsState.fields, ...(localDraft.fields || {}) },
          menu: { ...cmsState.menu, ...(localDraft.menu || {}) },
          updatedAt: localDraft.updatedAt || Date.now()
        };
      }
    } catch {
      // Ignore corrupt storage
    }
    applyCmsToPage(cmsState);
  }

  function buildCustomizerUI() {
    if (document.getElementById('cmsDrawer')) return;
    document.body.classList.add('cms-active');

    const drawer = document.createElement('aside');
    drawer.id = 'cmsDrawer';
    drawer.className = 'cms-drawer';
    drawer.innerHTML = `
      <div class="cms-drawer__head">
        <div>
          <span class="cms-badge">NO-CODE VISUAL EDITOR</span>
          <h3>Customize The Heian Café</h3>
        </div>
        <button type="button" class="cms-close-btn" id="cmsExitBtn" title="Exit Visual Editor">✕ Exit</button>
      </div>
      <div class="cms-tip">Click any highlighted text directly on the preview to edit inline, or use fields below.</div>
      <div class="cms-tabs" id="cmsTabs">
        <button type="button" class="cms-tab is-active" data-cms-tab="hero">Hero</button>
        <button type="button" class="cms-tab" data-cms-tab="sections">Sections</button>
        <button type="button" class="cms-tab" data-cms-tab="menu">Menu Prices</button>
        <button type="button" class="cms-tab" data-cms-tab="visit">Locations</button>
      </div>
      <div class="cms-drawer__body" id="cmsDrawerBody"></div>
      <div class="cms-drawer__foot">
        <p class="cms-status" id="cmsStatusText"></p>
        <div class="cms-foot-actions">
          <button type="button" class="btn btn--primary btn--sm" id="cmsPublishBtn">Publish Live</button>
          <button type="button" class="btn btn--outline btn--sm" id="cmsExportBtn">Export JSON</button>
          <button type="button" class="btn btn--soft btn--sm" id="cmsResetBtn">Reset</button>
        </div>
      </div>
    `;
    document.body.appendChild(drawer);

    // Enable click-directly-to-edit on [data-cms] elements
    document.querySelectorAll('[data-cms]').forEach((el) => {
      el.setAttribute('contenteditable', 'true');
      el.setAttribute('spellcheck', 'true');
      if (el.tagName === 'A') {
        el.addEventListener('click', (e) => {
          if (document.body.classList.contains('cms-active')) e.preventDefault();
        });
      }
      el.addEventListener('input', () => {
        const k = el.dataset.cms;
        cmsState.fields[k] = el.dataset.cmsHtml === '1' ? el.innerHTML.trim() : el.textContent.trim();
        const sidebarInp = drawer.querySelector(`[data-cms-input="${CSS.escape(k)}"]`);
        if (sidebarInp) sidebarInp.value = cmsState.fields[k];
        localStorage.setItem(DRAFT_KEY, JSON.stringify(cmsState));
      });
    });

    function renderTabBody() {
      const bodyEl = document.getElementById('cmsDrawerBody');
      if (!bodyEl) return;

      if (activePanelTab === 'menu') {
        const items = window.HeianAppApi ? window.HeianAppApi.getMenuItems() : [];
        bodyEl.innerHTML = items.map((item) => `
          <div class="cms-menu-card">
            <strong>${esc(item.name)}</strong>
            <label><span>Name</span><input type="text" data-menu-field="name" data-menu-id="${esc(item.id)}" value="${esc(item.name)}" /></label>
            <div class="cms-two-col">
              <label><span>Price (₹)</span><input type="number" min="0" data-menu-field="price" data-menu-id="${esc(item.id)}" value="${Number(item.price)}" /></label>
              <label><span>Badge</span><input type="text" data-menu-field="badge" data-menu-id="${esc(item.id)}" value="${esc(item.badge)}" /></label>
            </div>
            <label><span>Description</span><textarea rows="2" data-menu-field="desc" data-menu-id="${esc(item.id)}">${esc(item.desc)}</textarea></label>
          </div>
        `).join('');

        bodyEl.querySelectorAll('[data-menu-id]').forEach((inp) => {
          inp.addEventListener('input', () => {
            const id = inp.dataset.menuId;
            const f = inp.dataset.menuField;
            cmsState.menu[id] = cmsState.menu[id] || {};
            cmsState.menu[id][f] = f === 'price' ? Number(inp.value || 0) : inp.value;
            applyCmsToPage(cmsState);
            localStorage.setItem(DRAFT_KEY, JSON.stringify(cmsState));
          });
        });
        return;
      }

      const grp = EDIT_GROUPS.find((g) => g.id === activePanelTab) || EDIT_GROUPS[0];
      bodyEl.innerHTML = grp.fields.map((f) => {
        const cur = cmsState.fields[f.key] !== undefined ? cmsState.fields[f.key] : (defaultFields[f.key] || '');
        if (f.type === 'textarea') {
          return `<label class="cms-field"><span>${esc(f.label)}</span><textarea rows="3" data-cms-input="${esc(f.key)}">${esc(cur)}</textarea></label>`;
        }
        return `<label class="cms-field"><span>${esc(f.label)}</span><input type="text" data-cms-input="${esc(f.key)}" value="${esc(cur)}" /></label>`;
      }).join('');

      bodyEl.querySelectorAll('[data-cms-input]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const k = inp.dataset.cmsInput;
          cmsState.fields[k] = inp.value;
          applyCmsToPage(cmsState);
          localStorage.setItem(DRAFT_KEY, JSON.stringify(cmsState));
        });
      });
    }

    drawer.querySelectorAll('[data-cms-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePanelTab = btn.dataset.cmsTab;
        drawer.querySelectorAll('[data-cms-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderTabBody();
      });
    });

    const statusEl = document.getElementById('cmsStatusText');

    document.getElementById('cmsPublishBtn')?.addEventListener('click', async () => {
      cmsState.updatedAt = Date.now();
      localStorage.setItem(DRAFT_KEY, JSON.stringify(cmsState));
      if (serverOnline && adminToken) {
        try {
          const res = await fetch('/api/admin/cms', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', 'X-Admin-Token': adminToken },
            body: JSON.stringify({ fields: cmsState.fields, menu: cmsState.menu })
          });
          if (res.ok) {
            if (statusEl) statusEl.textContent = 'Published live to SQLite server!';
            return;
          }
          if (res.status === 401) {
            sessionStorage.removeItem(ADMIN_TOKEN_KEY);
            adminToken = '';
            promptAdminPin(() => document.getElementById('cmsPublishBtn')?.click());
            return;
          }
        } catch {
          // Fall through
        }
      }
      if (statusEl) statusEl.textContent = 'Saved in browser! Click "Export JSON" to update static Netlify bundle.';
    });

    document.getElementById('cmsExportBtn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ ...cmsState, updatedAt: Date.now() }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'cms-content.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      if (statusEl) statusEl.textContent = 'Downloaded cms-content.json — replace in Netlify folder!';
    });

    document.getElementById('cmsResetBtn')?.addEventListener('click', async () => {
      cmsState = { fields: {}, menu: {}, updatedAt: Date.now() };
      localStorage.removeItem(DRAFT_KEY);
      applyCmsToPage(cmsState);
      renderTabBody();
      if (serverOnline && adminToken) {
        await fetch('/api/admin/cms', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'X-Admin-Token': adminToken },
          body: JSON.stringify({ fields: {}, menu: {} })
        }).catch(() => {});
      }
      if (statusEl) statusEl.textContent = 'Reset to original Café copy & prices.';
    });

    document.getElementById('cmsExitBtn')?.addEventListener('click', () => {
      const u = new URL(window.location.href);
      u.searchParams.delete('edit');
      window.location.href = u.toString();
    });

    renderTabBody();
  }

  function promptAdminPin(onUnlocked) {
    const existing = document.getElementById('cmsPinOverlay');
    if (existing) existing.remove();
    const ov = document.createElement('div');
    ov.id = 'cmsPinOverlay';
    ov.className = 'cms-pin-modal';
    ov.innerHTML = `
      <form class="cms-pin-card" id="cmsPinForm">
        <span class="cms-badge">STORE ADMIN VERIFICATION</span>
        <h3>Unlock Visual Editor</h3>
        <p>Enter Store Admin PIN (default: 2026) to edit website text &amp; prices without coding.</p>
        <input type="password" id="cmsPinField" placeholder="••••" autocomplete="off" required />
        <button type="submit" class="btn btn--primary btn--sm btn--full">Open Visual Customizer</button>
        <p class="form-feedback" id="cmsPinErr"></p>
      </form>
    `;
    document.body.appendChild(ov);
    document.getElementById('cmsPinField')?.focus();
    document.getElementById('cmsPinForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pin = document.getElementById('cmsPinField')?.value.trim() || '';
      const err = document.getElementById('cmsPinErr');
      if (serverOnline && window.HeianOrderSync) {
        const res = await window.HeianOrderSync.adminLogin(pin);
        if (!res.ok) {
          if (err) err.textContent = 'Invalid Admin PIN.';
          return;
        }
        adminToken = res.token;
        sessionStorage.setItem(ADMIN_TOKEN_KEY, adminToken);
        ov.remove();
        onUnlocked();
      } else if (pin === '2026') {
        adminToken = 'local-admin';
        sessionStorage.setItem(ADMIN_TOKEN_KEY, adminToken);
        ov.remove();
        onUnlocked();
      } else if (err) {
        err.textContent = 'Invalid Admin PIN (try 2026).';
      }
    });
  }

  async function initCms() {
    captureDefaults();
    await fetchInitialCms();
    const isEditMode = new URLSearchParams(window.location.search).get('edit') === '1';
    if (!isEditMode) return;

    if (adminToken) {
      buildCustomizerUI();
    } else {
      promptAdminPin(buildCustomizerUI);
    }
  }

  initCms();
})();
