/* ---------- DOCUMENTS (#/docs, #/docs/<groupId>) ----------
   Start-of-term paperwork for each new group: contract, application form, photos, passport copy.
   Students keep forgetting things, so the teacher ticks what came in at the start of every lesson, right after roll call.
   Data lives in db.docs = { items: [{ id, t, s }], marks: { gid: { sid: { itemId: 'YYYY-MM-DD' } } }, start: { gid: 'YYYY-MM-DD' } }.
   Classes are prefixed dz- so they cannot clash with older markup. */
const DOC_DAYS = 14;
const DOC_ITEMS = [
  { id: 'contract', t: 'Contract', s: 'Contr' },
  { id: 'form', t: 'Application form', s: 'Form' },
  { id: 'photo', t: 'Photos (3–4)', s: 'Photo' },
  { id: 'passport', t: 'Passport copy', s: 'Passp' }];
function docsDb() {
  const d = db.docs || (db.docs = {});
  if (!Array.isArray(d.items) || !d.items.length) d.items = DOC_ITEMS.map(x => Object.assign({}, x));
  d.marks = d.marks || {}; d.start = d.start || {}; d.due = d.due || {};
  return d;
}
function docStudents(gid) { const sg = (scoreDb().groups || []).find(x => x.id === gid); return sg ? sg.students.filter(st => st.active) : []; }
/* the day the group started: set by the teacher, or the first class in Scores, or today */
function docStart(gid) {
  const d = docsDb(); if (d.start[gid]) return d.start[gid];
  const sg = (scoreDb().groups || []).find(x => x.id === gid);
  const first = sg && (sg.sessions || []).map(s => s.date).filter(Boolean).sort()[0];
  return first || today();
}
function docInfo(gid) {
  const d = docsDb(), items = d.items, m = d.marks[gid] || {}, sts = docStudents(gid);
  const rows = sts.map(st => { const got = items.filter(it => (m[st.id] || {})[it.id]).length; return { st, got, miss: items.length - got }; });
  const due = d.due[gid] || dateStr(addDays(parseDate(docStart(gid)), DOC_DAYS));
  const left = Math.round((parseDate(due) - parseDate(today())) / 864e5);
  return { items, rows, n: rows.length, done: rows.filter(r => !r.miss).length, none: rows.filter(r => !r.got).length,
    missing: rows.reduce((a, r) => a + r.miss, 0), due, left };
}
/* groups still collecting: anything missing and not long past the deadline (3 weeks of grace, then it stops nagging) */
function docsOpen() { return groups().map(g => ({ g, i: docInfo(g.id) })).filter(x => x.i.n && x.i.done < x.i.n && x.i.left > -21); }

