/* ---------- SCIENCE (#/sci, #/sci/plan, #/sci/<code>, #/sci/<code>/show) ----------
   A separate page reached from Home. Its lesson data (sci-1/2/3.js) loads only when the page opens.
   Own state in localStorage 'nl.sci' (plan settings, sessions done, skipped lessons). Classes are prefixed sx-. */
const SX_VERSION = '1.3';
const SX_SCI_SECTIONS = { living: ['The Living World', 145], matter: ['Matter & Energy', 222], earth: ['Earth & Space', 268], body: ['The Human Body', 12] };
const SX_SCI_CHAPTERS = [
  [1, 'living', 'Activities of Green Plants', 6], [2, 'living', 'Animals Without a Backbone', 18], [3, 'living', 'Animals With a Backbone', 33],
  [5, 'matter', 'Building Blocks of Matter', 46], [6, 'matter', 'Physical Changes in Matter', 56], [7, 'matter', 'Understanding Electricity', 68], [8, 'matter', 'Sources of Energy', 83],
  [10, 'earth', 'Cleaning Up the Earth', 101], [12, 'earth', 'Beyond the Solar System', 113],
  [13, 'body', 'Support and Movement', 130], [14, 'body', 'Transport Systems', 144]].map(([n, s, t, p]) => ({ n, s, t, p }));
/* the engine runs one book at a time: SXB is the open book; SX_SECTIONS / SX_CHAPTERS / SX point at its parts */
const SX_BOOKS = {
  sci: { id: 'sci', lv: '2', r: '#/sci', key: 'nl.sci', name: 'Science', sub: 'Discover · Investigate · Understand', icon: 'bolt', grad: '222 65% 55%,268 55% 50%',
    files: ['sci-1.js', 'sci-2.js', 'sci-3.js', 'sci-x1.js', 'sci-x2.js', 'sci-x3.js'], X: 'SCI_X', L: 'SCI_L', R: 'SCI_REVIEW', n: 62, sections: SX_SCI_SECTIONS, chapters: SX_SCI_CHAPTERS, part: 'book part' },
  g3: { id: 'g3', lv: '3', r: '#/g3', key: 'nl.g3', name: '3rd Graders', sub: 'Pretoefl 1 · Reading', icon: 'book', grad: '28 80% 55%,345 65% 52%',
    files: ['g3-1.js', 'g3-2.js', 'g3-3.js', 'g3-x1.js', 'g3-x2.js', 'g3-x3.js'], X: 'G3_X', L: 'G3_L', R: 'G3_REVIEW', n: 26, part: 'unit',
    sections: { living: ['Living Things', 145], body: ['The Human Body', 12], matter: ['Chemistry & Materials', 222], space: ['Earth & Space', 268], forensic: ['Forensic Science', 32] },
    /* study order set by the school: units 3, 4, 1, 2, 5, 6, 7 (the engine follows this list's order) */
    start: '3.1', ord: '3412567',
    chapters: [[3, 'living', 'Ecosystems', 36], [4, 'body', 'Senses and Control', 51], [1, 'matter', 'Chemistry in Action', 1], [2, 'matter', 'Useful Materials', 25],
      [5, 'space', 'Earth and the Solar System', 84], [6, 'space', 'Stars and the Universe', 103], [7, 'forensic', 'Forensic Science', 119]].map(([n, s, t, p]) => ({ n, s, t, p })) },
};
let SXB = SX_BOOKS.sci, SX_SECTIONS = SXB.sections, SX_CHAPTERS = SXB.chapters;
function sxUse(id) { SXB = SX_BOOKS[id] || SX_BOOKS.sci; SX_SECTIONS = SXB.sections; SX_CHAPTERS = SXB.chapters; SX = SXB.data || null; }
/* two fixed timetables: Mon/Wed/Fri groups started Wed 16 Dec, Tue/Thu/Sat groups started Tue 15 Dec. Each keeps its own ticks and skips */
const SX_TRACKS = { mwf: { name: 'Mon / Wed / Fri', from: '2026-12-16', days: [1, 3, 5] }, tts: { name: 'Tue / Thu / Sat', from: '2026-12-15', days: [2, 4, 6] } };
const SX_TO = '2027-03-01', SX_OFF = ['2027-01-01'];
const sxGuessTrack = () => { try { const gs = groups(), l = liveState(), g = gs.find(x => l && x.id === l.g) || gs[0]; return g && /(^|[_\s-])(T|Tu|Tue|Tuesday)([_\s-]|$)/i.test(g.name) ? 'tts' : 'mwf'; } catch (e) { return 'mwf'; } };
function sxRaw() { let r; try { r = JSON.parse(localStorage.getItem(SXB.key)) || {}; } catch (e) { r = {}; }
  if (!r.v2) { const old = r; r = { v2: 1, track: null, mwf: { startAt: old.startAt || SXB.start || '1.1', done: old.done || {}, skip: old.skip || {}, off: old.off || SX_OFF.slice() }, tts: { startAt: SXB.start || '1.1', done: {}, skip: {}, off: SX_OFF.slice() } }; }
  if (SXB.ord && r.ord !== SXB.ord) { ['mwf', 'tts'].forEach(k => { if (r[k] && (!r[k].startAt || r[k].startAt === '1.1')) r[k].startAt = SXB.start; }); r.ord = SXB.ord; }
  return r; }
const sxState = () => { const r = sxRaw(), k = r.track || sxGuessTrack(), T = SX_TRACKS[k], t = r[k];
  return { track: k, trackName: T.name, from: T.from, to: SX_TO, days: T.days, off: t.off || [], startAt: t.startAt || SXB.start || '1.1', done: t.done || {}, skip: t.skip || {} }; };
const sxSave = s => { const r = sxRaw(); r.track = s.track; /* r.ord kept from sxRaw */ r[s.track] = { startAt: s.startAt, done: s.done, skip: s.skip, off: s.off }; try { localStorage.setItem(SXB.key, JSON.stringify(r)); } catch (e) {} };
const sxSetTrack = k => { const r = sxRaw(); r.track = k; try { localStorage.setItem(SXB.key, JSON.stringify(r)); } catch (e) {} };
const sxHue = ch => SX_SECTIONS[(SX_CHAPTERS.find(c => c.n === ch) || SX_CHAPTERS[0]).s][1];
const sxCh = code => parseInt(String(code).replace(/^R/, ''), 10);

/* ---- data: load the three lesson files once, then build the ordered list of units (lessons + chapter reviews) ---- */
let SX = null;
function sxLoad() {
  if (SX) return Promise.resolve(SX);
  if (window[SXB.L] && window[SXB.L].length >= SXB.n && (!SXB.X || Object.keys(window[SXB.X] || {}).length >= SXB.n)) return Promise.resolve(sxBuild());
  return Promise.all(SXB.files.map(src => new Promise((ok, no) => {
    if (document.querySelector(`script[data-sx="${src}"]`)) return ok();
    const s = document.createElement('script'); s.src = src; s.dataset.sx = src; s.onload = ok; s.onerror = no; document.head.appendChild(s);
  }))).then(sxBuild);
}
function sxBuild() {
  const L = window[SXB.L].slice().sort((a, b) => sxCh(a.c) - sxCh(b.c) || parseFloat(a.c.split('.')[1]) - parseFloat(b.c.split('.')[1]));
  const units = [];
  SX_CHAPTERS.forEach(ch => {
    L.filter(l => sxCh(l.c) === ch.n).forEach(l => units.push({ ...l, ...((window[SXB.X] || {})[l.c] || {}), ch: ch.n, kind: 'lesson' }));   // X adds ex (picture steps), deep and debate questions
    const r = (window[SXB.R] || {})[ch.n]; if (r) units.push({ c: 'R' + ch.n, t: `Chapter ${ch.n} review`, p: r.p, ideas: r.ideas, ch: ch.n, kind: 'review' });
  });
  units.forEach((u, i) => { const nx = units[i + 1]; u.w = Math.max(1, Math.min(4, (nx && nx.p > u.p ? nx.p : u.p + 2) - u.p)); if (u.kind === 'review') u.w = 1.5; });
  SX = SXB.data = { units, by: Object.fromEntries(units.map(u => [u.c, u])) };
  return SX;
}

