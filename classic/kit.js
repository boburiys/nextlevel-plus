/* v1.28: the Tools tab (#/toolbox), student slides (#/slides/<code> or #/slides/u<n>) and the wrap-up view
   (#/wrap/<code> or #/wrap/u<n>). Uses the app's globals (db, ITEMS, G, …) only at call time. */

/* the lesson the tools work on: the one you picked here, else the next lesson of the first group, else 1.1 */
function kitCode() {
  const k = sessionStorage.getItem('nl.kitC'); if (k && item(k)) return k;
  const g = groups()[0], nx = g && nextFor(g.id); return (nx || ITEMS[0]).c;
}
/* a level without a book yet (Kids 2): only the tools that need no lesson */
function renderToolboxBare() {
  const tile = (href, ic, t, sub, cls) => `<a class="kt ${cls}" href="${href}"><span class="kt-i">${NL.ic(ic)}</span><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</a>`;
  app.innerHTML = `<div class="top"><h1>Tools<small>${esc(LEVEL.info.name)}: the lesson tools come with the book</small></h1>${userBtnHTML()}</div>
    <h3>In class</h3><div class="ktg sm">${[['pick', 'users', 'Name picker'], ['teams', 'layers', 'Teams'], ['pairs', 'repeat', 'Pairs'], ['seats', 'home', 'Seating plan'], ['timer', 'clock', 'Timer'], ['noise', 'sound', 'Noise meter'], ['dice', 'star', 'Dice']].map(([k, ic, t]) => tile('#/tools/' + k, ic, t, '', 'k-class')).join('')}</div>
    <h3>Plan</h3><div class="ktg">${tile('#/bank', 'bulb', 'Hooks + energizers', `${(window.BANK || []).length} games and starters`, 'k-plan')}${tile('#/week', 'cal', 'Timetable', 'Class days and days off', 'k-plan')}</div>
    <h3>Track</h3><div class="ktg">${tile('scores.html', 'check', 'Scores', 'H · HA · P · NT · M for every class', 'k-track')}${tile('#/report', 'up', 'Weekly report', 'A picture to share', 'k-track')}${tile('#/docs', 'print', 'Documents', 'Who has brought what', 'k-track')}${tile('#/tick', 'check', 'Tick sheet', 'A printable list of names to tick', 'k-track')}</div>`;
}
function renderToolbox() {
  if (!ITEMS.length) return renderToolboxBare();
  const c = kitCode(), it = item(c), u = it.unit, me = USERS.active();
  const tile = (href, ic, t, sub, cls = '') => `<a class="kt ${cls}" href="${href}"><span class="kt-i">${NL.ic(ic)}</span><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</a>`;
  const hasG = !!G()[c], sp = window.studioOf && window.deckFor && studioOf(LEVEL.id, c);
  app.innerHTML = `<div class="top"><h1>Tools<small>Everything for class in one place</small></h1>${userBtnHTML()}</div>
    <button class="kt-for" id="ktFor" style="--uh:${hue(u.n)}"><span class="kt-code">${esc(label(it))}</span><span class="kt-ft"><b>${esc(it.review ? `Unit ${u.n} Review` : it.t)}</b><span>Unit ${u.n} · ${esc(u.t)} · tap to choose another lesson</span></span>${NL.ic('edit')}</button>
    <h3>Board + slides</h3>
    <div class="ktg">
      ${sp ? tile(`#/deck/${sp[0]}`, 'screens', 'Grammar slides', `${esc(sp[1].t)}: ${deckFor(sp[0]).slides.length} slides with teacher notes and PDF`, 'k-slides') : ''}
      ${hasG ? tile(`#/board/${c}`, 'teach', 'Board · for teachers', 'Grammar on the big screen: form, find the mistake, examples', 'k-board') : ''}
      ${tile(`#/slides/${c}`, 'screens', 'Slides · for students', `Today's lesson as slides: goal, words, grammar, tasks, homework`, 'k-slides')}
      ${tile(`#/slides/u${u.n}`, 'layers', `Unit ${u.n} slides`, 'The whole unit for students: every lesson, words, can-do list', 'k-slides')}
    </div>
    <h3>This lesson</h3>
    <div class="ktg">
      ${tile(`#/wrap/${c}`, 'plan', 'Lesson wrap-up', 'The lesson on one page: topic, grammar, words, book, homework', 'k-wrap')}
      ${tile(`#/wrap/u${u.n}`, 'steps', `Unit ${u.n} wrap-up`, 'All lessons of the unit on one page', 'k-wrap')}
      ${(window.WORDS || {})[c] ? tile(`#/words/${c}`, 'book', 'Word wall', 'Flash cards and a spelling game', 'k-words') : ''}
      ${hasG && !it.cafe ? tile(`#/sheet/${c}`, 'print', 'Worksheet', 'A printable practice page + answer key', 'k-sheet') : ''}
      ${hasPlan(c) ? tile(`#/print/${c}`, 'print', 'Print the daily plan', 'Your paper planner as PDF', 'k-sheet') : ''}
      ${tile('#/quiz', 'star', 'Team quiz battle', 'Questions from the grammar you have taught', 'k-quiz')}
    </div>
    <h3>In class</h3>
    <div class="ktg sm">
      ${[['pick', 'users', 'Name picker'], ['teams', 'layers', 'Teams'], ['pairs', 'repeat', 'Pairs'], ['seats', 'home', 'Seating plan'], ['timer', 'clock', 'Timer'], ['noise', 'sound', 'Noise meter'], ['dice', 'star', 'Dice']].map(([k, ic, t]) => tile('#/tools/' + k, ic, t, '', 'k-class')).join('')}
    </div>
    <h3>Plan</h3>
    <div class="ktg">
      ${tile('#/planner/week/0', 'cal', 'Weekly planner', 'Fills itself in from your timetable', 'k-plan')}
      ${tile('#/planner/month/0', 'layers', 'Monthly planner', 'Units, tests, holidays', 'k-plan')}
      ${tile('#/week', 'cal', 'Timetable', 'Class days, days off, finish date', 'k-plan')}
      ${tile('#/bank', 'bulb', 'Hooks + energizers', `${(window.BANK || []).length} games and starters`, 'k-plan')}
      ${tile('#/planner', 'image', 'Your paper templates', 'Upload and request your style', 'k-plan')}
    </div>
    <h3>Track</h3>
    <div class="ktg">
      ${tile('scores.html', 'check', 'Scores', 'H · HA · P · NT · M for every class', 'k-track')}
      ${tile('#/tick', 'print', 'Tick sheet', 'A printable sheet per class to laminate: names, criteria, tick boxes', 'k-track')}
      ${tile('#/tests', 'target', 'Tests', 'Marks, averages, who passed', 'k-track')}
      ${tile('#/docs', 'folder', 'Documents', 'Contracts, forms, photos, passport copies: who still owes what', 'k-track')}
      ${tile('#/report', 'chat', 'Weekly report', 'A picture to share with parents or the school', 'k-track')}
      ${tile('#/insights', 'bolt', 'Insights', 'Who needs help, attendance, trends', 'k-track')}
    </div>
    <h3>Users</h3>
    <div class="card usr">${USERS.all().map(x => `<button class="usr-r${x.id === me.id ? ' on' : ''}" data-u="${x.id}"><span class="usr-a" style="background:${USERS.color(x.id)}">${esc(USERS.initial(x.name ? x : { name: 'Me' }))}</span><span class="usr-n"><b>${esc(x.name || 'Me')}</b><span>${x.id === me.id ? 'Using now' : 'Tap to switch'}</span></span></button>`).join('')}
      <a class="btn ghost" href="#/more">${NL.ic('plus')} Add or edit teachers</a></div>`;
  app.querySelectorAll('.usr-r').forEach(b => b.onclick = () => userSheet(b.dataset.u));
  $('#ktFor').onclick = () => sheet(`<h4>Tools for which lesson?</h4><select id="ktSel">${C.units.map(un => `<optgroup label="Unit ${un.n} · ${esc(un.t)}">${ITEMS.filter(i => i.unit === un).map(i => `<option value="${i.c}" ${i.c === c ? 'selected' : ''}>${esc(label(i))} ${esc(i.review ? '' : i.t)}</option>`).join('')}</optgroup>`).join('')}</select>
    <button class="btn" id="ktOk">${NL.ic('check')} Use this lesson</button><button class="btn ghost" id="ktNx">Back to the next lesson</button>`, (el, close) => {
    $('#ktOk', el).onclick = () => { sessionStorage.setItem('nl.kitC', $('#ktSel', el).value); close(); renderToolbox(); };
    $('#ktNx', el).onclick = () => { sessionStorage.removeItem('nl.kitC'); close(); renderToolbox(); }; });
}

/* ---------- slides: one presenter for the teacher board and the student slides ---------- */
function presentSlides(slides, o) {
  let i = 0, shown = false;
  document.documentElement.classList.add('board-on');
  app.innerHTML = `<div class="board${o.student ? ' stu' : ''}" style="--uh:${o.hue}"><div class="bd-bar"><a href="${o.back}" class="bd-x" aria-label="Close">${NL.ic('x')}</a><div class="bd-dots">${slides.map(() => '<i></i>').join('')}</div>${NL.canSay ? `<button class="bd-x bd-say" id="bdV" aria-label="Read aloud">${NL.ic('sound')}</button>` : ''}<span class="bd-n"></span></div>
    <div class="bd-s" id="bdS"></div><div class="bd-nav"><button id="bdP" aria-label="Back">‹</button><button id="bdN" aria-label="Next">›</button></div></div>`;
  const S = $('#bdS');
  const draw = (dir = 0) => { const sl = slides[i]; shown = !sl.reveal;
    S.className = 'bd-s bd-' + sl.k + (shown ? ' shown' : ''); S.innerHTML = sl.html;
    if (dir && !still()) S.animate([{ opacity: 0, transform: `translateX(${dir * 40}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
    app.querySelectorAll('.bd-dots i').forEach((d, k) => d.classList.toggle('on', k <= i)); $('.bd-n').textContent = `${i + 1} / ${slides.length}`; };
  const next = () => { if (!shown) { shown = true; S.classList.add('shown'); NL.sfx('pop'); return; } if (i < slides.length - 1) { i++; draw(1); NL.sfx('tap'); } };
  const prev = () => { if (i > 0) { i--; draw(-1); NL.sfx('soft'); } };
  $('#bdN').onclick = e2 => { e2.stopPropagation(); next(); }; $('#bdP').onclick = e2 => { e2.stopPropagation(); prev(); };
  const sayNow = () => { const sl = slides[i]; NL.say(sl.say ? sl.say(S, shown) : [...S.querySelectorAll('li,.bd-chip')].map(l => l.textContent).join('. ') || S.textContent, .88); };
  const bv = $('#bdV'); if (bv) bv.onclick = e2 => { e2.stopPropagation(); sayNow(); };
  S.onclick = ev => { const li = ev.target.closest('.bd-ex li,.bd-chip'); if (li && NL.canSay) { NL.say(li.textContent, .88); li.animate([{ background: 'hsl(var(--uh) 60% 55% / .18)' }, { background: '' }], 700); return; } next(); };
  const key = ev => { if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(ev.key)) { ev.preventDefault(); next(); } else if (['ArrowLeft', 'PageUp'].includes(ev.key)) { ev.preventDefault(); prev(); } else if (ev.key === 'Escape') location.hash = o.back; else if (ev.key === 's') sayNow(); };
  addEventListener('keydown', key);
  let sx = null; const pd = ev => { sx = ev.clientX; }, pu = ev => { if (sx == null) return; const dx = ev.clientX - sx; sx = null; if (Math.abs(dx) > 60) { dx < 0 ? next() : prev(); } };
  S.addEventListener('pointerdown', pd); S.addEventListener('pointerup', pu);
  draw();
  pageCleanup = () => { removeEventListener('keydown', key); document.documentElement.classList.remove('board-on'); NL.hush(); };
}
const kitCan = o => { const t = (o || '').trim(); return t ? `Can you ${t[0].toLowerCase() + t.slice(1).replace(/\.$/, '')}?` : ''; };
const kitHook = s => { const t = (s || '').trim(), i = t.indexOf(':'); return i > 0 && i < 60 ? [t.slice(0, i), t.slice(i + 1).trim()] : [t, '']; };
const kitNext = p => { const m = /Next class hook: "([^"]+)"/.exec(p.closure || ''); return m ? m[1] : ''; };
const kitAct = p => { const l = (p.structure || '').split('\n').find(x => /^Activities on today's topic:/.test(x)); return l ? l.replace(/^Activities on today's topic:\s*/, '') : ''; };
function kitFormTable(e) {
  return e.form ? `<table class="bd-form">${e.form.head.some(Boolean) ? `<tr>${e.form.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>` : ''}${e.form.rows.map(r => `<tr>${r.map((x, i) => `<td${i ? '' : ' class="k"'}>${gfmt(x)}</td>`).join('')}</tr>`).join('')}</table>` : `<p class="bd-g">${gfmt(e.gist || '')}</p>`;
}
function lessonSlides(c) {
  const it = item(c), u = it.unit, p = db.plans[c] || ((window.SEED || {}).plans || {})[c] || {}, e = G()[c], W = (window.WORDS || {})[c] || [], R = (window.GRAMMAR_RULES || {})[c] || [];
  const S = []; const add = (k, html, x = {}) => S.push({ k, html, ...x });
  add('stitle', `<div class="bd-k">${esc(label(it))} · Unit ${u.n} · ${esc(u.t)}</div><h1 class="bd-t">${esc(it.review ? `Unit ${u.n} Review` : it.t)}</h1><p class="bd-g"><span class="bd-tag">Today</span>${esc(it.o)}</p>`);
  if ((p.hook || '').trim()) { const [h, d] = kitHook(p.hook); add('big', `<div class="bd-k">Warm-up</div><h2 class="bd-h">${esc(h)}</h2>${d ? `<p class="bd-g sm">${esc(d)}</p>` : ''}`); }
  const plan = [it.g && !it.review ? (it.cafe ? `Phrases: ${it.g}` : `Grammar: ${it.g}`) : '', it.v ? `Words: ${it.v}` : '', it.pr ? `Pronunciation: ${it.pr}` : '', ...(it.s || '').split(' · ').map(x => x.trim()).filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1))].filter(Boolean);
  if (plan.length) add('list', `<div class="bd-k">Today's plan</div><ol class="bd-rules">${plan.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`);
  if (W.length) add('words', `<div class="bd-k">New words${it.v ? ' · ' + esc(it.v) : ''}</div><div class="bd-chips">${W.map(w => `<span class="bd-chip">${esc(w)}</span>`).join('')}</div>`);
  if (e) {
    add('title', `<div class="bd-k">${e.cafe ? 'Useful language' : 'Grammar'}</div><h1 class="bd-t sm">${esc(e.t)}</h1>${kitFormTable(e)}`);
    const ex = e.cafe ? e.phrases : e.ex; if (ex && ex.length) add('ex', `<div class="bd-k">${e.cafe ? 'Useful phrases' : 'Examples'}</div><ul class="bd-ex">${ex.map(x => `<li>${gfmt(x)}</li>`).join('')}</ul>`);
  }
  if (R.length) add('rules', `<div class="bd-k">Copy into your notebook</div><ol class="bd-rules">${R.map(r => `<li>${gfmt(r)}</li>`).join('')}</ol>`);
  const BQ = (((window.GRAMMAR_BOOK || {})[c] || {}).quiz || []).slice(0, 4);
  BQ.forEach((q, k) => add('big', `<div class="bd-k">Find the mistake · ${k + 1}/${BQ.length}</div><p class="bd-g">${esc(q)}</p><div class="bd-hint">Say the correct sentence</div>`));
  const act = kitAct(p); if (act) add('big', `<div class="bd-k">Your task</div><p class="bd-g">${esc(act[0].toUpperCase() + act.slice(1))}</p>`);
  if ((p.hw || '').trim()) add('big', `<div class="bd-k">Homework</div><p class="bd-g">${esc(p.hw)}</p>`);
  const nx = kitNext(p);
  add('stitle', `<div class="bd-k">Before you go</div><h2 class="bd-h">${esc(kitCan(it.o) || 'What did you learn today?')}</h2>${nx ? `<p class="bd-g sm"><span class="bd-tag">Next time</span>${esc(nx)}</p>` : ''}`);
  return S;
}
function unitSlides(n) {
  const u = C.units.find(x => x.n === n), L = ITEMS.filter(i => i.unit === u), S = [];
  S.push({ k: 'stitle', html: `<div class="bd-k">Unit ${n}</div><h1 class="bd-t">${esc(u.t)}</h1><ul class="bd-ex">${L.filter(i => !i.review).map(i => `<li>${esc(i.o)}</li>`).join('')}</ul>` });
  L.filter(i => !i.review).forEach(i => { const e = G()[i.c], W = ((window.WORDS || {})[i.c] || []).slice(0, 8);
    S.push({ k: 'lesson', html: `<div class="bd-k">${esc(i.c)} · ${esc(i.t)}${i.cafe ? ' · Café Hub' : ''}</div><h2 class="bd-h">${esc(i.o)}</h2>${e ? `<p class="bd-g sm"><span class="bd-tag">${e.cafe ? 'Phrases' : 'Grammar'}</span>${esc(e.t)}</p>` : ''}${W.length ? `<div class="bd-chips sm">${W.map(w => `<span class="bd-chip">${esc(w)}</span>`).join('')}</div>` : ''}` }); });
  if (u.writing) S.push({ k: 'big', html: `<div class="bd-k">Writing · p.${u.writing.p}</div><h2 class="bd-h">${esc(u.writing.t)}</h2><p class="bd-g sm"><span class="bd-tag">Focus</span>${esc(u.writing.k)}</p>` });
  S.push({ k: 'list', html: `<div class="bd-k">Unit ${n} · Can you…?</div><ul class="bd-can">${L.filter(i => !i.review).map(i => `<li>${esc(kitCan(i.o))}</li>`).join('')}</ul>` });
  return S;
}
function renderSlides(arg) {
  const m = /^u(\d+)$/.exec(arg || '');
  if (m) { const n = +m[1]; if (!C.units.some(x => x.n === n)) { location.hash = '#/toolbox'; return; } return presentSlides(unitSlides(n), { back: '#/toolbox', hue: hue(n), student: true }); }
  const it = item(arg); if (!it) { location.hash = '#/toolbox'; return; }
  presentSlides(lessonSlides(arg), { back: '#/toolbox', hue: hue(it.unit.n), student: true });
}

