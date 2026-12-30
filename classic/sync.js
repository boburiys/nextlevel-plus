/* ---------- CLOUD SYNC + TEACHERS (Supabase) ----------
   Each teacher signs in with email + password. Their app data (the localStorage keys below) is copied to the
   `states` table, one row per key, and pulled back on their other devices. Last change wins per key.
   Teachers who share a school code see each other's cards (#/teachers). The school admin also sees summaries.
   Nothing here runs until NL_CLOUD has a url and key. The SQL lives in supabase/schema.sql.
   Device-local state: 'nl.sync' = { synced: { key: ms }, dirty: { key: ms } }; the session is in 'nl.sb.auth'.
   Both start with nl., so profiles.js keeps them per local user. Classes are prefixed cz- (no clashes). */
const SCHOOL_LABEL = { 'NL-10DE9': 'Dombit Next Level' };   // how a school's name shows in the app; the cloud keeps its own name
const NL_CLOUD = { url: 'https://bedgwptketlduqyfcaqw.supabase.co', key: 'sb_publishable_91G879r43GXnL5eNIYXpdw_ZanCBxrl' };
(function () {
  const ON = !!(NL_CLOUD.url && NL_CLOUD.key && window.supabase) && !(window.NL && NL.guest);   // guest view: no sync at all in this tab
  const KEYS = /^(nextLevel(\.\d)?|classScore|nl\.comments|nl\.sci|nl\.g3|nl\.ts|nl\.prep)$/;   // nl.sci / nl.g3: book plans and ticks; nl.ts: Test Studio prepared topics
  const META = 'nl.sync';
  const meta = () => { try { return Object.assign({ synced: {}, dirty: {} }, JSON.parse(localStorage.getItem(META))); } catch (e) { return { synced: {}, dirty: {} }; } };
  const setMeta = m => { try { _set.call(localStorage, META, JSON.stringify(m)); } catch (e) {} };
  const _set = Storage.prototype.setItem, _del = Storage.prototype.removeItem;
  let paused = false, applying = false, pushT = 0, sumT = 0, user = null, state = 'off', lastSync = 0, school = null, schoolChecked = false;
  const listeners = new Set(); const emit = () => listeners.forEach(f => { try { f(); } catch (e) {} });
  const setState = s => { state = s; emit(); };
  /* how many groups a classScore text holds (-1 if unreadable) */
  const groupsIn = txt => { try { const d = JSON.parse(txt); return d && Array.isArray(d.groups) ? d.groups.filter(g => g.id !== 'demo-group').length : -1; } catch (e) { return -1; } };
  /* v1.46: one cloud account belongs to one teacher slot on this phone (kept in the slot registry, which never swaps) */
  const REGK = 'nl.users';
  const slot = () => { try { return (JSON.parse(localStorage.getItem(REGK)) || {}).active || 'main'; } catch (e) { return 'main'; } };
  const owner = acct => { try { return ((JSON.parse(localStorage.getItem(REGK)) || {}).cloud || {})[acct] || null; } catch (e) { return null; } };
  const setOwner = (acct, sl) => { try { const r = JSON.parse(localStorage.getItem(REGK)) || { active: 'main', list: [{ id: 'main', name: '' }] }; r.cloud = r.cloud || {}; r.cloud[acct] = sl; _set.call(localStorage, REGK, JSON.stringify(r)); } catch (e) {} };

  window.SYNC = { on: ON, get user() { return user; }, get state() { return state; }, get last() { return lastSync; }, get school() { return school; }, get schoolChecked() { return schoolChecked; }, listen: f => (listeners.add(f), () => listeners.delete(f)) };
  if (!ON) return;

  /* Links from account emails (new password, new email) come back with #access_token=… or #error=…. The keys leave the address bar at once.
     A password link is used in a client of its own, so it can never swap the account this device syncs with. */
  let mailLink = null;
  { const h = location.hash; if (/^#(access_token|error|message)=/.test(h)) { const q = new URLSearchParams(h.slice(1)); mailLink = { type: q.get('error') ? 'error' : q.get('type') || 'done', at: q.get('access_token'), rt: q.get('refresh_token') }; history.replaceState(null, '', location.pathname + '#/more'); } }
  const side = () => window.supabase.createClient(NL_CLOUD.url, NL_CLOUD.key, { auth: { storageKey: 'nl-side', persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const checkPassword = async pw => { const c = side(), { error } = await c.auth.signInWithPassword({ email: user.email, password: pw }); if (error) throw new Error(error.code === 'invalid_credentials' ? "That's not your current password." : error.message); return c; };
  const backTo = () => location.origin + location.pathname;

  const sb = window.supabase.createClient(NL_CLOUD.url, NL_CLOUD.key, { auth: { storageKey: 'nl.sb.auth', persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
  SYNC.sb = sb;

  /* every save of a synced key marks it dirty and schedules a push */
  Storage.prototype.setItem = function (k, v) {
    _set.call(this, k, v);
    if (this === localStorage && !applying && !paused && KEYS.test(k)) { const m = meta(); m.dirty[k] = Date.now(); setMeta(m); schedule(); }
  };
  const schedule = () => { if (!user) return; clearTimeout(pushT); pushT = setTimeout(push, 1500); clearTimeout(sumT); sumT = setTimeout(publishCard, 8000); };

  async function push() {
    if (paused || !user || !navigator.onLine) return;
    const m = meta(), keys = Object.keys(m.dirty); if (!keys.length) return;
    setState('saving');
    let rows = keys.map(k => ({ user_id: user.id, key: k, data: localStorage.getItem(k) || '', updated_at: new Date(m.dirty[k]).toISOString() })).filter(r => r.data);
    const cs = rows.find(r => r.key === 'classScore');
    if (cs && groupsIn(cs.data) <= 0) {   // an empty scores file never replaces groups in the cloud
      const { data: rc } = await sb.from('states').select('data').eq('user_id', user.id).eq('key', 'classScore').maybeSingle();
      if (rc && groupsIn(rc.data) > 0) { rows = rows.filter(r => r !== cs); const m3 = meta(); delete m3.dirty.classScore; m3.synced.classScore = 0; setMeta(m3); setTimeout(() => pull(false), 0); }
    }
    if (!rows.length) { setState('ok'); return; }
    const { error } = await sb.from('states').upsert(rows);
    if (error) { setState('error'); console.warn('sync push', error.message); return; }
    const m2 = meta(); rows.forEach(r => { const t = Date.parse(r.updated_at); m2.synced[r.key] = t; if (m2.dirty[r.key] === t) delete m2.dirty[r.key]; }); setMeta(m2);
    lastSync = Date.now(); setState('ok');
  }

  /* pull: anything newer in the cloud replaces this device's copy, then the page reloads to show it */
  async function pull(first) {
    if (paused || !user || !navigator.onLine) return;
    const { data: list, error } = await sb.from('states').select('key,updated_at').eq('user_id', user.id);
    if (error) { setState('error'); console.warn('sync pull', error.message); return; }
    const m = meta(), remote = Object.fromEntries(list.map(r => [r.key, Date.parse(r.updated_at)]));
    if (first && !Object.keys(m.synced).length) {          // this device has never synced with this account
      const localHas = (() => { try { return (JSON.parse(localStorage.getItem('classScore')) || {}).groups.length > 0; } catch (e) { return false; } })();
      if (!list.length) { markAllDirty(); await push(); return publishCard(); }
      if (localHas) return chooseSide(list.length);
      if (list.length) return download(list.map(r => r.key).filter(k => KEYS.test(k)), remote);   // empty slot: the account's copy wins
    }
    const take = Object.keys(remote).filter(k => KEYS.test(k) && remote[k] > (m.synced[k] || 0) && !(m.dirty[k] && m.dirty[k] >= remote[k]));
    if (take.length) await download(take, remote);
    if (Object.keys(meta().dirty).length) await push();
    lastSync = Date.now(); setState('ok');
  }
  async function download(keys, remote) {
    let { data, error } = await sb.from('states').select('key,data,updated_at').eq('user_id', user.id).in('key', keys);
    if (error || !data) return;
    try { if (window.NL && NL.snaps) await NL.snaps.take('before-sync'); } catch (e) {}   // keep this device's copy in the time machine before the account's copy replaces it
    const m = meta(); applying = true;
    const keep = data.filter(r => r.key === 'classScore' && groupsIn(r.data) <= 0 && groupsIn(localStorage.getItem('classScore')) > 0);
    if (keep.length) { data = data.filter(r => !keep.includes(r)); m.dirty.classScore = Date.now(); }   // this phone's groups go back up instead
    try { data.forEach(r => { _set.call(localStorage, r.key, r.data); m.synced[r.key] = Date.parse(r.updated_at); delete m.dirty[r.key]; }); } finally { applying = false; }
    setMeta(m);
    if (data.length) { sessionStorage.setItem('nl.syncToast', '1'); location.reload(); }
  }
  function markAllDirty() { const m = meta(), t = Date.now(); for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (KEYS.test(k)) m.dirty[k] = t; } setMeta(m); }
  function chooseSide(n) {
    if (typeof sheet !== 'function') return;
    sheet(`<h4>Which data should we keep?</h4><p class="muted" style="margin-bottom:12px">Your account already has data from another device, and this device has its own groups too.</p>
      <button class="btn" id="czCloud">${NL.ic('down')} Use my account's data</button><p class="muted" style="margin:4px 0 12px;font-size:13px">Best on a new phone or laptop. This device's groups are replaced.</p>
      <button class="btn ghost" id="czMine">${NL.ic('up')} Use this device's data</button><p class="muted" style="margin:4px 0 0;font-size:13px">Best if this is your main device. The account's copy is replaced.</p>`, (el, close) => {
      $('#czCloud', el).onclick = async () => { close(); const { data } = await sb.from('states').select('key,updated_at').eq('user_id', user.id); await download(data.map(r => r.key), {}); };
      $('#czMine', el).onclick = async () => { close(); markAllDirty(); await push(); publishCard(); toast('Saved this device to your account'); };
    });
  }

  /* ---------- the teacher card + summary ---------- */
  function readAll() {
    const lv = {}; Object.entries((window.LEVEL && LEVEL.all) || { 1: { key: 'nextLevel' } }).forEach(([id, L]) => { try { lv[id] = JSON.parse(localStorage.getItem(L.key)) || {}; } catch (e) { lv[id] = {}; } });
    let sc = {}; try { sc = JSON.parse(localStorage.getItem('classScore')) || {}; } catch (e) {}
    return { lv, groups: (sc.groups || []).filter(g => g.id !== 'demo-group') };
  }
  function summary() {
    const { lv, groups } = readAll(), now = Date.now(), wk = 7 * 864e5, two = 14 * 864e5;
    const pts = r => r && !r.absent ? (r.H || 0) + (r.HA || 0) + (r.P || 0) + (r.NT || 0) + (r.M || 0) : null;
    let fb = []; try { fb = (JSON.parse(localStorage.getItem('nl.fb')) || {}).answers || []; } catch (e) {}
    return { at: new Date().toISOString(), fb: fb.slice(-12), groups: groups.map(g => {
      const L = (g.level || '1'), d = lv[L] || {}, prog = (d.progress || {})[g.id] || {}, dates = Object.values(prog).map(x => x.date).filter(Boolean).sort();
      const sts = (g.students || []).filter(s => s.active), docs = (d.docs || {}), dm = (docs.marks || {})[g.id] || {}, nItems = (docs.items || []).length || 4;
      const recent = (g.sessions || []).filter(s => now - Date.parse(s.date) < two).flatMap(s => Object.values(s.records || {}).map(pts)).filter(x => x != null);
      return { name: g.name, level: L, students: sts.length, taught: dates.length, last: dates[dates.length - 1] || null,
        week: dates.filter(x => now - Date.parse(x) < wk).length,
        docs: Object.keys(docs).length ? sts.filter(s => Object.keys(dm[s.id] || {}).length >= nItems).length : null,
        avg: recent.length ? Math.round(recent.reduce((a, b) => a + b, 0) / recent.length * 10) / 10 : null };
    }) };
  }
  async function publishCard() {
    if (paused || !user) return;
    const u = window.USERS ? USERS.active() : {}, { groups } = readAll();
    const card = { id: user.id, name: (u.name || '').trim() || user.email.split('@')[0], av: window.USERS ? USERS.pose(u) : null, color: window.USERS ? USERS.color(u.id) : null,
      levels: [...new Set(groups.map(g => g.level || '1'))].sort(), groups: groups.length, last_active: new Date().toISOString() };
    const { error } = await sb.from('profiles').upsert(card);
    if (error) console.warn('profile', error.message);
    await sb.from('summaries').upsert({ user_id: user.id, data: summary(), updated_at: new Date().toISOString() });
  }
  async function loadSchool() {
    if (!user) { school = null; return null; }
    const { data: me } = await sb.from('profiles').select('school_id').eq('id', user.id).maybeSingle();
    schoolChecked = true;
    if (!me || !me.school_id) { school = null; emit(); return null; }
    const { data } = await sb.from('schools').select('id,code,name,admin').eq('id', me.school_id).maybeSingle();
    school = data ? Object.assign(data, { name: SCHOOL_LABEL[data.code] || data.name, isAdmin: data.admin === user.id }) : null; emit(); return school;
  }

  /* an invite link (#/join/<code>) leaves the code here; it is used as soon as the teacher is signed in */
  async function joinPending() {
    const c = localStorage.getItem('nl.joinCode'); if (!c || !user) return;
    localStorage.removeItem('nl.joinCode');
    if (school && school.code === c.toUpperCase()) { if (location.hash.startsWith('#/join')) location.hash = '#/teachers'; return; }
    try { const nm = await SYNC.joinSchool(c); typeof toast === 'function' && toast(`Welcome to ${nm}`); if (typeof route === 'function') location.hash = '#/teachers'; }
    catch (e) { typeof toast === 'function' && toast(e.message || "Couldn't join the school"); if (location.hash.startsWith('#/join')) location.hash = '#/more'; }
  }
  Object.assign(SYNC, {
    async signIn(email, password) { const { data, error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
      const own = owner(data.user.id), here = slot();
      if (own && own !== here && window.USERS && USERS.all().some(u => u.id === own)) { await sb.auth.signOut(); const nm = (USERS.all().find(u => u.id === own) || {}).name || 'Me';
        throw new Error(`This account belongs to “${nm}” on this phone. Switch back to “${nm}” to use it.`); }
      setOwner(data.user.id, here); return data; },
    async signUp(email, password) { const { data, error } = await sb.auth.signUp({ email, password }); if (error) throw error; if (!data.session) throw new Error('Check your email to confirm, then sign in.'); return data; },
    async signOut() { await push().catch(() => {}); await sb.auth.signOut(); _del.call(localStorage, META); user = null; school = null; setState('off'); },
    async resetPassword(email) { const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: backTo() }); if (error) throw error; },
    /* account management: the password is always checked first, so an unlocked phone is not enough */
    takeMailLink() { const l = mailLink; mailLink = null; return l; },
    async recover(l) { const c = side(), { data, error } = await c.auth.setSession({ access_token: l.at, refresh_token: l.rt }); if (error || !data.user) throw new Error('This link has expired. Ask for a new one.');
      return { email: data.user.email, save: async pw => { const { error } = await c.auth.updateUser({ password: pw }); if (error) throw error; } }; },
    async changePassword(now, next, others) { const c = await checkPassword(now), { error } = await c.auth.updateUser({ password: next }); if (error) throw error; if (others) await this.signOutOthers(); },
    async changeEmail(now, email) { const c = await checkPassword(now), { data, error } = await c.auth.updateUser({ email }, { emailRedirectTo: backTo() }); if (error) throw error;
      user = data.user || user; emit(); if (user.email === email) sb.auth.refreshSession(); return user.email === email; },
    async signOutOthers() { const { error } = await sb.auth.signOut({ scope: 'others' }); if (error) throw error; },
    async refreshUser() { if (!user) return; const { data } = await sb.auth.getUser(); if (data && data.user && user && data.user.id === user.id) { user = data.user; emit(); } },
    /* what the account holds: read back from the cloud, not guessed from this device */
    async cloudInfo() { const { data, error } = await sb.from('states').select('key,data,updated_at').eq('user_id', user.id); if (error) throw error;
      const cs = data.find(r => r.key === 'classScore'); let g = []; try { g = JSON.parse(cs.data).groups.filter(x => x.id !== 'demo-group'); } catch (e) {}
      return { groups: g.length, students: g.reduce((n, x) => n + (x.students || []).filter(s => s.active !== false).length, 0), classes: g.reduce((n, x) => n + (x.sessions || []).length, 0), at: Math.max(0, ...data.map(r => Date.parse(r.updated_at))) }; },
    /* removes the cloud copy only: this device keeps everything. Syncing stops first, so nothing goes back up. */
    async deleteCloud(now) { await checkPassword(now); const id = user.id; paused = true; clearTimeout(pushT); clearTimeout(sumT);
      try { for (const t of ['summaries', 'states']) { const { error } = await sb.from(t).delete().eq('user_id', id); if (error) throw error; }
        const { data: left, error } = await sb.from('states').select('key').eq('user_id', id); if (error) throw error; if (left.length) throw new Error('Some of it is still there. Try again.');
        await sb.from('profiles').upsert({ id, name: '', levels: [], groups: 0 });
        const { error: e2 } = await sb.auth.signOut({ scope: 'global' }); if (e2) await sb.auth.signOut({ scope: 'local' });
        _del.call(localStorage, META); user = null; school = null; setState('off'); } finally { paused = false; } },
    pause() { paused = true; clearTimeout(pushT); clearTimeout(sumT); },   // a teacher-slot switch is under way: nothing goes up or down
    sync: () => pull(false), push, publishCard, loadSchool, joinPending,
    async createSchool(name) { const { data, error } = await sb.rpc('create_school', { school_name: name }); if (error) throw error; await publishCard(); await loadSchool(); return data; },
    async joinSchool(code) { const { data, error } = await sb.rpc('join_school', { school_code: code }); if (error) throw error; await publishCard(); await loadSchool(); return data; },
    async leaveSchool() { const { error } = await sb.rpc('leave_school'); if (error) throw error; school = null; emit(); },
    async teachers() { if (!school) await loadSchool(); if (!school) return [];
      const { data } = await sb.from('profiles').select('*').eq('school_id', school.id).order('name'); return data || []; },
    /* Guest view: read a colleague's synced keys (the admin read rule allows it), convert old scores, open her app in this tab. */
    async guestOpen(t) {
      if (!school || !school.isAdmin) throw new Error('Only the school admin can view colleagues.');
      await push().catch(() => {});   // this phone's own changes go up first
      const { data, error } = await sb.from('states').select('key,data').eq('user_id', t.id); if (error) throw error;
      const d = {}; (data || []).forEach(r => { if (KEYS.test(r.key)) d[r.key] = typeof r.data === 'string' ? r.data : JSON.stringify(r.data); });
      if (!Object.keys(d).length) throw new Error(`${t.name || 'This teacher'} has nothing saved in the cloud yet.`);
      let lv = null; try { const cs = JSON.parse(d.classScore || 'null'); if (cs) { d.classScore = JSON.stringify(NL.migrateScores(cs)); lv = ((cs.groups || [])[0] || {}).level || null; } } catch (e) {}
      const prevLevel = localStorage.getItem('nl.level');
      sessionStorage.setItem('nl.guest', JSON.stringify({ id: t.id, name: t.name, color: t.color, prevLevel, data: d }));
      if (lv) localStorage.setItem('nl.level', String(lv));
      location.href = 'index.html#/';
    },
    async summaries() { const { data } = await sb.from('summaries').select('user_id,data,updated_at'); return Object.fromEntries((data || []).map(r => [r.user_id, r])); },
  });

  sb.auth.onAuthStateChange((ev, session) => {
    const was = user && user.id; user = session ? session.user : null;
    if (user) { const own = owner(user.id), here = slot();
      if (own && own !== here && window.USERS && USERS.all().some(u => u.id === own)) { user = null; setState('off'); sb.auth.signOut({ scope: 'local' }).catch(() => {}); return; } }
    if (user && user.id !== was) { setState('saving'); setTimeout(async () => { await pull(true); await loadSchool(); if (ev === 'SIGNED_IN') publishCard(); await joinPending(); }, 0); }
    if (!user) setState('off');
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pull(false); else push(); });
  addEventListener('online', () => pull(false));
  setInterval(() => { if (document.visibilityState === 'visible') pull(false); }, 90000);
  addEventListener('pagehide', () => { push(); });
  if (sessionStorage.getItem('nl.syncToast')) { sessionStorage.removeItem('nl.syncToast'); setTimeout(() => typeof toast === 'function' && toast('Updated from your other device'), 900); }
})();

/* ---------- UI (index.html only): sign-in and Teachers page. The Account page itself is in account.js ---------- */
const czAgo = t => { if (!t) return 'never'; const s = (Date.now() - (typeof t === 'number' ? t : Date.parse(t))) / 1000;
  return s < 60 ? 'just now' : s < 3600 ? `${Math.floor(s / 60)} min ago` : s < 86400 ? `${Math.floor(s / 3600)} h ago` : `${Math.floor(s / 86400)} d ago`; };
function joinSheet() {
  sheet(`<h4>Join your school</h4><p class="muted" style="margin-bottom:10px">Ask the teacher who set it up for the code. It looks like NL-4F2A9.</p>
    <input type="text" id="czCode" placeholder="NL-…" autocapitalize="characters" autocomplete="off"><button class="btn" id="czJ">${NL.ic('check')} Join</button>`, (el, close) => {
    $('#czJ', el).onclick = async () => { try { const nm = await SYNC.joinSchool($('#czCode', el).value); close(); toast(`Welcome to ${nm}`); route(); } catch (e) { toast(e.message || "Couldn't join"); } }; });
}
/* Home reminder for a signed-in teacher who isn't in a school yet */
function joinStripMount() {
  const el = document.getElementById('czJoinHome'); if (!el || !SYNC.on) return;
  const paint = () => { const e2 = document.getElementById('czJoinHome'); if (!e2) return true; if (!SYNC.user || !SYNC.schoolChecked) return false;
    e2.innerHTML = SYNC.school ? '' : `<button class="dz-home cz-jh"><span class="dz-hi">${NL.ic('users')}</span><div><b>Join your school</b><span>Tap and enter your school code to see your colleagues</span></div><span class="dz-chev">›</span></button>`;
    const b = e2.querySelector('button'); if (b) b.onclick = joinSheet; return true; };
  if (!paint()) { const off = SYNC.listen(() => { if (paint()) off(); }); }
}
function signInSheet() {
  sheet(`<h4>Sign in</h4><p class="muted" style="margin-bottom:10px">Use the same email and password on every device. New here? Type them and tap Create account.</p>
    <label class="f">Email</label><input type="email" id="czE" autocomplete="email" inputmode="email">
    <label class="f">Password</label><input type="password" id="czP" autocomplete="current-password" placeholder="At least 6 characters">
    <button class="btn" id="czGo">${NL.ic('key')} Sign in</button><button class="btn ghost" id="czUp">${NL.ic('plus')} Create account</button>
    <button class="lnk" id="czFg" style="margin-top:8px">Forgot password?</button>`, (el, close) => {
    const vals = () => [$('#czE', el).value.trim(), $('#czP', el).value];
    const go = async (fn, ok) => { const [e, p] = vals(); if (!e || p.length < 6) return toast('Email and a password of 6+ characters'); el.querySelectorAll('.btn').forEach(b => b.disabled = true);
      try { await fn(e, p); close(); toast(ok); setTimeout(route, 400); } catch (er) { toast(er.message || "Couldn't sign in"); el.querySelectorAll('.btn').forEach(b => b.disabled = false); } };
    $('#czGo', el).onclick = () => go(SYNC.signIn, 'Signed in. Syncing…');
    $('#czUp', el).onclick = () => go(SYNC.signUp, 'Account created. Syncing…');
    $('#czFg', el).onclick = async () => { const [e] = vals(); if (!e) return toast('Type your email first'); try { await SYNC.resetPassword(e); toast('Check your email for a reset link'); } catch (er) { toast(er.message); } };
  });
}

/* #/join/<code>: what an invited teacher sees first */
function renderJoin(code) {
  code = (code || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
  if (code) localStorage.setItem('nl.joinCode', code);
  if (!SYNC.on) { location.hash = '#/'; return; }
  if (SYNC.user) { app.innerHTML = `<div class="card muted" style="margin-top:40px">Joining your school…</div>`; SYNC.joinPending(); return; }
  app.innerHTML = `<div class="cz-join">
    <img class="cz-jlogo" src="icon-192.png" alt="">
    <h1>You're invited to Next Level</h1>
    <p>Lesson plans, scores, documents and a level map for every class, on your phone and laptop.${code ? ` Your school code <b class="cz-c">${esc(code)}</b> is already filled in.` : ''}</p>
    <div class="card"><label class="f">Email</label><input type="email" id="czE" autocomplete="email" inputmode="email">
      <label class="f">Password</label><input type="password" id="czP" autocomplete="new-password" placeholder="At least 6 characters">
      <button class="btn" id="czUp">${NL.ic('plus')} Create my account</button>
      <button class="btn ghost" id="czGo">${NL.ic('key')} I already have an account</button></div>
    <p class="muted cz-jn">Used Next Level on this phone before? Sign in here and your groups, scores and plans are saved to your account automatically.</p>
    <a class="lnk" href="#/" id="czSkip">Not now, just look around</a></div>`;
  const go = async (fn, ok) => { const e = $('#czE').value.trim(), p = $('#czP').value; if (!e || p.length < 6) return toast('Email and a password of 6+ characters');
    app.querySelectorAll('.btn').forEach(b => b.disabled = true);
    try { await fn(e, p); toast(ok); app.querySelector('.cz-join .card').innerHTML = '<div class="muted">Setting up your account…</div>'; }
    catch (er) { toast(er.message || "Couldn't sign in"); app.querySelectorAll('.btn').forEach(b => b.disabled = false); } };
  $('#czUp').onclick = () => go(SYNC.signUp, 'Account created');
  $('#czGo').onclick = () => go(SYNC.signIn, 'Signed in');
  $('#czSkip').onclick = () => localStorage.removeItem('nl.joinCode');
}

/* the list refreshes itself: when the app comes back to the front, and every minute while the page is open */
let czTimer = null;
addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && location.hash.startsWith('#/teachers')) renderTeachers(true); });
async function renderTeachers(quiet) {
  clearInterval(czTimer); czTimer = setInterval(() => { if (location.hash.startsWith('#/teachers') && document.visibilityState === 'visible') renderTeachers(true); else clearInterval(czTimer); }, 60000);
  if (quiet && app.querySelector('.cz-list')) { /* keep the current list on screen while the new one loads */ } else
  app.innerHTML = `<div class="top"><a class="ibtn" href="#/more" aria-label="Back">‹</a><h1>Teachers<small>Loading…</small></h1></div><div class="card muted">Loading your school…</div>`;
  if (!SYNC.on || !SYNC.user) { app.innerHTML = `<div class="top"><a class="ibtn" href="#/more" aria-label="Back">‹</a><h1>Teachers</h1></div><div class="card muted">Sign in on the Account page first. Then join your school with its code.</div>`; return; }
  const sc = await SYNC.loadSchool();
  if (!sc) { app.innerHTML = `<div class="top"><a class="ibtn" href="#/more" aria-label="Back">‹</a><h1>Teachers</h1></div><div class="card muted">You're not in a school yet. On the Account page, join with a code or create one.</div>`; return; }
  const [all, sums] = await Promise.all([SYNC.teachers(), sc.isAdmin ? SYNC.summaries() : Promise.resolve({})]);
  const list = all.filter(p => p.groups > 0 || p.id === SYNC.user.id);   // accounts with no groups (test logins) stay out of the list
  if (!location.hash.startsWith('#/teachers')) return;
  const lvName = id => (window.LEVEL && LEVEL.all[id] && (LEVEL.all[id].short || LEVEL.all[id].grade)) || 'L' + id;
  const card = p => { const s = sums[p.id] && sums[p.id].data, me = p.id === SYNC.user.id;
    const gs = s ? s.groups || [] : [];
    return `<div class="card cz-t"><div class="cz-th"><span class="usr-a" style="background:${p.color || '#64748b'}">${window.USERS ? USERS.avatar(null, Number.isInteger(p.av) ? p.av : 0) : ''}</span>
      <div><b>${esc(p.name || 'Teacher')}${me ? ' <small>(you)</small>' : ''}${p.id === sc.admin ? ' <small>· admin</small>' : ''}</b><span>${(p.levels || []).map(lvName).join(' · ') || 'No groups yet'} · ${p.groups} group${p.groups === 1 ? '' : 's'} · active ${czAgo(p.last_active)}</span></div></div>
      ${s ? `<div class="cz-sum">${gs.length ? gs.map(g => `<div class="cz-g"><b>${esc(g.name)}</b><span>${g.students} students</span>
          <span><i class="num">${g.taught}</i> taught${g.week ? ` · ${g.week} this week` : ''}</span>
          <span>${g.avg == null ? 'no scores yet' : `avg <i class="num">${g.avg}</i>/100`}</span>
          <span>${g.docs == null ? '' : `documents <i class="num">${g.docs}/${g.students}</i>`}</span></div>`).join('') : '<div class="muted">No groups yet.</div>'}
        ${(s.fb || []).length ? `<div class="cz-fb"><b>Feedback</b>${s.fb.slice().reverse().map(f => `<p><span>${['', '😣', '🙁', '😐', '🙂', '😍'][f.r] || ''} ${esc({ sci: 'Science', g3: '3rd Graders' }[f.f] || 'Test Studio')} · ${esc((f.at || '').slice(0, 10))}</span>${f.t ? esc(f.t) : ''}</p>`).join('')}</div>` : ''}
        <div class="cz-up">Updated ${czAgo(sums[p.id].updated_at)}</div></div>` : ''}</div>`; };
  app.innerHTML = `<div class="top"><a class="ibtn" href="#/more" aria-label="Back">‹</a><h1>Teachers<small>${esc(sc.name)} · ${list.length} teacher${list.length === 1 ? '' : 's'}</small></h1></div>
    <button class="card cz-code" id="czCopy"><span>${NL.ic('users')}</span><div><b>Invite a colleague</b><span>Send them the link: it opens sign-up with your code <b class="cz-c">${esc(sc.code)}</b> filled in</span></div><span class="lnk">Copy</span></button>
    ${sc.isAdmin ? `<p class="muted cz-note">You're the admin, so you see each teacher's progress. You can also open a colleague's groups and scores, read only, from your picture on Home. Teachers see only the cards: name, levels and number of groups.</p>` : `<p class="muted cz-note">You see colleagues' cards only. The school admin can open each teacher's groups and scores, read only.</p>`}
    <div class="cz-list">${list.map(card).join('')}</div>
    <button class="btn ghost" id="czLeave" style="margin-top:16px">Leave ${esc(sc.name)}</button>`;
  $('#czCopy').onclick = () => { const t = `Join ${sc.name} on Next Level. Open this link, create your account and you're in:\n${location.origin + location.pathname}#/join/${sc.code}`;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ text: t }).catch(() => {}); else navigator.clipboard.writeText(t).then(() => toast('Invite copied'), () => toast(sc.code)); };
  $('#czLeave').onclick = () => ask(`Leave ${esc(sc.name)}?`, sc.isAdmin ? "You're the admin. The school stays, but you won't see the teachers until you join again with the code." : "You won't see your colleagues any more. Your own data isn't touched.", 'Leave', async () => { await SYNC.leaveSchool(); location.hash = '#/more'; }, true);
}

(function () {
  const css = `
.cz-acc{display:flex;flex-direction:column;gap:10px}
.cz-row{display:flex;align-items:center;gap:12px;color:inherit;text-decoration:none}
.cz-row>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.cz-row>div span{font-size:13px;opacity:.7}
.cz-row>div b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cz-ic{width:36px;height:36px;border-radius:12px;background:var(--card2);display:grid;place-items:center;flex:none}
.cz-ic svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.cz-ok{color:var(--green)}.cz-error{color:var(--amber)}.cz-saving{color:var(--text);opacity:.6}
.cz-link{padding:10px 0 2px;border-top:1px solid var(--line)}.cz-chev{font-size:22px;opacity:.4}
.cz-code{display:flex;align-items:center;gap:12px;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer}
.cz-code>span:first-child{width:36px;height:36px;border-radius:12px;background:var(--card2);display:grid;place-items:center;flex:none}
.cz-code svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.cz-code>div{flex:1;display:flex;flex-direction:column;gap:2px}.cz-code>div>span{font-size:13px;opacity:.75}
.cz-c{font-family:ui-monospace,Menlo,monospace;letter-spacing:.06em;color:var(--accent)}
.cz-note{margin:10px 4px 12px;font-size:13px}
.cz-list{display:grid;gap:12px}
@media (min-width:900px){.cz-list{grid-template-columns:1fr 1fr}}
.cz-th{display:flex;gap:12px;align-items:center}.cz-th>div{display:flex;flex-direction:column;gap:2px;min-width:0}
.cz-th>div span{font-size:13px;opacity:.7}.cz-th small{font-weight:600;opacity:.55;font-size:12px}
.cz-th .usr-a{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;flex:none}
.cz-sum{margin-top:12px;border-top:1px solid var(--line);padding-top:8px;display:flex;flex-direction:column}
.cz-g{display:grid;grid-template-columns:1.3fr 1fr;gap:2px 12px;padding:8px 0;border-bottom:1px solid var(--line);font-size:13px}
.cz-fb{padding:8px 0;border-bottom:1px solid var(--line);font-size:13px}.cz-fb p{margin:6px 0 0}.cz-fb p span{display:block;opacity:.65;font-size:12px}
.cz-g b{font-size:14px}.cz-g span{opacity:.8}.cz-g .num{font-style:normal;font-weight:800;font-size:15px}
.cz-join{max-width:440px;margin:0 auto;padding:28px 0 140px;display:flex;flex-direction:column;gap:12px;text-align:center}
.cz-join .card{text-align:left;display:flex;flex-direction:column;gap:8px}
.cz-jlogo{width:72px;height:72px;border-radius:20px;margin:0 auto}
.cz-join h1{font-size:28px;line-height:1.15;margin:4px 0 0}.cz-join>p{opacity:.8;margin:0}
.cz-jn{font-size:13px}
.cz-jh{width:100%;font:inherit;text-align:left;cursor:pointer;border-color:color-mix(in srgb,var(--accent) 40%,var(--line))}
.cz-jh .dz-hi{background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent)}
.cz-up{font-size:11px;opacity:.5;margin-top:8px;text-transform:uppercase;letter-spacing:.06em}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
