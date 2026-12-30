/* ---------- ACCOUNT (#/more) ----------
   Who you are, your sign-in, password and email, your school, your data, and the teachers on this device.
   Everything about how the app looks and sounds is in Settings (#/settings, renderSettings in index.html).
   Classes are prefixed ac- (no clashes). The account actions themselves live in sync.js (SYNC.*). */
/* phones: the bottom bar is full, so the two pages sit side by side here. Wide screens have both in the menu. */
const acTabs = on => `<nav class="seg ac-tabs" aria-label="Account and settings">${[['account', '#/more', 'Account'], ['settings', '#/settings', 'Settings']].map(([k, h, t]) => `<a href="${h}" class="${k === on ? 'on' : ''}"${k === on ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const acRow = (id, ic, t, sub, end = '›', cls = '') => `<button class="ac-row ${cls}" id="${id}"><span class="cz-ic">${NL.ic(ic)}</span><span class="ac-x"><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</span>${end ? `<span class="cz-chev">${end}</span>` : ''}</button>`;
const acN = (n, one, many) => `<div><b class="num">${n}</b><span>${n === 1 ? one : many}</span></div>`;

function acSync() {
  const u = SYNC.user;
  if (!u) return `<h3>Sign-in</h3><div class="card cz-acc"><div class="cz-row"><span class="cz-ic">${NL.ic('up')}</span><div><b>Sign in to sync</b><span>Your groups, scores and plans on every phone and laptop, and your school's teacher list.</span></div></div>
    <button class="btn" id="czIn">${NL.ic('key')} Sign in or create an account</button></div>`;
  const st = { saving: 'Syncing…', error: "Couldn't sync. It tries again by itself.", ok: `Synced ${czAgo(SYNC.last)}`, off: '' }[SYNC.state] || '', sc = SYNC.school;
  return `<h3>Sign-in and security</h3><div class="card ac-list"><div class="ac-row"><span class="cz-ic cz-${SYNC.state}">${NL.ic(SYNC.state === 'error' ? 'warn' : 'check')}</span><span class="ac-x"><b>${esc(u.email)}</b><span id="czSt">${st}</span></span><button class="lnk" id="czNow">Sync now</button></div>
      ${acRow('acMail', 'mail', 'Change email', u.new_email ? `Waiting for you to confirm ${esc(u.new_email)}` : '')}
      ${acRow('acPass', 'lock', 'Change password', '')}
      ${acRow('acOthers', 'users', 'Sign out other devices', 'If you signed in on a school computer or lost a phone')}
      ${acRow('czOut', 'x', 'Sign out here', 'Your data stays on this device')}</div>
    <h3>School</h3><div class="card ac-list">${sc ? `<a class="ac-row" href="#/teachers"><span class="cz-ic">${NL.ic('users')}</span><span class="ac-x"><b>${esc(sc.name)}</b><span>${sc.isAdmin ? 'You are the admin' : 'You are a teacher here'} · code ${esc(sc.code)}</span></span><span class="cz-chev">›</span></a>`
      : SYNC.schoolChecked ? acRow('czJoin', 'users', 'Join my school', 'With the code from your colleague') + acRow('czNew', 'plus', 'Create a school', 'You become its admin') : '<p class="muted">Loading your school…</p>'}</div>`;
}
function acPeople() {
  const me = USERS.active(), rest = USERS.all().filter(u => u.id !== me.id);
  return `<h3>Teachers on this device</h3><div class="card usr">${rest.map(u => `<button class="usr-r" data-u="${u.id}"><span class="usr-a" style="background:${USERS.color(u.id)}">${USERS.avatar(u)}</span><span class="usr-n"><b>${esc(u.name || 'Me')}</b><span>Tap to switch or remove${u.pin ? ' · PIN' : ''}</span></span><span class="usr-k">${NL.ic('users')}</span></button>`).join('')}
    <button class="btn ghost" id="usrAdd">${NL.ic('plus')} Add a teacher</button>
    <div class="hint">For a shared phone or laptop: each teacher gets their own groups, plans and scores. On their own device, colleagues just open the same link.</div></div>`;
}
function renderAccount() {
  const me = USERS.active(), on = SYNC.on && !NL.guest, local = (scoreDb().groups || []).filter(g => g.id !== 'demo-group');
  const lb = localStorage.getItem('nl.lastBackup');
  app.innerHTML = `<div class="top"><h1>Account</h1></div>${acTabs('account')}
    <button class="card ac-me" id="acMe"><span class="usr-a" style="background:${USERS.color(me.id)}">${USERS.avatar(me)}</span><span class="ac-x"><b>${esc(me.name || 'Add your name')}</b><span>Name, picture and PIN${me.pin ? ' · PIN is on' : ''}</span></span><span class="usr-k">${NL.ic('edit')}</span></button>
    <div id="acSync">${on ? acSync() : ''}</div>
    <h3>Your data</h3><div class="card ac-list">
      <div class="ac-nums">${acN(local.length, 'group', 'groups')}${acN(local.reduce((n, g) => n + g.students.filter(s => s.active !== false).length, 0), 'student', 'students')}${acN(local.reduce((n, g) => n + g.sessions.length, 0), 'scored class', 'scored classes')}</div>
      <p class="hint" id="acWhere">${storeLine()}</p>
      ${acRow('exp', 'down', 'Download a backup', `Groups, scores and plans in one file${lb ? ` · last one ${pretty(lb)}` : ' · none yet'}`)}
      ${acRow('imp', 'up', 'Restore from a backup', 'Replaces what is on this device')}
      ${acRow('tmach', 'later', 'Time machine', 'A copy of each day, for the last 14 days')}
      <span id="acDelBox"></span><input type="file" id="impF" accept="application/json,.json" class="hidden"></div>
    ${NL.guest ? '' : acPeople()}`;
  $('#acMe').onclick = () => userSheet(me.id);
  acBindData(); if (!NL.guest) acBindPeople();
  if (!on) return;
  let cloud = null;   // what the account holds, read back once per visit
  const where = () => { const w = $('#acWhere'); if (w && cloud && SYNC.user) w.textContent = `In your account: ${cloud.groups} group${cloud.groups === 1 ? '' : 's'}, ${cloud.students} student${cloud.students === 1 ? '' : 's'}, ${cloud.classes} scored class${cloud.classes === 1 ? '' : 'es'}${cloud.at ? `, last changed ${czAgo(cloud.at)}` : ''}. ${SYNC.school && !SYNC.school.isAdmin ? `The admin of ${SYNC.school.name} can look at your groups and scores, read only.` : 'Paper templates and daily copies stay on this device.'}`; };
  let asked = '';
  const paint = () => { const box = $('#acSync'); if (!box) return; const h = acSync(); if (box._h !== h) { box.innerHTML = box._h = h; acBindSync(); }
    const d = $('#acDelBox'), want = SYNC.user ? 'in' : ''; if (d && d.dataset.k !== want) { d.dataset.k = want; d.innerHTML = want ? acRow('acDel', 'trash', 'Delete my data from the cloud', 'This device keeps its copy', '›', 'ac-red') : ''; if (want) $('#acDel').onclick = acDelete; }
    if (SYNC.user && asked !== SYNC.user.id && SYNC.state === 'ok') { asked = SYNC.user.id; SYNC.refreshUser().catch(() => {}); if (!SYNC.schoolChecked) SYNC.loadSchool().catch(() => {}); SYNC.cloudInfo().then(x => { cloud = x; where(); }).catch(() => {}); }
    where(); };
  const off = SYNC.listen(paint), tm = setInterval(paint, 30000), prev = pageCleanup; pageCleanup = () => { off(); clearInterval(tm); prev && prev(); };
  paint();
  const l = SYNC.takeMailLink(); if (l) acMailLink(l);
}

/* ---------- sheets ---------- */
/* one small form: disabled while it works, the error stays in the sheet, Enter sends */
function acForm(html, ok, run, danger) {
  sheet(`${html}<p class="ac-err" role="alert" id="acE" hidden></p><button class="btn ${danger ? 'danger' : ''}" id="acOk">${ok}</button><button class="btn ghost" data-close>Cancel</button>`, (el, close) => {
    const b = $('#acOk', el), e = $('#acE', el), say = m => { e.textContent = m; e.hidden = !m; };
    const go = async () => { if (b.disabled) return; say(''); b.disabled = true; b.textContent = 'One moment…'; try { const m = await run(el); close(); if (m) toast(m); } catch (x) { b.disabled = false; b.textContent = ok; say(!navigator.onLine ? 'You are offline. Try again when you have internet.' : x.message || "That didn't work. Try again."); } };
    b.onclick = go; el.querySelectorAll('input').forEach(i => i.onkeydown = k => { if (k.key === 'Enter') go(); });
    el.querySelectorAll('.ac-eye').forEach(y => y.onclick = () => { const i = y.previousElementSibling, s = i.type === 'password'; i.type = s ? 'text' : 'password'; y.textContent = s ? 'Hide' : 'Show'; });
    setTimeout(() => { const i = el.querySelector('input'); if (i) i.focus(); }, 260);
  });
}
const acPw = (id, label, auto) => `<label class="f" for="${id}">${label}</label><div class="ac-pw"><input type="password" id="${id}" autocomplete="${auto}"><button type="button" class="lnk ac-eye">Show</button></div>`;
const acNew = p => { if (p.length < 8) throw new Error('Use at least 8 characters for the new password.'); return p; };
const acPassword = () => acForm(`<h4>Change password</h4>${acPw('acP1', 'Current password', 'current-password')}${acPw('acP2', 'New password, 8 or more characters', 'new-password')}
    <label class="ac-ck"><input type="checkbox" id="acP3" checked> Sign out my other devices too</label>
    <button type="button" class="lnk" id="acFg">I forgot my current password</button>`, 'Change password', async el => { const a = $('#acP1', el).value, b = acNew($('#acP2', el).value); if (!a) throw new Error('Type your current password.'); if (a === b) throw new Error('The new password is the same as the old one.');
    await SYNC.changePassword(a, b, $('#acP3', el).checked); return 'Password changed'; });
document.addEventListener('click', async e => { if (!e.target.closest('#acFg') || !SYNC.user) return; e.target.disabled = true; try { await SYNC.resetPassword(SYNC.user.email); e.target.textContent = `Link sent to ${SYNC.user.email}. Open it on this device.`; } catch (x) { e.target.disabled = false; toast(x.message || "Couldn't send it"); } });
const acEmail = () => acForm(`<h4>Change email</h4><p class="muted">You sign in with ${esc(SYNC.user.email)} now.</p><label class="f" for="acM1">New email</label><input type="email" id="acM1" autocomplete="email" inputmode="email">${acPw('acM2', 'Your password', 'current-password')}`, 'Change email', async el => {
    const m = $('#acM1', el).value.trim().toLowerCase(), p = $('#acM2', el).value; if (!/^\S+@\S+\.\S+$/.test(m)) throw new Error('Check the new email address.'); if (m === SYNC.user.email) throw new Error('That is already your email.'); if (!p) throw new Error('Type your password.');
    if (await SYNC.changeEmail(p, m)) return 'Email changed';
    setTimeout(() => sheet(`<h4>Confirm your new email</h4><p class="muted">Open the link we sent to <b>${esc(m)}</b>. If your old address gets an email too, open that link as well. Until then you sign in with the old one.</p><button class="btn" data-close>OK</button>`), 260); });
const acDelete = () => acForm(`<h4>Delete my data from the cloud?</h4><p class="muted">Your groups, students, scores and plans are removed from your account, and you are signed out on every device. This can't be undone.</p>
    <p class="muted" style="margin-top:8px">This device keeps its copy. Another device that still has your groups keeps them too. Your sign-in stays, and signing in again on this device uploads its copy again.</p>${acPw('acD1', 'Your password', 'current-password')}<label class="f" for="acD2">Type DELETE</label><input type="text" id="acD2" autocomplete="off" autocapitalize="characters">`, 'Delete from the cloud', async el => {
    if ($('#acD2', el).value.trim().toUpperCase() !== 'DELETE') throw new Error('Type DELETE to confirm.'); if (!$('#acD1', el).value) throw new Error('Type your password.'); await SYNC.deleteCloud($('#acD1', el).value); setTimeout(route, 260); return 'Deleted from the cloud'; }, true);
/* back from an email link */
async function acMailLink(l) {
  if (l.type === 'error') return sheet('<h4>This link has expired</h4><p class="muted">Links work once and for a short time. Ask for a new one from “Forgot password?” on the sign-in form.</p><button class="btn" data-close>OK</button>');
  if (l.type !== 'recovery') return toast('Email confirmed');
  try { const r = await SYNC.recover(l);
    acForm(`<h4>Choose a new password</h4><p class="muted">For ${esc(r.email)}</p>${acPw('acR1', 'New password, 8 or more characters', 'new-password')}`, 'Save password', async el => { await r.save(acNew($('#acR1', el).value)); if (!SYNC.user) setTimeout(signInSheet, 300); return SYNC.user ? 'Password changed' : 'Password changed. Sign in with it now.'; });
  } catch (e) { toast(e.message); }
}
/* a colleague's slot on a shared device */
function removeTeacher(u) {
  let own = false; try { own = Object.values((JSON.parse(localStorage.getItem('nl.users')) || {}).cloud || {}).includes(u.id); } catch (e) {}
  ask(`Remove ${esc(u.name || 'this teacher')}?`, own ? 'Their groups, scores and plans are deleted from this device. What they synced stays in their account. This can\'t be undone here.' : 'They never signed in here, so their groups, scores and plans exist only on this device. Removing deletes them for good.', 'Remove', async () => { if (await USERS.remove(u.id)) { toast(`${u.name || 'Teacher'} removed`); route(); } }, true);
}

/* ---------- wiring ---------- */
function acBindSync() {
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  on('#czIn', signInSheet); on('#acMail', acEmail); on('#acPass', acPassword); on('#czJoin', joinSheet);
  on('#czNow', async () => { await SYNC.sync(); await SYNC.push(); toast(SYNC.state === 'error' ? "Couldn't sync" : 'Synced'); });
  on('#acOthers', () => ask('Sign out other devices?', 'Every other phone and laptop has to sign in again, within an hour at the latest. The groups saved on them are not deleted. This device stays signed in.', 'Sign them out', async () => { try { await SYNC.signOutOthers(); toast('Other devices signed out'); } catch (e) { toast(e.message || "Couldn't do it"); } }));
  on('#czOut', () => ask('Sign out?', 'Your data stays on this device. It stops syncing until you sign in again.', 'Sign out', async () => { await SYNC.signOut(); route(); }));
  on('#czNew', () => acForm(`<h4>Create a school</h4><p class="muted">You become the admin: you see every teacher's progress and can open their groups and scores, read only. Teachers see each other's cards only.</p><label class="f" for="czSn">School name</label><input type="text" id="czSn" placeholder="e.g. Next Level Academy">`, 'Create and get the code', async el => { const c = await SYNC.createSchool($('#czSn', el).value); location.hash = '#/teachers'; return `School created. Code ${c}`; }));
}
function acBindPeople() {
  app.querySelectorAll('.usr-r').forEach(b => b.onclick = () => userSheet(b.dataset.u));
  $('#usrAdd').onclick = () => sheet(`<h4>Add a teacher</h4><p class="muted">They start with an empty app: their own groups, plans and settings. Yours stay safe.</p>
    <label class="f">Name</label><input type="text" id="unN" placeholder="e.g. Kobuljon" maxlength="40"><button class="btn" id="unOk">${NL.ic('plus')} Add</button><button class="btn ghost" data-close>Cancel</button>`, (el, close) => {
    if (!USERS.active().name) $('#unN', el).insertAdjacentHTML('beforebegin', `<label class="f">Your name (so you can tell who is who)</label><input type="text" id="unMe" maxlength="40">`);
    $('#unOk', el).onclick = () => { const n = $('#unN', el).value.trim(); if (!n) { $('#unN', el).focus(); return; }
      const me = $('#unMe', el); if (me && me.value.trim()) USERS.rename(USERS.active().id, me.value);
      USERS.add(n); close(); NL.sfx('pop'); toast(`${n} added. Tap their name to switch.`); route(); }; });
}
function acBindData() {
  $('#exp').onclick = doBackup;
  $('#imp').onclick = () => $('#impF').click();
  $('#tmach').onclick = async () => { const list = await NL.snaps.list();
    const sum = x => { let a = {}, b = {}; try { a = JSON.parse(x.nextLevel || '{}'); b = JSON.parse(x.classScore || '{}'); } catch (e) {}
      const gs = (b.groups || []).filter(g => g.id !== 'demo-group'); return `${gs.length} group${gs.length === 1 ? '' : 's'}${gs.length ? ' (' + gs.map(g => g.name).slice(0, 4).join(', ') + (gs.length > 4 ? '…' : '') + ')' : ''} · ${Object.keys(a.plans || {}).length} plans · ${Object.values(a.progress || {}).reduce((n, p) => n + Object.keys(p).length, 0)} lessons taught · ${(b.groups || []).reduce((n, g) => n + g.sessions.length, 0)} scored classes`; };
    sheet(`<h4>Time machine</h4><p class="muted">Next Level keeps a copy of everything once a day (the last 14 days), on this device. Restoring saves the current state first, so you can go back again.</p>
      ${list.length ? `<div class="card snaps">${list.map(x => `<button class="snap" data-k="${x.key}"><span><b>${x.key === 'before-restore' ? 'Just before the last restore' : x.key === 'before-sync' ? 'Just before the last sync from your account' : new Date(x.at).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</b><span>${new Date(x.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} · ${sum(x)}</span></span>›</button>`).join('')}</div>` : '<p class="card muted">No snapshots yet. The first one is made today.</p>'}
      <button class="btn ghost" data-close>Close</button>`, (el, close) => {
      el.querySelectorAll('.snap').forEach(b => b.onclick = () => { close(); ask('Restore this copy?', 'Everything goes back to how it was then. Your current data is kept as “Just before the last restore”.', 'Restore', async () => {
        if (await NL.snaps.restore(b.dataset.k)) { toast('Restored'); setTimeout(() => location.reload(), 500); } }); }); });
  };
  $('#impF').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text()); if (!d.nextLevel) throw 0;
      ask('Restore this backup?', `Saved ${d.saved ? pretty(d.saved.slice(0, 10)) : '?'}. It replaces all plans${d.classScore ? ' and scores' : ''} on this phone.`, 'Restore', () => {
        if (d.levels) Object.entries(d.levels).forEach(([k, v]) => { if (k !== KEY) localStorage.setItem(k, JSON.stringify(v)); });
        db = d.levels ? (d.levels[KEY] || db) : (d.level && d.level !== LEVEL.id ? db : d.nextLevel); if (!d.levels && d.level && d.level !== LEVEL.id) localStorage.setItem(LEVEL.all[d.level].key, JSON.stringify(d.nextLevel)); save(); if (d.classScore) localStorage.setItem('classScore', JSON.stringify(d.classScore)); toast('Restored'); route(); }, true);
    } catch (err) { toast('That file is not a Next Level backup'); }
  };
}