function renderDocs(arg) {
  const gs = groups(), d = docsDb();
  if (!gs.length) { app.innerHTML = `<div class="top"><a class="ibtn" href="#/toolbox" aria-label="Back">‹</a><h1>Documents</h1></div>
    <div class="card muted">No groups yet. Add your first group in Scores and it shows up here, ready for the paperwork.</div>`; return; }
  const gid = gs.some(g => g.id === arg) ? arg : (gs.some(g => g.id === sessionStorage.getItem('nl.docsG')) ? sessionStorage.getItem('nl.docsG') : toolsGid() || gs[0].id);
  sessionStorage.setItem('nl.docsG', gid);
  const g = gs.find(x => x.id === gid) || gs[0];
  const back = sessionStorage.getItem('nl.prevHash') || '#/toolbox';
  const I = docInfo(g.id), items = I.items, marks = d.marks[g.id] || (d.marks[g.id] = {});
  const order = I.rows;   // the group's own order: ticking never moves a row
  const pd = x => pretty(x, { day: 'numeric', month: 'short' });
  const dueTxt = I.left > 1 ? `${I.left} days left · due ${pd(I.due)}` : I.left === 1 ? `Due tomorrow` : I.left === 0 ? 'Due today' : `${-I.left} day${I.left === -1 ? '' : 's'} overdue · was due ${pd(I.due)}`;
  const row = r => `<div class="dz-row${r.miss ? (r.got ? '' : ' dz-none') : ' dz-all'}" data-s="${r.st.id}">
      <b class="dz-nm">${esc(r.st.name)}<small>${r.miss ? (r.got ? `${r.miss} missing` : 'nothing yet') : 'all in'}</small></b>
      ${items.map(it => { const on = !!(marks[r.st.id] || {})[it.id]; return `<button class="dz-c${on ? ' on' : ''}" data-i="${it.id}" aria-pressed="${on}" aria-label="${esc(it.t)} for ${esc(r.st.name)}">${NL.ic('check')}</button>`; }).join('')}</div>`;
  const head = `<div class="dz-row dz-hd"><span class="dz-nm"></span>${items.map(it => `<span class="dz-h" title="${esc(it.t)}">${esc(it.s || it.t)}</span>`).join('')}</div>`;
  app.innerHTML = `<div class="top"><a class="ibtn" href="${back.startsWith('#/docs') ? '#/toolbox' : back}" aria-label="Back">‹</a><h1>Documents<small><button class="dz-due" id="dzDueB" aria-label="Change the due date">${esc(g.name)} · ${dueTxt} ${NL.ic('edit')}</button></small></h1><button class="ibtn" id="dzSet" aria-label="Settings">${NL.ic('edit')}</button></div>
    ${gs.length > 1 ? `<div class="dz-gs">${gs.map(x => { const i = docInfo(x.id); return `<a class="dz-g${x.id === g.id ? ' on' : ''}" href="#/docs/${x.id}">${esc(x.name)}<span>${i.done}/${i.n}</span></a>`; }).join('')}</div>` : ''}
    <div class="card dz-sum" style="--p:${I.n ? I.done / I.n * 100 : 0}%">
      <div><span class="num">${I.done}<small>/${I.n}</small></span><span class="numl">complete</span></div>
      <div><span class="num" style="color:${I.missing ? 'var(--amber)' : 'var(--green)'}">${I.missing}</span><span class="numl">items missing</span></div>
      <div><span class="num" style="color:${I.none ? 'var(--accent)' : 'inherit'}">${I.none}</span><span class="numl">brought nothing</span></div>
      <i class="dz-bar"></i></div>
    ${!I.n ? `<div class="card muted">${esc(g.name)} has no students yet. Add them in Scores.</div>` : `
    ${I.done === I.n ? `<div class="card dz-win">${NL.ic('check')}<div><b>Everyone's paperwork is in.</b><span>${esc(g.name)} is done. Nothing to ask for next lesson.</span></div></div>` : ''}
    <div class="card dz-tab" style="--dzn:${items.length}">${head}${order.map(row).join('')}</div>
    ${I.done < I.n ? `<button class="btn ghost" id="dzShare">${NL.ic('chat')} Share the "still missing" list</button>` : ''}`}`;

  app.querySelectorAll('.dz-row[data-s] .dz-c').forEach(b => b.onclick = () => {
    const sid = b.closest('.dz-row').dataset.s, it = b.dataset.i, m = marks[sid] || (marks[sid] = {});
    if (m[it]) delete m[it]; else m[it] = today();
    if (!Object.keys(m).length) delete marks[sid];
    save(); NL.haptic();
    const wasAll = b.closest('.dz-all'), nowAll = items.every(x => m[x.id]);
    if (nowAll && !wasAll) { NL.sfx && NL.sfx('done'); const r = b.getBoundingClientRect(); NL.burst && NL.burst(r.left + r.width / 2, r.top + r.height / 2);
      toast(`${docStudents(g.id).find(s => s.id === sid)?.name || 'Student'}: all documents in`); }
    renderDocs(g.id); return;
  });
  const sh = $('#dzShare'); if (sh) sh.onclick = () => {
    const lines = items.map(it => { const who = I.rows.filter(r => !(marks[r.st.id] || {})[it.id]).map(r => r.st.name); return who.length ? `${it.t}: ${who.join(', ')}` : ''; }).filter(Boolean);
    const text = `${g.name}: documents still missing (due ${pretty(I.due)})\n\n${lines.join('\n')}`;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ text }).catch(() => {});
    else navigator.clipboard.writeText(text).then(() => toast('Copied. Paste it into the group chat.'), () => toast("Couldn't copy"));
  };
  $('#dzSet').onclick = () => docsSettings(g);
  $('#dzDueB').onclick = () => sheet(`<h4>Due date · ${esc(g.name)}</h4><label class="f">Bring everything by</label><input type="date" id="dzD1" value="${I.due}">
    <button class="btn" id="dzD1ok">${NL.ic('save')} Save</button>${d.due[g.id] ? `<button class="btn ghost" id="dzD1x">Back to ${DOC_DAYS} days after the first class</button>` : ''}`, (el, close) => {
    $('#dzD1ok', el).onclick = () => { const v = $('#dzD1', el).value; if (v) d.due[g.id] = v; save(); close(); renderDocs(g.id); };
    const x = $('#dzD1x', el); if (x) x.onclick = () => { delete d.due[g.id]; save(); close(); renderDocs(g.id); }; });
}

