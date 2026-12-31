// Keeps the one world alive between Home and Course. Loaded only when a screen shows it; without 3D the same facts are a plain list.
import { $, still, wait, toast } from './ui.js';
const high = () => { try { return localStorage.getItem('nl.look') === 'high'; } catch { return false; } };   // chosen in Account, for this device only
let W = null, making = null, cb = {}, want = null, dead = false; const box = $('#sky'), white = $('#white');
const low = () => dead || (navigator.connection && navigator.connection.saveData) || /[?&]flat\b/.test(location.search) || !gl();
let glOk; const gl = () => glOk ?? (glOk = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })());
async function make(night) { return W || making || (making = (async () => { const m = await import('../world/world.js'); W = await m.createWorld($('canvas', box), { night, high: high(), onPick: (c, mode) => cb.pick && cb.pick(c, mode), onFrame: a => cb.frame && cb.frame(a) }); const cv = $('canvas', box); let lost = 0; cv.addEventListener('webglcontextlost', () => { if (high()) { localStorage.setItem('nl.look', 'std'); W && W.high(false); toast('High detail was too heavy for this device. Standard is back on.'); } box.classList.remove('live'); clearTimeout(lost); lost = setTimeout(() => { dead = true; box.classList.add('flat'); W && W.stop(); cb.lost && cb.lost(); }, 4000); }); cv.addEventListener('webglcontextrestored', () => { clearTimeout(lost); requestAnimationFrame(() => box.classList.add('live')); });   // phones sometimes take the 3D picture away
    let slowT; W.onBusy = on => { clearTimeout(slowT); if (on) slowT = setTimeout(() => toast('Loading the high detail island…'), 1500); };
    W.onHover = c => cb.hover && cb.hover(c); return W; })()); }
const wipe = () => ms => { box.classList.add('wipe'); setTimeout(() => box.classList.remove('wipe'), ms + 260); return wait(ms); };
export const Sky = {
  get on() { return box.classList.contains('live') && box.classList.contains('on'); }, get flat() { return low(); }, get world() { return W; },
  /* o: { view: 'map' | 'village', level, units, unit, map, fl, pawn, night, from, pick, hover, frame } → false when there is no 3D */
  async show(o) { cb = o; want = o; box.classList.add('on'); if (low()) { box.classList.add('flat'); return false; } const first = !W; try { await make(o.night); if (want !== o) return true; const wide = innerWidth >= 900; W.scrollMap = o.page === 'course'; W.shift(o.page === 'home' ? (wide ? .2 : 0) : 0, o.page === 'home' ? (wide ? 0 : .02) : wide ? .06 : .02); await W.setLevel(o.level, o.units); if (want !== o) return true;
      W.night(o.night, first); W.state({ map: o.map || {}, fl: o.fl || {}, pawn: o.pawn || {}, far: o.far }, first); W.chart(o.page === 'course'); const seen = this.on; W.start();
      const go = o.view === 'map' ? W.map(o.unit, { ms: seen ? 1300 : 0, wipe: wipe() }) : W.village(o.unit, { ms: seen ? 1500 : 0, from: o.from, wipe: wipe() }); if (!seen) await go; requestAnimationFrame(() => box.classList.add('live')); if (o.view === 'village') setTimeout(() => want === o && W.prefetch(o.unit + 1), 2500); return true; }
    catch (e) { console.warn('world', e); dead = !W; box.classList.add('flat'); return false; } },
  hide() { want = null; box.classList.remove('on'); W && W.stop(); },
  night(n) { W && W.night(n); },
  async enter(c) { if (!W) return; document.querySelectorAll('.tag3').forEach(e => { e.style.opacity = 0; }); const p = W.door(c, 1150); await wait(760); white.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'ease-in', fill: 'forwards' }); await p; },
  leaveWhite() { white.getAnimations().forEach(a => a.cancel()); white.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 480, easing: 'ease-out' }); },
};
if (location.hostname === 'localhost') window.__sky = () => W;
