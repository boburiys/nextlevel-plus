/* Weekly and monthly planners (v1.27).
   Each section is filled in for you from the timetable and the lesson plans; anything you type replaces the
   automatic text and is kept (↻ brings the automatic text back). The sections themselves are yours to rename,
   reorder, hide or add to ("Customize"). Paper templates can be uploaded and sent off as a style request.
   Data: db.planners = { week: { gid: { 'YYYY-MM-DD' (Monday): { secId: text, days: { ds: text } } } },
                         month: { gid: { 'YYYY-MM': { secId: text } } } }
         db.ptpl = { week: [{ id, label, on, half, custom }], month: [...] }
   Uses the app's globals (db, ITEMS, groups, schedOf, …) only at call time. */

const PL_DEF = {
  week: [
    { id: 'goals', label: 'Goals for the week' },
    { id: 'days', label: 'Lessons, day by day' },
    { id: 'focus', label: 'Grammar + vocabulary focus', half: 1 },
    { id: 'materials', label: 'Materials to prepare', half: 1 },
    { id: 'assess', label: 'Assessment', half: 1 },
    { id: 'hw', label: 'Homework', half: 1 },
    { id: 'notes', label: 'Notes + reminders', half: 1 },
    { id: 'reflect', label: 'Reflection: what worked?', half: 1 },
  ],
  month: [
    { id: 'goals', label: 'Goals for the month' },
    { id: 'cal', label: 'Calendar' },
    { id: 'weeks', label: 'Week by week' },
    { id: 'tests', label: 'Reviews + tests', half: 1 },
    { id: 'events', label: 'Holidays + days off', half: 1 },
    { id: 'writing', label: 'Writing tasks', half: 1 },
    { id: 'speaking', label: 'Speaking projects', half: 1 },
    { id: 'notes', label: 'Notes + reminders', half: 1 },
    { id: 'reflect', label: 'Reflection: how did the month go?', half: 1 },
  ],
};
const PL_NAME = { week: 'Weekly', month: 'Monthly' };
const plTpl = kind => { db.ptpl = db.ptpl || {}; if (!db.ptpl[kind]) db.ptpl[kind] = PL_DEF[kind].map(x => ({ ...x, on: true })); return db.ptpl[kind]; };
const plGid = () => { const gs = groups(), k = sessionStorage.getItem('nl.plG'); return (gs.find(g => g.id === k) || gs[0] || {}).id; };
const plStore = (kind, gid, key) => { db.planners = db.planners || {}; const a = db.planners[kind] = db.planners[kind] || {}; const b = a[gid] = a[gid] || {}; return b[key] = b[key] || {}; };
const plMonthStart = off => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth() + off, 1); };
const plHook = s => { const t = (s || '').trim(), i = t.indexOf(':'); return i > 0 && i < 60 ? t.slice(0, i) : plFirst(t); };
const plFirst = s => { const t = (s || '').trim(), i = t.indexOf('. '); return i > 0 ? t.slice(0, i + 1) : t; };

