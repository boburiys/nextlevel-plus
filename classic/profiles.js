/* Users on one device (v1.27).
   Every teacher keeps their own groups, plans, scores and settings. Only the active teacher's data sits in
   localStorage, so the rest of the app works exactly as before. The others wait in IndexedDB ('nl-users');
   switching saves the current teacher's keys there, loads the other's, and reloads the page.
   Registry: localStorage 'nl.users' = { active, list: [{ id, name, pin? (SHA-256 hex) }] } */
(function () {
  const REG = 'nl.users';
  const MINE = k => k !== REG && (/^(nextLevel|classScore)/.test(k) || /^nl\./.test(k));
  const COLORS = ['#ff7051', '#3d8fd1', '#2fa866', '#e3a21a', '#8b5cf6', '#ec4899', '#14b8a6', '#64748b'];
  const reg = () => { let r = null; try { r = JSON.parse(localStorage.getItem(REG)); } catch (e) {} return r && r.list && r.list.length ? r : { active: 'main', list: [{ id: 'main', name: '' }] }; };
  const setReg = r => localStorage.setItem(REG, JSON.stringify(r));
  const idb = () => new Promise((ok, no) => { const q = indexedDB.open('nl-users', 1); q.onupgradeneeded = () => q.result.createObjectStore('u'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
  const put = (id, v) => idb().then(d => new Promise((ok, no) => { const t = d.transaction('u', 'readwrite'); t.objectStore('u').put(v, id); t.oncomplete = ok; t.onerror = () => no(t.error); }));
  const get = id => idb().then(d => new Promise((ok, no) => { const q = d.transaction('u').objectStore('u').get(id); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }));
  const del = id => idb().then(d => new Promise(ok => { const t = d.transaction('u', 'readwrite'); t.objectStore('u').delete(id); t.oncomplete = ok; }));
  const snapshot = () => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (MINE(k)) o[k] = localStorage.getItem(k); } return o; };
  const hash = async s => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('nl-user:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); };


  /* v1.29 stick-figure avatars: white line people on the user's colour. Each user gets one by default (from their id) and can pick another. */
  const L = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`;
  const P = d => `<path d="${d}"/>`;
  const HEAD = (x = 20, y = 10.5) => `<circle cx="${x}" cy="${y}" r="4.2"/>`;
  const LEGS = L(20, 25, 15.5, 33) + L(20, 25, 24.5, 33);
  const POSES = [
    /* wave   */ HEAD() + L(20, 15, 20, 25) + L(20, 18, 14.5, 23) + P('M20 18 L25.5 15 L27 9.5') + LEGS + P('M29.5 7.5 q1.5 1.5 0 3'),
    /* cheer  */ HEAD() + L(20, 15, 20, 25) + L(20, 18, 13.5, 11) + L(20, 18, 26.5, 11) + LEGS,
    /* star   */ HEAD(20, 9.5) + L(20, 14, 20, 23) + L(20, 17, 10.5, 13.5) + L(20, 17, 29.5, 13.5) + L(20, 23, 12, 32) + L(20, 23, 28, 32),
    /* dance  */ HEAD(19, 10.5) + L(19, 15, 20, 25) + P('M19.5 18 L25 15 L28 10') + P('M19.5 18 L15 21 L16.5 24.5') + L(20, 25, 15, 33) + P('M20 25 L26 28 L28.5 25'),
    /* book   */ HEAD() + L(20, 15, 20, 25) + P('M20 18 L15 22 L19 24') + P('M20 18 L25 22 L21 24') + `<path class="f" d="M13.5 21.5 L20 23.5 L26.5 21.5 L26.5 27 L20 29 L13.5 27 Z"/>` + LEGS,
    /* run    */ HEAD(22.5, 10.5) + L(21.5, 15, 18.5, 24) + P('M21 17.5 L26.5 19 L29 15.5') + P('M21 17.5 L15.5 17 L13 20.5') + P('M18.5 24 L23.5 27.5 L22 33') + P('M18.5 24 L14 29 L10 28'),
    /* coffee */ HEAD() + L(20, 15, 20, 25) + L(20, 18, 14.5, 23) + P('M20 18 L25 21 L25.5 17') + `<path class="f" d="M24 17.5 h4.5 v4 a2 2 0 0 1 -2 2 h-0.5 a2 2 0 0 1 -2 -2 Z"/>` + P('M25.5 14.5 q-1 -1.5 0 -3 M27.5 14.5 q-1 -1.5 0 -3') + LEGS,
    /* teach  */ HEAD(17, 10.5) + L(17, 15, 17, 25) + L(17, 18, 13, 23) + L(17, 18, 30, 9) + L(17, 25, 12.5, 33) + L(17, 25, 21.5, 33) + `<circle class="f" cx="30.5" cy="8.5" r="1.3"/>`,
    /* music  */ HEAD() + P('M15.2 10.5 a4.8 4.8 0 0 1 9.6 0') + `<rect class="f" x="14" y="9.5" width="2.4" height="3.4" rx="1"/><rect class="f" x="23.6" y="9.5" width="2.4" height="3.4" rx="1"/>` + L(20, 15, 20, 25) + P('M20 18 L15 20 L14 16') + P('M20 18 L25 20 L26 16') + LEGS + P('M29 6 v5') + `<circle class="f" cx="28" cy="11.3" r="1.2"/>`,
    /* think  */ HEAD(18, 11) + L(18, 15.5, 18, 25) + P('M18 18 L23 21 L20.5 15') + L(18, 18, 13.5, 23) + L(18, 25, 13.5, 33) + L(18, 25, 22.5, 33) + P('M26 7 a2.3 2.3 0 1 1 2.3 2.4 v1.6') + `<circle class="f" cx="28.3" cy="13.4" r=".9"/>`,
  ];
  const POSE_NAMES = ['Hello', 'Yay', 'Star jump', 'Dance', 'Reader', 'Runner', 'Coffee', 'Teacher', 'Music', 'Thinker'];
  const seed = id => { let h = 7; for (const ch of String(id || 'main')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h % POSES.length; };
  const svg = n => `<svg class="stick" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${POSES[n]}</svg>`;

  window.USERS = {
    all: () => reg().list,
    active: () => { const r = reg(); return r.list.find(u => u.id === r.active) || r.list[0]; },
    color: id => COLORS[Math.max(0, reg().list.findIndex(u => u.id === id)) % COLORS.length],
    poses: POSE_NAMES,
    pose: u => (u && Number.isInteger(u.av) && u.av >= 0 && u.av < POSES.length) ? u.av : seed(u && u.id),
    avatar: (u, n) => svg(n == null ? window.USERS.pose(u) : n),
    setAvatar(id, n) { const r = reg(); const u = r.list.find(x => x.id === id); if (u) { u.av = n; setReg(r); } },
    initial: u => ((u && u.name) || '?').trim().charAt(0).toUpperCase() || '?',
    /** per-user name for the IndexedDB stores (covers, snapshots): the first user keeps the old names */
    dbName: base => { const a = reg().active; return a === 'main' ? base : base + '.' + a; },
    rename(id, name) { const r = reg(); const u = r.list.find(x => x.id === id); if (u) { u.name = name.trim().slice(0, 40); setReg(r); } },
    async setPin(id, pin) { const r = reg(); const u = r.list.find(x => x.id === id); if (!u) return; if (pin) u.pin = await hash(pin); else delete u.pin; setReg(r); },
    async checkPin(id, pin) { const u = reg().list.find(x => x.id === id); return !u || !u.pin || u.pin === await hash(pin); },
    add(name) { const r = reg(); const id = 'u' + Date.now().toString(36); r.list.push({ id, name: name.trim().slice(0, 40) || 'Teacher ' + (r.list.length + 1) }); setReg(r); return id; },
    /** save me, load them, reload. A new user starts empty (the app shows its first-run screens). */
    async switchTo(id) {
      if (window.NL && NL.guest) return;   // guest view: exit first
      const r = reg(); if (id === r.active || !r.list.some(u => u.id === id)) return;
      if (window.SYNC && SYNC.pause) SYNC.pause();                  // 0. no sync while the slots swap
      const mine = snapshot(); await put(r.active, mine);          // 1. save the current teacher first; stop here if that fails
      const theirs = (await get(id)) || {};                         // 2. read the other teacher (nothing yet = new user)
      try { const m = JSON.parse(theirs['nl.sync'] || 'null'); if (m && m.synced) { const t = Date.now(); m.dirty = m.dirty || {};   // v1.46: this phone's copy of their data wins over the cloud on the next sync
        Object.keys(m.synced).forEach(k => { if (theirs[k] != null) m.dirty[k] = t; }); theirs['nl.sync'] = JSON.stringify(m); } } catch (e) {}
      Object.keys(mine).forEach(k => localStorage.removeItem(k));   // 3. swap
      Object.entries(theirs).forEach(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) {} });
      r.active = id; setReg(r);
      await del(id).catch(() => {});                                // their copy now lives in localStorage
      location.hash = '#/'; location.reload();
    },
    async remove(id) {
      const r = reg(); if (id === r.active) return false;
      r.list = r.list.filter(u => u.id !== id); setReg(r); await del(id).catch(() => {});
      ['nl-covers', 'nl-snap', 'nl-tpl'].forEach(b => { try { indexedDB.deleteDatabase(id === 'main' ? b : b + '.' + id); } catch (e) {} });
      return true;
    },
  };
})();
