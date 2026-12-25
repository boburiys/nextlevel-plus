/* ---------- TEST STUDIO (#/ts, #/ts/<code>, #/ts/<code>/class, #/ts/U<n>/class) ----------
   A separate grammar studio, built overnight in 20 versions. It only READS the app's grammar notes (G(), ITEMS,
   CURRICULUM) and never writes to the app's data. Its own state is localStorage 'nl.ts' (seen, quick, zoom).
   List      : level chips, next lesson (Prepared today → straight to class), one chip per group, topics by unit
               with time-line glyphs, a review deck per unit.
   Teacher   : #/ts/<code>, the 2-minute brief (30-second mode): gist, time-line picture, pattern, wrong → right,
               teaching moves, CCQs with answers, today / not today, tip. Prints as one A4 page.
   Class     : #/ts/<code>/class, full-screen slides built ONLY from student-safe fields (title, examples, form table,
               wrong/right pairs without the "why"): picture, look, pattern, which is right (A/B), your turn (gap),
               build it (word tiles), pair-talk timer. Who answers?, text size, swipe, keys, student handout print.
               Teacher notes, CCQ answers, tips and trap explanations never reach the class DOM (checked by _ts.mjs).
   Classes are prefixed tq-. */
const TS_VERSION = '22.1';
const tqState = () => { try { return JSON.parse(localStorage.getItem('nl.ts')) || {}; } catch (e) { return {}; } };
const tqSave = s => { try { localStorage.setItem('nl.ts', JSON.stringify(s)); } catch (e) {} };
/* the topics this level has notes for, in course order */
function tqTopics() { const g = G(); return ITEMS.filter(it => g[it.c] && !g[it.c].cafe); }
/* **bold** → the target form, *x* → plain (the notes use *…* for example phrases) */
const tqMark = s => esc(String(s || '')).replace(/\*\*(.+?)\*\*/g, '<b class="tq-hl">$1</b>').replace(/\*(.+?)\*/g, '$1');
/* projector text size: 1 → 1.2 → 1.4 → 1, remembered */
const tqZoom = step => { const st = tqState(), z = [1, 1.2, 1.4], cur = z.indexOf(st.zoom) < 0 ? 0 : z.indexOf(st.zoom); if (!step) return z[cur]; st.zoom = z[(cur + 1) % 3]; tqSave(st); return st.zoom; };
const tqPlain = s => String(s || '').replace(/\*\*?/g, '');

/* a 40×12 time-line glyph for tense topics in the list (first tense in the title) */
function tqGlyph(title) {
  const k = tqTenses(title)[0]; if (!k) return '';
  const m = { spres: '<circle cx="6" cy="6" r="1.6"/><circle cx="14" cy="6" r="1.6"/><circle cx="22" cy="6" r="1.6"/><circle cx="30" cy="6" r="1.6"/><circle cx="38" cy="6" r="1.6"/>', prog: '<path d="M18 6q2-4 4 0t4 0" class="w"/>', spast: '<circle cx="12" cy="6" r="2.4"/>', pprog: '<path d="M6 6q2-4 4 0t4 0t4 0" class="w"/>', used: '<circle cx="5" cy="6" r="1.6"/><circle cx="10" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/>', prp: '<path d="M6 9V3h16" class="w"/><circle cx="14" cy="6" r="2"/>', prpp: '<path d="M10 6q2-4 4 0t4 0" class="w"/>', pp: '<circle cx="6" cy="6" r="2.2"/><path d="M14 2v8" class="w"/>', ppp: '<path d="M4 6q2-4 4 0" class="w"/><path d="M12 2v8" class="w"/>', fut: '<circle cx="32" cy="6" r="2.4"/>', fprog: '<path d="M28 6q2-4 4 0t4 0" class="w"/>', fp: '<circle cx="30" cy="6" r="2"/><path d="M36 2v8" class="w"/>', fpp: '<path d="M26 6q2-4 4 0t4 0" class="w"/><path d="M38 2v8" class="w"/>' }[k] || '';
  return `<svg class="tq-gl" viewBox="0 0 44 12" aria-hidden="true"><line x1="1" y1="6" x2="43" y2="6" class="a"/><line x1="24" y1="1" x2="24" y2="11" class="n"/>${m}</svg>`;
}
function renderTS(arg, mode) {
  if (arg) return mode === 'class' ? tqClass(arg) : tqTeacher(arg);
  const tops = tqTopics(), now = kitCode(), cur = tops.find(t => t.c === now) || tops.find(t => ITEMS.indexOf(t) >= ITEMS.indexOf(item(now))) || tops[0];
  const st = tqState(), seen = st.seen || {};
  const units = [...new Set(tops.map(t => t.unit.n))];
  app.innerHTML = `<div class="top"><h1>Test Studio<small>Grammar, as simple as it gets · v${TS_VERSION}</small></h1></div>
    <div class="seg tq-lv">${Object.entries(LEVEL.all).map(([id, L]) => `<button data-lv="${id}" class="${id === LEVEL.id ? 'on' : ''}">${esc(L.grade)}</button>`).join('')}</div>
    ${cur ? `<a class="tq-now" href="#/ts/${cur.c}${seen[cur.c] === today() ? '/class' : ''}" style="--uh:${hue(cur.unit.n)}"><span class="tq-k">Next lesson · ${esc(label(cur))}</span><b>${esc(tqPlain(G()[cur.c].t))}</b><span class="tq-go">${seen[cur.c] === today() ? `${NL.ic('check')} Prepared today · open the class view ›` : 'Open the brief ›'}</span></a>` : ''}
    ${(() => { const gs = groups(); if (gs.length < 2) return ''; const g = G();
      const chips = gs.map(gr => { const nx = nextFor(gr.id); if (!nx) return ''; const t = tops.find(x => x.c === nx.c) || tops.find(x => ITEMS.indexOf(x) >= ITEMS.indexOf(nx)); if (!t) return '';
        return `<a class="tq-gc" href="#/ts/${t.c}"><span>${esc(gr.name)}</span><b>${esc(t.c)}</b>${seen[t.c] === today() ? NL.ic('check') : ''}</a>`; }).join('');
      return chips ? `<div class="tq-gcs">${chips}</div>` : ''; })()}
    <p class="tq-sum">${Object.keys(seen).filter(c => tops.some(t => t.c === c)).length} of ${tops.length} topics prepared</p>
    <div class="tq-units">${units.map(n => `<section><h3>Unit ${n}<span class="tq-ut">${esc((tops.find(t => t.unit.n === n) || {}).unit.t || '')}</span><a class="tq-rv" href="#/ts/U${n}/class">Review deck ›</a></h3><div class="card tq-list">${tops.filter(t => t.unit.n === n).map(t => `<a class="tq-row" href="#/ts/${t.c}" style="--uh:${hue(n)}"><span class="tq-code" style="--uh:${hue(n)}">${esc(t.c)}</span><span class="tq-t">${esc(tqPlain(G()[t.c].t))}</span>${tqGlyph(G()[t.c].t)}${seen[t.c] ? `<span class="tq-seen" title="Prepared ${esc(seen[t.c])}">${seen[t.c] === today() ? '<em>today</em>' : ''}${NL.ic('check')}</span>` : ''}</a>`).join('')}</div></section>`).join('')}</div><button class="tq-fbk" onclick="NLFB.open('ts', 1)">${NL.ic('chat')}Give feedback on Test Studio</button>`;
  tqLevelBind();
}