/** every class between two dates for a group: taught, planned, cancelled or not marked */
function plClasses(gid, a, b) {
  const t = taught(gid), sc = schedOf(gid), proj = projection(gid, 400), td = today(), out = [], pace = window.pacePlan ? pacePlan(gid) : null;
  for (let d = new Date(a); d <= b; d = addDays(d, 1)) {
    const ds = dateStr(d);
    const done = Object.entries(t).filter(([, v]) => v.date === ds).map(([c]) => item(c)).filter(Boolean);
    if (done.length) { done.forEach(it => out.push({ d: new Date(d), ds, it, kind: 'done' })); continue; }
    if (!sc || !sc.days.includes(d.getDay())) continue;
    if (isOff(gid, ds)) { out.push({ d: new Date(d), ds, kind: 'off' }); continue; }
    const pp = pace && pace.slots.find(x => x.ds === ds);
    if (pp && ds >= td) { const its = pp.entries.flatMap(o => o.e.its), pages = pp.entries.filter(o => o.e.page).map(o => ({ id: o.e.page, part: o.part }));
      out.push({ d: new Date(d), ds, it: its[0], its, pages, spare: pp.spare, cont: pp.entries.length && pp.entries.every(o => o.part === 2), kind: 'plan' }); continue; }
    const p = proj.find(x => x.ds === ds);
    out.push({ d: new Date(d), ds, it: p && p.it, kind: ds < td ? 'missed' : 'plan' });
  }
  // no timetable yet: this week gets the next three lessons so the planner is never empty
  if (!sc && !out.length && a <= new Date() && new Date() <= addDays(b, 1)) {
    const left = ITEMS.filter(i => !t[i.c]).slice(0, 3); left.forEach(it => out.push({ d: null, ds: '', it, kind: 'plan' }));
  }
  return out;
}
const plLessons = cls => { const seen = new Set(); return cls.flatMap(c => c.its || (c.it ? [c.it] : [])).filter(it => !seen.has(it.c) && seen.add(it.c)); };
const plLbl = c => c.its && c.its.length ? c.its.map(i => label(i).replace(' Review', 'R')).join('+') + (c.cont ? ' ctd' : '') : c.it ? label(c.it).replace(' Review', 'R') : c.spare ? 'spare' : '';
const plPage = c => (c.pages || []).map(x => { const P = (window.STUDIO || {})[x.id]; return P ? `Grammar Studio: ${P.t}${x.part === 2 ? ' (part 2)' : P.heavy ? ' (part 1)' : ''}` : ''; }).filter(Boolean).join('\n');
const plName = it => `${label(it)}${it.review ? '' : ' ' + it.t}`;
const plDay = c => c.d ? c.d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : 'This week';
const plAssess = it => { const p = db.plans[it.c] || {}; const m = /assessed today \(([^)]*)\)/.exec(p.structure || ''); return m ? m[1] : it.review ? 'mini test' : ''; };