/* ---- the plan: class dates from settings, then book units spread over them by page weight ---- */
const sxISO = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function sxDates(st) {
  const out = [], off = new Set(st.off || []), end = new Date(st.to + 'T12:00');
  for (let d = new Date(st.from + 'T12:00'); d < end; d.setDate(d.getDate() + 1))
    if (st.days.includes(d.getDay()) && !off.has(sxISO(d))) out.push(sxISO(d));
  return out;
}
function sxPlan(st = sxState()) {
  const dates = sxDates(st), all = SX.units, i0 = Math.max(0, all.findIndex(u => u.c === st.startAt));
  const units = all.slice(i0).filter(u => !st.skip[u.c]), N = dates.length, W = units.reduce((a, u) => a + u.w, 0);
  const sessions = dates.map(d => ({ date: d, items: [] }));
  if (!N) return { sessions, units, dates, perLesson: 0 };
  if (N >= units.length) {
    /* more classes than units: each unit gets at least one class, bigger units get more (largest remainder) */
    const share = units.map(u => u.w / W * N), base = share.map(x => Math.max(1, Math.floor(x)));
    let left = N - base.reduce((a, b) => a + b, 0);
    const order = share.map((x, k) => [x - Math.floor(x), k]).sort((a, b) => b[0] - a[0]);
    for (let k = 0; left > 0 && k < order.length; k++, left--) base[order[k][1]]++;
    while (left < 0) { const k = base.indexOf(Math.max(...base)); base[k]--; left++; }
    let s = 0; units.forEach((u, k) => { for (let j = 0; j < base[k]; j++, s++) sessions[s] && sessions[s].items.push({ c: u.c, part: base[k] > 1 ? `${j + 1}/${base[k]}` : '' }); });
  } else {
    let acc = 0; units.forEach(u => { const mid = (acc + u.w / 2) / W; acc += u.w; sessions[Math.min(N - 1, Math.floor(mid * N))].items.push({ c: u.c, part: '' }); });
    /* no empty classes: shift neighbouring parts into a gap, keeping book order */
    for (let guard = 0; guard < N * 4; guard++) { const k = sessions.findIndex(s => !s.items.length); if (k < 0) break;
      const L = sessions.slice(0, k).reverse().findIndex(s => s.items.length > 1), R = sessions.slice(k + 1).findIndex(s => s.items.length > 1);
      if (L < 0 && R < 0) break;
      if (R < 0 || (L >= 0 && L <= R)) { for (let j = k; j > k - 1 - L; j--) sessions[j].items.unshift(sessions[j - 1].items.pop()); }
      else { for (let j = k; j < k + 1 + R; j++) sessions[j].items.push(sessions[j + 1].items.shift()); } }
  }
  return { sessions, units, dates, perLesson: units.length / N };
}
const sxPretty = iso => { const d = new Date(iso + 'T12:00'); return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
function sxNext(plan, st) { const t = sxISO(new Date()); return plan.sessions.find(s => s.date >= t && !st.done[s.date]) || plan.sessions.find(s => !st.done[s.date]); }

/* the book is a tab root on its own level, so it has no Back button there */
const sxBack = () => window.LEVEL && LEVEL.book === SXB.r ? '' : '<a class="ibtn" href="#/" aria-label="Back">‹</a>';

/* ---- entry ---- */
function renderSci(arg, sub, book) {
  sxUse(book || 'sci');
  app.innerHTML = `<div class="top">${sxBack()}<h1>${esc(SXB.name)}<small>Loading the book…</small></h1></div>`;
  sxLoad().then(() => {
    if (!arg) return sxIndex();
    if (arg === 'plan') return sxPlanPage();
    if (arg === 'sheets') return sxSheets();
    if (!SX.by[arg]) { location.hash = SXB.r; return; }
    if (sub === 'show') return sxShow(arg);
    if (sub === 'explain' && SX.by[arg].ex) return sxExplain(arg);
    if (sub === 'pictures' && SX.by[arg].ex) return sxPictures(arg);
    return SX.by[arg].kind === 'review' ? sxReview(arg) : sxLesson(arg);
  }).catch(() => { app.innerHTML = `<div class="top">${sxBack()}<h1>${esc(SXB.name)}</h1></div><div class="card"><p>The book could not load. Check the connection and try again.</p></div>`; });
}

function sxIndex() {
  const st = sxState(), plan = sxPlan(st), nx = sxNext(plan, st), t = sxISO(new Date());
  const total = plan.sessions.length, doneN = total - plan.sessions.filter(s => s.date >= t && !st.done[s.date]).length;   // left = classes from today on that are not ticked
  const code = nx && nx.items[0] && nx.items[0].c, u = code && SX.by[code];
  app.innerHTML = `<div class="top">${sxBack()}<h1>${esc(SXB.name)}<small>${esc(SXB.sub)}</small></h1><a class="ibtn" href="${SXB.r}/plan" aria-label="Plan">${NL.ic('cal')}</a></div>
    ${u ? `<a class="sx-next" href="${SXB.r}/${code}" style="--sh:${sxHue(u.ch)}"><span class="sx-k">${nx.date === t ? 'Today' : 'Next class · ' + sxPretty(nx.date)}</span>
      <b>${nx.items.map(i => esc(i.c.startsWith('R') ? 'Review ' + i.c.slice(1) : i.c)).join(' + ')}</b><span class="sx-nt">${nx.items.map(i => esc(SX.by[i.c].t) + (i.part ? ` (part ${i.part})` : '')).join(' · ')}</span></a>` : ''}
    <a class="sx-plan" href="${SXB.r}/plan"><div class="sx-pr"><b>${total - doneN}</b> classes left <span>of ${total} · ${esc(st.trackName)} · until 1 March</span></div>
      <div class="sx-pbar">${plan.sessions.map(s => `<i class="${st.done[s.date] ? 'd' : s.date < t ? 'm' : ''}${nx && s.date === nx.date ? ' n' : ''}"></i>`).join('')}</div>
      <div class="sx-pr2">${plan.units.length} ${SXB.part}s · about ${plan.perLesson.toFixed(1)} per class</div></a>
    <a class="sx-plan sx-shl" href="${SXB.r}/sheets"><span class="sx-hic">${NL.ic('print')}</span><span class="sx-ht"><b>Weekly worksheets</b><small>${(() => { const WS = sxWeeks(plan), W = nx && WS.find(w => w.sessions.some(s => s.date === nx.date)); return `One for each of the ${WS.length} weeks${W ? ` · now week ${W.n}` : ''}`; })()}</small></span><span class="sx-go">›</span></a>
    ${Object.entries(SX_SECTIONS).map(([k, [name, h]]) => `<h3 style="--sh:${h}" class="sx-sec">${esc(name)}</h3>
      ${SX_CHAPTERS.filter(c => c.s === k).map(ch => `<div class="card sx-ch" style="--sh:${h}"><div class="sx-cht"><span>Ch ${ch.n}</span><b>${esc(ch.t)}</b></div>
        <div class="sx-ls">${SX.units.filter(x => x.ch === ch.n).map(x => `<a href="${SXB.r}/${x.c}" class="${x.kind}${st.skip[x.c] ? ' skip' : ''}"><span>${x.kind === 'review' ? 'R' : esc(x.c)}</span>${esc(x.kind === 'review' ? 'Review' : x.t)}</a>`).join('')}</div></div>`).join('')}`).join('')}
    <button class="tq-fbk" onclick="NLFB.open('${SXB.id}', 1)">${NL.ic('chat')}Give feedback on ${esc(SXB.name)}</button>`;
}

/* ---- one worksheet per week, all in one list ---- */
function sxSheets() {
  const st = sxState(), plan = sxPlan(st), WK = sxWeeks(plan), nx = sxNext(plan, st), short = c => c.startsWith('R') ? `Ch ${c.slice(1)} review` : `${c} ${SX.by[c].t}`;
  app.innerHTML = `<div class="top"><a class="ibtn" href="${SXB.r}" aria-label="Back">‹</a><h1>Weekly worksheets<small>${esc(st.trackName)} · one for every week</small></h1></div>
    <div class="card sx-set"><label>Timetable<span class="sx-days sx-trk">${Object.entries(SX_TRACKS).map(([k, T]) => `<button data-k="${k}" class="${st.track === k ? 'on' : ''}">${T.name.replace(/ \/ /g, '/')}</button>`).join('')}</span></label></div>
    <div class="sx-shs">${WK.map((w, k) => { const now = nx && w.sessions.some(s => s.date === nx.date);
      return `<button class="sx-sh${now ? ' now' : ''}" data-wk="${k}" style="--sh:${sxHue((SX.by[w.codes[0]] || {}).ch || SX_CHAPTERS[0].n)}"><span class="sx-shn"><small>Week</small>${w.n}</span><span class="sx-ht"><b>${sxPretty(w.sessions[0].date)} – ${sxPretty(w.sessions[w.sessions.length - 1].date)}${now ? ' · this week' : ''}</b><small>${w.codes.map(c => esc(short(c))).join(' · ')}</small></span><span class="sx-shp2">${NL.ic('print')}Print</span></button>`; }).join('')}</div>`;
  app.querySelectorAll('.sx-trk button').forEach(b => b.onclick = () => { sxSetTrack(b.dataset.k); sxSheets(); });
  app.querySelectorAll('.sx-sh').forEach(b => b.onclick = () => sxWeekPrint(WK[+b.dataset.wk]));
}

/* ---- the plan page: settings + every class with its book parts ---- */
function sxPlanPage() {
  const st = sxState(), plan = sxPlan(st), t = sxISO(new Date()), nx = sxNext(plan, st);
  const dn = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], WK = sxWeeks(plan);
  let wk = '';
  app.innerHTML = `<div class="top"><a class="ibtn" href="${SXB.r}" aria-label="Back">‹</a><h1>Plan to 1 March<small>${plan.sessions.length} classes · ${plan.units.length} ${SXB.part}s</small></h1><button class="ibtn" id="sxPrP" aria-label="Print the plan">${NL.ic('print')}</button></div>
    <div class="card sx-set">
      <label>Timetable<span class="sx-days sx-trk">${Object.entries(SX_TRACKS).map(([k, T]) => `<button data-k="${k}" class="${st.track === k ? 'on' : ''}">${T.name.replace(/ \/ /g, '/')}</button>`).join('')}</span></label>
      <label>Start from<select id="sxFrom">${SX.units.map(u => `<option value="${u.c}"${u.c === st.startAt ? ' selected' : ''}>${esc(u.kind === 'review' ? 'Ch ' + u.ch + ' review' : u.c + ' ' + u.t)}</option>`).join('')}</select></label>
      <label>Days off<input id="sxOff" value="${esc((st.off || []).join(', '))}" placeholder="2027-01-01, 2027-01-14"></label>
      <p class="sx-why">${plan.sessions.length} classes = every ${st.days.map(d => dn[d]).join(' / ')} from ${sxPretty(st.from)} (fixed first class) to the end of February${(st.off || []).length ? `, minus ${st.off.length} day${st.off.length > 1 ? 's' : ''} off` : ''}. Longer lessons get more time; tap a ${SXB.part} below to skip it.</p>
    </div>
    <div class="sx-sess">${plan.sessions.map((s, k) => {
      const wkKey = sxMon(s.date), W = WK.find(x => x.mon === wkKey);
      const head = wkKey !== wk ? (wk = wkKey, `<div class="sx-wk"><span>Week ${W.n} · ${sxPretty(wkKey)}</span><button class="sx-wkp" data-wk="${W.n - 1}">${NL.ic('print')}Worksheet</button></div>`) : '';
      return head + `<div class="sx-s${st.done[s.date] ? ' done' : ''}${nx && s.date === nx.date ? ' next' : ''}${s.date < t && !st.done[s.date] ? ' late' : ''}"><button class="sx-tick" data-date="${s.date}" aria-label="Mark done">${NL.ic('check')}</button>
        <span class="sx-dt"><b>${k + 1}</b>${sxPretty(s.date)}</span><span class="sx-its">${s.items.map(i => { const u = SX.by[i.c]; return `<a href="${SXB.r}/${i.c}" style="--sh:${sxHue(u.ch)}"><i>${u.kind === 'review' ? 'R' + u.ch : esc(u.c)}</i>${esc(u.kind === 'review' ? 'Review' : u.t)}${i.part ? ` <small>${i.part}</small>` : ''}</a>`; }).join('') || '<em>catch-up / test</em>'}</span></div>`;
    }).join('')}</div>
    <h3>Skip ${SXB.part}s</h3><div class="card sx-skip">${SX.units.slice(Math.max(0, SX.units.findIndex(u => u.c === st.startAt))).map(u => `<button data-c="${u.c}" class="${st.skip[u.c] ? 'off' : ''}">${u.kind === 'review' ? 'R' + u.ch : esc(u.c)}</button>`).join('')}</div>`;
  const re = fn => { const s2 = sxState(); fn(s2); sxSave(s2); sxPlanPage(); };
  app.querySelectorAll('.sx-trk button').forEach(b => b.onclick = () => { sxSetTrack(b.dataset.k); sxPlanPage(); });
  $('#sxFrom').onchange = e => re(s => { s.startAt = e.target.value; });
  $('#sxOff').onchange = e => re(s => { s.off = e.target.value.split(/[\s,]+/).filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x)); });
  app.querySelectorAll('.sx-tick').forEach(b => b.onclick = () => re(s => { const d = b.dataset.date; if (s.done[d]) delete s.done[d]; else s.done[d] = 1; }));
  app.querySelectorAll('.sx-skip button').forEach(b => b.onclick = () => re(s => { const c = b.dataset.c; if (s.skip[c]) delete s.skip[c]; else s.skip[c] = 1; }));
  app.querySelectorAll('.sx-wkp').forEach(b => b.onclick = () => sxWeekPrint(WK[+b.dataset.wk]));
  $('#sxPrP').onclick = () => sxPrint('sx-planprint', `${SXB.name} plan to 1 March`);
}