/* ---- time-line pictures for tense topics. The title is read left to right; each tense found becomes one row.
   x: 40 = far past, 360 = NOW, 580 = far future. */
const TQ_TENSES = [
  ['fpp', /future perfect progressive/, 'by then, for a while'], ['fp', /future perfect/, 'done before a future moment'],
  ['fprog', /future progressive/, 'in progress at a future moment'], ['ppp', /past perfect progressive/, 'going on until a past moment'],
  ['pp', /past perfect/, 'before another past moment'], ['prpp', /present perfect progressive/, 'from the past until now'],
  ['prp', /present perfect|\bfor and since|ever, never|just, already|\bjust\b/, 'some time between then and now'],
  ['pprog', /past progressive|narrative/, 'in progress at a past moment'], ['used', /used to|past habits/, 'often in the past, not now'],
  ['spast', /simple past|past simple|was \/ were|could \(past|past ability|narrative/, 'finished, at a past time'],
  ['prog', /present progressive/, 'right now, around now'], ['spres', /simple present|present simple|frequency/, 'always, usually, every day'],
  ['fut', /going to|\bwill\b|might|future|predictions?|be about to/, 'later, after now']];
function tqTenses(title) {
  let t = String(title).toLowerCase().replace(/present perfect simple vs progressive/, 'present perfect / present perfect progressive');
  if (/passive|ability|must|can't|deduction|speculation|conditional|wish|^be used to/.test(t)) return [];
  if (/narrative/.test(t)) return /progressive/.test(t) ? ['ppp', 'pp', 'spast'] : ['pprog', 'spast', 'pp'];
  if (/tense review/.test(t)) return /past and perfect/.test(t) ? ['spast', 'pprog', 'prp', 'pp'] : ['spres', 'prog', 'spast', 'prp', 'fut'];
  const hits = [];
  TQ_TENSES.forEach(([k, re]) => { const m = t.match(re); if (m) { hits.push([m.index, k]); t = t.replace(re, ' '.repeat(m[0].length)); } });
  return hits.sort((a, b) => a[0] - b[0]).map(h => h[1]).filter((k, i, a) => a.indexOf(k) === i);
}
const TQ_NAME = { fpp: 'future perfect progressive', fp: 'future perfect', fprog: 'future progressive', ppp: 'past perfect progressive', pp: 'past perfect',
  prpp: 'present perfect progressive', prp: 'present perfect', pprog: 'past progressive', used: 'used to', spast: 'simple past', prog: 'present progressive', spres: 'simple present', fut: 'future' };
function tqTimeRow(k) {
  const W = (a, b, y = 30) => { let d = `M${a} ${y}`; for (let x = a; x < b; x += 10) d += ` q5 -9 10 0`; return `<path class="tq-tw" d="${d}"/>`; };
  const dot = (x, c = '') => `<circle class="tq-td ${c}" cx="${x}" cy="30" r="7"/>`, tick = (x, l) => `<line class="tq-tk" x1="${x}" y1="16" x2="${x}" y2="44"/><text class="tq-tl" x="${x}" y="58">${l}</text>`;
  const arr = (a, b) => `<line class="tq-ts" x1="${a}" y1="30" x2="${b - 8}" y2="30"/><path class="tq-ta" d="M${b - 12} 23 l12 7 -12 7z"/>`;
  return ({ spres: [60, 145, 230, 315, 400, 485, 570].map(x => dot(x, 'sm')).join(''), prog: W(320, 400), spast: dot(200), pprog: W(140, 260) + dot(210, 'hit'),
    used: [70, 120, 170, 220].map(x => dot(x, 'sm')).join('') + `<line class="tq-tk" x1="262" y1="18" x2="262" y2="42"/>`, prp: `<path class="tq-tb" d="M70 46 V14 M70 14 H352"/>` + dot(230) + `<text class="tq-tl" x="230" y="58">when? not important</text>`,
    prpp: W(170, 360) + `<text class="tq-tl" x="265" y="58">for / since</text>`, pp: tick(250, 'then') + dot(150), ppp: tick(250, 'then') + W(110, 250),
    fut: dot(480) + `<line class="tq-ts dash" x1="372" y1="30" x2="466" y2="30"/>`, fprog: tick(480, 'then') + W(440, 520), fp: tick(520, 'by then') + arr(360, 520) + dot(450),
    fpp: tick(520, 'by then') + W(390, 520) })[k] || '';
}
function tqTime(title) {
  const ks = tqTenses(title); if (!ks.length) return '';
  return `<div class="tq-time">${ks.map(k => `<div class="tq-trow"><span class="tq-tn">${TQ_NAME[k]}<small>${TQ_TENSES.find(t => t[0] === k)[2]}</small></span>
    <svg viewBox="0 0 620 64" role="img" aria-label="${TQ_NAME[k]} on a time line"><line class="tq-ax" x1="20" y1="30" x2="600" y2="30"/><path class="tq-ax" d="M592 25 l8 5 -8 5"/>
    <line class="tq-now" x1="360" y1="10" x2="360" y2="50"/><text class="tq-nl" x="360" y="8">NOW</text><text class="tq-tl end" x="22" y="58">past</text><text class="tq-tl end" x="598" y="58">future</text>${tqTimeRow(k)}</svg></div>`).join('')}</div>`;
}
/* a CCQ "Question? (answer)" → [question, answer] */
const tqCCQ = q => { const m = String(q).match(/^(.*?)\s*\(([^()]+)\)\s*$/); return m ? [m[1], m[2]] : [q, '']; };
/* the form table as a visual grid: one column per form, the target words as accent chips */
function tqPattern(f) {
  if (!f || !f.rows) return '';
  const head = f.head || [], cols = head.length || (f.rows[0] || []).length;
  return `<div class="tq-pat${cols - 1 > 2 ? ' wide' : ''}" style="--cols:${Math.max(1, cols - 1)}">
    ${head.length ? `<div class="tq-ph"><span></span>${head.slice(1).map(h => `<span>${esc(tqPlain(h))}</span>`).join('')}</div>` : ''}
    ${f.rows.map(r => `<div class="tq-pr"><span class="tq-pk">${esc(tqPlain(r[0]))}</span>${r.slice(1).map((c, i) => `<span class="tq-pc"><i class="tq-pl">${esc(tqPlain(head[i + 1] || ''))}</i>${tqMark(c)}</span>`).join('')}</div>`).join('')}</div>`;
}
/* previous / next topic, same side */
function tqNav(code, suffix) { const t = tqTopics(), i = t.findIndex(x => x.c === code), a = t[i - 1], b = t[i + 1];
  return `<div class="tq-nav">${a ? `<a href="#/ts/${a.c}${suffix}">‹ ${esc(a.c)} ${esc(tqPlain(G()[a.c].t))}</a>` : '<span></span>'}${b ? `<a href="#/ts/${b.c}${suffix}">${esc(b.c)} ${esc(tqPlain(G()[b.c].t))} ›</a>` : '<span></span>'}</div>`; }
function tqLevelBind() {
  app.querySelectorAll('.tq-lv button').forEach(b => b.onclick = () => { if (b.dataset.lv === LEVEL.id) return; LEVEL.set(b.dataset.lv); NL.haptic && NL.haptic();
    document.documentElement.classList.add('lvswap'); setTimeout(() => { location.hash = '#/ts'; location.reload(); }, 200); });
}
function tqTeacher(code) {
  const e = G()[code], it = item(code); if (!e || !it) { location.hash = '#/ts'; return; }
  const st = tqState(); st.last = code; tqSave(st);
  const sec = (ic, t, body, cls = '') => body ? `<section class="tq-sec ${cls}${/^(clock|warn)$/.test(ic) ? ' tq-keep' : ''}"><h4>${NL.ic(ic)}${t}</h4>${body}</section>` : '';
  const traps = (e.traps || []).slice(0, 4), steps = e.teach || [], ccq = (e.ccq || []).map(tqCCQ);
  const scope = (e.scope || []).map(x => String(x).replace(/^(Do|Leave):\s*/i, (m, k) => `${k}|`).split('|'));
  app.innerHTML = `<div class="top"><a class="ibtn" href="#/ts" aria-label="Back">‹</a><h1>${esc(label(it))}<small id="tqLen">${st.quick ? 'Teacher brief · 30 seconds' : 'Teacher brief · about 2 minutes'}</small></h1><button class="ibtn" id="tqPr" aria-label="Print the brief">${NL.ic('print')}</button></div>
    <div class="tq-wrap${st.quick ? ' tq-quick' : ''}" style="--uh:${hue(it.unit.n)}"><div class="seg tq-mode" role="tablist"><button data-q="1" class="${st.quick ? 'on' : ''}">30 seconds</button><button data-q="0" class="${st.quick ? '' : 'on'}">Full brief</button></div><div class="tq-hero"><span class="tq-k">Unit ${it.unit.n} · ${esc(it.t)}</span><h2>${esc(tqPlain(e.t))}</h2><p>${tqMark(e.gist)}</p></div>${(() => { const R = ((window.TQ_RULES || {})[LEVEL.id] || {})[code]; if (!R) return '';
      return `<section class="tq-sec tq-keep tq-say"><h4>${NL.ic('chat')}Say it like this</h4><ol>${R.map(([r, x]) => `<li><span>${tqMark(r)}</span>${x ? `<em>${tqMark(x)}</em>` : ''}</li>`).join('')}</ol></section>`; })()}
    ${sec('clock', 'The picture', tqTime(e.t))}
    ${sec('layers', 'The pattern', tqPattern(e.form))}
    ${sec('warn', 'They will say · you want', traps.length ? `<div class="tq-traps">${traps.map(([w, r, why]) => `<div class="tq-trap"><span class="tq-w">${esc(tqPlain(w))}</span><span class="tq-arr">→</span><span class="tq-r">${tqMark(r)}</span>${why ? `<small>${esc(tqPlain(why))}</small>` : ''}</div>`).join('')}</div>` : '')}
    ${sec('teach', `Teach it in ${steps.length} moves`, steps.length ? `<ol class="tq-steps">${steps.map(x => `<li>${tqMark(x)}</li>`).join('')}</ol>` : '')}
    ${sec('help', 'Check they get it', ccq.length ? `<div class="tq-ccq">${ccq.map(([q, a]) => `<p>${tqMark(q)}${a ? `<b>${esc(a)}</b>` : ''}</p>`).join('')}</div>` : '')}
    ${sec('target', 'Today · not today', scope.length ? `<div class="tq-scope">${scope.map(([k, v]) => `<p class="${/leave/i.test(k) ? 'no' : 'yes'}">${v == null ? tqMark(k) : `<b>${/leave/i.test(k) ? 'Not today' : 'Today'}</b>${tqMark(v)}`}</p>`).join('')}</div>` : '')}
    ${e.tip ? `<div class="tq-tip">${NL.ic('bulb')}<p>${tqMark(e.tip)}</p></div>` : ''}
    <button class="btn" id="tqReady">${NL.ic('check')} I'm ready · open the class view</button>
    ${tqNav(code, '')}</div>`;
  app.querySelectorAll('.tq-mode button').forEach(b => b.onclick = () => { const q = b.dataset.q === '1', s2 = tqState(); s2.quick = q; tqSave(s2);
    app.querySelector('.tq-wrap').classList.toggle('tq-quick', q); app.querySelectorAll('.tq-mode button').forEach(x => x.classList.toggle('on', x === b));
    $('#tqLen').textContent = q ? 'Teacher brief · 30 seconds' : 'Teacher brief · about 2 minutes'; });
  $('#tqPr').onclick = () => nlPrint('tq-print', `Brief ${label(it)} – ${tqPlain(e.t)}`);
  $('#tqReady').onclick = () => { const s2 = tqState(); (s2.seen = s2.seen || {})[code] = today(); tqSave(s2); location.hash = `#/ts/${code}/class`; };
}

/* a trap pair made fit for students: the "(on the phone)" note becomes a separate situation line, notes in the right
   answer are dropped, and pairs that are not a clean wrong/right choice ("Both OK…", "…is wrong?") are skipped */
function tqPair(w, r) {
  if (!w || !r || /^both\b/i.test(tqPlain(r)) || /is wrong\?/.test(w)) return null;
  const m = String(w).match(/\(([^()]+)\)/), ctx = m ? m[1].trim().replace(/^=\s*/, 'meaning: ') : '';
  const W = tqPlain(w).replace(/\s*\([^()]*\)/g, '').trim(), R = String(r).replace(/\s*\([^()]*\)/g, '').trim();
  return W && tqPlain(R) && W !== tqPlain(R) ? { w: W, r: R, ctx } : null;
}
const tqHash = str => { let h = 2166136261; for (const ch of String(str)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h; };
function tqShuffle(a, seed) { let h = 7; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const r = () => (h = (h * 1103515245 + 12345) >>> 0) / 4294967296; const o = a.slice();
  for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  if (o.join(' ') === a.join(' ') && o.length > 1) o.push(o.shift()); return o; }
/* student-safe slides: built ONLY from title, examples, the form table and wrong/right pairs */
function tqSlides(code) {
  const e = G()[code], S = [];
  S.push({ k: 'title', h: tqPlain(e.t) });
  if (tqTenses(e.t).length) S.push({ k: 'time', t: e.t });
  (e.ex || []).forEach((x, i) => S.push({ k: 'look', n: i + 1, of: e.ex.length, x }));
  if (e.form && e.form.rows) S.push({ k: 'pattern', f: e.form });
  (e.traps || []).slice(0, 4).forEach(([w0, r0]) => { const c = tqPair(w0, r0); if (c) S.push({ k: 'ab', w: c.w, r: c.r, ctx: c.ctx, rightFirst: tqHash(w0 + r0) % 2 === 0 }); });
  (e.ex || []).forEach(x => { const m = String(x).match(/\*\*(.+?)\*\*/); if (m && m[1].length <= 18) S.push({ k: 'gap', q: String(x).replace(m[0], '_____'), a: m[1], full: x }); });
  /* build it: up to two examples of 4–9 words, shuffled the same way every time (seeded by the sentence) */
  (e.ex || []).map(x => tqPlain(x).trim()).filter(x => { const n = x.split(/\s+/).length; return n >= 4 && n <= 9 && !/[\/…()]/.test(x); }).slice(0, 2)
    .forEach(x => S.push({ k: 'build', x, w: tqShuffle(x.split(/\s+/), x) }));
  S.push({ k: 'end', h: tqPlain(e.t) });
  return S;
}
/* tap the tiles in order; a wrong tile shakes, the right ones move up into the sentence */
function tqBuild(sl) {
  const want = sl.x.split(/\s+/), line = $('#tqLine'), got = [];
  const paint = () => { line.innerHTML = got.length ? got.map(w => `<span>${esc(w)}</span>`).join(' ') : '&nbsp;'; };
  app.querySelectorAll('.tq-tile').forEach(t => t.onclick = () => {
    if (t.dataset.w === want[got.length]) { got.push(t.dataset.w); t.classList.add('used'); t.disabled = true; paint(); NL.haptic && NL.haptic();
      if (got.length === want.length) { line.classList.add('done'); NL.sfx && NL.sfx('done'); } }
    else { t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); } });
}
/* student handout: the same student-safe slides, printed without any answers */
function tqHandout(code, it) {
  const e = G()[code], S = tqSlides(code), gaps = S.filter(x => x.k === 'gap'), abs = S.filter(x => x.k === 'ab'), bs = S.filter(x => x.k === 'build');
  const el = document.createElement('div'); el.className = 'tq-hand'; el.id = 'tqHandout'; el.style.setProperty('--uh', hue(it.unit.n));
  el.innerHTML = `<header><h1>${esc(tqPlain(e.t))}</h1><span>Name ______________________ &nbsp; Date __________</span></header>
    ${tqTime(e.t)}${e.form ? tqPattern(e.form) : ''}
    ${gaps.length ? `<h3>1 · Complete</h3><ol>${gaps.map(g => `<li>${esc(tqPlain(g.q)).replace('_____', '<span class="tq-hgap"></span>')}</li>`).join('')}</ol>` : ''}
    ${abs.length ? `<h3>${gaps.length ? 2 : 1} · Tick the right one</h3><ol>${abs.map(a => { const o = a.rightFirst ? [tqPlain(a.r), a.w] : [a.w, tqPlain(a.r)]; return `<li>${a.ctx ? `<i class="tq-hctx">${esc(a.ctx)}</i><br>` : ''}<span class="tq-hbox"></span>${esc(o[0])}<br><span class="tq-hbox"></span>${esc(o[1])}</li>`; }).join('')}</ol>` : ''}
    ${bs.length ? `<h3>${1 + !!gaps.length + !!abs.length} · Put the words in order</h3><ol>${bs.map(x => `<li><span class="tq-hw">${x.w.map(esc).join(' / ')}</span><span class="tq-hline"></span></li>`).join('')}</ol>` : ''}
    <h3>Your turn · write two sentences about you</h3><div class="tq-hline"></div><div class="tq-hline"></div>`;
  nlPrint('tq-hprint', `Handout ${label(it)} – ${tqPlain(e.t)}`, el);
}
/* who answers? a random present student of the current group, no repeats until everyone has had a turn (per page visit) */
function tqPicker() {
  let pool = [], used = new Set();
  const all = () => { try { return presentStudents(toolsGid()).map(st => st.name); } catch (e) { return []; } };
  return { has: () => all().length > 0, next: () => { const a = all(); if (!a.length) return ''; pool = a.filter(n => !used.has(n)); if (!pool.length) { used.clear(); pool = a; }
    const n = pool[Math.floor(Math.random() * pool.length)]; used.add(n); return n; } };
}
/* pair-talk countdown on the last slide; tap again to restart */
let tqTick = null;
function tqTimer(el, secs) {
  clearInterval(tqTick); const end = Date.now() + secs * 1000, lab = el.querySelector('span'), fg = el.querySelector('.fg'); el.classList.remove('done'); el.classList.add('run');
  const draw = () => { const left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (!el.isConnected) { clearInterval(tqTick); return; }
    lab.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; fg.style.strokeDashoffset = 100 - left / secs * 100;
    if (!left) { clearInterval(tqTick); el.classList.remove('run'); el.classList.add('done'); lab.textContent = 'Time!'; try { NL.sfx && NL.sfx('chime'); } catch (e) {} } };
  draw(); tqTick = setInterval(draw, 250);
}
/* a unit review deck: practice slides from every topic of the unit, mixed in a fixed order, at most 16 */
function tqUnitSlides(ts, n) {
  const pool = ts.flatMap(t => tqSlides(t.c).filter(x => /^(ab|gap|build)$/.test(x.k)));
  const by = { ab: [], gap: [], build: [] }; tqShuffle(pool, 'U' + n).forEach(x => by[x.k].push(x));
  const mix = []; while (mix.length < 16 && (by.ab.length || by.gap.length || by.build.length)) ['ab', 'gap', 'ab', 'build'].forEach(k => { if (mix.length < 16 && by[k].length) mix.push(by[k].shift()); });
  return [{ k: 'title', h: `Unit ${n} review` }, ...mix, { k: 'end', h: `Unit ${n} review` }];
}
function tqClass(code) {
  const unitN = /^U\d+$/.test(code) ? +code.slice(1) : 0, uts = unitN ? tqTopics().filter(t => t.unit.n === unitN) : null;
  const e = unitN ? { t: `Unit ${unitN} review` } : G()[code], it = unitN ? (uts[0] && uts[0]) : item(code);
  if (!e || !it || (unitN && !uts.length)) { location.hash = '#/ts'; return; }
  const back = unitN ? '#/ts' : `#/ts/${code}`;
  const S = unitN ? tqUnitSlides(uts, unitN) : tqSlides(code), pick = tqPicker(); let i = 0;
  const html = sl => {
    if (sl.k === 'title') return `<div class="tq-s tq-st"><span class="tq-sk">Today</span><h1>${esc(sl.h)}</h1></div>`;
    if (sl.k === 'look') return `<div class="tq-s"><span class="tq-sk">Look · ${sl.n} / ${sl.of}</span><p class="tq-big">${tqMark(sl.x)}</p></div>`;
    if (sl.k === 'time') return `<div class="tq-s"><span class="tq-sk">Picture it</span>${tqTime(sl.t)}</div>`;
    if (sl.k === 'pattern') return `<div class="tq-s"><span class="tq-sk">The pattern</span>${tqPattern(sl.f)}</div>`;
    if (sl.k === 'ab') { const A = sl.rightFirst ? [tqMark(sl.r), 1] : [esc(sl.w), 0], B = sl.rightFirst ? [esc(sl.w), 0] : [tqMark(sl.r), 1];
      return `<div class="tq-s"><span class="tq-sk">Which is right?</span>${sl.ctx ? `<span class="tq-ctx">${esc(sl.ctx)}</span>` : ''}<div class="tq-ab">${[A, B].map(([h, ok], k) => `<div class="tq-opt" data-ok="${ok}"><span class="tq-L">${'AB'[k]}</span><p>${h}</p></div>`).join('')}</div><button class="tq-rev">Show the answer</button><span hidden></span></div>`; }
    if (sl.k === 'gap') return `<div class="tq-s"><span class="tq-sk">Your turn</span><p class="tq-big">${tqMark(sl.q).replace('_____', '<span class="tq-gap">_____</span>')}</p><button class="tq-rev">Show the answer</button><p class="tq-big tq-good" hidden>${tqMark(sl.full)}</p></div>`;
    if (sl.k === 'build') return `<div class="tq-s"><span class="tq-sk">Build it</span><p class="tq-big tq-line" id="tqLine">&nbsp;</p>
      <div class="tq-tiles">${sl.w.map((w, k) => `<button class="tq-tile" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>`;
    return `<div class="tq-s tq-st"><span class="tq-sk">Well done</span><h1>${esc(sl.h)}</h1><p class="tq-sub">Now use it: tell your partner three sentences.</p><button class="tq-timer" id="tqTim"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" class="bg"/><circle cx="22" cy="22" r="19" class="fg" pathLength="100"/></svg><span>1:00</span></button></div>`;
  };
  document.documentElement.classList.add('tq-full');
  app.innerHTML = `<div class="tq-stage" style="--tqz:${tqZoom()};--uh:${hue(it.unit.n)}"><div class="tq-bar"><button class="tq-hp tq-zb" aria-label="Text size">Aa</button><a class="tq-x" href="${back}" aria-label="Close">×</a>${unitN ? '' : `<button class="tq-hp" id="tqHand" aria-label="Print a student handout">${NL.ic('print')}</button>`}<div class="tq-dots">${S.map((_, k) => `<i data-k="${k}" role="button" tabindex="-1" aria-label="Slide ${k + 1} of ${S.length}"></i>`).join('')}</div></div>
    <div class="tq-slide" id="tqSl" role="region" aria-live="polite" aria-label="Slide"></div>
    <div class="tq-ctl"><button class="tq-b" id="tqP" aria-label="Back">‹</button><button class="tq-b tq-n" id="tqN" aria-label="Next">›</button></div></div>`;
  const show = () => { $('#tqSl').innerHTML = html(S[i]) + (pick.has() && /^(gap|ab|build)$/.test(S[i].k) ? `<button class="tq-who" id="tqWho">${NL.ic('users')}<span>Who answers?</span></button>` : '');
    const w = $('#tqWho'); if (w) w.onclick = () => { const n = pick.next(); w.querySelector('span').textContent = n; w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop'); }; app.querySelectorAll('.tq-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
    app.querySelectorAll('.tq-rev').forEach(b => b.onclick = () => { b.hidden = true; b.nextElementSibling.hidden = false; b.nextElementSibling.tabIndex = -1; b.nextElementSibling.focus({ preventScroll: true }); const q = b.parentNode.querySelector('.tq-q'); if (q) q.classList.add('tq-bad');
      b.parentNode.querySelectorAll('.tq-opt').forEach(o => o.classList.add(o.dataset.ok === '1' ? 'ok' : 'no')); });
    if (S[i].k === 'build') tqBuild(S[i]);
    const tm = $('#tqTim'); if (tm) tm.onclick = () => tqTimer(tm, 60); };
  const go = d => { const r = app.querySelector('.tq-rev:not([hidden])'); if (d > 0 && r) { r.click(); return; } i = Math.max(0, Math.min(S.length - 1, i + d)); show(); };
  if (!unitN) $('#tqHand').onclick = () => tqHandout(code, it);
  app.querySelectorAll('.tq-dots i').forEach(d => d.onclick = () => { i = +d.dataset.k; show(); });
  app.querySelector('.tq-zb').onclick = () => { const z = tqZoom(1); app.querySelector('.tq-stage').style.setProperty('--tqz', z); };
  $('#tqP').onclick = () => go(-1); $('#tqN').onclick = () => go(1);
  const key = ev => { if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') { ev.preventDefault(); go(1); } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') go(-1); else if (ev.key === 'Home') { i = 0; show(); } else if (ev.key === 'End') { i = S.length - 1; show(); }
    else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); location.hash = back; } };
  addEventListener('keydown', key, true);
  /* swipe, or tap the side edges of the slide (buttons inside the slide keep their own taps) */
  const sl = $('#tqSl'); let x0 = null, y0 = 0;
  sl.addEventListener('pointerdown', ev => { x0 = ev.clientX; y0 = ev.clientY; });
  sl.addEventListener('pointerup', ev => { if (x0 == null || ev.target.closest('button')) { x0 = null; return; } const dx = ev.clientX - x0, dy = ev.clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) { const w = sl.clientWidth; if (ev.clientX > w * .72) go(1); else if (ev.clientX < w * .28) go(-1); } });
  const prev = pageCleanup; pageCleanup = () => { clearInterval(tqTick); removeEventListener('keydown', key, true); document.documentElement.classList.remove('tq-full'); prev && prev(); };
  show();
}

