// A linked picture: every sentence belongs to a part of the drawing and every part to a sentence. The teacher steps it, it never loops.
import { $, $$, esc, md, ic, buzz, still } from './ui.js';
import { TOK, DEFS } from './art.js';
const NS = 'http://www.w3.org/2000/svg', ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
/* each chapter of the book has its own file of drawings, fetched the first time a lesson of that chapter is opened */
export const SCENES = {}, got = {}; export const need = async n => { if (!got[n]) { Object.assign(SCENES, (await import(`./scenes-${n}.js`)).SCENES); got[n] = 1; } };
export const sceneOf = id => SCENES[id];
export function scene(el, p) {
  const S = SCENES[p.id]; if (!S) return; const N = S.steps.length, big = !!el.closest('.sl'); let k = S.look ? -1 : 0, raf = 0, view = big ? sessionStorage.getItem('nl.scv') || 'text' : 'text', quiz = !!p.quiz, seen = new Set();
  if (quiz) k = S.look ? -1 : N - 1;
  el.innerHTML = `<div class="scn" data-view="${view}"><div class="sc-l"><div class="sc-p"><svg viewBox="0 0 800 600" role="img" aria-label="${esc(S.t)}">${DEFS}${S.art}<g class="fx"></g><g class="ld"></g></svg><div class="sc-tags"></div></div>
    <div class="sc-c"><button class="ic" data-b aria-label="Step back">${ic('left')}</button><span class="num" aria-live="polite"></span><button class="ic" data-n aria-label="Next step">${ic('right')}</button><button class="btn quiet sm" data-q></button>${big ? `<button class="btn quiet sm" data-v></button>` : ''}</div>
    ${S.eq ? `<div class="sc-eq" aria-label="The word equation">${[S.eq.in, S.eq.out].map((A, o) => `<div>${A.map((x, i) => i ? `<em>+${chip(x)}</em>` : o ? `<em class="to">${ic('right')}${chip(x)}</em>` : chip(x)).join('')}</div>`).join('')}</div>` : ''}</div>
    <ol class="sc-t">${S.steps.map((s, i) => `<li><button data-i="${i}">${S.look ? '' : `<i class="num">${i + 1}</i>`}<span>${md(s.s)}</span></button></li>`).join('')}</ol></div>`;
  const R = $('.scn', el), svg = $('svg', R), fx = $('.fx', svg), ld = $('.ld', svg), T = $('.sc-tags', R), parts = $$('[data-p]', svg), stage = $$('[data-from],[data-to]', svg);
  function chip([key, name]) { return `<span data-e="${key}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${TOK[key]}</svg>${esc(name)}</span>`; }
  function go(n, how = '') { n = Math.max(S.look ? -1 : 0, Math.min(N - 1, n)); const same = n === k && how !== 'first'; k = n; const s = S.steps[k] || { p: [] }, on = s.p || [];
    parts.forEach(e => e.classList.toggle('lit', on.includes(e.dataset.p))); svg.classList.toggle('focus', on.length > 0 && !quiz); stage.forEach(e => { const f = e.dataset.from, t = e.dataset.to; e.classList.toggle('hid', (f !== undefined && k < +f) || (t !== undefined && k > +t)); });
    $$('.sc-t li', R).forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('was', !S.look && i < k); $('button', l).setAttribute('aria-current', i === k ? 'step' : 'false'); });
    if (S.eq) $$('.sc-eq [data-e]', R).forEach(e => e.classList.toggle('in', S.steps.slice(0, k + 1).some(x => (x.eq || []).includes(e.dataset.e))));
    $('.sc-c .num', R).textContent = S.look ? (k < 0 ? 'Tap a part' : `${k + 1} of ${N}`) : `Step ${k + 1} of ${N}`; $('[data-b]', R).disabled = k <= (S.look ? -1 : 0); $('[data-n]', R).disabled = k >= N - 1;
    tags(); run(s.run || [], how); if (!big && innerWidth < 900 && (how === 'tap' || how === 'back') && !quiz) { const l = $$('.sc-t li', R)[k], b = l && l.getBoundingClientRect(), y = 64 + $('.sc-l', R).offsetHeight + 6; if (b && (b.top < y || b.bottom > innerHeight - 84)) scrollBy({ top: b.top - y, behavior: still() ? 'auto' : 'smooth' }); } if (!same && how === 'tap' && !big) buzz(6); return !same; }
  /* labels are real text over the picture, so they stay readable on a phone */
  function tags() { const L = (S.tags || []).filter(t => !t.on || t.on.includes(k) || (quiz && S.look)); ld.innerHTML = L.map(t => t.at ? `<path d="M${t.x * 8} ${t.y * 6} L${t.at[0]} ${t.at[1]}"/><circle cx="${t.at[0]}" cy="${t.at[1]}" r="6"/>` : '').join('');
    T.innerHTML = L.map(t => { const hide = quiz && !seen.has(t.t); return `<button class="${hide ? 'q' : ''} ${t.a || ''} ${(S.steps[k] || { p: [] }).p.includes(t.p) ? 'on' : ''}" style="left:${t.x}%;top:${t.y}%" data-t="${esc(t.t)}" data-pt="${t.p || ''}" ${hide ? 'aria-label="Show this name"' : ''}>${hide ? '?' : esc(t.t)}</button>`; }).join('');
    const q = $('[data-q]', R); q.hidden = !(S.tags || []).length; q.innerHTML = quiz ? `${ic('eye')}Show the names` : `${ic('eye')}Hide the names`; const v = $('[data-v]', R); if (v) v.textContent = { text: 'Picture and text', labels: 'Picture and names', pic: 'Picture only' }[view]; }
  /* things that travel: they stream in along a line, then rest on it, so the finished step is still readable */
  function run(list, how) { cancelAnimationFrame(raf); fx.innerHTML = ''; if (!list.length) return; const all = []; let end = 0;
    list.forEach(r => { const g = document.createElementNS(NS, 'g'); g.innerHTML = `<path class="way" d="${r.d}" pathLength="1"/>`; const way = g.firstChild; if (r.line === false) way.style.stroke = 'none'; way.style.stroke = r.line === false ? 'none' : `var(--t-${r.k})`; fx.append(g); const len = way.getTotalLength(), n = r.n || 3, ms = r.ms || 1500, gap = r.gap || 260;
      for (let i = 0; i < n; i++) { const t = document.createElementNS(NS, 'g'); t.innerHTML = TOK[r.k]; fx.append(t); const a = (r.wait || 0) + i * gap, stop = r.all ? 1 : n === 1 ? 1 : 1 - i / n; all.push({ t, way, len, a, ms: ms * stop, stop, s: r.s || 1 }); end = Math.max(end, a + ms * stop); } });
    const put = (o, u) => { const q = o.way.getPointAtLength(o.len * u); o.t.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${o.s})`); }; if (still() || how === 'back') { all.forEach(o => put(o, o.stop)); return; }
    const t0 = performance.now(); all.forEach(o => { o.t.style.opacity = 0; put(o, 0); }); const f = now => { if (!fx.isConnected) return; const e = now - t0; all.forEach(o => { const u = Math.max(0, Math.min(1, (e - o.a) / o.ms)); o.t.style.opacity = e >= o.a ? 1 : 0; put(o, ease(u) * o.stop); }); if (e < end) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
  $('[data-b]', R).onclick = () => go(k - 1, 'back'); $('[data-n]', R).onclick = () => go(k + 1, 'tap'); $$('.sc-t button', R).forEach(b => b.onclick = () => go(+b.dataset.i, 'tap'));
  const find = pt => { if (!pt) return; const here = S.steps[k] && (S.steps[k].p || []).includes(pt), i = S.steps.findIndex(s => (s.p || []).includes(pt)); if (!here && i >= 0) go(i, 'tap'); };
  svg.addEventListener('click', e => { const g = e.target.closest('[data-p]'); if (g) find(g.dataset.p); }); T.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('q')) { seen.add(b.dataset.t); buzz(8); tags(); } else find(b.dataset.pt); };
  $('[data-q]', R).onclick = () => { quiz = !quiz; seen.clear(); if (quiz && S.look) k = -1; go(k, 'back'); R.classList.toggle('quiz', quiz); }; R.classList.toggle('quiz', quiz);
  const v = $('[data-v]', R); if (v) v.onclick = () => { view = { text: 'labels', labels: 'pic', pic: 'text' }[view]; sessionStorage.setItem('nl.scv', view); R.dataset.view = view; tags(); dispatchEvent(new Event('resize')); };
  el.next = () => k < N - 1 && (go(k + 1, 'tap'), true); el.prev = () => k > (S.look ? -1 : 0) && (go(k - 1, 'back'), true); el.last = () => go(N - 1, 'back'); go(k, 'first');
}