const plPaceLine = gid => { const P = window.pacePlan && pacePlan(gid); if (!P || !P.S) return '';
  const f = d => parseDate(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const n = P.slots.reduce((a, x) => a + x.entries.filter(o => o.part === 1).reduce((b, o) => b + o.e.its.length, 0), 0);
  return `Pace: ${n} lessons in ${P.S} classes, book done by ${f(P.T.aim)} (term ends ${f(P.T.end)}).\n`; };
function plAuto(kind, gid, key) {
  if (kind === 'week') {
    const ws = parseDate(key), cls = plClasses(gid, ws, addDays(ws, 6)), L = plLessons(cls);
    if (!L.length) return { days: {} };
    const units = [...new Set(L.map(it => it.unit.n))].map(n => C.units.find(u => u.n === n));
    const days = {}; cls.forEach(c => { const k = c.ds || 'x' + (c.it ? c.it.c : ''); const p = c.it ? db.plans[c.it.c] || {} : {};
      days[k] = c.kind === 'off' ? 'No class (day off)' : c.spare ? 'Spare class: revision, tests, speaking and catch-up' : !c.it ? (c.kind === 'missed' ? 'Not marked taught' : 'Book finished')
        : c.its && c.its.length > 1 ? `${c.its.map(plName).join(' + ')}${c.cont ? ' (continued)' : ''}${plPage(c) ? '\n' + plPage(c) : ''}`
        : `${plName(c.it)} · ${c.it.o}${c.cont ? ' (continued)' : ''}${c.kind === 'done' ? ' ✓' : ''}${plPage(c) ? '\n' + plPage(c) : ''}${(p.hook || '').trim() ? `\nHook: ${plHook(p.hook)}` : ''}${(p.hw || '').trim() ? `\nHW: ${plFirst(p.hw)}` : ''}`; });
    return {
      goals: plPaceLine(gid) + `Unit${units.length > 1 ? 's' : ''} ${units.map(u => `${u.n} ${u.t}`).join(', ')}.\n` + L.map(it => `• ${it.o}${it.review ? '' : ` (${label(it)})`}`).join('\n'),
      days,
      focus: L.filter(it => !it.review).map(it => `${label(it)}: ${it.g}${it.v ? ' · ' + it.v : ''}${it.pr ? ' · pron: ' + it.pr : ''}`).join('\n'),
      materials: [...new Set(L.flatMap(it => ((db.plans[it.c] || {}).materials || '').split(/,\s*|\s\+\s/).map(x => x.trim()).filter(x => x && !/^lesson prep$|^markers$/i.test(x))))].join(' · ') || 'lesson prep, markers, audio',
      assess: L.map(it => `${label(it)}: ${plAssess(it) || '—'}`).join('\n'),
      hw: L.map(it => { const h = (db.plans[it.c] || {}).hw; return h ? `${label(it)}: ${plFirst(h)}` : ''; }).filter(Boolean).join('\n'),
      notes: '', reflect: '',
    };
  }
  const m0 = parseDate(key + '-01'), m1 = new Date(m0.getFullYear(), m0.getMonth() + 1, 0);
  const cls = plClasses(gid, m0, m1), L = plLessons(cls), units = [...new Set(L.map(it => it.unit.n))].map(n => C.units.find(u => u.n === n));
  const wk = {}; cls.filter(c => (c.it || c.spare) && c.d).forEach(c => { const w = dateStr(weekStart(c.d)); (wk[w] = wk[w] || []).push(plLbl(c)); });
  const hol = []; for (let d = new Date(m0); d <= m1; d = addDays(d, 1)) { const h = holidayOf(dateStr(d)); if (h) hol.push(`${d.getDate()} ${d.toLocaleDateString('en-GB', { month: 'short' })}: ${h}`); }
  const offs = cls.filter(c => c.kind === 'off').map(c => `${plDay(c)}: no class`);
  return {
    goals: plPaceLine(gid) + (L.length ? `Teach ${L.length} lesson${L.length > 1 ? 's' : ''}${units.length ? ` in Unit${units.length > 1 ? 's' : ''} ${units.map(u => u.n).join(', ')}` : ''}.\n` + units.map(u => `• Unit ${u.n} ${u.t}: ${u.lessons.filter(l => !l.cafe).map(l => l.g).join('; ')}`).join('\n') : ''),
    weeks: Object.entries(wk).map(([w, cs]) => `Week of ${parseDate(w).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}: ${cs.join(', ')}`).join('\n'),
    tests: L.filter(it => it.review).map(it => { const c = cls.find(x => (x.its || [x.it]).includes(it)); return `${c ? plDay(c) : 'This month'}: Unit ${it.unit.n} Review + mini test`; }).join('\n'),
    events: [...hol, ...offs].join('\n'),
    writing: L.filter(it => it.cafe).map(it => `${label(it)}: ${it.unit.writing.t} (p.${it.unit.writing.p})`).join('\n'),
    speaking: L.filter(it => /Speaking Hub/.test(it.s || '')).map(it => `${label(it)}: ${(it.s.split('·').find(x => /Speaking Hub/.test(x)) || '').replace('Speaking Hub:', '').trim()}`).join('\n'),
    notes: '', reflect: '',
  };
}
const plVal = (st, auto, id) => (id in st ? st[id] : auto[id]) || '';

/* ---------- #/planner (hub) · #/planner/week/<off> · #/planner/month/<off> · #/planner/print-week|print-month/<off> ---------- */
function renderPlanner(arg) {
  const parts = location.hash.split('/'), kind = parts[2] || '', off = +(parts[3] || 0) || 0;
  if (kind === 'week' || kind === 'month') return plEdit(kind, off);
  if (kind === 'print-week' || kind === 'print-month') return plPrint(kind.slice(6), off);
  const gs = groups();
  app.innerHTML = `<div class="top"><a class="ibtn" href="#/more" aria-label="Back">‹</a><h1>Planners<small>Daily · weekly · monthly</small></h1></div>
    <div class="plhub">
      ${(() => { const nx = gs.length ? nextFor(gs[0].id) : null; return `<a class="plcard" href="${nx ? '#/print/' + nx.c : '#/course'}"><span class="pli">${NL.ic('plan')}</span><b>Daily</b><span>${nx ? `Next class: ${esc(label(nx))} ${esc(nx.review ? '' : nx.t)}, ready to print.` : 'One plan per lesson. Open a lesson, then Print.'}</span></a>`; })()}
      <a class="plcard" href="#/planner/week/0"><span class="pli">${NL.ic('cal')}</span><b>Weekly</b><span>This week's lessons, goals, materials and homework.</span></a>
      <a class="plcard" href="#/planner/month/0"><span class="pli">${NL.ic('layers')}</span><b>Monthly</b><span>Units, tests, holidays and writing tasks for the month.</span></a></div>
    ${!gs.length ? '<p class="muted">Add a group first (Scores), then your planners fill themselves in.</p>' : ''}
    <h3>Your own paper templates</h3>
    <div class="card"><p class="sub" style="margin-top:0">Upload a photo or PDF of the planner you use on paper. It stays on this device. Tap <b>Request this style</b> to send it, and every unit's planners can be rebuilt to look like it.</p>
      <div class="pltpl">${['daily', 'weekly', 'monthly'].map(k => `<div class="pltp" data-k="${k}"><div class="pltp-im" id="tp-${k}">${NL.ic('image')}</div><b>${k[0].toUpperCase() + k.slice(1)}</b>
        <button class="chip ghost" data-up="${k}">${NL.ic('up')} Upload</button><button class="chip" data-req="${k}" disabled>${NL.ic('chat')} Request this style</button></div>`).join('')}</div>
      <input type="file" id="tpF" accept="image/*,application/pdf" class="hidden"></div>`;
  let upKind = null; const f = $('#tpF');
  const show = () => PLT.all().then(all => ['daily', 'weekly', 'monthly'].forEach(k => { const t = all[k], box = $('#tp-' + k); if (!box) return;
    const req = app.querySelector(`[data-req="${k}"]`); if (req) req.disabled = !t;
    if (!t) return; if (/^image\//.test(t.type)) { const u = URL.createObjectURL(t.blob); box.innerHTML = `<img src="${u}" alt="">`; } else box.innerHTML = `${NL.ic('folder')}<span>${esc(t.name)}</span>`; }));
  app.querySelectorAll('[data-up]').forEach(b => b.onclick = () => { upKind = b.dataset.up; f.value = ''; f.click(); });
  f.onchange = async () => { const file = f.files[0]; if (!file || !upKind) return; if (file.size > 15e6) { toast('That file is over 15 MB'); return; }
    await PLT.put(upKind, { name: file.name, type: file.type, blob: file, at: Date.now() }); NL.sfx('pop'); toast('Template saved on this device'); show(); };
  app.querySelectorAll('[data-req]').forEach(b => b.onclick = () => plRequest(b.dataset.req));
  show();
}
async function plRequest(kind) {
  const t = (await PLT.all())[kind]; if (!t) return;
  const who = (USERS.active().name || '').trim();
  const msg = `Next Level: please make my ${kind} planner look like this template, for all units${who ? ` (${who}, ${LEVEL.info.short})` : ` (${LEVEL.info.short})`}.${kind === 'daily' ? ` Style code: ${planStyleCode()}` : ''}`;
  const file = new File([t.blob], t.name || `${kind}-template`, { type: t.type || 'application/octet-stream' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: msg }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
  try { await navigator.clipboard.writeText(msg); } catch (e) {}
  sheet(`<h4>Send it on Telegram</h4><p class="muted">The template was downloaded${navigator.clipboard ? ' and this message was copied' : ''}. Send both to the person who looks after your Next Level, and every unit's ${kind} planner will be rebuilt in this style.${kind === 'daily' ? ' When it is ready it shows up under Print → Style on its own.' : ''}</p>
    <div class="card" style="font-size:14px">${esc(msg)}</div><button class="btn" data-close>OK</button>`);
}
/* uploaded templates: IndexedDB, one store per user */
const PLT = (() => {
  const open = () => new Promise((ok, no) => { const q = indexedDB.open(USERS.dbName('nl-tpl'), 1); q.onupgradeneeded = () => q.result.createObjectStore('t'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
  return {
    put: (k, v) => open().then(d => new Promise((ok, no) => { const t = d.transaction('t', 'readwrite'); t.objectStore('t').put(v, k); t.oncomplete = ok; t.onerror = () => no(t.error); })),
    all: () => open().then(d => new Promise(ok => { const out = {}, q = d.transaction('t').objectStore('t').openCursor();
      q.onsuccess = () => { const c = q.result; if (c) { out[c.key] = c.value; c.continue(); } else ok(out); }; q.onerror = () => ok(out); })).catch(() => ({})),
  };
})();

function plKey(kind, off) { return kind === 'week' ? dateStr(addDays(weekStart(), off * 7)) : dateStr(plMonthStart(off)).slice(0, 7); }
function plTitle(kind, key) {
  if (kind === 'week') { const ws = parseDate(key), we = addDays(ws, 6); return ws.getMonth() === we.getMonth() ? `${ws.getDate()}–${we.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}` : `${ws.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} – ${we.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`; }
  return parseDate(key + '-01').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}
function plCalHTML(gid, key, cls) {
  const m0 = parseDate(key + '-01'), m1 = new Date(m0.getFullYear(), m0.getMonth() + 1, 0), lead = (m0.getDay() + 6) % 7;
  const by = {}; cls.forEach(c => { if (c.ds) (by[c.ds] = by[c.ds] || []).push(c); });
  const cells = []; for (let i = 0; i < lead; i++) cells.push('<i></i>');
  for (let d = 1; d <= m1.getDate(); d++) { const ds = dateStr(new Date(m0.getFullYear(), m0.getMonth(), d)), cs = by[ds] || [], h = holidayOf(ds);
    cells.push(`<i class="${cs.length ? 'cl' : ''}${h ? ' hol' : ''}"><b>${d}</b>${cs.map(c => `<em class="${c.kind}${c.spare ? ' spare' : ''}">${c.kind === 'off' ? 'off' : plLbl(c)}</em>`).join('')}${h ? `<small>${esc(h)}</small>` : ''}</i>`); }
  return `<div class="plcal" style="grid-template-rows:auto repeat(${Math.ceil(cells.length / 7)},1fr)">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(x => `<span>${x}</span>`).join('')}${cells.join('')}</div>`;
}

function plEdit(kind, off) {
  const gs = groups(); if (!gs.length) { location.hash = '#/planner'; return; }
  const gid = plGid(), g = gs.find(x => x.id === gid), key = plKey(kind, off);
  const st = plStore(kind, gid, key), auto = plAuto(kind, gid, key), tpl = plTpl(kind).filter(s => s.on);
  const cls = kind === 'week' ? plClasses(gid, parseDate(key), addDays(parseDate(key), 6)) : plClasses(gid, parseDate(key + '-01'), new Date(parseDate(key + '-01').getFullYear(), parseDate(key + '-01').getMonth() + 1, 0));
  const ta = (id, v, auto, extra = '') => `<div class="plf${v === auto && auto ? ' auto' : ''}">${extra}<textarea data-s="${esc(id)}" rows="2" placeholder="${auto ? '' : 'Write here…'}">${esc(v)}</textarea></div>`;
  const sec = s => {
    if (s.id === 'cal' && kind === 'month') return `<section class="plsec card"><h4>${esc(s.label)}</h4>${plCalHTML(gid, key, cls)}</section>`;
    if (s.id === 'days' && kind === 'week') {
      const dv = st.days || {}; const rows = cls.length ? cls.map(c => { const k = c.ds || 'x' + (c.it ? c.it.c : ''); const a = (auto.days || {})[k] || ''; const v = k in dv ? dv[k] : a;
        return `<div class="plday"><span class="pld">${esc(plDay(c))}${c.it ? `<a href="#/lesson/${c.it.c}">${esc(plLbl(c))}</a>` : ''}</span>${ta('days|' + k, v, a)}${k in dv && dv[k] !== a ? `<button class="plre" data-re="days|${esc(k)}" aria-label="Refill">↻</button>` : ''}</div>`; }).join('')
        : `<p class="muted" style="margin:4px 0">${schedOf(gid) ? 'No classes this week.' : 'Set class days for this group (Timetable) and the lessons appear here.'}</p>`;
      return `<section class="plsec card"><h4>${esc(s.label)}</h4>${rows}</section>`;
    }
    const a = auto[s.id] || '', v = plVal(st, auto, s.id);
    return `<section class="plsec card${s.half ? ' half' : ''}"><h4>${esc(s.label)}${a && s.id in st && st[s.id] !== a ? `<button class="plre" data-re="${esc(s.id)}" aria-label="Bring back the automatic text">↻</button>` : ''}</h4>${ta(s.id, v, a)}</section>`;
  };
  app.innerHTML = `<div class="top"><a class="ibtn" href="#/planner" aria-label="Back">‹</a><h1>${PL_NAME[kind]} planner<small>${esc(plTitle(kind, key))}</small></h1>
      <a class="ibtn" href="#/planner/${kind}/${off - 1}" aria-label="Previous">‹</a><a class="ibtn" href="#/planner/${kind}/${off + 1}" aria-label="Next">›</a></div>
    <div class="plbar">${gs.length > 1 ? `<div class="seg plg">${gs.map(x => `<button data-g="${x.id}" class="${x.id === gid ? 'on' : ''}">${esc(x.name)}</button>`).join('')}</div>` : `<span class="plgname">${esc(g.name)}</span>`}
      <div class="seg sm plk"><button data-k="week" class="${kind === 'week' ? 'on' : ''}">Week</button><button data-k="month" class="${kind === 'month' ? 'on' : ''}">Month</button></div></div>
    <div class="plgrid">${tpl.map(sec).join('')}</div>
    <div class="row2" style="margin-top:12px"><a class="btn" href="#/planner/print-${kind}/${off}">${NL.ic('print')} Print / PDF</a><button class="btn ghost" id="plCus">${NL.ic('edit')} Customize sections</button></div>
    <p class="hint" style="text-align:center">Filled in from your timetable and lesson plans. Type over anything; ↻ brings the automatic text back.</p>`;
  const grow = t => { t.style.height = 'auto'; t.style.height = Math.max(44, t.scrollHeight + 2) + 'px'; };
  let tm = 0, pend = null;
  const put = t => { const [id, sub] = t.dataset.s.split('|'); if (sub) { st.days = st.days || {}; st.days[sub] = t.value; } else st[id] = t.value; };
  const flush = () => { clearTimeout(tm); if (pend) { put(pend); pend = null; save(); } };
  app.querySelectorAll('.plf textarea').forEach(t => { grow(t);
    t.oninput = () => { grow(t); t.parentElement.classList.remove('auto'); if (pend && pend !== t) flush(); pend = t; clearTimeout(tm); tm = setTimeout(flush, 400); };
    t.onblur = flush; });
  pageCleanup = flush;
  app.querySelectorAll('[data-re]').forEach(b => b.onclick = () => { const [id, sub] = b.dataset.re.split('|'); if (sub) delete (st.days || {})[sub]; else delete st[id]; save(); NL.sfx('soft'); plEdit(kind, off); });
  app.querySelectorAll('.plg button').forEach(b => b.onclick = () => { sessionStorage.setItem('nl.plG', b.dataset.g); plEdit(kind, off); });
  app.querySelectorAll('.plk button').forEach(b => b.onclick = () => { location.hash = `#/planner/${b.dataset.k}/0`; });
  $('#plCus').onclick = () => plCustomize(kind, () => plEdit(kind, off));
}

function plCustomize(kind, after) {
  let list = plTpl(kind).map(s => ({ ...s }));
  const rows = () => list.map((s, i) => `<div class="plcz" data-i="${i}"><button class="plon ${s.on ? 'on' : ''}" aria-label="${s.on ? 'Hide' : 'Show'}">${s.on ? '✓' : ''}</button>
    <input type="text" value="${esc(s.label)}" maxlength="60"><button class="plmv" data-d="-1" aria-label="Up" ${i ? '' : 'disabled'}>↑</button><button class="plmv" data-d="1" aria-label="Down" ${i < list.length - 1 ? '' : 'disabled'}>↓</button>${s.custom ? `<button class="plmv" data-x aria-label="Delete">${NL.ic('trash')}</button>` : ''}</div>`).join('');
  sheet(`<h4>Customize the ${PL_NAME[kind].toLowerCase()} planner</h4><p class="muted">Rename, reorder or hide sections, or add your own. This changes the screen and the printed page.</p>
    <div id="plczL">${rows()}</div><button class="btn ghost" id="plczAdd">${NL.ic('plus')} Add a section</button>
    <button class="btn" id="plczOk">${NL.ic('save')} Save</button><button class="btn ghost" id="plczRe">Back to the default sections</button>`, (el, close) => {
    const L = $('#plczL', el);
    const read = () => L.querySelectorAll('.plcz').forEach((r, i) => { list[i].label = r.querySelector('input').value.trim() || list[i].label; });
    const bind = () => { L.innerHTML = rows();
      L.querySelectorAll('.plon').forEach(b => b.onclick = () => { read(); const i = +b.closest('.plcz').dataset.i; list[i].on = !list[i].on; bind(); });
      L.querySelectorAll('.plmv').forEach(b => b.onclick = () => { read(); const i = +b.closest('.plcz').dataset.i;
        if ('x' in b.dataset) list.splice(i, 1); else { const j = i + +b.dataset.d; [list[i], list[j]] = [list[j], list[i]]; } bind(); }); };
    bind();
    $('#plczAdd', el).onclick = () => { read(); list.push({ id: 'c' + Date.now().toString(36), label: 'New section', on: true, half: 1, custom: 1 }); bind(); const ins = L.querySelectorAll('input'); ins[ins.length - 1].select(); };
    $('#plczOk', el).onclick = () => { read(); db.ptpl[kind] = list; save(); close(); toast('Planner updated'); after(); };
    $('#plczRe', el).onclick = () => { delete db.ptpl[kind]; save(); close(); after(); };
  });
}

/* ---------- paper version: same hand-drawn look as the daily planner ---------- */
function plPages(kind, off) {
  const gid = plGid(), g = groups().find(x => x.id === gid) || { name: '' }, key = plKey(kind, off);
  const st = plStore(kind, gid, key), auto = plAuto(kind, gid, key), tpl = plTpl(kind).filter(s => s.on);
  const m0 = kind === 'month' ? parseDate(key + '-01') : null;
  const cls = kind === 'week' ? plClasses(gid, parseDate(key), addDays(parseDate(key), 6)) : plClasses(gid, m0, new Date(m0.getFullYear(), m0.getMonth() + 1, 0));
  const box = (s, h) => { const v = plVal(st, auto, s.id); return `<div class="bx fit" style="height:${h}px"><div class="hw"><span class="lb">${esc(s.label.toLowerCase())}:</span>${esc(v)}</div></div>`; };
  const body = []; let i = 0;
  while (i < tpl.length) {
    const s = tpl[i];
    if (s.id === 'days' && kind === 'week') {
      const dv = st.days || {}; body.push(`<div class="bx pgrow pldays"><span class="lb">${esc(s.label.toLowerCase())}:</span>${cls.map(c => { const k = c.ds || 'x' + (c.it ? c.it.c : ''); const v = k in dv ? dv[k] : (auto.days || {})[k] || '';
        return `<div class="pldr"><span class="pldl">${esc(plDay(c))}</span><div class="fit"><div class="hw">${esc(v)}</div></div></div>`; }).join('') || '<div class="hw" style="color:#999">no classes</div>'}</div>`); i++; continue; }
    if (s.id === 'cal' && kind === 'month') { body.push(`<div class="bx plpcal"><span class="lb">${esc(s.label.toLowerCase())}:</span>${plCalHTML(gid, key, cls)}</div>`); i++; continue; }
    if (s.half && tpl[i + 1] && tpl[i + 1].half && !['days', 'cal'].includes(tpl[i + 1].id)) { body.push(`<div class="r2">${box(s, kind === 'month' ? 104 : 128)}${box(tpl[i + 1], kind === 'month' ? 104 : 128)}</div>`); i += 2; continue; }
    body.push(box(s, kind === 'month' ? (s.id === 'weeks' ? 118 : 96) : 112)); i++;
  }
  // the day list (week) or the calendar (month) takes the free height; without one, the last box grows
  if (!tpl.some(s => (s.id === 'days' && kind === 'week') || (s.id === 'cal' && kind === 'month'))) body.push('<div class="pgrow"></div>');
  return [`<div class="page plp">
    <div class="ph"><div class="brand"><b>${PL_NAME[kind]}</b><span>Planner</span></div><div class="doodles">${DOODLES}</div></div>
    <div class="r3"><div class="bx inl"><span class="lb">${kind === 'week' ? 'week' : 'month'}:</span><span class="hw fl">${esc(plTitle(kind, key))}</span></div>
      <div class="bx inl"><span class="lb">group:</span><span class="hw fl">${esc(g.name)}</span></div>
      <div class="bx inl"><span class="lb">book:</span><span class="hw fl">${esc(LEVEL.info.short)}</span></div></div>
    ${body.join('')}
    <div class="foot">Next Level · ${PL_NAME[kind]} planner · ${esc(g.name)} · ${esc(C.book)}</div></div>`];
}
function plPrint(kind, off) {
  if (!groups().length) { location.hash = '#/planner'; return; }
  const key = plKey(kind, off);
  app.innerHTML = `<div class="ptools"><a class="crumb" href="#/planner/${kind}/${off}">‹ ${PL_NAME[kind]} planner</a><div class="lh" style="font-size:20px">Print / PDF</div>
      <div class="row2" style="margin-top:10px"><button class="btn" id="pPdf">${NL.ic('down')} Download PDF</button><button class="btn ghost" id="pPrint">${NL.ic('print')} Print</button></div></div><div class="pv" id="pv"></div>`;
  const pv = $('#pv'); pv.innerHTML = plPages(kind, off).map(h => `<div class="pwrap">${h}</div>`).join('');
  const scale = () => { const sc = Math.min(1, (pv.clientWidth || app.clientWidth - 24) / 794); pv.querySelectorAll('.pwrap').forEach(w => { w.style.width = 794 * sc + 'px'; w.style.height = 1123 * sc + 'px'; w.firstElementChild.style.transform = `scale(${sc})`; }); };
  scale(); fitPaper(pv); document.fonts && document.fonts.ready.then(() => fitPaper(pv)); window.onresize = scale;
  const name = `${PL_NAME[kind]}-planner-${key}`;
  $('#pPrint').onclick = () => { document.title = name; window.print(); setTimeout(() => { document.title = 'Next Level'; }, 1000); };
  $('#pPdf').onclick = async () => {
    const btn = $('#pPdf'); btn.disabled = true; btn.textContent = '⏳ Making PDF…';
    try {
      await Promise.all([loadScript('vendor/html2canvas.min.js'), loadScript('vendor/jspdf.umd.min.js')]); if (document.fonts) await document.fonts.ready;
      const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true }); const pg = [...pv.querySelectorAll('.page')];
      for (let i = 0; i < pg.length; i++) { const cv = await html2canvas(pg[i], { scale: 2, backgroundColor: '#ffffff', logging: false, width: 794, height: 1123, windowWidth: 794, scrollX: 0, scrollY: 0,
        onclone: d => d.querySelectorAll('.page').forEach(p => { p.style.transform = 'none'; p.parentElement.style.width = '794px'; p.parentElement.style.height = '1123px'; }) });
        if (i) pdf.addPage(); pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297); }
      const blob = pdf.output('blob'), file = typeof File === 'function' ? new File([blob], name + '.pdf', { type: 'application/pdf' }) : null;
      if (matchMedia('(pointer: coarse)').matches && file && navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file] }).catch(() => {});
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name + '.pdf'; document.body.appendChild(a); a.click(); a.remove(); }
    } catch (e) { console.warn(e); toast('Could not make the PDF. Try Print → Save as PDF'); }
    btn.disabled = false; btn.innerHTML = `${NL.ic('down')} Download PDF`;
  };
}

/* Print → "Upload my own paper plan": pick a photo/PDF of a filled-in paper plan, keep it, and send it as a style request */
/* straight to the style inbox (a small relay that keeps the keys); if it is not reachable, the share sheet is used */
const STYLE_INBOX = '';
async function styleSend(file) {
  if (!STYLE_INBOX || !navigator.onLine) return false;
  const fd = new FormData(); fd.append('code', planStyleCode()); fd.append('level', LEVEL.info.short || ''); fd.append('file', file, file.name || 'plan.jpg');
  try { const r = await fetch(STYLE_INBOX + '/upload', { method: 'POST', body: fd }); return r.ok && (await r.json()).ok; } catch (e) { return false; }
}
function styleUpload() {
  const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*,application/pdf';
  f.onchange = async () => { const file = f.files[0]; if (!file) return; if (file.size > 15e6) { toast('That file is over 15 MB'); return; }
    await PLT.put('daily', { name: file.name, type: file.type, blob: file, at: Date.now() }); NL.sfx('pop');
    sheet(`<h4>Send it as your style?</h4><p class="muted">Your paper plan is saved on this device. Send it, and all your daily plans will be rebuilt to look like it. The new style appears under Style when it is ready (code ${planStyleCode()}).</p>
      <button class="btn" id="suGo">${NL.ic('chat')} Send it</button><button class="btn ghost" data-close>Later</button>`, (el, close) => { $('#suGo', el).onclick = async () => { const b = $('#suGo', el); b.disabled = true; b.textContent = 'Sending…';
        if (await styleSend(file)) { close(); NL.sfx('done'); toast('Sent! Your style will appear under Style when it is ready'); return; }
        close(); setTimeout(() => plRequest('daily'), 250); }; }); };
  f.click();
}