(function () {
  const css = `
.tq-now{display:flex;flex-direction:column;gap:4px;padding:18px;border-radius:20px;margin-bottom:8px;text-decoration:none;color:#fff;
  background:linear-gradient(150deg,hsl(var(--uh) 60% 46%),hsl(var(--uh) 55% 34%))}
.tq-now .tq-k{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.8}
.tq-now b{font-size:24px;line-height:1.15}.tq-now .tq-go{font-size:13px;font-weight:600;opacity:.85;margin-top:6px}
.tq-list{padding:4px 12px}
.tq-row{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line);color:inherit;text-decoration:none}
.tq-row:first-child{border-top:0}
.tq-code{flex:none;min-width:46px;text-align:center;padding:4px 8px;border-radius:999px;font-size:12px;font-weight:800;color:hsl(var(--uh) 55% 40%);background:hsl(var(--uh) 70% 50% / .12)}
.tq-t{flex:1;min-width:0;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:root[data-theme=dark] .tq-code{color:hsl(var(--uh) 80% 72%);background:hsl(var(--uh) 60% 50% / .18)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .tq-code{color:hsl(var(--uh) 80% 72%);background:hsl(var(--uh) 60% 50% / .18)}}
.tq-seen svg{width:18px;height:18px;stroke:var(--green);fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.tq-hl{color:var(--accent)}
.tq-ut{font-weight:600;text-transform:none;letter-spacing:0;opacity:.6;margin-left:8px}
.tq-gl{flex:none;width:58px;height:16px;fill:hsl(var(--uh,220) 55% 48%)}.tq-gl .a{stroke:var(--line);stroke-width:1.2}.tq-gl .n{stroke:var(--accent);stroke-width:1.2;stroke-dasharray:2 1.5}.tq-gl .w{fill:none;stroke:hsl(var(--uh,220) 55% 48%);stroke-width:2}
.tq-gcs{display:flex;gap:6px;overflow-x:auto;margin:0 0 8px;padding-bottom:2px}.tq-gc{flex:none;display:flex;align-items:center;gap:6px;padding:7px 11px;border-radius:999px;background:var(--card);color:inherit;text-decoration:none;font-size:12.5px}.tq-gc span{opacity:.6}.tq-gc b{font-size:13px}.tq-gc svg{width:14px;height:14px;stroke:var(--green);fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.tq-units h3{display:flex;align-items:baseline}.tq-rv{margin-left:auto;font-size:11.5px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--accent);text-decoration:none}
.tq-lv{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--card);margin-bottom:10px}.tq-lv button{flex:1;border:0;border-radius:9px;padding:7px;font:inherit;font-weight:800;font-size:13px;background:none;color:inherit;opacity:.55;cursor:pointer}.tq-lv button.on{background:var(--accent);color:#fff;opacity:1}
.tq-fbk{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin:18px 0 8px;padding:12px;border:1px dashed var(--line);border-radius:14px;background:none;color:inherit;font:inherit;font-weight:700;opacity:.75;cursor:pointer}.tq-fbk svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tq-sum{font-size:12.5px;opacity:.55;margin:0 4px 4px}.tq-seen{display:flex;align-items:center;gap:4px}.tq-seen em{font-style:normal;font-size:11px;font-weight:700;color:var(--green)}
.tq-go{display:flex;align-items:center;gap:6px}.tq-go svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.tq-say ol{margin:0;padding:0;list-style:none;counter-reset:r}.tq-say li{counter-increment:r;position:relative;padding:9px 0 9px 36px;border-top:1px solid var(--line);font-size:15.5px;line-height:1.4}.tq-say li:first-child{border-top:0;padding-top:2px}
.tq-say li::before{content:counter(r);position:absolute;left:0;top:8px;width:24px;height:24px;border-radius:50%;background:hsl(var(--uh) 60% 50% / .16);color:hsl(var(--uh) 55% 38%);font-weight:800;font-size:13px;display:grid;place-items:center}.tq-say li:first-child::before{top:1px}
.tq-say span{display:block;font-weight:600}.tq-say em{display:block;font-style:normal;margin-top:3px;font-size:14.5px;opacity:.75}.tq-say .tq-hl{font-weight:800;color:hsl(var(--uh) 55% 40%);background:none;padding:0}
[data-theme=dark] .tq-say li::before{color:hsl(var(--uh) 70% 72%)}[data-theme=dark] .tq-say .tq-hl{color:hsl(var(--uh) 70% 70%)}
@media (min-width:1100px){.tq-wrap>.tq-say{grid-column:1/-1}.tq-say ol{columns:2;column-gap:28px}.tq-say li{break-inside:avoid}}
@media print{html.tq-print .tq-say{column-span:all}html.tq-print .tq-say ol{columns:2;column-gap:20px}html.tq-print .tq-say li{break-inside:avoid;padding:3px 0 3px 26px;font-size:9.5pt}html.tq-print .tq-say li::before{width:18px;height:18px;font-size:9pt;top:3px}html.tq-print .tq-say em{font-size:9pt;margin-top:0}}
.tq-hero{padding:20px;border-radius:20px;margin-bottom:14px;background:linear-gradient(150deg,hsl(var(--uh) 60% 46%),hsl(var(--uh) 55% 32%));color:#fff}
.tq-hero .tq-k{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.8}
.tq-hero h2{font-size:28px;line-height:1.1;margin:6px 0 8px}.tq-hero p{margin:0;font-size:15px;line-height:1.45;opacity:.95}
.tq-hero .tq-hl{color:#fff;background:rgba(255,255,255,.18);padding:0 4px;border-radius:5px}
.tq-sec{background:var(--card);border-radius:14px;padding:14px 16px;margin-bottom:12px}
.tq-sec h4{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;opacity:.65}
.tq-sec h4 svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tq-pat{display:flex;flex-direction:column;gap:6px}
.tq-ph,.tq-pr{display:grid;grid-template-columns:76px repeat(var(--cols),minmax(0,1fr));gap:8px;align-items:stretch}
.tq-pk{align-self:center}
.tq-ph span{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.55}
.tq-pk{font-weight:800;font-size:13px;opacity:.7}
.tq-pc{background:var(--card2);border-radius:10px;padding:8px 10px;font-size:15px;line-height:1.35}
.tq-pl{display:none;font-style:normal;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.5}
.tq-pc .tq-hl{background:color-mix(in srgb,var(--accent) 14%,transparent);padding:0 1px;border-radius:3px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
@media (max-width:560px){.tq-ph,.tq-pr{grid-template-columns:repeat(var(--cols),minmax(0,1fr))}.tq-ph span:first-child{display:none}.tq-pk{grid-column:1/-1;margin-top:4px}.tq-pc{font-size:14px;padding:7px 8px}
  .tq-pat.wide .tq-ph{display:none}.tq-pat.wide .tq-pr{grid-template-columns:1fr}.tq-pat.wide .tq-pl{display:block}}
.tq-traps{display:flex;flex-direction:column;gap:10px}
.tq-trap{display:flex;flex-wrap:wrap;column-gap:8px;row-gap:2px;align-items:baseline}.tq-trap small{flex-basis:100%}
.tq-w{color:var(--accent);text-decoration:line-through;text-decoration-thickness:2px;font-weight:600}
.tq-arr{opacity:.4}.tq-r{color:var(--green);font-weight:700}.tq-r .tq-hl{color:inherit;text-decoration:underline}
.tq-trap small{grid-column:1/-1;font-size:12.5px;opacity:.65}
.tq-steps{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px;font-size:14.5px;line-height:1.4}
.tq-ccq p{margin:0 0 8px;font-size:14.5px}.tq-ccq b{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;font-size:12.5px;background:color-mix(in srgb,var(--green) 16%,transparent);color:var(--green)}
.tq-scope{display:grid;gap:8px}.tq-scope p{margin:0;font-size:14px;line-height:1.4;padding:8px 10px;border-radius:10px;background:var(--card2)}
.tq-scope b{display:block;font-size:11px;letter-spacing:.07em;text-transform:uppercase;margin-bottom:2px}
.tq-scope .yes b{color:var(--green)}.tq-scope .no b{color:var(--amber)}
@media (min-width:700px){.tq-scope{grid-template-columns:1fr 1fr}}
.tq-mode{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--card);margin-bottom:12px}.tq-mode button{flex:1;border:0;border-radius:9px;padding:8px;font:inherit;font-weight:700;font-size:13px;background:none;color:inherit;opacity:.6;cursor:pointer}.tq-mode button.on{background:var(--card2);opacity:1}
.tq-quick .tq-sec:not(.tq-keep){display:none}.tq-quick .tq-trap small{display:none}
@media print{html.tq-print .tq-mode{display:none!important}html.tq-print .tq-quick .tq-sec{display:block!important}html.tq-print .tq-quick .tq-trap small{display:block!important}}
.tq-wrap .tq-time svg{max-height:84px}
@media (min-width:1100px){.tq-wrap{display:grid;grid-template-columns:1fr 1fr;gap:0 14px;align-items:start;max-width:1240px}
  .tq-wrap>:is(.tq-mode,.tq-hero,.btn,.tq-nav,.tq-tip){grid-column:1/-1}.tq-wrap>.tq-sec:has(.tq-time),.tq-wrap>.tq-sec:has(.tq-pat){grid-column:1/-1}}
@media print{html.tq-print #app>.tq-wrap{display:block!important}}
.tq-nav{display:flex;justify-content:space-between;gap:12px;margin:14px 2px 0;font-size:13px}.tq-nav a{color:inherit;opacity:.65;text-decoration:none;max-width:48%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tq-nav a:last-child{text-align:right}
.tq-full .dock{display:none!important}
.tq-full body{padding-left:0!important}
.tq-stage{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;background:var(--bg);padding:max(12px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom))}
.tq-bar{display:flex;align-items:center;gap:14px}
.tq-x{font-size:30px;line-height:1;color:inherit;text-decoration:none;opacity:.5;width:36px}
.tq-dots{flex:1;display:flex;gap:4px}.tq-dots i{flex:1;height:4px;border-radius:4px;background:var(--line);cursor:pointer;position:relative}.tq-dots i::after{content:'';position:absolute;inset:-12px 0}.tq-dots i.on{background:hsl(var(--uh) 60% 50%)}
.tq-zb{order:2;width:auto!important;padding:0 8px;font:800 15px system-ui;margin-left:auto}.tq-zb+.tq-x{order:0}.tq-hp:not(.tq-zb){margin-left:0}
.tq-s{zoom:var(--tqz,1)}
.tq-slide{flex:1;touch-action:pan-y;user-select:none;-webkit-user-select:none;display:flex;align-items:center;justify-content:center;overflow:auto}
.tq-s{width:min(100%,980px);display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px}
.tq-sk{font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:hsl(var(--uh) 55% 45%)}
.tq-st h1{font-size:clamp(34px,8vw,84px);line-height:1.05;margin:0}
.tq-sub{font-size:clamp(16px,2.4vw,24px);opacity:.7;margin:0}
.tq-big{font-size:clamp(26px,5.2vw,60px);line-height:1.2;margin:0;font-weight:600}
.tq-big .tq-hl{color:hsl(var(--uh) 60% 45%)}
.tq-bad{text-decoration:line-through wavy color-mix(in srgb,var(--accent) 70%,transparent);text-decoration-thickness:2px}
.tq-good{color:var(--green)}.tq-good .tq-hl{color:inherit;text-decoration:underline}
.tq-gap{color:hsl(var(--uh) 60% 45%);letter-spacing:.05em}
.tq-rev{font:inherit;font-weight:700;font-size:15px;padding:10px 18px;border-radius:999px;border:1.5px dashed var(--line);background:transparent;color:inherit;cursor:pointer}
.tq-s .tq-pat{width:100%;text-align:left}.tq-s .tq-pc{font-size:clamp(16px,2.6vw,28px)}
.tq-ctx{font-size:clamp(14px,2vw,22px);font-style:italic;opacity:.7;margin-top:-8px}
.tq-ab{display:grid;grid-template-columns:1fr 1fr;gap:clamp(10px,2vw,24px);width:100%}
.tq-opt{position:relative;padding:clamp(16px,3vw,36px) clamp(14px,2.4vw,28px) clamp(14px,2.4vw,28px);border-radius:20px;background:var(--card);border:3px solid transparent;transition:border-color .25s,opacity .25s,transform .25s}
.tq-L{position:absolute;top:10px;left:14px;font-weight:800;font-size:clamp(14px,1.8vw,20px);opacity:.45}
.tq-opt p{margin:0;font-size:clamp(20px,3.6vw,44px);font-weight:600;line-height:1.2}.tq-opt .tq-hl{color:inherit;font-weight:inherit}
.tq-opt.ok{border-color:var(--green)}.tq-opt.ok p{color:var(--green)}.tq-opt.ok .tq-hl{text-decoration:underline}
.tq-opt.no{opacity:.45}.tq-opt.no p{text-decoration:line-through;text-decoration-color:var(--accent)}
@media (max-width:560px){.tq-ab{grid-template-columns:1fr}}
.tq-line{min-height:1.3em;border-bottom:3px dashed var(--line);padding:0 12px;transition:color .3s}
.tq-line span{animation:tqIn .25s cubic-bezier(.2,.8,.2,1)}.tq-line.done{color:var(--green);border-color:transparent}
.tq-tiles{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.tq-tile{font:inherit;font-weight:700;font-size:clamp(18px,3.4vw,34px);padding:10px 18px;border-radius:14px;border:0;background:var(--card);color:inherit;box-shadow:0 2px 0 var(--line);cursor:pointer;transition:opacity .2s,transform .15s}
.tq-tile.used{opacity:.18;transform:scale(.92)}.tq-tile.nope{animation:tqNo .32s}
@keyframes tqIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes tqNo{0%,100%{transform:none}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@media (prefers-reduced-motion:reduce){.tq-line span,.tq-tile.nope{animation:none}}
:root[data-theme=dark] .tq-sk,.tq-big .tq-hl,.tq-gap{color:hsl(var(--uh) 75% 72%)}
:root[data-theme=dark] .tq-tile{background:#2a2925;box-shadow:0 2px 0 #3a3934}
:root[data-theme=dark] .tq-dots i.on{background:hsl(var(--uh) 70% 62%)}
:root[data-theme=dark] .tq-n{background:hsl(var(--uh) 60% 52%)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .tq-sk,.tq-big .tq-hl,.tq-gap{color:hsl(var(--uh) 75% 72%)}:root:not([data-theme=light]) .tq-tile{background:#2a2925;box-shadow:0 2px 0 #3a3934}:root:not([data-theme=light]) .tq-dots i.on{background:hsl(var(--uh) 70% 62%)}:root:not([data-theme=light]) .tq-n{background:hsl(var(--uh) 60% 52%)}}
.tq-time{display:flex;flex-direction:column;gap:10px;width:100%}
.tq-trow{display:grid;grid-template-columns:150px 1fr;gap:10px;align-items:center}
.tq-tn{font-weight:800;font-size:13.5px;line-height:1.2;text-align:left}.tq-tn small{display:block;font-weight:500;font-size:12px;opacity:.6;margin-top:2px}
.tq-time svg{width:100%;height:auto;overflow:visible}
.tq-ax{stroke:var(--line);stroke-width:2;fill:none}.tq-ax:is(path){fill:none}
.tq-now{stroke:var(--accent);stroke-width:2;stroke-dasharray:3 3}.tq-nl{fill:var(--accent);font:800 10px system-ui;letter-spacing:.1em;text-anchor:middle}
.tq-td{fill:hsl(var(--uh,220) 60% 50%)}.tq-td.sm{r:5}.tq-td.hit{fill:var(--accent)}
.tq-tw{fill:none;stroke:hsl(var(--uh,220) 60% 50%);stroke-width:3;stroke-linecap:round}
.tq-ts{stroke:hsl(var(--uh,220) 60% 50%);stroke-width:3}.tq-ts.dash{stroke-dasharray:4 6;opacity:.6}.tq-ta{fill:hsl(var(--uh,220) 60% 50%)}
.tq-tb{fill:none;stroke:hsl(var(--uh,220) 60% 50%);stroke-width:2;opacity:.45}
.tq-tk{stroke:currentColor;stroke-width:2;opacity:.55}.tq-tl{fill:currentColor;opacity:.6;font:600 11px system-ui;text-anchor:middle}.tq-tl.end{opacity:.35;text-anchor:start}.tq-tl.end:last-of-type{text-anchor:end}
@media (max-width:560px){.tq-trow{grid-template-columns:1fr;gap:2px}}
.tq-s .tq-time{max-width:1200px;gap:clamp(10px,3vh,34px)}.tq-s .tq-trow{grid-template-columns:minmax(150px,24%) 1fr}
.tq-s .tq-tl{font-size:14px}.tq-s .tq-nl{font-size:13px}
.tq-s .tq-tw{stroke-dasharray:600;stroke-dashoffset:600;animation:tqDraw .9s .25s ease-out forwards}
.tq-s .tq-td{transform-box:fill-box;transform-origin:center;transform:scale(0);animation:tqPop .35s .6s cubic-bezier(.3,1.6,.5,1) forwards}
.tq-s .tq-td.sm:nth-of-type(2){animation-delay:.7s}.tq-s .tq-td.sm:nth-of-type(3){animation-delay:.8s}.tq-s .tq-td.sm:nth-of-type(4){animation-delay:.9s}.tq-s .tq-td.sm:nth-of-type(5){animation-delay:1s}.tq-s .tq-td.sm:nth-of-type(6){animation-delay:1.1s}.tq-s .tq-td.sm:nth-of-type(7){animation-delay:1.2s}
@keyframes tqDraw{to{stroke-dashoffset:0}}@keyframes tqPop{to{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.tq-s .tq-tw{animation:none;stroke-dashoffset:0}.tq-s .tq-td{animation:none;transform:none}}.tq-s .tq-tn{font-size:clamp(14px,2.2vw,22px)}.tq-s .tq-tn small{font-size:clamp(12px,1.6vw,16px)}
@media print{
  html.tq-print{--accent:#c8402a;--green:#1d7f46;--amber:#a86d12;--line:#d9d6cf;--card:#fff;--card2:#f4f4f2;--text:#111;color-scheme:light}
  html.tq-print,html.tq-print body{background:#fff!important;color:#111!important;border:0!important;outline:0!important;box-shadow:none!important}
  html.tq-print body>*:not(#app),html.tq-print #app>*:not(.tq-wrap),html.tq-print .tq-wrap>.btn,html.tq-print .tq-nav{display:none!important}
  html.tq-print #app{padding:0!important;max-width:none!important;margin:0!important}
  html.tq-print #app>.tq-wrap{display:block!important;padding:11mm 13mm;columns:2;column-gap:8mm;font-size:10.5pt}
  html.tq-print .tq-hero{column-span:all;background:none!important;color:#111;border:2px solid hsl(var(--uh) 55% 40%);border-radius:10px;padding:10px 14px;margin-bottom:10px}
  html.tq-print .tq-hero h2{font-size:18pt;color:hsl(var(--uh) 55% 35%)}html.tq-print .tq-hero .tq-hl{background:none;color:hsl(var(--uh) 55% 35%);font-weight:800}
  html.tq-print .tq-sec,html.tq-print .tq-tip{break-inside:avoid;background:none!important;border:1px solid #ddd;border-radius:8px;padding:8px 10px;margin:0 0 8px}
  html.tq-print .tq-pc,html.tq-print .tq-scope p{background:#f4f4f2!important;font-size:9.5pt;padding:5px 7px}
  html.tq-print .tq-steps,html.tq-print .tq-ccq p{font-size:9.5pt}html.tq-print .tq-time .tq-trow{grid-template-columns:1fr}
  html.tq-print *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}
.tq-hp{margin-left:auto;order:3;width:36px;height:36px;border:0;background:none;color:inherit;opacity:.45;cursor:pointer}.tq-hp svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tq-hand{display:none}
@media print{
  html.tq-hprint{--accent:#c8402a;--green:#1d7f46;--line:#d9d6cf;--card:#fff;--card2:#f4f4f2;--text:#111;color-scheme:light}
  html.tq-hprint body{background:#fff!important;color:#111!important}
  html.tq-hprint body>*:not(.tq-hand){display:none!important}
  html.tq-hprint body>#tqHandout{display:block!important;padding:12mm 14mm;font-size:11.5pt;color:#111}
  .tq-hand header{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid hsl(var(--uh) 55% 40%);padding-bottom:6px;margin-bottom:10px}
  .tq-hand h1{font-size:18pt;margin:0;color:hsl(var(--uh) 55% 35%)}.tq-hand header span{font-size:10pt}
  .tq-hand h3{font-size:11.5pt;margin:12px 0 6px;color:hsl(var(--uh) 55% 35%)}
  .tq-hand ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:9px}
  .tq-hand .tq-time,.tq-hand .tq-pat{margin-bottom:8px;break-inside:avoid}.tq-hand .tq-pc{background:#f4f4f2!important;font-size:10pt;padding:5px 7px}
  .tq-hgap{display:inline-block;width:32mm;border-bottom:1px solid #333;margin:0 3px}
  .tq-hbox{display:inline-block;width:10px;height:10px;border:1.3px solid #333;border-radius:2px;margin-right:7px;vertical-align:-1px}
  .tq-hctx{font-size:10pt;opacity:.7}
  .tq-hw{display:block;font-weight:600;letter-spacing:.02em}.tq-hline{display:block;border-bottom:1px solid #999;height:20px}
  .tq-hand *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}
.tq-slide{position:relative}.tq-who{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;border:0;background:var(--card);color:inherit;font:inherit;font-weight:700;font-size:clamp(14px,2vw,22px);cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.tq-who svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.tq-who.pop{animation:tqPop2 .35s cubic-bezier(.3,1.6,.5,1)}
@keyframes tqPop2{from{transform:translateX(-50%) scale(.7)}to{transform:translateX(-50%) scale(1)}}
.tq-timer{display:flex;align-items:center;gap:12px;padding:8px 18px 8px 8px;border-radius:999px;border:0;background:var(--card);color:inherit;font:inherit;font-weight:800;font-size:clamp(20px,3vw,34px);cursor:pointer;font-variant-numeric:tabular-nums}
.tq-timer svg{width:clamp(40px,6vw,64px);height:clamp(40px,6vw,64px);transform:rotate(-90deg)}.tq-timer .bg{fill:none;stroke:var(--line);stroke-width:4}
.tq-timer .fg{fill:none;stroke:hsl(var(--uh) 60% 50%);stroke-width:4;stroke-dasharray:100;stroke-dashoffset:0;stroke-linecap:round;transition:stroke-dashoffset .25s linear}.tq-timer.done{color:var(--accent)}
.tq-s :focus{outline:none}.tq-s :focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:6px}
.tq-ctl{display:flex;justify-content:space-between;gap:12px}
.tq-b{width:64px;height:64px;border-radius:50%;border:0;font-size:32px;background:var(--card);color:inherit;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.tq-n{background:hsl(var(--uh) 60% 48%);color:#fff}
.tq-tip{display:flex;gap:10px;align-items:flex-start;padding:14px 16px;border-radius:14px;margin-bottom:14px;background:color-mix(in srgb,var(--amber) 12%,var(--card));border:1px solid color-mix(in srgb,var(--amber) 35%,transparent)}
.tq-tip svg{width:20px;height:20px;flex:none;stroke:var(--amber);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.tq-tip p{margin:0;font-size:14.5px;line-height:1.4}
@media (min-width:1024px){.tq-units{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:0 18px}}
.tq-ex{font-size:18px;margin:6px 0}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