function docsSettings(g) {
  const d = docsDb();
  sheet(`<h4>Documents · ${esc(g.name)}</h4>
    <label class="f">Due date</label><input type="date" id="dzDue" value="${docInfo(g.id).due}">
    <p class="muted" style="margin:4px 0 12px">The last day to bring everything. If you don't set one, it's ${DOC_DAYS} days after the group's first class.</p>
    <label class="f">What students bring (one per line, for all groups)</label>
    <textarea id="dzIt" rows="5">${d.items.map(x => esc(x.t)).join('\n')}</textarea>
    <button class="btn" id="dzOk">${NL.ic('save')} Save</button>
    <button class="btn danger" id="dzClr">Clear ticks for ${esc(g.name)}</button>`, (el, close) => {
    $('#dzOk', el).onclick = () => {
      const du = $('#dzDue', el).value; if (du) d.due[g.id] = du; else delete d.due[g.id];
      const names = $('#dzIt', el).value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 8);
      if (names.length) d.items = names.map(t => { const old = d.items.find(x => x.t === t) || DOC_ITEMS.find(x => x.t === t);
        return old ? Object.assign({}, old, { t }) : { id: t.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 20) || Math.random().toString(36).slice(2, 7), t, s: t.split(/[\s(]/)[0].slice(0, 7) }; });
      save(); close(); renderDocs(g.id); };
    $('#dzClr', el).onclick = () => { close(); ask(`Clear all ticks for ${esc(g.name)}?`, 'Use this when the group starts a new term. You can undo it for a few seconds.', 'Clear', () =>
      { undoable(`${g.name}: ticks cleared`, () => { delete docsDb().marks[g.id]; delete docsDb().start[g.id]; delete docsDb().due[g.id]; }); route(); }, true); };
  });
}

/* Home: Grammar and Documents side by side, each a small floating island like the ones on the level map */
const HB_ISLE = (top, things) => `<svg class="hb-sc" viewBox="0 0 200 132" aria-hidden="true">
  <path class="hb-rk" d="M24 72 100 108 176 72 158 96 126 112 104 130 82 114 44 98Z"/><path class="hb-rk2" d="M100 108 176 72 158 96 126 112 104 130Z"/>
  <path class="hb-sd" d="M20 66 100 104 180 66v7l-80 38-80-38Z"/><path class="hb-tp" d="M100 28 180 66 100 104 20 66Z"/>${top}${things}</svg>`;