/* ---- visuals: one renderer per diagram type, all drawn from the lesson data ---- */
const sxArrow = '<svg class="sx-ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
function sxVis(v, blank) {
  if (!v) return '';
  const lab = (x, k, num) => blank ? `<span class="sx-blank">${num ? k + 1 : ''}</span>` : esc(x);
  const T = { flow: () => `<div class="sx-flow">${v.items.map((x, k) => `${k ? sxArrow : ''}<span class="sx-node"><i>${k + 1}</i>${lab(x, k)}</span>`).join('')}</div>`,
    cycle: () => { const n = v.items.length, R = 92, pts = v.items.map((_, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n; return [130 + R * Math.cos(a), 120 + R * Math.sin(a)]; });
      const arcs = pts.map((p, k) => { const q = pts[(k + 1) % n], a1 = Math.atan2(p[1] - 120, p[0] - 130) + .28, a2 = Math.atan2(q[1] - 120, q[0] - 130) - .28; const e = [130 + R * Math.cos(a2), 120 + R * Math.sin(a2)], s = [130 + R * Math.cos(a1), 120 + R * Math.sin(a1)]; return `<path d="M${s[0].toFixed(1)} ${s[1].toFixed(1)} A${R} ${R} 0 0 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}" marker-end="url(#sxM)"/>`; }).join('');
      return `<div class="sx-cyc"><svg viewBox="0 0 260 240" aria-hidden="true"><defs><marker id="sxM" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" class="sx-mk"/></marker></defs><g class="sx-arc">${arcs}</g>${pts.map((p, k) => `<circle cx="${p[0]}" cy="${p[1]}" r="17" class="sx-dot"/><text x="${p[0]}" y="${p[1] + 5}" class="sx-dn">${k + 1}</text>`).join('')}</svg><ol>${v.items.map((x, k) => `<li>${lab(x, k)}</li>`).join('')}</ol></div>`; },
    equation: () => `<div class="sx-eq"><span class="sx-eg">${v.in.map((x, k) => `${k ? '<b class="sx-op">+</b>' : ''}<span class="sx-chip in">${lab(x, k, 1)}</span>`).join('')}</span><span class="sx-yield"><small>${esc(v.over || '')}</small>${sxArrow}</span><span class="sx-eg">${v.out.map((x, k) => `${k ? '<b class="sx-op">+</b>' : ''}<span class="sx-chip out">${lab(x, v.in.length + k, 1)}</span>`).join('')}</span></div>`,
    tree: () => `<div class="sx-tree"><span class="sx-root">${esc(v.root)}</span><div class="sx-kids" style="--n:${v.kids.length}">${v.kids.map(([n, d, ex], k) => `<div class="sx-kid"><b>${lab(n, k, 1)}</b>${d ? `<small>${esc(d)}</small>` : ''}<span>${(ex || []).map(esc).join(' · ')}</span></div>`).join('')}</div></div>`,
    compare: () => `<div class="sx-cmp" style="--c:${v.cols.length}"><span></span>${v.cols.map((c, k) => `<b class="sx-ch2">${lab(c, k, 1)}</b>`).join('')}${v.rows.map(r => `<span class="sx-rk">${esc(r[0])}</span>${r.slice(1).map(x => `<span class="sx-cell">${esc(x)}</span>`).join('')}`).join('')}</div>`,
    cards: () => `<div class="sx-cards">${v.items.map(([a, b], k) => `<div class="sx-card"><b>${lab(a, k, 1)}</b><small>${esc(b)}</small></div>`).join('')}</div>`,
    formula: () => `<div class="sx-form">${v.items.map(([f, name, atoms]) => `<div class="sx-fm"><b>${esc(f)}</b><small>${esc(name)}</small><span class="sx-atoms">${atoms.map(([el, n]) => `<span class="sx-el el-${el}">${Array.from({ length: Math.min(n, 12) }, () => `<i>${el}</i>`).join('')}${n > 12 ? `<em>×${n}</em>` : ''}</span>`).join('')}</span></div>`).join('')}</div>`,
    bars: () => { const vals = v.items.map(i => v.log ? Math.log10(i[1] + 1) : i[1]), mx = Math.max(...vals);
      return `<div class="sx-bars">${v.items.map((it, k) => `<div class="sx-bar"><span>${esc(it[0])}</span><i style="--w:${Math.max(3, vals[k] / mx * 100).toFixed(1)}%"></i><b>${esc(it[2] || (it[1].toLocaleString() + ' ' + v.unit).trim())}</b></div>`).join('')}${v.log ? '<small class="sx-note">bars use a log scale: each step is many times bigger</small>' : ''}</div>`; },
    scale: () => `<div class="sx-scale">${v.items.map(([n, c, tp]) => `<div><i style="background:${c}"></i><b>${esc(n)}</b><small>${esc(tp)}</small></div>`).join('')}<span class="sx-sarr">${esc((v.ends || ['cooler'])[0])} ${sxArrow} ${esc((v.ends || [0, 'hotter'])[1])}</span></div>`,
    density: () => { const L = v.items.slice().sort((a, b) => a[1] - b[1]), col = ['#e9c46a', '#8ecae6', '#c97b2b'];
      return `<div class="sx-svgw"><svg viewBox="0 0 260 200"><path d="M80 20 v150 a10 10 0 0 0 10 10 h80 a10 10 0 0 0 10 -10 v-150" class="sx-glass"/>${L.map(([n, d], k) => `<rect x="82" y="${30 + k * 48}" width="96" height="48" fill="${col[k % 3]}" opacity=".85"/><text x="196" y="${58 + k * 48}" class="sx-tx">${esc(n)} · ${d}</text>`).join('')}<text x="20" y="40" class="sx-sm">less</text><text x="20" y="52" class="sx-sm">dense</text><text x="20" y="164" class="sx-sm">more</text><text x="20" y="176" class="sx-sm">dense</text><path d="M40 60 v90" class="sx-ln" marker-end="url(#sxM2)"/><defs><marker id="sxM2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" class="sx-mk"/></marker></defs></svg></div>`; },
    atom: () => { const e = Array.from({ length: v.e }, (_, k) => { const a = k * 2 * Math.PI / v.e - .6; return `<circle cx="${130 + 88 * Math.cos(a)}" cy="${110 + 88 * Math.sin(a)}" r="9" class="sx-e"/><text x="${130 + 88 * Math.cos(a)}" y="${114 + 88 * Math.sin(a)}" class="sx-q">−</text>`; }).join('');
      const nuc = Array.from({ length: v.p + v.n }, (_, k) => { const a = k * 2.4, r = 6 + 4 * Math.sqrt(k); const p = k % 2 === 0 && k / 2 < v.p; return `<circle cx="${130 + r * Math.cos(a)}" cy="${110 + r * Math.sin(a)}" r="8" class="${p ? 'sx-p' : 'sx-n'}"/>${p ? `<text x="${130 + r * Math.cos(a)}" y="${114 + r * Math.sin(a)}" class="sx-q">+</text>` : ''}`; }).join('');
      return `<div class="sx-svgw"><svg viewBox="0 0 330 220"><circle cx="130" cy="110" r="88" class="sx-orb"/><circle cx="130" cy="110" r="52" class="sx-orb" opacity=".4"/>${nuc}${e}
        <g class="sx-leg"><circle cx="250" cy="70" r="7" class="sx-p"/><text x="263" y="74">proton +</text><circle cx="250" cy="100" r="7" class="sx-n"/><text x="263" y="104">neutron</text><circle cx="250" cy="130" r="7" class="sx-e"/><text x="263" y="134">electron −</text></g></svg></div>`; },
    states: () => { const box = (x, name, pts) => `<rect x="${x}" y="30" width="90" height="90" rx="8" class="sx-box"/>${pts.map(([a, b]) => `<circle cx="${x + a}" cy="${30 + b}" r="6" class="sx-pt"/>`).join('')}<text x="${x + 45}" y="142" class="sx-tx c">${name}</text>`;
      const grid = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) grid.push([15 + c * 15, 15 + r * 15]);
      const liq = [[14, 62], [28, 70], [42, 64], [58, 72], [72, 66], [20, 78], [36, 80], [52, 82], [68, 80], [80, 78], [12, 48], [30, 52], [48, 50], [64, 54], [78, 50]];
      const gas = [[12, 14], [60, 20], [30, 48], [76, 60], [16, 80], [50, 76]];
      return `<div class="sx-svgw"><svg viewBox="0 0 330 190">${box(10, 'solid', grid)}${box(120, 'liquid', liq)}${box(230, 'gas', gas)}
        <text x="55" y="160" class="sx-sm c">fixed shape</text><text x="55" y="173" class="sx-sm c">fixed volume</text><text x="165" y="160" class="sx-sm c">flows, takes the</text><text x="165" y="173" class="sx-sm c">container's shape</text><text x="275" y="160" class="sx-sm c">spreads out,</text><text x="275" y="173" class="sx-sm c">fills any space</text>
        <text x="110" y="18" class="sx-sm c">melting →</text><text x="220" y="18" class="sx-sm c">evaporation →</text></svg></div>`; },
    charges: () => { const at = (x, name, e) => `<circle cx="${x}" cy="80" r="44" class="sx-orb"/><circle cx="${x}" cy="80" r="14" class="sx-p"/><text x="${x}" y="85" class="sx-q">3+</text>${Array.from({ length: e }, (_, k) => { const a = k * 2 * Math.PI / e; return `<circle cx="${x + 44 * Math.cos(a)}" cy="${80 + 44 * Math.sin(a)}" r="7" class="sx-e"/>`; }).join('')}<text x="${x}" y="150" class="sx-tx c">${name}</text><text x="${x}" y="166" class="sx-sm c">3+ and ${e}−</text>`;
      return `<div class="sx-svgw"><svg viewBox="0 0 330 180">${at(55, 'neutral', 3)}${at(165, 'negative', 5)}${at(275, 'positive', 1)}</svg></div>`; },
    circuit: () => { const bulb = (x, y) => `<circle cx="${x}" cy="${y}" r="10" class="sx-bulb"/><path d="M${x - 6} ${y - 6} l12 12 M${x + 6} ${y - 6} l-12 12" class="sx-ln"/>`, bat = (x, y) => `<path d="M${x - 4} ${y - 12} v24 M${x + 4} ${y - 7} v14" class="sx-ln thick"/>`;
      return `<div class="sx-svgw"><svg viewBox="0 0 340 170"><path d="M20 30 h120 v100 h-120 z" class="sx-wire"/>${bat(20, 80)}${bulb(60, 30)}${bulb(100, 30)}<text x="80" y="160" class="sx-tx c">series: one path</text>
        <path d="M200 30 h120 v100 h-120 z M260 30 v100" class="sx-wire"/>${bat(200, 80)}${bulb(260, 80)}${bulb(320, 80)}<text x="260" y="160" class="sx-tx c">parallel: two paths</text></svg></div>`; },
    heart: () => `<div class="sx-svgw"><svg viewBox="0 0 330 230"><path d="M165 40 C110 0 40 30 50 100 C60 160 130 200 165 220 C200 200 270 160 280 100 C290 30 220 0 165 40Z" class="sx-hrt"/><line x1="165" y1="45" x2="165" y2="210" class="sx-ln"/><line x1="70" y1="105" x2="262" y2="105" class="sx-ln dash"/>
      <text x="118" y="80" class="sx-tx c">right atrium</text><text x="212" y="80" class="sx-tx c">left atrium</text><text x="118" y="145" class="sx-tx c">right ventricle</text><text x="212" y="145" class="sx-tx c">left ventricle</text>
      <text x="118" y="170" class="sx-sm c">→ to the lungs</text><text x="212" y="170" class="sx-sm c">→ to the body</text><text x="165" y="20" class="sx-sm c">(as if facing you: your right is on the left)</text></svg></div>`,
    galaxies: () => { const sp = Array.from({ length: 90 }, (_, k) => { const arm = k % 2, t = k / 90 * 3.4, r = 6 + t * 18, a = t * 1.6 + arm * Math.PI; return `<circle cx="${60 + r * Math.cos(a)}" cy="${80 + r * Math.sin(a) * .8}" r="1.8" class="sx-st"/>`; }).join('');
      const el = Array.from({ length: 80 }, (_, k) => { const a = k * 2.399, r = Math.sqrt(k / 80) * 40; return `<circle cx="${170 + r * Math.cos(a) * 1.3}" cy="${80 + r * Math.sin(a) * .8}" r="1.8" class="sx-st"/>`; }).join('');
      const ir = Array.from({ length: 50 }, (_, k) => `<circle cx="${255 + ((k * 37) % 60)}" cy="${55 + ((k * 53) % 50)}" r="1.8" class="sx-st"/>`).join('');
      return `<div class="sx-svgw"><svg viewBox="0 0 330 160">${sp}${el}${ir}<text x="60" y="150" class="sx-tx c">spiral</text><text x="170" y="150" class="sx-tx c">elliptical</text><text x="285" y="150" class="sx-tx c">irregular</text></svg></div>`; },
    stars: () => { const S = [[30, 120], [70, 112], [102, 118], [130, 100], [140, 64], [196, 70], [192, 108]], P = [202, 12];
      return `<div class="sx-svgw"><svg viewBox="0 0 330 160"><path d="M${S.map(p => p.join(' ')).join(' L')} L130 100" class="sx-ln"/><path d="M196 70 L${P.join(' ')}" class="sx-ln dash"/>${S.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" class="sx-star"/>`).join('')}<circle cx="${P[0]}" cy="${P[1]}" r="6" class="sx-star big"/><text x="${P[0] + 12}" y="${P[1] + 4}" class="sx-tx">Polaris (north)</text><text x="90" y="150" class="sx-tx c">Big Dipper (part of the Great Bear)</text></svg></div>`; } };
  return `<figure class="sx-vis">${T[v.type] ? T[v.type]() : ''}<figcaption>${esc(v.title || '')}</figcaption></figure>`;
}
/* every label that a blanked visual hides, in the same order as its numbers */
function sxVisLabels(v) {
  if (!v) return [];
  if (['flow', 'cycle'].includes(v.type)) return v.items;
  if (v.type === 'equation') return [...v.in, ...v.out];
  if (v.type === 'tree') return v.kids.map(k => k[0]);
  if (v.type === 'compare') return v.cols;
  if (v.type === 'cards') return v.items.map(i => i[0]);
  return [];
}

const sxTabs = (u, k) => u.ex ? `<nav class="sx-tabs" aria-label="Lesson views"><a href="${SXB.r}/${u.c}"${k ? '' : ' class="on" aria-current="page"'}>Lesson</a><a href="${SXB.r}/${u.c}/explain"${k ? ' class="on" aria-current="page"' : ''}>Explain with pictures</a></nav>` : '';
const sxTalk = u => [['Warm up', u.talk], ['Think deeper', u.deep], ['Debate', u.debate]].filter(x => x[1] && x[1].length);

/* ---- explain tab: the lesson as a few drawn steps, each with simple words and a question to ask ---- */
function sxExplain(code) {
  const u = SX.by[code];
  app.innerHTML = `<div class="sx-wrap" style="--sh:${sxHue(u.ch)}"><div class="top"><a class="ibtn" href="${SXB.r}" aria-label="Back">‹</a><h1>${esc(u.c)} ${esc(u.t)}<small>${u.ex.length} pictures to explain it · book p. ${u.p}</small></h1></div>${sxTabs(u, 1)}
    <a class="btn sx-showb" href="${SXB.r}/${code}/pictures">${NL.ic('screens')} Show the pictures full screen</a>
    <div class="sx-exs">${u.ex.map((e, k) => `<section class="sx-ex"><div class="sx-exp">${e.s}</div><div class="sx-ext"><h3><i>${k + 1}</i>${esc(e.t)}</h3><p>${esc(e.x)}</p><p class="sx-ask"><b>Ask</b> ${esc(e.a)}</p></div></section>`).join('')}</div></div>`;
}
function sxPictures(code) {
  const u = SX.by[code], S = [`<span class="tq-sk">${esc(u.c)} · Big question</span><h1 class="sx-sh1">${esc(u.q)}</h1>`];
  u.ex.forEach((e, k) => S.push(`<span class="tq-sk">${k + 1} / ${u.ex.length} · ${esc(e.t)}</span><div class="sx-exshow">${e.s}</div><p class="sx-exq">${esc(e.a)}</p><button class="tq-rev">Explain</button><p class="sx-shp" hidden>${esc(e.x)}</p>`));
  S.push(`<span class="tq-sk">Remember</span><h1 class="sx-sh2">${esc(u.big)}</h1>`);
  sxStage(code + '/explain', u, S);
}

/* ---- a lesson page ---- */
function sxLesson(code) {
  const u = SX.by[code], st = sxState(), plan = sxPlan(st), ses = plan.sessions.find(s => s.items.some(i => i.c === code));
  const i = SX.units.indexOf(u), prev = SX.units[i - 1], next = SX.units[i + 1];
  const sec = (ic, t, body, cls = '') => body ? `<section class="sx-blk ${cls}"><h4>${NL.ic(ic)}${t}</h4>${body}</section>` : '';
  app.innerHTML = `<div class="sx-wrap" style="--sh:${sxHue(u.ch)}"><div class="top"><a class="ibtn" href="${SXB.r}" aria-label="Back">‹</a><h1>${esc(u.c)}<small>Book p. ${u.p}${ses ? ' · class on ' + sxPretty(ses.date) : ''}</small></h1></div>${sxTabs(u, 0)}
    <div class="sx-hero"><span class="sx-k">Chapter ${u.ch} · ${esc((SX_CHAPTERS.find(c => c.n === u.ch) || {}).t || '')}</span><h2>${esc(u.t)}</h2><p class="sx-q">${esc(u.q)}</p><p class="sx-big">${esc(u.big)}</p></div>
    <a class="btn sx-showb" href="${SXB.r}/${code}/show">${NL.ic('screens')} Show it to the class</a>
    ${sxVis(u.vis)}${u.formula ? `<div class="sx-formula">${esc(u.formula)}</div>` : ''}
    ${sec('book', 'Key words', `<div class="sx-kw">${u.kw.map(([w, d]) => `<div><b>${esc(w)}</b><span>${esc(d)}</span></div>`).join('')}</div>`)}
    ${sec('bulb', 'Explain the hard part', (u.hard || []).map(([h, x]) => `<div class="sx-hard"><b>${esc(h)}</b><p>${esc(x)}</p></div>`).join(''))}
    ${sec('chat', 'Talk about it', sxTalk(u).map(([h, q]) => `${u.deep ? `<b class="sx-tkh">${h}</b>` : ''}<ol class="sx-talk">${q.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`).join(''))}
    ${sec('help', 'Checkpoint · tap for the answer', `<div class="sx-chk">${(u.check || []).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`)}
    ${u.dyk ? sec('star', 'Did you know?', `<p>${esc(u.dyk)}</p>`) : ''}
    <div class="sx-nav">${prev ? `<a href="${SXB.r}/${prev.c}">‹ ${esc(prev.kind === 'review' ? 'Review ' + prev.ch : prev.c + ' ' + prev.t)}</a>` : '<span></span>'}${next ? `<a href="${SXB.r}/${next.c}">${esc(next.kind === 'review' ? 'Review ' + next.ch : next.c + ' ' + next.t)} ›</a>` : '<span></span>'}</div></div>`;
}

/* ---- a chapter review: ideas to remember + a mixed quiz from its lessons ---- */
function sxReview(code) {
  const u = SX.by[code], ls = SX.units.filter(x => x.ch === u.ch && x.kind === 'lesson'), ch = SX_CHAPTERS.find(c => c.n === u.ch);
  app.innerHTML = `<div class="sx-wrap" style="--sh:${sxHue(u.ch)}"><div class="top"><a class="ibtn" href="${SXB.r}" aria-label="Back">‹</a><h1>Chapter ${u.ch} review<small>${esc(ch.t)} · book p. ${u.p}</small></h1><button class="ibtn" id="sxWs" aria-label="Print the chapter test">${NL.ic('print')}</button></div>
    <a class="btn sx-showb" href="${SXB.r}/${code}/show">${NL.ic('screens')} Review it with the class</a>
    <section class="sx-blk"><h4>${NL.ic('check')}Ideas to remember</h4><ul class="sx-ideas">${u.ideas.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>
    <section class="sx-blk"><h4>${NL.ic('layers')}The chapter in pictures</h4><div class="sx-minis">${ls.map(l => `<a href="${SXB.r}/${l.c}" class="sx-mini"><span>${esc(l.c)} ${esc(l.t)}</span>${sxVis(l.vis)}</a>`).join('')}</div></section>
    <section class="sx-blk"><h4>${NL.ic('help')}Quick quiz · tap for the answer</h4><div class="sx-chk">${ls.map(l => (l.check || [])[0]).filter(Boolean).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>
    <a class="btn" id="sxWs2">${NL.ic('print')} Print the chapter test (with answer key)</a></div>`;
  const pr = () => sxWorksheet(ls.map(l => l.c), `Chapter ${u.ch}: ${ch.t}`, true);
  $('#sxWs').onclick = pr; $('#sxWs2').onclick = pr;
}

/* ---- show it to the class: full-screen, no answers until tapped ---- */
function sxShow(code) {
  const u = SX.by[code], S = [];
  if (u.kind === 'review') {
    const ls = SX.units.filter(x => x.ch === u.ch && x.kind === 'lesson');
    S.push(`<span class="tq-sk">Chapter ${u.ch} review</span><h1 class="sx-sh1">${esc((SX_CHAPTERS.find(c => c.n === u.ch) || {}).t || '')}</h1>`);
    u.ideas.forEach((x, k) => S.push(`<span class="tq-sk">Remember · ${k + 1} / ${u.ideas.length}</span><h1 class="sx-sh2">${esc(x)}</h1>`));
    ls.forEach(l => S.push(`<span class="tq-sk">${esc(l.c)} · What does this picture show?</span><div class="sx-showvis">${sxVis(l.vis)}</div>`));
    ls.forEach(l => (l.check || []).slice(0, 1).forEach(([q, a]) => S.push(`<span class="tq-sk">Quiz · ${esc(l.c)}</span><h1 class="sx-sh2">${esc(q)}</h1><button class="tq-rev">Show the answer</button><p class="tq-big tq-good" hidden>${esc(a)}</p>`)));
    return sxStage(code, u, S);
  }
  S.push(`<span class="tq-sk">${esc(u.c)} · Big question</span><h1 class="sx-sh1">${esc(u.q)}</h1>`);
  S.push(`<span class="tq-sk">${esc(u.vis.title)}</span><div class="sx-showvis">${sxVis(u.vis)}</div>${u.formula ? `<div class="sx-formula">${esc(u.formula)}</div>` : ''}`);
  u.kw.forEach(([w, d]) => S.push(`<span class="tq-sk">Key word</span><h1 class="sx-sh1">${esc(w)}</h1><button class="tq-rev">Show the meaning</button><p class="tq-big tq-good" hidden>${esc(d)}</p>`));
  (u.hard || []).forEach(([h, x]) => S.push(`<span class="tq-sk">Think</span><h1 class="sx-sh2">${esc(h)}</h1><button class="tq-rev">Explain</button><p class="sx-shp" hidden>${esc(x)}</p>`));
  sxTalk(u).forEach(([h, q]) => q.forEach((x, k) => S.push(`<span class="tq-sk">${u.deep ? h : 'Talk to your partner'} · ${k + 1}</span><h1 class="sx-sh2">${esc(x)}</h1>`)));
  (u.check || []).forEach(([q, a]) => S.push(`<span class="tq-sk">Checkpoint</span><h1 class="sx-sh2">${esc(q)}</h1><button class="tq-rev">Show the answer</button><p class="tq-big tq-good" hidden>${esc(a)}</p>`));
  (u.tf || []).forEach(([s, ok]) => S.push(`<span class="tq-sk">True or false?</span><h1 class="sx-sh2">${esc(s)}</h1><button class="tq-rev">Show the answer</button><p class="tq-big ${ok ? 'tq-good' : 'sx-bad'}" hidden>${ok ? 'True' : 'False'}</p>`));
  S.push(`<span class="tq-sk">Remember</span><h1 class="sx-sh2">${esc(u.big)}</h1>`);
  sxStage(code, u, S);
}
function sxStage(code, u, S) {
  let i = 0;
  document.documentElement.classList.add('tq-full');
  app.innerHTML = `<div class="tq-stage sx-stage" style="--tqz:${tqZoom()};--uh:${sxHue(u.ch)}"><div class="tq-bar"><button class="tq-hp tq-zb" aria-label="Text size">Aa</button><a class="tq-x" href="${SXB.r}/${code}" aria-label="Close">×</a><div class="tq-dots">${S.map((_, k) => `<i data-k="${k}" role="button" tabindex="-1" aria-label="Slide ${k + 1} of ${S.length}"></i>`).join('')}</div></div>
    <div class="tq-slide" id="tqSl" role="region" aria-live="polite" aria-label="Slide"></div><div class="tq-ctl"><button class="tq-b" id="tqP" aria-label="Back">‹</button><button class="tq-b tq-n" id="tqN" aria-label="Next">›</button></div></div>`;
  const show = () => { $('#tqSl').innerHTML = `<div class="tq-s">${S[i]}</div>`; app.querySelectorAll('.tq-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
    app.querySelectorAll('.tq-rev').forEach(b => b.onclick = () => { b.hidden = true; b.nextElementSibling.hidden = false; b.nextElementSibling.tabIndex = -1; b.nextElementSibling.focus({ preventScroll: true }); }); };
  const go = d => { const r = app.querySelector('.tq-rev:not([hidden])'); if (d > 0 && r) { r.click(); return; } i = Math.max(0, Math.min(S.length - 1, i + d)); show(); };
  app.querySelector('.tq-zb').onclick = () => { const z = tqZoom(1); app.querySelector('.tq-stage').style.setProperty('--tqz', z); };
  $('#tqP').onclick = () => go(-1); $('#tqN').onclick = () => go(1);
  app.querySelectorAll('.tq-dots i').forEach(d => d.onclick = () => { i = +d.dataset.k; show(); });
  const sl = $('#tqSl'); let x0 = null, y0 = 0;
  sl.addEventListener('pointerdown', ev => { x0 = ev.clientX; y0 = ev.clientY; });
  sl.addEventListener('pointerup', ev => { if (x0 == null || ev.target.closest('button,a,summary')) { x0 = null; return; } const dx = ev.clientX - x0, dy = ev.clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1); });
  const key = ev => { if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') { ev.preventDefault(); go(1); } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') go(-1);
    else if (ev.key === 'Home') { i = 0; show(); } else if (ev.key === 'End') { i = S.length - 1; show(); } else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); location.hash = `${SXB.r}/${code}`; } };
  addEventListener('keydown', key, true);
  const prevC = pageCleanup; pageCleanup = () => { removeEventListener('keydown', key, true); document.documentElement.classList.remove('tq-full'); prevC && prevC(); };
  show();
}

/* ---- weekly worksheets: one per week of classes (3 lessons), built from a summary of what the week taught ---- */
const sxMon = iso => { const w = new Date(iso + 'T12:00'); w.setDate(w.getDate() - ((w.getDay() + 6) % 7)); return sxISO(w); };
function sxWeeks(plan) {
  const W = []; plan.sessions.forEach((s, k) => { const m = sxMon(s.date); let w = W[W.length - 1]; if (!w || w.mon !== m) W.push(w = { mon: m, n: W.length + 1, sessions: [], first: k }); w.sessions.push(s); });
  W.forEach(w => { const seen = new Set(); w.codes = w.sessions.flatMap(s => s.items.map(i => i.c)).filter(c => !seen.has(c) && seen.add(c)); });
  return W;
}
const sxWeekOf = (plan, code) => sxWeeks(plan).find(w => w.codes.includes(code));
const sxLetters = 'abcdefghijklmnop';
function sxWeekSheet(w, lvl = 0, wr = 1) {
  /* lessons of the week; a week of only reviews uses the reviewed chapter's lessons */
  let ls = w.codes.map(c => SX.by[c]).filter(u => u && u.kind === 'lesson');
  if (!ls.length) ls = w.codes.map(c => SX.by[c]).filter(Boolean).flatMap(r => SX.units.filter(x => x.ch === r.ch && x.kind === 'lesson'));
  ls = ls.slice(0, 9);
  const seed = SXB.id + w.mon, rr = (get, max) => { const out = []; for (let k = 0; out.length < max && k < 6; k++) ls.forEach(l => { const a = get(l) || []; if (a[k] != null && out.length < max) out.push(a[k]); }); return out; };
  /* 1. the week in short: each lesson's big idea, with one key word taken out */
  const sum = ls.map(l => { const k = (l.kw || []).find(k => new RegExp(`\\b${k[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(l.big));
    if (!k) { const f = (l.fill || [])[0]; if (f && f.includes('|') && f.includes('___')) { const [q, a] = f.split('|'), at = q.indexOf('___'); return { txt: q.slice(0, at) + a + q.slice(at + 3), gap: a, at }; } return { txt: l.big, gap: null }; } const m = new RegExp(`\\b${k[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').exec(l.big); return { txt: l.big, gap: m[0], at: m.index }; });
  /* short weeks (few units): add each unit's gap sentences so the summary has enough to fill */
  if (ls.length <= 4) { const used = new Set(sum.filter(x => x.gap).map(x => x.gap.toLowerCase())); const extra = [];
    ls.forEach((l, k) => (l.fill || []).forEach(f => { if (!f.includes('|') || !f.includes('___')) return; const [q, a] = f.split('|'); if (used.has(a.toLowerCase()) || sum[k].txt.includes(q.slice(0, 20))) return; used.add(a.toLowerCase()); const at = q.indexOf('___'); extra.push([k, { txt: q.slice(0, at) + a + q.slice(at + 3), gap: a, at }]); }));
    for (let k = ls.length - 1; k >= 0; k--) sum.splice(k + 1, 0, ...extra.filter(e => e[0] === k).map(e => e[1])); }
  const gaps = sum.filter(x => x.gap), bank = sxShuffle(gaps.map(x => x.gap.toLowerCase()), seed + 'b');
  const kwUsed = new Set(gaps.map(x => x.gap.toLowerCase()));
  const L = [[7, 5, 3, 1, 1], [6, 5, 3, 1, 0], [6, 4, 2, 1, 0], [5, 4, 2, 0, 0], [4, 3, 2, 0, 0], [3, 3, 1, 0, 0]][Math.min(lvl, 5)], used = k => [...kwUsed].some(g => g.startsWith(k[0].toLowerCase().slice(0, 5)) || k[0].toLowerCase().startsWith(g.slice(0, 5))), kw = rr(l => (l.kw || []).filter(k => !used(k)), L[0]), defs = sxShuffle(kw.map((k, i) => [k[1], i]), seed);
  const tfAll = rr(l => l.tf, 30), tT = tfAll.filter(t => t[1]), tF = tfAll.filter(t => !t[1]), tf = sxShuffle(Array.from({ length: Math.min(L[1], tfAll.length) }, (_, i) => (i % 2 ? tF : tT).shift() || (i % 2 ? tT : tF).shift()), seed + 't'), qs = rr(l => l.check, L[2]);
  const vl = L[3] && ls.find(l => { const n = sxVisLabels(l.vis).length; return l.vis.type !== 'compare' && n >= 3 && n <= 7; }), labels = vl ? sxVisLabels(vl.vis) : [];
  const talk = wr && (ls.find(l => (l.talk || []).length) || {}).talk;
  let n = 0, g = 0; const H = t => `<h3>${++n} · ${t}</h3>`;
  const title = `Week ${w.n} · ${ls.length === 1 ? ls[0].c : ls[0].c + '–' + ls[ls.length - 1].c}`, dates = `${sxPretty(w.sessions[0].date)} – ${sxPretty(w.sessions[w.sessions.length - 1].date)}`;
  const sheet = `<div class="sx-ws"><header><div><span>${esc(SXB.name)} · Weekly worksheet · ${esc(dates)}</span><h1>${esc(title)}</h1></div><p>Name ______________________<br>Class ________ Date __________</p></header>
    ${H('The week in short: fill the gaps with the words in the box')}<div class="sx-wbank">${bank.map(esc).join(' · ')}</div>
    <div class="sx-sum">${sum.map(x => x.gap ? `${esc(x.txt.slice(0, x.at))}<span class="sx-gap sx-gn"><i>${++g}</i></span>${esc(x.txt.slice(x.at + x.gap.length))}` : esc(x.txt)).join(' ')}</div>
    ${labels.length ? `${H(`Label the picture: ${esc(vl.t)}`)}<div class="sx-wbank">${sxShuffle(labels, seed + 'v').map(esc).join(' · ')}</div>${sxVis(vl.vis, true)}` : ''}
    ${kw.length ? `${H('Match each word to its meaning')}<div class="sx-match"><ol>${kw.map(k => `<li>${esc(k[0])} <span class="sx-box"></span></li>`).join('')}</ol><ol type="a">${defs.map(d => `<li>${esc(d[0])}</li>`).join('')}</ol></div>` : ''}
    ${tf.length ? `${H('True or false? Circle T or F')}<ol>${tf.map(t => `<li>${esc(t[0])} <span class="sx-tf">T &nbsp; F</span></li>`).join('')}</ol>` : ''}
    ${qs.length ? `${H('Answer the questions')}<ol class="sx-lines">${qs.map(q => `<li>${esc(q[0])}<span class="sx-wl"></span></li>`).join('')}</ol>` : ''}
    ${talk ? `${H('Think and write')}<p>${esc(talk[0])}</p><span class="sx-wl"></span><span class="sx-wl"></span>` : ''}</div>`;
  const key = [];
  if (gaps.length) key.push(`<b>The week in short:</b> ${gaps.map((x, i) => `${i + 1} ${esc(x.gap.toLowerCase())}`).join(' · ')}`);
  if (labels.length) key.push(`<b>Label:</b> ${labels.map((x, k) => `${k + 1} ${esc(x)}`).join(' · ')}`);
  if (kw.length) key.push(`<b>Match:</b> ${kw.map((k, i) => `${i + 1}${sxLetters[defs.findIndex(d => d[1] === i)]}`).join(' · ')}`);
  if (tf.length) key.push(`<b>True/false:</b> ${tf.map((t, i) => `${i + 1} ${t[1] ? 'T' : 'F'}`).join(' · ')}`);
  if (qs.length) key.push(`<b>Questions:</b> ${qs.map((q, i) => `${i + 1} ${esc(q[1])}`).join(' · ')}`);
  key.push(`<b>Lessons this week:</b> ${ls.map(l => `${esc(l.c)} ${esc(l.t)}`).join(' · ')}`);
  return { title, html: sheet + `<div class="sx-ws sx-key"><h1>Answer key · ${esc(title)}</h1>${key.map(k => `<p>${k}</p>`).join('')}</div>` };
}
/* build at the fullest level that fits one A4 page: measure the sheet off screen, then drop items until it fits. Safari prints about 7% larger than Chrome, so the budget is below A4's 279 mm */
const SX_PAGE_MM = 250, SX_PAGE_CSS = '<style>@page{size:A4;margin:9mm 8mm}</style>';   // the page margin lives inside the sheet, so it goes away with it
function sxWeekPrint(w) {
  const el = document.createElement('div'); el.id = 'sxPrintEl'; el.className = 'sx-print sx-measure';
  el.style.setProperty('--sh', sxHue((SX.by[w.codes[0]] || {}).ch || SX_CHAPTERS[0].n)); document.body.appendChild(el);
  const mm = el.getBoundingClientRect().width / 184; let r;
  for (let k = 0; k < 12; k++) { r = sxWeekSheet(w, k >> 1, k % 2 ? 0 : 1); el.innerHTML = r.html; if (el.querySelector('.sx-ws').offsetHeight / mm <= SX_PAGE_MM) break; }
  el.classList.remove('sx-measure'); el.remove(); el.insertAdjacentHTML('afterbegin', SX_PAGE_CSS);
  sxPrint(null, `Worksheet – ${SXB.name} ${r.title}`, el);
}

/* ---- worksheets: one or more lessons; answer key on its own page ---- */
function sxShuffle(a, seed) { let h = 2166136261; for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const r = () => (h = (Math.imul(h, 1103515245) + 12345) >>> 0) / 4294967296, o = a.slice(); for (let k = o.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [o[k], o[j]] = [o[j], o[k]]; } return o; }
function sxWorksheet(codes, title, chapter) {
  const ls = codes.map(c => SX.by[c]), key = [];
  const kw = ls.flatMap(l => l.kw).slice(0, chapter ? 8 : 6), defs = sxShuffle(kw.map((k, i) => [k[1], i]), title);
  const fills = ls.flatMap(l => l.fill || []).slice(0, chapter ? 8 : 4).map(f => f.split('|')), bank = sxShuffle(fills.map(f => f[1]), title + 'b');
  const tf = ls.flatMap(l => l.tf || []).slice(0, chapter ? 8 : 4), qs = ls.flatMap(l => (l.check || []).slice(0, chapter ? 1 : 3));
  const v = !chapter && ls[0].vis, labels = sxVisLabels(v), talk = !chapter && (ls[0].talk || [])[0];
  let n = 0; const H = t => `<h3>${++n} · ${t}</h3>`;
  const sheet = `<div class="sx-ws"><header><div><span>${esc(SXB.name)} · ${esc(chapter ? 'Chapter test' : 'Worksheet')}</span><h1>${esc(title)}</h1></div><p>Name ______________________<br>Class ________ Date __________</p></header>
    ${labels.length ? `${H('Label the picture: use the words in the box')}<div class="sx-wbank">${sxShuffle(labels, title + 'v').map(esc).join(' · ')}</div>${sxVis(v, true)}` : ''}
    ${kw.length ? `${H('Match each word to its meaning')}<div class="sx-match"><ol>${kw.map(k => `<li>${esc(k[0])} <span class="sx-box"></span></li>`).join('')}</ol><ol type="a">${defs.map(d => `<li>${esc(d[0])}</li>`).join('')}</ol></div>` : ''}
    ${fills.length ? `${H('Complete the sentences')}<div class="sx-wbank">${bank.map(esc).join(' · ')}</div><ol>${fills.map(f => `<li>${esc(f[0]).replace('___', '<span class="sx-gap"></span>')}</li>`).join('')}</ol>` : ''}
    ${tf.length ? `${H('True or false? Circle T or F')}<ol>${tf.map(t => `<li>${esc(t[0])} <span class="sx-tf">T &nbsp; F</span></li>`).join('')}</ol>` : ''}
    ${qs.length ? `${H('Answer the questions')}<ol class="sx-lines">${qs.map(q => `<li>${esc(q[0])}<span class="sx-wl"></span><span class="sx-wl"></span></li>`).join('')}</ol>` : ''}
    ${talk ? `${H('Think and write')}<p>${esc(talk)}</p><span class="sx-wl"></span><span class="sx-wl"></span>` : ''}</div>`;
  if (labels.length) key.push(`<b>Label:</b> ${labels.map((x, k) => `${k + 1} ${esc(x)}`).join(' · ')}`);
  if (kw.length) key.push(`<b>Match:</b> ${kw.map((k, i) => `${i + 1}${sxLetters[defs.findIndex(d => d[1] === i)]}`).join(' · ')}`);
  if (fills.length) key.push(`<b>Complete:</b> ${fills.map((f, i) => `${i + 1} ${esc(f[1])}`).join(' · ')}`);
  if (tf.length) key.push(`<b>True/false:</b> ${tf.map((t, i) => `${i + 1} ${t[1] ? 'T' : 'F'}`).join(' · ')}`);
  if (qs.length) key.push(`<b>Questions:</b> ${qs.map((q, i) => `${i + 1} ${esc(q[1])}`).join(' · ')}`);
  const el = document.createElement('div'); el.id = 'sxPrintEl'; el.className = 'sx-print'; el.style.setProperty('--sh', sxHue(ls[0].ch));
  el.innerHTML = SX_PAGE_CSS + sheet + `<div class="sx-ws sx-key"><h1>Answer key · ${esc(title)}</h1>${key.map(k => `<p>${k}</p>`).join('')}</div>`;
  sxPrint(null, chapter ? `Chapter test – ${title}` : `Worksheet – ${title}`, el);
}
/* print helper shared with Test Studio. iPhone/iPad Safari returns from window.print() at once, so cleaning up on a timer
   removed the sheet before it was captured (blank or app-page prints). Now: print straight from the tap, and clean up
   only after printing (afterprint), or when the teacher next taps or leaves the page. */
function nlPrint(cls, title, el) {
  const h = document.documentElement; nlPrint.done && nlPrint.done();
  if (el) document.body.appendChild(el); h.classList.add(cls); document.title = title;
  let armed = false;
  const done = () => { h.classList.remove(cls); el && el.remove(); document.title = 'Next Level'; removeEventListener('afterprint', done); removeEventListener('hashchange', done); removeEventListener('pointerdown', tap, true); nlPrint.done = null; };
  const tap = () => { if (armed) done(); };
  nlPrint.done = done; addEventListener('afterprint', done); addEventListener('hashchange', done);
  setTimeout(() => { armed = true; addEventListener('pointerdown', tap, true); }, 800);
  window.print();
}
function sxPrint(cls, title, el) { nlPrint(el ? 'sx-pon' : 'sx-pplan', title, el); }

(function () {
  const css = `
.sx-home{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;margin:10px 0;background:var(--card);color:inherit;text-decoration:none;position:relative;overflow:hidden}
.sx-hic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;flex:none;background:linear-gradient(140deg,var(--g1,hsl(222 65% 55%)),var(--g2,hsl(268 55% 50%)));color:#fff}
.sx-hic svg{width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sx-ht{flex:1;min-width:0;display:flex;flex-direction:column}.sx-ht b{font-size:15px}.sx-ht small{font-size:12.5px;opacity:.65}
.sx-hbar{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--line)}.sx-hbar i{display:block;height:100%;background:hsl(222 65% 55%)}
.sx-go{opacity:.4;font-size:20px}
.sx-next{display:flex;flex-direction:column;gap:4px;padding:18px;border-radius:20px;margin-bottom:10px;text-decoration:none;color:#fff;background:linear-gradient(150deg,hsl(var(--sh) 55% 44%),hsl(var(--sh) 50% 32%))}
.sx-k{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.8}.sx-next b{font-size:26px}.sx-nt{font-size:14px;opacity:.9}
.sx-plan{display:block;background:var(--card);border-radius:16px;padding:14px 16px;margin-bottom:6px;color:inherit;text-decoration:none}
.sx-pr b{font-size:24px}.sx-pr span{opacity:.6;font-size:13px}.sx-pr2{font-size:12.5px;opacity:.6;margin-top:6px}
.sx-pbar{display:flex;gap:2px;margin-top:8px}.sx-pbar i{flex:1;height:10px;border-radius:3px;background:var(--line)}.sx-pbar i.d{background:var(--green)}.sx-pbar i.m{background:color-mix(in srgb,var(--amber) 60%,var(--line))}.sx-pbar i.n{background:var(--accent)}
.sx-sec{color:hsl(var(--sh) 50% 42%)}
.sx-ch{padding:12px 14px;margin-bottom:10px;border-left:4px solid hsl(var(--sh) 50% 50%)}
.sx-cht{display:flex;align-items:baseline;gap:8px;margin-bottom:8px}.sx-cht span{font-size:11px;font-weight:800;letter-spacing:.06em;color:hsl(var(--sh) 50% 42%)}.sx-cht b{font-size:15.5px}
.sx-ls{display:flex;flex-wrap:wrap;gap:6px}
.sx-ls a{display:inline-flex;align-items:center;gap:6px;padding:6px 10px 6px 6px;border-radius:999px;background:var(--card2);color:inherit;text-decoration:none;font-size:13px}
.sx-ls a span{font-size:11px;font-weight:800;padding:2px 6px;border-radius:999px;background:hsl(var(--sh) 60% 50% / .15);color:hsl(var(--sh) 50% 40%)}
.sx-ls a.review{font-weight:700}.sx-ls a.skip{opacity:.4;text-decoration:line-through}
.sx-set label{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0;font-weight:600;font-size:14px}
.sx-set select,.sx-set input{max-width:58%;font:inherit;font-weight:500;padding:6px 8px;border-radius:9px;border:1px solid var(--line);background:var(--card2);color:inherit}
.sx-days{display:flex;gap:4px}.sx-trk button{width:auto!important;padding:0 10px}.sx-days button{width:34px;height:30px;border-radius:8px;border:1px solid var(--line);background:none;color:inherit;font:inherit;font-size:12px;font-weight:700;cursor:pointer}.sx-days button.on{background:var(--accent);border-color:var(--accent);color:#fff}
.sx-why{font-size:12.5px;opacity:.65;margin:8px 0 0;line-height:1.4}
.sx-wk{display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;margin:14px 4px 6px}.sx-wk>span{opacity:.5}
.sx-wkp{display:flex;align-items:center;gap:5px;border:0;border-radius:999px;padding:5px 10px;background:var(--card);color:var(--accent);font:inherit;font-size:11.5px;font-weight:800;letter-spacing:0;text-transform:none;cursor:pointer}
.sx-wkp svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sx-shl{display:flex;align-items:center;gap:12px;margin-bottom:10px}.sx-shs{display:flex;flex-direction:column;gap:8px}
.sx-sh{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;border-radius:16px;padding:10px 14px 10px 10px;background:var(--card);color:inherit;font:inherit;cursor:pointer}.sx-sh.now{outline:2px solid var(--accent)}
.sx-shn{flex:none;width:50px;height:50px;border-radius:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:20px;font-weight:800;line-height:1.05;color:#fff;background:hsl(var(--sh) 50% 40%)}.sx-shn small{font-size:10px;font-weight:700}
.sx-sh .sx-ht small{line-height:1.35;margin-top:2px}.sx-shp2{flex:none;display:flex;align-items:center;gap:5px;font-size:13px;font-weight:700;color:var(--accent)}.sx-shp2 svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sx-tabs{display:flex;gap:4px;padding:4px;border-radius:14px;background:var(--card);margin-bottom:12px}.sx-tabs a{flex:1;text-align:center;padding:10px 8px;border-radius:11px;color:inherit;text-decoration:none;font-weight:700;font-size:14.5px}.sx-tabs a.on{background:hsl(var(--sh) 50% 36%);color:#fff}
.sx-tkh{display:block;font-size:13.5px;margin:14px 0 6px;color:hsl(var(--sh) 50% 40%)}.sx-tkh:first-of-type{margin-top:0}
:root[data-theme=dark] .sx-tkh{color:hsl(var(--sh) 65% 70%)}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .sx-tkh{color:hsl(var(--sh) 65% 70%)}}
.sx-exs{display:grid;gap:14px}.sx-ex{background:var(--card);border-radius:18px;overflow:hidden}.sx-exp svg,.sx-exshow svg{display:block;width:100%;height:auto}
.sx-ext{padding:14px 16px 16px}.sx-ext h3{text-transform:none;letter-spacing:0;color:inherit;display:flex;align-items:center;gap:9px;margin:0 0 6px;font-size:18px;line-height:1.2}.sx-ext h3 i{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:13px;color:#fff;background:hsl(var(--sh) 50% 38%)}
.sx-ext p{margin:0;font-size:15.5px;line-height:1.5}.sx-ext .sx-ask{margin-top:10px;padding:9px 12px;border-radius:11px;background:var(--card2)}.sx-ask b{margin-right:4px;color:var(--accent)}
.sx-exshow{width:min(100%,calc((100vh - 470px)*16/9),1000px);min-width:min(100%,300px);margin:0 auto}.sx-exshow svg{border-radius:18px}.sx-exq{font-size:clamp(18px,2.6vw,30px);font-weight:700;line-height:1.3;margin:0}
@media (min-width:900px){.sx-ex{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:center}.sx-ext{padding:20px 24px}}
.sx-sum{line-height:1.9;font-size:inherit}.sx-gn{position:relative;display:inline-block;min-width:92px;border-bottom:1.5px solid #555;margin:0 2px}.sx-gn i{position:absolute;left:0;top:-15px;font-size:8pt;font-style:normal;opacity:.6}
.sx-s{display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:12px;background:var(--card);margin-bottom:5px}
.sx-s.next{outline:2px solid var(--accent)}.sx-s.done{opacity:.55}.sx-s.late .sx-dt{color:var(--amber)}
.sx-tick{flex:none;width:28px;height:28px;border-radius:50%;border:1.5px solid var(--line);background:none;color:transparent;display:grid;place-items:center;cursor:pointer;margin-top:1px}
.sx-tick svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.sx-s.done .sx-tick{background:var(--green);border-color:var(--green);color:#fff}
.sx-dt{flex:none;width:104px;font-size:12.5px;opacity:.8;padding-top:5px}.sx-dt b{display:inline-block;min-width:22px;opacity:.5}
.sx-its{flex:1;display:flex;flex-wrap:wrap;gap:5px}.sx-its em{font-size:13px;opacity:.5;padding-top:5px}
.sx-its a{display:inline-flex;align-items:center;gap:5px;padding:4px 9px 4px 4px;border-radius:999px;background:var(--card2);color:inherit;text-decoration:none;font-size:12.5px}
.sx-its a i{font-style:normal;font-size:10.5px;font-weight:800;padding:2px 6px;border-radius:999px;background:hsl(var(--sh) 60% 50% / .15);color:hsl(var(--sh) 50% 40%)}.sx-its small{opacity:.55}
.sx-skip{display:flex;flex-wrap:wrap;gap:5px;padding:12px}.sx-skip button{font:inherit;font-size:12px;font-weight:700;padding:5px 8px;border-radius:8px;border:1px solid var(--line);background:var(--card2);color:inherit;cursor:pointer}.sx-skip button.off{opacity:.35;text-decoration:line-through}
.sx-hero{padding:20px;border-radius:20px;margin-bottom:12px;color:#fff;background:linear-gradient(150deg,hsl(var(--sh) 55% 42%),hsl(var(--sh) 50% 30%))}
.sx-hero h2{font-size:27px;line-height:1.1;margin:6px 0 8px}.sx-hero .sx-q{margin:0 0 10px;font-size:15px;font-style:italic;opacity:.85}.sx-hero .sx-big{margin:0;font-size:16px;line-height:1.45;font-weight:600}
.sx-showb{margin-bottom:12px}
.sx-vis{margin:0 0 12px;padding:16px;border-radius:16px;background:var(--card)}.sx-vis figcaption{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.55;margin-top:10px;text-align:center}
.sx-ar{width:22px;height:22px;flex:none;stroke:hsl(var(--sh) 45% 55%);fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.sx-flow{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px}
.sx-node{display:flex;align-items:center;gap:7px;padding:9px 12px;border-radius:12px;background:hsl(var(--sh) 60% 50% / .12);font-weight:600;font-size:14px;line-height:1.25;max-width:240px}
.sx-node i{font-style:normal;flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:800;color:#fff;background:hsl(var(--sh) 50% 45%)}
.sx-cyc{display:grid;grid-template-columns:minmax(0,220px) 1fr;gap:14px;align-items:center}.sx-cyc svg{width:100%;height:auto}
.sx-cyc ol{margin:0;padding-left:22px;display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:14.5px}
.sx-arc path{fill:none;stroke:hsl(var(--sh) 45% 55%);stroke-width:2.5}.sx-mk{fill:hsl(var(--sh) 45% 55%)}
.sx-dot{fill:hsl(var(--sh) 50% 45%)}.sx-dn{fill:#fff;font:800 14px system-ui;text-anchor:middle}
.sx-eq{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px}
.sx-chip{padding:9px 13px;border-radius:12px;font-weight:700;font-size:15px}.sx-chip.in{background:hsl(var(--sh) 60% 50% / .12)}.sx-chip.out{background:color-mix(in srgb,var(--green) 16%,transparent);color:var(--green)}
.sx-eg{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px}.sx-op{opacity:.5;font-size:18px}
@media (max-width:560px){.sx-eq{flex-direction:column}.sx-yield .sx-ar{transform:rotate(90deg)}}.sx-yield{display:flex;flex-direction:column;align-items:center;margin:0 4px}.sx-yield small{font-size:11px;opacity:.6;font-weight:600}.sx-yield .sx-ar{width:34px;height:26px}
.sx-tree{display:flex;flex-direction:column;align-items:center;gap:12px}
.sx-root{padding:8px 16px;border-radius:12px;font-weight:800;color:#fff;background:hsl(var(--sh) 50% 45%);position:relative}
.sx-kids{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px;width:100%;position:relative;padding-top:12px;border-top:2px solid hsl(var(--sh) 40% 60% / .5)}
.sx-kid{display:flex;flex-direction:column;gap:3px;padding:10px;border-radius:12px;background:hsl(var(--sh) 60% 50% / .1);text-align:center}
.sx-kid b{font-size:14.5px}.sx-kid small{font-size:12px;opacity:.65}.sx-kid span{font-size:12.5px;margin-top:4px}
@media (max-width:560px){.sx-kids{grid-template-columns:repeat(min(var(--n),2),minmax(0,1fr))}.sx-cyc{grid-template-columns:1fr}.sx-cyc svg{max-width:220px;margin:0 auto}}
.sx-cmp{display:grid;grid-template-columns:auto repeat(var(--c),minmax(0,1fr));gap:5px;font-size:13.5px;overflow-x:auto}
.sx-ch2{padding:8px;border-radius:9px;text-align:center;color:#fff;background:hsl(var(--sh) 50% 45%);font-size:13px}
.sx-rk{font-weight:700;font-size:12px;opacity:.65;padding:8px 4px 0 0}.sx-cell{padding:8px;border-radius:9px;background:var(--card2);line-height:1.3}
@media (max-width:560px){.sx-cmp{font-size:12px}.sx-cell,.sx-ch2{padding:6px}}
.sx-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.sx-card{display:flex;flex-direction:column;gap:3px;padding:12px;border-radius:12px;background:hsl(var(--sh) 60% 50% / .1)}.sx-card b{font-size:17px}.sx-card small{font-size:12.5px;opacity:.75;line-height:1.3}
.sx-form{display:grid;gap:12px}.sx-fm{display:grid;grid-template-columns:120px 1fr;align-items:center;gap:4px 12px}
.sx-fm b{font-size:24px}.sx-fm small{grid-column:1;font-size:12px;opacity:.6;margin-top:-6px}.sx-atoms{grid-column:2;grid-row:1/3;display:flex;flex-wrap:wrap;gap:8px}
.sx-el{display:flex;flex-wrap:wrap;gap:2px;align-items:center}.sx-el i{font-style:normal;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:10px;font-weight:800;color:#fff}.sx-el em{font-size:12px;font-weight:700;margin-left:2px}
.el-H i{background:#7aa6d8}.el-O i{background:#d65a4a}.el-C i{background:#4a4a4a}
.sx-bars{display:flex;flex-direction:column;gap:7px}.sx-bar{display:grid;grid-template-columns:110px 1fr auto;align-items:center;gap:8px;font-size:13.5px}
.sx-bar i{height:16px;border-radius:5px;width:var(--w);background:hsl(var(--sh) 50% 50%)}.sx-bar b{font-size:12.5px;white-space:nowrap}.sx-note{font-size:11.5px;opacity:.55}
.sx-scale{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;text-align:center}.sx-scale i{display:block;height:36px;border-radius:50%;width:36px;margin:0 auto 6px;box-shadow:0 0 18px currentColor}
.sx-scale b{display:block;font-size:12.5px}.sx-scale small{font-size:11.5px;opacity:.6}.sx-sarr{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:6px;font-size:12px;opacity:.6}
.sx-svgw svg{display:block;width:100%;max-width:560px;margin:0 auto;height:auto;overflow:visible}
.sx-tx{fill:currentColor;font:600 12px system-ui}.sx-tx.c,.sx-sm.c{text-anchor:middle}.sx-sm{fill:currentColor;opacity:.6;font:500 10px system-ui}
.sx-ln{fill:none;stroke:currentColor;stroke-width:1.6;opacity:.55}.sx-ln.dash{stroke-dasharray:4 4}.sx-ln.thick{stroke-width:3;opacity:.8}
.sx-glass{fill:none;stroke:currentColor;stroke-width:2;opacity:.5}
.sx-orb{fill:none;stroke:currentColor;stroke-width:1.4;opacity:.35;stroke-dasharray:3 4}.sx-p{fill:#d65a4a}.sx-n{fill:#9aa3ad}.sx-e{fill:#4f7fd8}
.sx-q{fill:#fff;font:800 11px system-ui;text-anchor:middle}.sx-leg text{fill:currentColor;font:600 11px system-ui}
.sx-box{fill:none;stroke:currentColor;stroke-width:1.6;opacity:.45}.sx-pt{fill:hsl(var(--sh) 50% 50%)}
.sx-wire{fill:none;stroke:currentColor;stroke-width:2;opacity:.7}.sx-bulb{fill:#f2c94c;stroke:currentColor;stroke-width:1.5}
.sx-hrt{fill:color-mix(in srgb,#d65a4a 18%,transparent);stroke:#d65a4a;stroke-width:2}
.sx-st{fill:hsl(var(--sh) 45% 55%)}.sx-star{fill:#f2c94c;stroke:currentColor;stroke-width:.6}.sx-star.big{fill:#ffd85a}
.sx-formula{text-align:center;font-weight:700;padding:10px;border-radius:12px;margin:-4px 0 12px;background:hsl(var(--sh) 50% 30%);color:#fff;font-family:ui-monospace,Menlo,monospace;font-size:14px}
.sx-blk{background:var(--card);border-radius:14px;padding:14px 16px;margin-bottom:12px}
.sx-blk h4{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;opacity:.65}
.sx-blk h4 svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sx-kw{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px}.sx-kw div{padding:9px 11px;border-radius:10px;background:var(--card2)}
.sx-kw b{display:block;color:hsl(var(--sh) 50% 40%);font-size:15px}.sx-kw span{font-size:13px;line-height:1.35;opacity:.85}
.sx-hard{margin-bottom:10px}.sx-hard b{font-size:14.5px}.sx-hard p{margin:4px 0 0;font-size:14px;line-height:1.45;opacity:.9}
.sx-talk{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:7px;font-size:14.5px;line-height:1.4}
.sx-chk details{padding:9px 0;border-top:1px solid var(--line)}.sx-chk details:first-child{border-top:0}.sx-chk summary{cursor:pointer;font-weight:600;font-size:14.5px}
.sx-chk p{margin:6px 0 0;color:var(--green);font-weight:600;font-size:14px}
.sx-ideas{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:14.5px}
.sx-minis{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}.sx-mini{color:inherit;text-decoration:none;border:1px solid var(--line);border-radius:14px;padding:10px}
.sx-mini>span{display:block;font-weight:700;font-size:13px;margin-bottom:6px}.sx-mini .sx-vis{margin:0;padding:6px;zoom:.8}
.sx-nav{display:flex;justify-content:space-between;gap:12px;margin:6px 2px 0;font-size:13px}.sx-nav a{color:inherit;opacity:.65;text-decoration:none;max-width:48%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:root[data-theme=dark] :is(.sx-sec,.sx-cht span,.sx-kw b){color:hsl(var(--sh) 65% 70%)}:root[data-theme=dark] :is(.sx-ls a span,.sx-its a i){color:hsl(var(--sh) 70% 75%)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) :is(.sx-sec,.sx-cht span,.sx-kw b){color:hsl(var(--sh) 65% 70%)}:root:not([data-theme=light]) :is(.sx-ls a span,.sx-its a i){color:hsl(var(--sh) 70% 75%)}}
.sx-stage .sx-sh1{font-size:clamp(32px,6.5vw,72px);line-height:1.08;margin:0}.sx-stage .sx-sh2{font-size:clamp(24px,4.4vw,50px);line-height:1.2;margin:0;max-width:1000px}
.sx-shp{font-size:clamp(18px,2.6vw,30px);line-height:1.45;margin:0;max-width:900px}.sx-bad{color:var(--accent)}
.sx-showvis{width:100%;max-width:1000px}.sx-showvis .sx-vis{background:none;padding:0}.sx-showvis .sx-vis figcaption{display:none}
.sx-showvis :is(.sx-node,.sx-chip,.sx-cell,.sx-ch2,.sx-kid,.sx-card,.sx-cyc ol){font-size:clamp(14px,2.2vw,24px)}.sx-stage{--sh:var(--uh)}
.sx-print{display:none}
#sxPrintEl .sx-ws{padding:3mm 9mm 0;font-size:10.5pt}.sx-ws.sx-key{break-before:page}
#sxPrintEl .sx-arc path{stroke-width:2}
#sxPrintEl .sx-ws header p{flex:none;white-space:nowrap}
#sxPrintEl .sx-ws header{display:flex;gap:6mm;justify-content:space-between;align-items:flex-end;border-bottom:2px solid hsl(var(--sh) 50% 38%);padding-bottom:6px;margin-bottom:8px}
#sxPrintEl .sx-ws header span{font-size:9pt;letter-spacing:.08em;text-transform:uppercase;color:hsl(var(--sh) 50% 35%);font-weight:700}.sx-ws h1{font-size:17pt;margin:2px 0 0}.sx-ws header p{margin:0;font-size:9.5pt;text-align:right;line-height:1.7}
#sxPrintEl .sx-ws h3{font-size:10.5pt;margin:9px 0 4px;color:hsl(var(--sh) 50% 33%)}
#sxPrintEl .sx-ws ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px}
#sxPrintEl .sx-ws .sx-cyc{grid-template-columns:150px 1fr}
#sxPrintEl .sx-wbank{display:inline-block;border:1.3px solid #555;border-radius:6px;padding:4px 10px;font-size:10pt;margin-bottom:6px}
#sxPrintEl .sx-ws .sx-vis{background:none;padding:4px 0;margin:0;break-inside:avoid}.sx-ws .sx-vis figcaption{display:none}
#sxPrintEl .sx-blank{display:inline-block;min-width:26mm;border-bottom:1.2px solid #333;color:#888;font-size:9pt}.sx-ch2 .sx-blank,.sx-root .sx-blank{border-color:#fff;color:#fff;min-width:18mm}
#sxPrintEl .sx-match{display:grid;grid-template-columns:1fr 2fr;gap:14px;font-size:10.5pt}.sx-box{display:inline-block;width:16px;height:16px;border:1.2px solid #333;border-radius:3px;vertical-align:-3px;margin-left:6px}
#sxPrintEl .sx-gap{display:inline-block;width:28mm;border-bottom:1px solid #333}.sx-tf{position:absolute;right:0;top:0;font-weight:700;letter-spacing:.1em;white-space:nowrap}
#sxPrintEl .sx-ws li:has(.sx-tf){position:relative;padding-right:20mm}
#sxPrintEl .sx-wl{display:block;border-bottom:1px solid #999;height:19px}.sx-lines li{gap:0}
#sxPrintEl .sx-key{font-size:10.5pt}.sx-key h1{font-size:14pt;margin-bottom:10px}.sx-key p{margin:0 0 8px;line-height:1.5}
#sxPrintEl.sx-measure{display:block!important;position:absolute;left:-10000px;top:0;width:184mm;background:#fff;color:#111}
@media print{
  html.sx-pon,html.sx-pplan{--accent:#c8402a;--green:#1d7f46;--amber:#a86d12;--line:#d9d6cf;--card:#fff;--card2:#f2f1ee;color-scheme:light}
  html.sx-pon body,html.sx-pplan body{background:#fff!important;color:#111!important}
  html.sx-pon body>*:not(#sxPrintEl){display:none!important}
  html.sx-pon body>#sxPrintEl{display:block!important;color:#111}
  html.sx-pplan body>*:not(#app),html.sx-pplan #app>*:not(.sx-sess):not(.top){display:none!important}
  html.sx-pplan #app>.top .ibtn{display:none}html.sx-pplan #app{padding:10mm 12mm!important;max-width:none!important}
  html.sx-pplan #app>.sx-sess{display:block!important;font-size:8pt}html.sx-pplan .sx-s{break-inside:avoid;padding:1px 6px;margin:0;border:0;border-bottom:1px solid #ddd;border-radius:0;outline:0;align-items:center;opacity:1}
  html.sx-pplan :is(.sx-dt,.sx-its){padding:0;font-size:8pt}html.sx-pplan .sx-its a{padding:0 8px 0 0;font-size:8pt;background:none}html.sx-pplan .sx-its a i{font-size:7.5pt;padding:0 5px}
  html.sx-pplan .sx-wk{margin:4px 0 1px;font-size:7.5pt;break-after:avoid}html.sx-pplan .sx-wkp{display:none}html.sx-pplan .sx-tick{width:11px;height:11px;margin:0}
  .sx-print *,html.sx-pplan *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
