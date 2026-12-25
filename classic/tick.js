/* v1.42: Tick sheet (#/tick). A printable A4 landscape sheet per class: names down the left, the score criteria across
   the top, a few tick boxes under each. Teachers laminate it and tick with an erasable marker every lesson.
   Names come from the teacher's groups, or from text pasted from a spreadsheet or chat. Settings stay on this device. */

const TK_KEY = 'nl.tick';
const TK_COL = ['#2f6fd6', '#1f9d6b', '#e0703a', '#8a4fd1', '#d6455d', '#0e8f9e', '#b8860b', '#5b6b8c'];
const TK_HUE = ['#2f6fd6', '#1f9d6b', '#e08a1e', '#8a4fd1', '#d6455d', '#0e8f9e', '#b8860b', '#5b6b8c'];
const TK_TINT = ['#eaf1fc', '#e6f5ee', '#fcf1e3', '#f2eafb', '#fbe8eb', '#e3f4f6', '#f7f0dc', '#eceff4'];
function tkCfg() {
  let c = {}; try { c = JSON.parse(localStorage.getItem(TK_KEY)) || {}; } catch (e) {}
  return Object.assign({ crit: 'HC HA P NT M', boxes: 4, first: true, title: 'Homework Assessment', off: {}, paste: [] }, c);
}
function tkSave(c) { try { localStorage.setItem(TK_KEY, JSON.stringify(c)); } catch (e) {} }

/* first names: Uzbek family names end in -ov/-ova/-ev/-eva (Karimov, Nurmatova); the other word is the first name.
   Two students in a class whose first names match (E'zoza / Ezoza count as the same) get their family initial. */