const HB_TREE = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-1.6 0h3.2v-7h-3.200z" fill="#7a5236"/><path class="hb-tr" d="M0-30 9-15H5l6 10H-11l6-10h-4Z"/><path class="hb-sn" d="M0-30 5-21.5 1.5-23-1-20.5-5-21.500Z"/></g>`;
function hbGrammar() {
  return HB_ISLE('', `${HB_TREE(48, 62, .85)}${HB_TREE(158, 70, .7)}
    <path d="M100 92 48 68q14-10 28-8 14 2 24 10Z" fill="#c8452f" transform="translate(0 4)"/><path d="M100 92l52-24q-14-10-28-8-14 2-24 10Z" fill="#a83522" transform="translate(0 4)"/>
    <path d="M100 90 50 67q14-9 27-7 14 2 23 10Z" fill="#fffdf6"/><path d="M100 90l50-23q-14-9-27-7-14 2-23 10Z" fill="#ece5d6"/>
    <path d="M62 67q10-4 26 5M69 71q9-3 23 5M138 67q-10-4-26 5M131 71q-9-3-23 5" fill="none" stroke="#b9ae99" stroke-width="1.5" stroke-linecap="round"/>
    <g class="hb-fl"><path d="M66 58 80 16h13l14 42H95l-2.5-8H80l-2.5 8Z" fill="#8f2a1a" transform="translate(4 2)"/><path fill-rule="evenodd" d="M66 58 80 16h13l14 42H95l-2.5-8H80l-2.5 8ZM83 41h7l-3.5-12Z" fill="#ff7051"/>
    <g transform="translate(3 2)"><circle cx="124" cy="46" r="11" fill="#1d5c74"/><path d="M130 35h8v23h-8z" fill="#1d5c74"/></g><path fill-rule="evenodd" d="M130 37v-2h8v23h-8v-2a11.5 11.5 0 1 1 0-19ZM125 41a5.5 5.5 0 1 0 .01 0Z" fill="#59b3d4"/></g>`);
}
function hbDocs(pct) {   // the stack is ticked and turns green as the papers come in
  const L = (x, y, w, o = 1) => `<path d="M${x} ${y}h${w}" stroke="#b9ae99" stroke-width="2" stroke-linecap="round" opacity="${o}"/>`;
  return HB_ISLE('', `${HB_TREE(44, 66, .75)}${HB_TREE(160, 64, .9)}
    <path d="M62 66 100 84 144 63 106 46Z" fill="#000" opacity=".18"/>
    <path d="M66 24q0-4 4-4h16l6 6h34q4 0 4 4v40q0 4-4 4H70q-4 0-4-4Z" fill="#c98306"/>
    <g class="hb-fl"><g transform="rotate(-7 88 40)"><rect x="73" y="10" width="36" height="48" rx="3" fill="#fffdf6"/>${L(79, 19, 16)}${L(79, 26, 24)}${L(79, 33, 20)}</g>
    <g transform="rotate(6 112 40)"><rect x="96" y="12" width="32" height="44" rx="3" fill="#2f5d8c"/><circle cx="112" cy="29" r="7" fill="none" stroke="#e8c465" stroke-width="2"/><path d="M103 44h18" stroke="#e8c465" stroke-width="2" stroke-linecap="round"/></g></g>
    <path d="M62 38q0-4 4-4h64q4 0 4 4l-3 33q0 4-4 4H69q-4 0-4-4Z" fill="#f0a63a"/><path d="M62 38q0-4 4-4h64q4 0 4 4l-.3 3H62.300Z" fill="#ffc466"/>
    <circle cx="98" cy="57" r="11" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="4"/><circle cx="98" cy="57" r="11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="${pct} 100" transform="rotate(-90 98 57)"${pct ? '' : ' opacity="0"'}/>
    ${pct === 100 ? '<path d="m93.5 57 3.2 3.3 6-6.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' : ''}`);
}
function homePairHTML(fit) {
  const wi = [11, 0, 1].includes(new Date().getMonth()) ? ' wi' : '';
  const g = fit && G()[fit.c], nT = Object.values(G()).filter(e => !e.cafe).length;
  const all = groups().map(x => ({ g: x, i: docInfo(x.id) })).filter(x => x.i.n), open = all.filter(x => x.i.done < x.i.n);
  const tot = all.reduce((a, x) => a + x.i.n, 0), miss = open.reduce((a, x) => a + (x.i.n - x.i.done), 0), soon = open.length ? Math.min(...open.map(x => x.i.left)) : null;
  const when = soon == null ? '' : soon > 0 ? `${soon} day${soon === 1 ? '' : 's'} left` : soon === 0 ? 'due today' : 'overdue';
  return `<a class="bt hbk hb-gram${wi}" href="#/grammar${g ? '/' + fit.c : ''}"><div class="hb-cap"><b>Grammar</b><span>${nT} topics</span></div>${hbGrammar()}
      <div class="hb-ft"><b>${g ? esc(g.t) : 'Teacher notes'}</b><span>${g ? `next class · ${esc(fit.c)}` : 'form, use, mistakes'}</span></div></a>
    <a class="bt hbk hb-docs${wi}" href="#/docs${all.length ? '/' + (open[0] || all[0]).g.id : ''}"><div class="hb-cap"><b>Documents</b><span>${tot ? `${tot - miss} of ${tot} complete` : 'contracts, photos'}</span></div>${hbDocs(tot ? Math.round((tot - miss) / tot * 100) : 0)}
      <div class="hb-ft"><b>${!tot ? 'No students yet' : miss ? `${miss} student${miss === 1 ? ' still owes' : 's still owe'}` : 'Everyone is complete'}</b><span class="${soon != null && soon <= 0 ? 'late' : ''}">${when || (tot ? 'all papers in' : 'add a group first')}</span></div></a>`;
}
function docsRollHTML(gid) {
  const i = docInfo(gid); if (!i.n || i.done === i.n || i.left < -21) return '';
  return `<a class="btn ghost dz-roll" data-close href="#/docs/${gid}">${NL.ic('folder')} Ask for documents · ${i.n - i.done} still owe</a>`;
}

