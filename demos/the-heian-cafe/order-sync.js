(() => {
  'use strict';

  const STORAGE_KEY = 'heian_cafe_orders_v1';
  const RES_STORAGE_KEY = 'heian_cafe_reservations_v1';
  const CHANNEL_NAME = 'heian_cafe_order_bus';
  const ACCEPT_WINDOW_MS = 60 * 1000;

  const channel = typeof BroadcastChannel !== 'undefined'
    ? new BroadcastChannel(CHANNEL_NAME)
    : null;

  let serverAvailable = null;
  let audioCtx = null;

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  async function probeServer() {
    if (serverAvailable !== null) return serverAvailable;
    if (window.location.protocol === 'file:') {
      serverAvailable = false;
      return false;
    }
    try {
      const res = await fetch('/api/settings', { method: 'GET', cache: 'no-store' });
      const contentType = res.headers.get('content-type') || '';
      serverAvailable = res.ok && contentType.includes('application/json');
    } catch {
      serverAvailable = false;
    }
    return serverAvailable;
  }

  function readLocal(key) {
    try {
      const raw = localStorage.getItem(key);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function writeLocal(key, items) {
    localStorage.setItem(key, JSON.stringify(items));
    if (channel) {
      channel.postMessage({ type: 'SYNC_LOCAL', key, ts: Date.now() });
    }
  }

  function applyLocalAutoExpiry(orders) {
    const now = Date.now();
    let changed = false;
    const next = orders.map((order) => {
      if (order.status === 'PENDING' && now >= order.expiresAt) {
        changed = true;
        return {
          ...order,
          status: 'CANCELLED',
          cancelReason: 'Store did not accept within 60s',
          updatedAt: now
        };
      }
      return order;
    });
    return { orders: next, changed };
  }

  async function getOrder(orderId) {
    if (!orderId) return null;
    const useServer = await probeServer();
    if (useServer) {
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, { cache: 'no-store' });
        if (res.ok) return await res.json();
        if (res.status === 404) return null;
      } catch {
        // Fallback below
      }
    }
    const { orders, changed } = applyLocalAutoExpiry(readLocal(STORAGE_KEY));
    if (changed) writeLocal(STORAGE_KEY, orders);
    return orders.find((o) => o.id === orderId) || null;
  }

  async function createOrder(payload) {
    const now = Date.now();
    const order = {
      id: `HEI-${Math.floor(1000 + Math.random() * 9000)}`,
      pickupCode: payload.pickupCode || String(Math.floor(1000 + Math.random() * 9000)),
      customerName: payload.customerName || 'Guest',
      customerPhone: payload.customerPhone || '',
      orderMode: payload.orderMode || 'dine-in',
      slot: payload.slot || 'Standard',
      items: payload.items || [],
      subtotal: payload.subtotal || 0,
      discount: payload.discount || 0,
      total: payload.total || 0,
      status: 'PENDING',
      cancelReason: '',
      createdAt: now,
      updatedAt: now,
      expiresAt: now + ACCEPT_WINDOW_MS
    };

    const useServer = await probeServer();
    if (useServer) {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      });
      if (!res.ok) throw new Error('Order submission failed');
      const saved = await res.json();
      if (channel) channel.postMessage({ type: 'NEW_ORDER', orderId: saved.id });
      return saved;
    }

    const orders = readLocal(STORAGE_KEY);
    orders.unshift(order);
    writeLocal(STORAGE_KEY, orders);
    return order;
  }

  async function createReservation(payload) {
    const now = Date.now();
    const localItem = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      name: payload.name || 'Guest',
      phone: payload.phone || '',
      outlet: payload.outlet || 'North Campus • Hudson Lane',
      guests: payload.guests || '2 Guests',
      preferredTime: payload.preferredTime || '18:30',
      note: payload.note || '',
      status: 'PENDING',
      createdAt: now
    };

    const useServer = await probeServer();
    if (useServer) {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Reservation failed');
      const saved = await res.json();
      if (channel) channel.postMessage({ type: 'NEW_RESERVATION', id: saved.id });
      return saved;
    }

    const list = readLocal(RES_STORAGE_KEY);
    list.unshift(localItem);
    writeLocal(RES_STORAGE_KEY, list);
    return localItem;
  }

  async function adminLogin(pin) {
    const useServer = await probeServer();
    if (!useServer) {
      if (String(pin).trim() === '2026') {
        return { ok: true, token: 'local-offline-token' };
      }
      return { ok: false, error: 'Invalid PIN' };
    }
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin })
    });
    if (!res.ok) return { ok: false, error: 'Invalid PIN' };
    const data = await res.json();
    return { ok: true, token: data.token };
  }

  async function listAdminOrders(token) {
    const useServer = await probeServer();
    if (useServer) {
      const res = await fetch('/api/admin/orders', {
        cache: 'no-store',
        headers: { 'X-Admin-Token': token || '' }
      });
      if (res.status === 401) throw new Error('UNAUTHORIZED');
      const data = await res.json();
      return data.orders || [];
    }
    const { orders, changed } = applyLocalAutoExpiry(readLocal(STORAGE_KEY));
    if (changed) writeLocal(STORAGE_KEY, orders);
    return orders;
  }

  async function updateOrderStatus(orderId, status, cancelReason = '', token = '', pickupCode = '') {
    const useServer = await probeServer();
    if (useServer) {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Token': token
        },
        body: JSON.stringify({ status, cancelReason, pickupCode })
      });
      if (res.status === 401) throw new Error('UNAUTHORIZED');
      const updated = await res.json();
      if (!res.ok) throw new Error(updated.error || 'Update failed');
      if (channel) channel.postMessage({ type: 'ORDER_UPDATED', orderId, status });
      return updated;
    }

    const now = Date.now();
    const orders = readLocal(STORAGE_KEY).map((o) => (
      o.id === orderId ? { ...o, status, cancelReason: cancelReason || o.cancelReason, updatedAt: now } : o
    ));
    writeLocal(STORAGE_KEY, orders);
    return orders.find((o) => o.id === orderId) || null;
  }

  async function listAdminReservations(token) {
    const useServer = await probeServer();
    if (useServer) {
      const res = await fetch('/api/admin/reservations', {
        cache: 'no-store',
        headers: { 'X-Admin-Token': token || '' }
      });
      if (res.status === 401) throw new Error('UNAUTHORIZED');
      const data = await res.json();
      return data.reservations || [];
    }
    return readLocal(RES_STORAGE_KEY);
  }

  async function updateReservationStatus(resId, status, token = '') {
    const useServer = await probeServer();
    if (useServer) {
      const res = await fetch(`/api/admin/reservations/${encodeURIComponent(resId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Token': token
        },
        body: JSON.stringify({ status })
      });
      if (res.status === 401) throw new Error('UNAUTHORIZED');
      return await res.json();
    }

    const list = readLocal(RES_STORAGE_KEY).map((r) => (
      r.id === resId ? { ...r, status } : r
    ));
    writeLocal(RES_STORAGE_KEY, list);
    return list.find((r) => r.id === resId) || null;
  }

  async function getAdminAudit(token) {
    const useServer = await probeServer();
    if (useServer) {
      const res = await fetch('/api/admin/audit', {
        cache: 'no-store',
        headers: { 'X-Admin-Token': token || '' }
      });
      if (res.status === 401) throw new Error('UNAUTHORIZED');
      return await res.json();
    }
    const orders = readLocal(STORAGE_KEY);
    return {
      settings: { gstRate: 5, gstin: '' },
      today: { orders: orders.length, cancelled: 0, netSales: 0, gstCollected: 0, grossReceived: 0, dineIn: 0, takeaway: 0 },
      month: { orders: orders.length, cancelled: 0, netSales: 0, gstCollected: 0, grossReceived: 0 },
      dailyBreakdown: [],
      auditLogs: []
    };
  }

  async function updateAdminSettings(settings, token) {
    const useServer = await probeServer();
    if (!useServer) return settings;
    const res = await fetch('/api/admin/settings', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Token': token || ''
      },
      body: JSON.stringify(settings)
    });
    if (res.status === 401) throw new Error('UNAUTHORIZED');
    return await res.json();
  }

  async function createCounterBill(payload, token) {
    const useServer = await probeServer();
    if (useServer) {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Token': token || ''
        },
        body: JSON.stringify({ ...payload, counterBill: true })
      });
      if (!res.ok) throw new Error('Counter bill failed');
      return await res.json();
    }
    return createOrder({ ...payload, status: 'COMPLETED' });
  }

  async function getPublicSettings() {
    const useServer = await probeServer();
    if (!useServer) return { gstRate: 5, gstin: '' };
    try {
      const res = await fetch('/api/settings', { cache: 'no-store' });
      return res.ok ? await res.json() : { gstRate: 5, gstin: '' };
    } catch {
      return { gstRate: 5, gstin: '' };
    }
  }

  async function customerLogin(name, phone) {
    const useServer = await probeServer();
    if (!useServer) {
      const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
      if (cleanPhone.length < 10) return { ok: false, error: 'Valid 10-digit phone required' };
      const profile = { phone: cleanPhone, name: name || 'Guest', totalOrders: 0, totalSpent: 0 };
      localStorage.setItem('heian_local_profile', JSON.stringify(profile));
      return { ok: true, token: `local-${cleanPhone}`, profile };
    }
    const res = await fetch('/api/customers/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return { ok: false, error: err.error || 'Login failed' };
    }
    const data = await res.json();
    return { ok: true, token: data.token, profile: data.profile };
  }

  async function getCustomerOrders(token) {
    const useServer = await probeServer();
    if (!useServer) {
      const raw = localStorage.getItem('heian_local_profile');
      const profile = raw ? JSON.parse(raw) : null;
      const phone = profile ? profile.phone : '';
      const orders = readLocal(STORAGE_KEY).filter((o) => String(o.customerPhone || '').replace(/\D/g, '').slice(-10) === phone);
      return { profile, orders };
    }
    const res = await fetch('/api/customers/orders', {
      cache: 'no-store',
      headers: { 'X-Customer-Token': token || '' }
    });
    if (res.status === 401) throw new Error('UNAUTHORIZED');
    return await res.json();
  }

  async function listAdminCustomers(token) {
    const useServer = await probeServer();
    if (!useServer) return [];
    const res = await fetch('/api/admin/customers', {
      cache: 'no-store',
      headers: { 'X-Admin-Token': token || '' }
    });
    if (res.status === 401) throw new Error('UNAUTHORIZED');
    const data = await res.json();
    return data.customers || [];
  }

  async function sendCustomerOtp(name, phone) {
    const useServer = await probeServer();
    const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
    if (cleanPhone.length < 10) return { ok: false, error: 'Valid 10-digit mobile number required' };
    if (!useServer) {
      const code = String(Math.floor(1000 + Math.random() * 9000));
      sessionStorage.setItem(`heian_otp_${cleanPhone}`, JSON.stringify({ code, name }));
      return { ok: true, phone: cleanPhone, demoOtp: code };
    }
    const res = await fetch('/api/customers/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone: cleanPhone })
    });
    const data = await res.json().catch(() => ({}));
    return res.ok ? { ok: true, ...data } : { ok: false, error: data.error || 'Could not send OTP' };
  }

  async function verifyCustomerOtp(name, phone, otp) {
    const useServer = await probeServer();
    const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
    if (!useServer) {
      const saved = JSON.parse(sessionStorage.getItem(`heian_otp_${cleanPhone}`) || '{}');
      if (saved.code !== String(otp || '').trim()) return { ok: false, error: 'Invalid OTP code' };
      const profile = { phone: cleanPhone, name: name || saved.name || 'Guest', totalOrders: 0, totalSpent: 0 };
      localStorage.setItem('heian_local_profile', JSON.stringify(profile));
      return { ok: true, token: `local-${cleanPhone}`, profile };
    }
    const res = await fetch('/api/customers/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone: cleanPhone, otp })
    });
    const data = await res.json().catch(() => ({}));
    return res.ok ? { ok: true, token: data.token, profile: data.profile } : { ok: false, error: data.error || 'Invalid OTP' };
  }

  async function cancelCustomerOrder(orderId) {
    const useServer = await probeServer();
    if (!useServer) {
      return updateOrderStatus(orderId, 'CANCELLED', 'Cancelled by customer');
    }
    const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Cannot cancel order');
    if (channel) channel.postMessage({ type: 'ORDER_UPDATED', orderId, status: 'CANCELLED' });
    return data;
  }

  async function getStockStatus() {
    const useServer = await probeServer();
    if (!useServer) {
      try {
        return JSON.parse(localStorage.getItem('heian_out_of_stock') || '[]');
      } catch {
        return [];
      }
    }
    try {
      const res = await fetch('/api/stock', { cache: 'no-store' });
      const data = res.ok ? await res.json() : { outOfStock: [] };
      return data.outOfStock || [];
    } catch {
      return [];
    }
  }

  async function toggleStockStatus(itemId, outOfStock, token = '') {
    const useServer = await probeServer();
    if (!useServer) {
      const list = await getStockStatus();
      const next = outOfStock ? Array.from(new Set([...list, itemId])) : list.filter((x) => x !== itemId);
      localStorage.setItem('heian_out_of_stock', JSON.stringify(next));
      return next;
    }
    const res = await fetch('/api/admin/stock', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Token': token
      },
      body: JSON.stringify({ itemId, outOfStock })
    });
    if (res.status === 401) throw new Error('UNAUTHORIZED');
    const data = await res.json();
    if (channel) channel.postMessage({ type: 'STOCK_UPDATED' });
    return data.outOfStock || [];
  }

  function subscribe(callback) {
    const handler = () => callback();
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY || e.key === RES_STORAGE_KEY) handler();
    });
    if (channel) channel.addEventListener('message', handler);
    const timer = window.setInterval(handler, 1000);
    return () => window.clearInterval(timer);
  }

  function unlockAudio() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch {
      // Ignore
    }
  }

  function playNotificationChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const notes = [659.25, 880, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const start = audioCtx.currentTime + idx * 0.11;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + 0.3);
      });
    } catch {
      // Ignore audio restrictions
    }
  }

  window.HeianOrderSync = {
    ACCEPT_WINDOW_MS,
    escapeHtml,
    getOrder,
    createOrder,
    createReservation,
    adminLogin,
    listAdminOrders,
    updateOrderStatus,
    listAdminReservations,
    updateReservationStatus,
    getPublicSettings,
    getStockStatus,
    toggleStockStatus,
    sendCustomerOtp,
    verifyCustomerOtp,
    cancelCustomerOrder,
    customerLogin,
    getCustomerOrders,
    listAdminCustomers,
    getAdminAudit,
    updateAdminSettings,
    createCounterBill,
    subscribe,
    unlockAudio,
    playNotificationChime
  };
})();