const tkFam = w => /(ov|ova|ev|eva|yev|yeva)$/i.test(w.replace(/[’'ʻʼ`]/g, ''));
function tkSplit(full) {
  const w = String(full).trim().split(/\s+/).filter(x => x && !/^[A-ZА-Я]\.$/i.test(x));
  if (w.length < 2) return { f: w[0] || String(full).trim(), l: '' };
  const fams = w.filter(tkFam);
  if (fams.length === 1) { const l = fams[0]; return { f: w.filter(x => x !== l).join(' '), l }; }
  return { f: w.join(' '), l: '' };   // can't tell which word is the first name: keep the whole name
}
const tkNorm = s => s.toLowerCase().replace(/[’'ʻʼ`]/g, '').replace(/x/g, 'h');
function tkNames(list, first) {
  if (!first) return list.map(n => String(n).trim());
  const sp = list.map(tkSplit), cnt = {};
  sp.forEach(s => { const k = tkNorm(s.f); cnt[k] = (cnt[k] || 0) + 1; });
  return sp.map(s => cnt[tkNorm(s.f)] > 1 && s.l ? `${s.f} ${s.l[0].toUpperCase()}.` : s.f);
}

/* pasted text: one name per line. Lines copied from a spreadsheet with two columns (group, student) make one class per
   group. A header row ("Group / Student", "Name") is skipped. */
function tkParse(txt, title) {
  const lines = String(txt).split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const head = l => /^(#|no\.?|n)?\s*[\t,;]?\s*(group|name|student|ism|o.?quvchi)/i.test(l);
  const rows = lines.filter(l => !head(l)).map(l => l.split('\t').map(x => x.trim()).filter(Boolean));
  const two = rows.length && rows.filter(r => r.length >= 2).length >= rows.length * .8 && new Set(rows.map(r => r[0])).size < rows.length;
  if (two) {
    const by = {}; rows.forEach(r => { if (r.length < 2) return; (by[r[0]] = by[r[0]] || []).push(r[1]); });
    return Object.entries(by).map(([t, s]) => ({ t, s }));
  }
  return [{ t: title || 'My class', s: rows.map(r => r.filter(x => !/^\d+[.)]?$/.test(x)).join(' ').replace(/^\d+[.)]\s*/, '')).filter(Boolean) }];
}

function tkClasses(c) {
  const mine = (scoreDb().groups || []).filter(g => g.id !== 'demo-group').map(g => ({ id: 'g:' + g.id, t: g.name, s: (g.students || []).filter(st => st.active !== false).map(st => st.name), lv: LEVEL.of(g) }));
  const pasted = (c.paste || []).map((p, i) => ({ id: 'p:' + i, t: p.t, s: p.s, pasted: true }));
  return [...mine, ...pasted];
}
function tkOn(c, k) { return k.id in c.off ? !c.off[k.id] : (k.pasted || k.lv === LEVEL.id); }

/* one A4 landscape page, sized in mm so the preview, the print and the PDF are the same */
function tkPageHTML(k, i, c, rows) {
  const crit = c.crit.split(/[\s,]+/).filter(Boolean).slice(0, 8), B = Math.max(1, Math.min(6, +c.boxes || 4));
  const names = tkNames(k.s, c.first), longest = Math.max(6, ...names.map(n => n.length));
  const nameW = Math.min(90, Math.max(42, longest * 2.9 + 8));
  const cells = crit.length * B, bodyH = 210 - 14 - 15 - 3 - 18.5, rowH = bodyH / rows;
  const cellW = (297 - 16 - 8 - nameW) / cells, box = Math.max(4, Math.min(cellW, rowH) - 2.4);
  const fs = Math.min(16, rowH * 1.25, (nameW - 5) / (longest * .62) * 2.83);
  let h = `<section class="tk-pg"><div class="tk-hd"><div class="tk-gc" style="background:${TK_COL[i % TK_COL.length]}">${esc(k.t)}</div><div class="tk-tt">${esc(c.title)}</div><div class="tk-dt">Week<span></span></div></div>
    <table class="tk-t"><colgroup><col style="width:8mm"><col style="width:${nameW}mm">${'<col>'.repeat(cells)}</colgroup><thead>
    <tr class="tk-cr"><th rowspan="2"></th><th rowspan="2" class="tk-lc tk-sh">Student</th>${crit.map((x, j) => `<th colspan="${B}" class="tk-g0" style="background:${TK_HUE[j % 8]};font-size:${Math.min(19, cellW * B * .9)}pt">${esc(x)}</th>`).join('')}</tr>
    <tr class="tk-nm">${crit.map((x, j) => Array.from({ length: B }, (_, n) => `<th class="${n ? '' : 'tk-g0'}" style="background:${TK_TINT[j % 8]}">${n + 1}</th>`).join('')).join('')}</tr></thead><tbody>`;
  for (let r = 0; r < rows; r++) {
    h += `<tr style="height:${rowH}mm"><td class="tk-i">${r + 1}</td><td class="tk-s tk-lc" style="font-size:${fs}pt">${esc(names[r] || '')}</td>` +
      crit.map((x, j) => Array.from({ length: B }, (_, n) => `<td class="tk-b${n ? '' : ' tk-g0'}" style="background:${TK_TINT[j % 8]}"><i style="width:${box}mm;height:${box}mm"></i></td>`).join('')).join('') + '</tr>';
  }
  return h + '</tbody></table></section>';
}
const TK_CSS = `<style>
.tk-pg{width:297mm;height:210mm;padding:7mm 8mm;display:flex;flex-direction:column;background:#fff;color:#1d2430;overflow:hidden;font-family:-apple-system,"Helvetica Neue",Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
.tk-pg *{box-sizing:border-box}
.tk-hd{display:flex;align-items:center;gap:5mm;height:15mm;margin-bottom:3mm;flex:none}
.tk-gc{font-size:22pt;font-weight:800;color:#fff;padding:1.5mm 5mm;border-radius:3mm;white-space:nowrap;max-width:120mm;overflow:hidden;text-overflow:ellipsis}
.tk-tt{font-size:17pt;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tk-dt{margin-left:auto;font-size:12pt;color:#555;white-space:nowrap}.tk-dt span{display:inline-block;border-bottom:.4mm solid #999;width:38mm;margin-left:2mm}
.tk-t{border-collapse:collapse;width:100%;table-layout:fixed}
.tk-t th,.tk-t td{border:.35mm solid #8a93a3;text-align:center;vertical-align:middle;padding:0}
.tk-cr th{height:12mm;color:#fff;font-weight:800}.tk-cr .tk-sh{font-size:13pt;color:#1d2430;text-align:left;padding-left:3mm}
.tk-nm th{font-size:8pt;height:5mm;color:#555;font-weight:600}
.tk-i{font-size:11pt;color:#777}
.tk-s{text-align:left!important;padding-left:2.5mm!important;font-weight:700;white-space:nowrap;overflow:hidden}
.tk-b i{display:block;margin:auto;border:.5mm solid #5b6575;border-radius:1.6mm;background:#fff}
.tk-t .tk-g0{border-left:.9mm solid #1d2430}.tk-t .tk-lc{border-right:.9mm solid #1d2430}
.tk-t tbody tr:nth-child(even) .tk-s,.tk-t tbody tr:nth-child(even) .tk-i{background:#f4f6f9}
</style>`;
function tkRows(list) { const m = Math.max(0, ...list.map(k => k.s.length)); return Math.max(12, Math.min(30, m + 2)); }

function renderTick() {
  const c = tkCfg(), all = tkClasses(c), on = all.filter(k => tkOn(c, k) && k.s.length);
  const back = sessionStorage.getItem('nl.prevHash') || '#/toolbox';
  app.innerHTML = `<div class="top"><a class="ibtn" href="${back.startsWith('#/tick') ? '#/toolbox' : back}" aria-label="Back">‹</a><h1>Tick sheet<small>One A4 page per class. Laminate it and tick with a marker.</small></h1></div>
    <h3>Classes</h3>
    <div class="tk-cls">${all.length ? all.map(k => `<button class="tk-c${tkOn(c, k) ? ' on' : ''}" data-k="${esc(k.id)}"><b>${esc(k.t)}</b><span>${k.s.length} student${k.s.length === 1 ? '' : 's'}${k.pasted ? ' · pasted' : ''}</span>${k.pasted ? `<i class="tk-x" data-x="${esc(k.id)}" aria-label="Remove">×</i>` : ''}</button>`).join('') : '<p class="muted" style="margin:0">No groups yet. Paste your students below, or add a group in Scores.</p>'}</div>
    <button class="btn ghost" id="tkP">${NL.ic('plus')} Paste names for a class</button>
    <h3>Sheet</h3>
    <div class="card tk-opt">
      <label class="f" for="tkT">Title</label><input id="tkT" value="${esc(c.title)}" maxlength="40">
      <label class="f" for="tkC">Criteria across the top</label><input id="tkC" value="${esc(c.crit)}" placeholder="HC HA P NT M" autocapitalize="characters">
      <div class="tk-row"><span>Boxes under each</span><div class="seg sm" id="tkB">${[3, 4, 5].map(n => `<button class="${+c.boxes === n ? 'on' : ''}" data-n="${n}">${n}</button>`).join('')}</div></div>
      <div class="tk-row"><span>First names only<small>Family initial added when two names match</small></span><button class="tk-sw${c.first ? ' on' : ''}" id="tkF" role="switch" aria-checked="${c.first}" aria-label="First names only"></button></div>
    </div>
    <h3>${on.length ? `Preview · ${on.length} page${on.length === 1 ? '' : 's'}` : 'Preview'}</h3>
    <div class="tk-pv" id="tkPv">${on.length ? '' : '<div class="card muted">Pick a class above to see its sheet.</div>'}</div>
    ${on.length ? `<div class="tk-act"><button class="btn" id="tkD">${NL.ic('print')} Download PDF</button><button class="btn ghost" id="tkPr">Print</button></div>
    <p class="hint" style="text-align:center">Print at 100% (Actual size), landscape.</p>` : ''}`;
  const pv = $('#tkPv'), rows = tkRows(on);
  if (on.length) {
    pv.innerHTML = TK_CSS + on.map((k, i) => `<div class="tk-fr"><div class="tk-sc">${tkPageHTML(k, all.indexOf(k), c, rows)}</div></div>`).join('');
    const fit = () => pv.querySelectorAll('.tk-fr').forEach(f => { const s = f.clientWidth / (297 * 96 / 25.4); f.style.height = (210 * 96 / 25.4 * s) + 'px'; f.firstChild.style.transform = `scale(${s})`; });
    fit(); addEventListener('resize', fit); pageCleanup = () => removeEventListener('resize', fit);
  }
  const set = (f, again = true) => { f(c); tkSave(c); if (again) { const y = scrollY; renderTick(); scrollTo(0, y); } };
  app.querySelectorAll('.tk-c').forEach(b => b.onclick = e => {
    const x = e.target.closest('[data-x]');
    if (x) { const i = +x.dataset.x.slice(2); set(cc => { cc.paste.splice(i, 1); const off = {}; Object.entries(cc.off).forEach(([id, v]) => { if (!id.startsWith('p:')) off[id] = v; }); cc.off = off; }); return; }
    const k = all.find(q => q.id === b.dataset.k); set(cc => { cc.off[k.id] = tkOn(cc, k); }); });
  let tm; const typed = (id, key) => $(id).oninput = e => { clearTimeout(tm); tm = setTimeout(() => set(cc => { cc[key] = e.target.value.trim() || (key === 'crit' ? 'HC HA P NT M' : 'Homework Assessment'); }), 500); };
  typed('#tkT', 'title'); typed('#tkC', 'crit');
  $('#tkB').querySelectorAll('button').forEach(b => b.onclick = () => set(cc => { cc.boxes = +b.dataset.n; }));
  $('#tkF').onclick = () => set(cc => { cc.first = !cc.first; });
  $('#tkP').onclick = () => sheet(`<h4>Paste names</h4>
    <label class="f" for="tkpT">Class name</label><input id="tkpT" placeholder="e.g. F2 · Tue Thu 3–5">
    <label class="f" for="tkpS">Students, one per line</label><textarea id="tkpS" rows="8" placeholder="Karimova Munisa&#10;Raupov Maruf&#10;…"></textarea>
    <p class="hint">Copied two columns from a spreadsheet (group, student)? Each group becomes its own page.</p>
    <button class="btn" id="tkpOk">${NL.ic('check')} Add</button>`, (el, close) => {
    $('#tkpOk', el).onclick = () => {
      const got = tkParse($('#tkpS', el).value, $('#tkpT', el).value.trim()).filter(k => k.s.length);
      if (!got.length) { toast('No names found. Put one student on each line.'); return; }
      close(); set(cc => { cc.paste.push(...got); }); toast(got.length > 1 ? `${got.length} classes added` : `${got[0].s.length} students added`); }; });
  const pages = () => on.map((k, i) => tkPageHTML(k, all.indexOf(k), c, rows)).join('');
  const fname = `Tick sheet${on.length === 1 ? ' – ' + on[0].t : ''}`;
  if ($('#tkPr')) $('#tkPr').onclick = () => {
    const el = document.createElement('div'); el.id = 'tkPrintEl';
    el.innerHTML = TK_CSS + `<style>@page{size:A4 landscape;margin:0}@media print{html.tk-pon,html.tk-pon body{background:#fff!important;margin:0!important;padding:0!important;overflow:visible!important}html.tk-pon body>*:not(#tkPrintEl){display:none!important}html.tk-pon body>#tkPrintEl{display:block!important;position:static!important}#tkPrintEl .tk-pg{height:208mm;break-after:page;page-break-after:always}#tkPrintEl .tk-pg:last-child{break-after:auto;page-break-after:auto}}@media screen{#tkPrintEl{position:absolute;left:-10000px;top:0}}</style>` + pages();
    nlPrint('tk-pon', fname, el); };
  if ($('#tkD')) $('#tkD').onclick = () => tkPdf($('#tkD'), pages(), fname);
}

async function tkPdf(btn, html, fname) {
  const was = btn.innerHTML; btn.disabled = true; btn.textContent = 'Making the PDF…';
  const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-10000px;top:0;width:1123px;background:#fff';
  try {
    await Promise.all([loadScript('vendor/html2canvas.min.js'), loadScript('vendor/jspdf.umd.min.js')]); if (document.fonts) await document.fonts.ready;
    host.innerHTML = TK_CSS + html; document.body.appendChild(host);
    const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape', compress: true });
    const pg = [...host.querySelectorAll('.tk-pg')];
    for (let i = 0; i < pg.length; i++) {
      const cv = await html2canvas(pg[i], { scale: 2.2, backgroundColor: '#ffffff', logging: false, scrollX: 0, scrollY: 0 });
      if (i) pdf.addPage('a4', 'landscape');
      pdf.addImage(cv.toDataURL('image/jpeg', .9), 'JPEG', 0, 0, 297, 210, undefined, 'FAST');
    }
    pdf.save(fname.replace(/[\\/:*?"<>|]/g, '') + '.pdf'); NL.sfx && NL.sfx('done');
  } catch (e) { toast("Couldn't make the PDF. Try Print instead."); }
  host.remove(); btn.disabled = false; btn.innerHTML = was;
}

(function () {
  const css = `
.tk-cls{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-bottom:10px}
.tk-c{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:12px 14px;border-radius:14px;background:var(--card);border:1.5px solid var(--line);text-align:left;color:var(--text)}
.tk-c b{font-size:15px}.tk-c span{font-size:12px;color:var(--muted)}
.tk-c.on{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent) inset}
.tk-c.on::after{content:"";position:absolute;top:10px;right:10px;width:9px;height:9px;border-radius:50%;background:var(--accent)}
.tk-x{position:absolute;bottom:6px;right:8px;font-style:normal;font-size:18px;line-height:1;color:var(--muted);padding:2px 4px}
.tk-opt input{width:100%;background:var(--card2);border:1px solid var(--line);border-radius:11px;padding:10px 12px;min-height:44px;outline:none;font:inherit;color:inherit}
.tk-opt input:focus{border-color:var(--accent)}
.tk-opt .f{display:block;margin:12px 0 6px}.tk-opt .f:first-child{margin-top:0}
.tk-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px}
.tk-row>span{display:flex;flex-direction:column;font-weight:600;font-size:15px}.tk-row small{font-weight:400;font-size:12px;color:var(--muted)}
.tk-sw{flex:none;width:50px;height:30px;border-radius:999px;background:var(--line);position:relative;transition:background .2s}
.tk-sw::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.tk-sw.on{background:var(--green)}.tk-sw.on::after{transform:translateX(20px)}
.tk-pv{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:12px}
.tk-fr{position:relative;overflow:hidden;border-radius:10px;box-shadow:var(--shadow);background:#fff}
.tk-sc{transform-origin:0 0;width:297mm;position:absolute;left:0;top:0}
.tk-act{display:flex;gap:10px;margin-top:14px}.tk-act .btn{flex:1;margin:0}
`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