(function () {
  const s = document.createElement('style'); s.textContent = `
.ac-tabs{margin:0 0 14px}.ac-tabs a{flex:1;display:grid;place-items:center;min-height:44px;border-radius:9px;font-size:14px;color:var(--muted);text-decoration:none}
.ac-tabs a.on{background:var(--card);color:var(--text);font-weight:650;box-shadow:0 1px 3px rgba(0,0,0,.15)}
@media (min-width:1024px){.ac-tabs{display:none}}
.ac-x{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.ac-x>b{font-size:15px;font-weight:650;overflow:hidden;text-overflow:ellipsis}.ac-x>span{font-size:13px;color:var(--muted);line-height:1.35}
.ac-me{display:flex;align-items:center;gap:14px;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer}.ac-me .usr-a{width:56px;height:56px}.ac-me .ac-x>b{font-size:20px;font-weight:750}
.ac-list{padding-top:4px;padding-bottom:4px}.ac-list>p.muted{margin:12px 0}
.ac-row{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:9px 0;text-align:left;font:inherit;color:inherit;text-decoration:none;background:none;border:0;border-top:1px solid var(--line)}
.ac-list>.ac-row:first-child{border-top:0}button.ac-row,a.ac-row{cursor:pointer}.ac-row .lnk{min-height:44px;padding:0 4px;font-size:14px}
.ac-red,.ac-red b{color:var(--red)}button.lnk.ac-red{display:block;margin:12px auto 0;min-height:44px}
.ac-nums{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px 0 4px}.ac-nums div{display:flex;flex-direction:column}.ac-nums .num{font-size:28px;line-height:1.1}.ac-nums span{font-size:12px;color:var(--muted)}
#acWhere{margin:4px 0 12px;font-size:13px;line-height:1.45}
.ac-pw{position:relative}.ac-pw input{padding-right:64px;width:100%}.ac-eye{position:absolute;right:6px;top:0;bottom:0;min-width:52px;font-size:13px}
.ac-ck{display:flex;align-items:center;gap:10px;min-height:44px;margin-top:8px;font-size:14px}.ac-ck input{width:20px;height:20px;accent-color:var(--accent)}
.ac-err{color:var(--red);font-size:14px;margin:12px 0 0}#acOk{margin-top:14px}#acFg{min-height:44px;font-size:14px;text-align:left}
@media (hover:hover){button.ac-row:hover .ac-x>b,a.ac-row:hover .ac-x>b{color:var(--accent)}}`; document.head.appendChild(s);
})();