/* ---------- wrap-up: the lesson (or unit) on one page, as cards ---------- */
/* Wrap-up: Print and Download PDF (always on white paper, cards never cut in half) */
document.addEventListener('click', e => {
  const pr = e.target.closest('[data-wrprint]'), pd = e.target.closest('[data-wrpdf]'); if (!pr && !pd) return;
  const pg = document.querySelector('.wrap-pg'); if (!pg) return;
  const name = (pg.querySelector('.wr-h1') || {}).textContent || 'Wrap-up';
  if (pr) { const root = document.documentElement, th = root.dataset.theme; root.dataset.theme = 'light'; root.classList.add('wr-print');
    const done = () => { root.classList.remove('wr-print'); if (th) root.dataset.theme = th; else delete root.dataset.theme; removeEventListener('afterprint', done); };
    addEventListener('afterprint', done); setTimeout(() => { window.print(); setTimeout(done, 1500); }, 60); return; }
  wrapPdf(pd, name.trim().replace(/[^\w .-]+/g, '').replace(/\s+/g, ' ') + '.pdf');
});
// html2canvas can't read color(srgb …) from color-mix(): bake plain rgba() into the copy
function wrFixColors(root) {
  const rx = /color\(srgb ([-\d.e]+) ([-\d.e]+) ([-\d.e]+)(?: \/ ([-\d.e]+))?\)/g, to = (m, r, g, b, a) => `rgba(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)},${a == null ? 1 : a})`;
  const props = ['color', 'background-color', 'background-image', 'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color', 'box-shadow', 'outline-color', 'text-decoration-color', 'fill', 'stroke', 'caret-color', 'column-rule-color'];
  [root, ...root.querySelectorAll('*')].forEach(el => { const cs = getComputedStyle(el);
    props.forEach(pr => { const v = cs.getPropertyValue(pr); if (v && /color\(|oklch\(|oklab\(|lab\(|lch\(/.test(v)) { const nv = v.replace(rx, to); el.style.setProperty(pr, /color\(|ok|lab\(|lch\(/.test(nv) ? (pr === 'background-image' || pr === 'box-shadow' ? 'none' : 'transparent') : nv); } }); });
}
async function wrapPdf(btn, fname) {
  btn.disabled = true; toast('Making the PDF…');
  try {
    await Promise.all([loadScript('vendor/html2canvas.min.js'), loadScript('vendor/jspdf.umd.min.js')]); if (document.fonts) await document.fonts.ready;
    const W = 794, H = 1123, M = 36;   // A4 at 96 dpi, margin
    const host = document.createElement('div'); host.className = 'wr-pdfhost';
    host.style.cssText = `position:fixed;left:-10000px;top:0;width:${W - M * 2}px;padding:0 4px;box-sizing:border-box;background:#fff`;
    const cl = document.querySelector('.wrap-pg').cloneNode(true); cl.querySelectorAll('.top').forEach(x => x.remove());
    host.appendChild(cl); document.body.appendChild(host);
    const root = document.documentElement, th = root.dataset.theme; root.dataset.theme = 'light'; root.classList.add('wr-print');
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    wrFixColors(host);
    const top0 = host.getBoundingClientRect().top, total = host.scrollHeight, ph = H - M * 2;
    const blocks = [...host.querySelectorAll('.wr-c,.wr-h,.wr-h1,.wr-lead,.wr-crumb')].map(x => { const r = x.getBoundingClientRect(); return [r.top - top0, r.bottom - top0]; });
    const cuts = [0]; let y = 0;
    while (y + ph < total) { let c = y + ph;
      for (let g = 0; g < 6; g++) { const span = blocks.filter(([a, b]) => a < c && (b > c || a > c - 48)); if (!span.length) break; const m = Math.min(...span.map(([a]) => a)) - 6; if (m <= y + 120 || m >= c) break; c = m; }
      cuts.push(c); y = c; }
    cuts.push(total);
    const canvas = await html2canvas(host, { scale: 2, backgroundColor: '#ffffff', logging: false });
    root.classList.remove('wr-print'); if (th) root.dataset.theme = th; else delete root.dataset.theme; host.remove();
    const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true }), k = canvas.width / (W - M * 2), mm = 210 / W;
    for (let i = 0; i < cuts.length - 1; i++) {
      const sh = Math.round((cuts[i + 1] - cuts[i]) * k), part = document.createElement('canvas'); part.width = canvas.width; part.height = sh;
      const cx = part.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, part.width, sh); cx.drawImage(canvas, 0, Math.round(cuts[i] * k), canvas.width, sh, 0, 0, canvas.width, sh);
      if (i) pdf.addPage(); pdf.addImage(part.toDataURL('image/jpeg', 0.92), 'JPEG', M * mm, M * mm, (W - M * 2) * mm, (cuts[i + 1] - cuts[i]) * mm);
    }
    pdf.save(fname);
  } catch (err) { console.warn(err); toast('Could not make the PDF. Use Print instead.'); document.documentElement.classList.remove('wr-print'); }
  btn.disabled = false;
}
function renderWrap(arg) {
  const m = /^u(\d+)$/.exec(arg || '');
  if (m) return wrapUnit(+m[1]);
  const it = item(arg); if (!it) { location.hash = '#/toolbox'; return; }
  const c = arg, u = it.unit, p = db.plans[c] || ((window.SEED || {}).plans || {})[c] || {}, e = G()[c], W = (window.WORDS || {})[c] || [], R = (window.GRAMMAR_RULES || {})[c] || [];
  const card = (cls, k, t, d, span = '') => `<div class="wr-c ${cls}${span ? ' ' + span : ''}"><div class="wr-k">${k}</div><b class="wr-t">${t}</b>${d ? `<p>${d}</p>` : ''}</div>`;
  const first = s => { const t = (s || '').trim(), i = t.indexOf('. '); return i > 0 ? t.slice(0, i + 1) : t; };
  const sec = (t, body, cls = '') => body ? `<h3 class="wr-h">${t}</h3><div class="wr-g ${cls}">${body}</div>` : '';
  const ix = u.lessons.findIndex(l => l.c === c);
  const [hook, hookD] = kitHook(p.hook), [mid, midD] = kitHook(p.mid);
  const skills = (it.s || '').split(' · ').map(x => x.trim()).filter(Boolean);
  const kindOf = s => /^read/i.test(s) ? 'Reading' : /^listen/i.test(s) ? 'Listening' : /^watch/i.test(s) ? 'Video' : /^Key skill/i.test(s) ? 'Key skill' : /^Speaking Hub/i.test(s) ? 'Speaking Hub' : /^write/i.test(s) ? 'Writing' : 'Speaking';
  const wchunks = W.length ? [W.slice(0, Math.ceil(W.length / 3)), W.slice(Math.ceil(W.length / 3), Math.ceil(2 * W.length / 3)), W.slice(Math.ceil(2 * W.length / 3))].filter(x => x.length) : [];
  app.innerHTML = `<div class="wrap-pg" style="--uh:${hue(u.n)}">
    <div class="top"><a class="ibtn" href="#/toolbox" aria-label="Back">‹</a><span class="sp"></span><button class="ibtn" data-wrprint aria-label="Print">${NL.ic('print')}</button><button class="ibtn" data-wrpdf aria-label="Download PDF">${NL.ic('down')}</button><a class="ibtn" href="#/slides/${c}" aria-label="Student slides">${NL.ic('screens')}</a>${hasPlan(c) ? `<a class="ibtn" href="#/lesson/${c}" aria-label="Lesson plan">${NL.ic('plan')}</a>` : ''}</div>
    <div class="wr-crumb">${esc(db.settings.grade || LEVEL.info.grade)} ${esc(db.settings.subject || 'English')} · Unit ${u.n} ${esc(u.t)}${ix >= 0 ? ` · Lesson ${ix + 1}` : ''}</div>
    <h1 class="wr-h1">${esc(label(it))} ${esc(it.review ? '' : it.t)}</h1>
    <p class="wr-lead">${esc(p.objectives || it.o)}</p>
    ${sec('The lesson', card('dark', 'Topic', esc(p.topic || it.t), esc(it.o), 'w2') + card('', 'Unit', `${esc(label(it))} · SB ${esc(pages(it))}`, '') + card('', 'Grade', `${esc(db.settings.grade || LEVEL.info.grade)} · ${esc(LEVEL.info.name)}`, esc(LEVEL.info.book))
      + card('blue', 'Goal', `“${esc(kitCan(it.o))}”`, '', 'w2') + card('', 'Materials', esc(first(p.materials) || 'Student\'s Book, audio'), /^the same$/i.test((p.sm || '').trim()) ? '' : esc(p.sm || ''), 'w2'))}
    ${e ? sec(e.cafe ? 'Useful language · ' + esc(e.t) : 'Grammar · ' + esc(e.t),
      card('lav', 'Big idea', gfmt(e.gist || e.t), '', 'w4')
      + (e.form ? e.form.rows.slice(0, 4).map(r => card('lav', esc(r[0] || e.form.head[0] || ''), gfmt(r.slice(1).join(' · ') || r[0]), '')).join('') : '')
      + (e.phrases ? e.phrases.slice(0, 3).map(x => card('lav', 'Phrases', gfmt(x), '')).join('') : '')
      + (e.traps && e.traps.length ? card('lav', 'Watch for', e.traps.slice(0, 2).map(([w]) => `“${gfmt(w)}”`).join(' · '), e.traps.slice(0, 2).map(([, r]) => gfmt(r)).join(' · '), 'w2') : '')
      + (R.length ? card('lav', 'For the notebook', gfmt(R[0]), R[1] ? gfmt(R[1]) : '', 'w2') : '')) : ''}
    ${wchunks.length ? sec('Vocabulary' + (it.v ? ' · ' + esc(it.v) : ''), wchunks.map((ch, k) => card('green', ['New words', 'More words', 'And'][k], esc(ch.join(' · ')), '')).join('') + (it.pr ? card('green', 'Pronunciation', esc(it.pr), '') : '')) : ''}
    ${skills.length ? sec('In the book', skills.map(s => card('peach', kindOf(s), esc(s.replace(/^(Key skill|Speaking Hub):\s*/i, '').replace(/^\w/, x => x.toUpperCase())), '')).join('')
      + ((p.hw || '').trim() ? card('yellow', 'Homework', esc(first(p.hw)), esc(p.hw.slice(first(p.hw).length).trim()), 'w4') : '')) : ''}
    ${hook || mid ? sec('Start and wake-up', (hook ? card('pink', `Hook · start of ${esc(label(it))}`, esc(hook), esc(hookD), 'w2') : '') + (mid ? card('pink', 'Energizer', esc(mid), esc(midD), 'w2') : '')) : ''}
  </div>`;
}
function wrapUnit(n) {
  const u = C.units.find(x => x.n === n); if (!u) { location.hash = '#/toolbox'; return; }
  const L = ITEMS.filter(i => i.unit === u);
  const card = (cls, k, t, d, span = '', href = '') => `<${href ? `a href="${href}"` : 'div'} class="wr-c ${cls}${span ? ' ' + span : ''}"><div class="wr-k">${k}</div><b class="wr-t">${t}</b>${d ? `<p>${d}</p>` : ''}</${href ? 'a' : 'div'}>`;
  const sec = (t, body) => body ? `<h3 class="wr-h">${t}</h3><div class="wr-g">${body}</div>` : '';
  const taughtBy = groups().map(g => ({ g, t: taught(g.id) }));
  app.innerHTML = `<div class="wrap-pg" style="--uh:${hue(n)}">
    <div class="top"><a class="ibtn" href="#/toolbox" aria-label="Back">‹</a><span class="sp"></span><button class="ibtn" data-wrprint aria-label="Print">${NL.ic('print')}</button><button class="ibtn" data-wrpdf aria-label="Download PDF">${NL.ic('down')}</button><a class="ibtn" href="#/slides/u${n}" aria-label="Unit slides">${NL.ic('screens')}</a><a class="ibtn" href="#/unit/${n}" aria-label="Unit island">${NL.ic('home')}</a></div>
    <div class="wr-crumb">${esc(db.settings.grade || LEVEL.info.grade)} ${esc(db.settings.subject || 'English')} · ${esc(LEVEL.info.book)} · SB p.${L[0].p}–${u.review ? u.review + 1 : L[L.length - 1].e}</div>
    <h1 class="wr-h1">Unit ${n} · ${esc(u.t)}</h1>
    <p class="wr-lead">${esc(L.filter(i => !i.review).map(i => i.o).join(' · '))}</p>
    ${sec('The lessons', L.map(i => card(i.review ? 'dark' : i.cafe ? 'peach' : '', `${esc(label(i))}${i.cafe ? ' · Café Hub' : ''}${taughtBy.some(x => x.t[i.c]) ? ' · ✓ taught' : ''}`, esc(i.review ? 'Review + mini test' : i.t), esc(i.o), i.review ? 'w2' : '', `#/wrap/${i.c}`)).join(''))}
    ${sec('Grammar', L.filter(i => G()[i.c] && !G()[i.c].cafe).map(i => card('lav', esc(i.c), esc(G()[i.c].t), gfmt(G()[i.c].gist || ''), 'w2')).join(''))}
    ${sec('Vocabulary', L.filter(i => (window.WORDS || {})[i.c]).map(i => card('green', esc(i.c) + (i.v ? ' · ' + esc(i.v) : ''), esc(((window.WORDS || {})[i.c] || []).slice(0, 6).join(' · ')), '')).join(''))}
    ${sec('Skills', L.filter(i => !i.review).map(i => card('peach', esc(i.c) + ' · ' + esc(i.pr || ''), esc((i.s || '').split(' · ')[0] || ''), esc((i.s || '').split(' · ').slice(1).join(' · ')))).join('')
      + (u.writing ? card('yellow', `Writing · p.${u.writing.p}`, esc(u.writing.t), esc(u.writing.k), 'w2') : ''))}
    ${sec('Can you…?', `<div class="wr-c w4 blue"><ul class="wr-can">${L.filter(i => !i.review).map(i => `<li>${esc(kitCan(i.o))}</li>`).join('')}</ul></div>`)}
  </div>`;
}