(function () {
  const css = `
.dz-gs{display:flex;gap:8px;overflow-x:auto;margin:0 0 12px;padding:2px;scrollbar-width:none}
.dz-gs::-webkit-scrollbar{display:none}
.dz-g{flex:none;display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:var(--card);border:1px solid var(--line);color:inherit;text-decoration:none;font-weight:600;font-size:14px}
.dz-g span{font-size:12px;font-weight:700;opacity:.6;font-variant-numeric:tabular-nums}
.dz-g.on{background:var(--text);color:var(--bg);border-color:transparent}
.dz-g.on span{opacity:.8}
.dz-sum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;position:relative;overflow:hidden;padding-bottom:20px}
.dz-sum>div{display:flex;flex-direction:column;gap:2px}
.dz-sum .num small{font-size:.5em;opacity:.5;font-weight:700}
.dz-bar{position:absolute;left:16px;right:16px;bottom:10px;height:4px;border-radius:4px;background:var(--line)}
.dz-bar::after{content:"";position:absolute;inset:0 auto 0 0;width:var(--p);border-radius:4px;background:var(--green);transition:width .5s cubic-bezier(.2,.8,.2,1)}
#app h3 .dz-cnt{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;background:var(--card2);font-size:11px;color:var(--amber)}
#app h3 .dz-cnt.ok{color:var(--green)}
.dz-tab{padding:4px 12px}
.dz-row{display:grid;grid-template-columns:minmax(0,1fr) repeat(var(--dzn,4),44px);gap:6px;align-items:center;padding:6px 0;border-top:1px solid var(--line)}
.dz-row:first-child{border-top:0}
.dz-hd{padding:8px 0 4px}
.dz-h{font-size:10px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;text-align:center;opacity:.55;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dz-nm{display:flex;flex-direction:column;min-width:0;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dz-nm small{font-size:11px;font-weight:600;color:var(--amber);margin-top:1px}
.dz-none .dz-nm small{color:var(--accent)}
.dz-all .dz-nm small{color:var(--green)}
.dz-c{width:44px;height:40px;border-radius:12px;border:1.5px dashed var(--line);background:transparent;display:grid;place-items:center;padding:0;cursor:pointer;color:transparent;transition:background .18s,border-color .18s,transform .12s}
.dz-c svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.dz-c:active{transform:scale(.92)}
.dz-c.on{background:var(--green);border:1.5px solid var(--green);color:#fff}
.dz-none .dz-c{border-color:color-mix(in srgb,var(--accent) 45%,transparent)}
.dz-all{background:color-mix(in srgb,var(--green) 9%,transparent);margin:0 -12px;padding:6px 12px}
.dz-all .dz-c.on{background:color-mix(in srgb,var(--green) 22%,transparent);color:var(--green);border-color:transparent}
.dz-home{display:flex;align-items:center;gap:12px;padding:12px 14px;margin:0 0 12px;border-radius:14px;background:var(--card);border:1px solid color-mix(in srgb,var(--amber) 45%,var(--line));color:inherit;text-decoration:none}
.dz-home.ok{border-color:color-mix(in srgb,var(--green) 40%,var(--line))}
.dz-home>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.dz-home b{font-size:15px}.dz-home>div>span{font-size:13px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dz-hi{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--amber) 16%,transparent);color:var(--amber)}
.dz-home.ok .dz-hi{background:color-mix(in srgb,var(--green) 16%,transparent);color:var(--green)}
.dz-hi svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dz-chev{font-size:22px;opacity:.35}
.wnd-hero{border-radius:20px;padding:20px;background:linear-gradient(160deg,color-mix(in srgb,var(--green) 22%,var(--card)),var(--card2));margin-bottom:14px}
.wnd-hero .kk{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.6}
.wnd-hero h2{font-size:30px;margin:4px 0 6px}.wnd-hero p{margin:0 0 14px;opacity:.8}
.wnd-demo{display:flex;flex-direction:column;gap:8px;background:var(--card);border-radius:14px;padding:12px}
.wnd-demo div{display:grid;grid-template-columns:1fr repeat(4,34px);gap:6px;align-items:center}
.wnd-c{height:30px;border-radius:9px;border:1.5px dashed var(--line);display:grid;place-items:center;color:transparent}
.wnd-c svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.wnd-c.on{animation:wndTick .35s cubic-bezier(.2,.8,.2,1) both}
@keyframes wndTick{from{transform:scale(.6);background:transparent;color:transparent}to{transform:none;background:var(--green);border:1.5px solid var(--green);color:#fff}}
@media (prefers-reduced-motion:reduce){.wnd-c.on{animation:none;background:var(--green);border:1.5px solid var(--green);color:#fff}}
.dz-due{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:4px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dz-due svg{width:13px;height:13px;flex:none;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.6}
.dz-win{display:flex;gap:12px;align-items:center}
.dz-win>svg{width:28px;height:28px;flex:none;stroke:var(--green);fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.dz-win div{display:flex;flex-direction:column;gap:2px}.dz-win span{font-size:13px;opacity:.7}
.dz-roll{margin-top:8px}
@media (min-width:700px){.dz-row{grid-template-columns:minmax(0,1fr) repeat(var(--dzn,4),64px)}.dz-c{width:64px}}
@media (prefers-reduced-motion:reduce){.dz-c,.dz-bar::after{transition:none}}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
