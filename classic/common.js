/* Shared by index.html (Next Level) and scores.html:
   sound effects, tap ripples + springs, the liquid tab-bar blob, the day/night rocker, confetti, theme reveal. */
(function () {
  'use strict';
  const NL = window.NL = {};
  NL.version = '1.46';
  /* GUEST VIEW (v1.45): the school admin looks at a colleague's app, read only, in this tab.
     sessionStorage 'nl.guest' = { id, name, color, prevLevel, data: { key: string } } holds her synced keys. While it is set,
     those keys read from her copy and every write to them is dropped, so this phone's own data is never touched; sync.js stays off. */
  NL.guest = null;
  try { const g = JSON.parse(sessionStorage.getItem('nl.guest') || 'null');
    if (g && g.data) {
      NL.guest = g; const K = /^(nextLevel(\.\d)?|classScore|nl\.comments|nl\.sci|nl\.g3|nl\.ts)$/;
      const _g = Storage.prototype.getItem, _s = Storage.prototype.setItem, _r = Storage.prototype.removeItem; let tapAt = 0;
      addEventListener('pointerdown', () => { tapAt = Date.now(); }, true);
      const blocked = () => { if (Date.now() - tapAt < 2000) { const b = document.querySelector('.nl-guestbar'); if (b) { b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash'); } } };
      Storage.prototype.getItem = function (k) { return this === localStorage && K.test(k) ? (Object.prototype.hasOwnProperty.call(g.data, k) ? g.data[k] : null) : _g.call(this, k); };
      Storage.prototype.setItem = function (k, v) { if (this === localStorage && K.test(k)) return blocked(); return _s.call(this, k, v); };
      Storage.prototype.removeItem = function (k) { if (this === localStorage && K.test(k)) return blocked(); return _r.call(this, k); };
      NL.guestExit = () => { sessionStorage.removeItem('nl.guest'); if (g.prevLevel) _s.call(localStorage, 'nl.level', g.prevLevel); location.href = 'index.html#/'; };
      document.documentElement.classList.add('nl-guest');
      const bar = () => { if (document.querySelector('.nl-guestbar')) return; const d = document.createElement('div'); d.className = 'nl-guestbar';
        d.innerHTML = `<span class="gb-dot" style="background:${String(g.color || '#64748b').replace(/[^#\w(),. %]/g, '')}"></span><span class="gb-t">Viewing <b></b> · read only</span><button type="button">Exit</button>`;
        d.querySelector('b').textContent = g.name || 'a colleague'; d.querySelector('button').onclick = NL.guestExit; document.body.appendChild(d); };
      document.body ? bar() : document.addEventListener('DOMContentLoaded', bar);
    } } catch (e) {}

  /* Scores ("classScore"): v2 boxes were 0/1/2 (day out of 10); v3 boxes step 0/5/10/15/20 (day out of 100).
     Runs on every page load, so backups, restores and other devices' copies are converted too. */
  /* "Ismoilova E'zoza" or "E'zoza Ismoilova" → "E'zoza I.": first name + family initial. The family name is the word with
     an Uzbek/Russian family ending (-ov, -ova, -ev, -eva, -yev, -yeva); with no such word, two words read as "First Last". */
  NL.shortName = full => {
    const w = String(full || '').trim().split(/\s+/).filter(Boolean); if (w.length < 2) return w[0] || '';
    const ini = w.find(x => /^\p{L}\.$/u.test(x)); if (ini) return `${w.filter(x => x !== ini).join(' ')} ${ini.toUpperCase()}`;   // "A. Muqaddasxon" → "Muqaddasxon A."
    const fam = w.filter(x => /(ov|ova|ev|eva|yev|yeva)$/i.test(x.replace(/[’'ʻʼ`.,]/g, '')));
    const l = fam.length === 1 ? fam[0] : w.length === 2 ? w[1] : null; if (!l) return w.join(' ');
    return `${w.filter(x => x !== l).join(' ')} ${l.replace(/^[’'ʻʼ`]/, '')[0].toUpperCase()}.`;
  };
  NL.migrateScores = data => {
    if (!data || !Array.isArray(data.groups)) return data;
    const v = data.version || 1; if (v >= 3) return data;
    data.settings = data.settings || {};
    data.groups.forEach(g => (g.sessions || []).forEach(se => Object.values(se.records || {}).forEach(r => {
      if (v < 2 && r.P === undefined) { const one = data.settings.pOne || 1, two = data.settings.pTwo || 3; r.P = (r.P_ticks || 0) >= two ? 2 : (r.P_ticks || 0) >= one ? 1 : 0; }
      delete r.P_ticks;
      ['H', 'HA', 'P', 'NT', 'M'].forEach(k => { r[k] = Math.max(0, Math.min(20, (+r[k] || 0) * 10)); });
    })));
    delete data.settings.pOne; delete data.settings.pTwo;
    data.version = 3; return data;
  };
  try { const raw = localStorage.getItem('classScore'); if (raw) { const d = JSON.parse(raw); if (d && (d.version || 1) < 3 && Array.isArray(d.groups)) { try { localStorage.setItem('classScore.before100', raw); } catch (e) {} localStorage.setItem('classScore', JSON.stringify(NL.migrateScores(d))); } /* the old copy stays on the phone, never synced */ } } catch (e) {}
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= SOUND (synthesised with Web Audio, no files) ================= */
  let ac = null, master = null, sfxBus = null, musicBus = null;
  /* settings: { music, mvol, sfx, svol, season }  — one localStorage key shared by both pages */
  const DEF = { music: false, mvol: 0.45, sfx: true, svol: 0.7, season: 'auto', haptics: true, track: '' };
  NL.cfg = () => { let c = {}; try { c = JSON.parse(localStorage.getItem('nl.audio') || '{}'); } catch (e) {} return { ...DEF, ...c }; };
  NL.setCfg = patch => { const c = { ...NL.cfg(), ...patch }; try { localStorage.setItem('nl.audio', JSON.stringify(c)); } catch (e) {} applyCfg(c); return c; };
  NL.soundOn = () => NL.cfg().sfx;
  document.documentElement.classList.toggle('mus-on', !!NL.cfg().music);
  function applyCfg(c) {
    if (sfxBus) sfxBus.gain.value = c.svol;
    if (musicBus) musicBus.gain.setTargetAtTime(c.music ? c.mvol * (c.track ? 0.9 : 0.55) : 0, ac.currentTime, 0.25);
    if (c.music) { if (NL.music.playing() && NL.music.track() !== (c.track || '')) NL.music.stop(); NL.music.start(); } else NL.music.stop();
    NL.season.set(c.season);
    document.documentElement.classList.toggle('mus-on', !!c.music);
    document.querySelectorAll('.mbtn').forEach(b => { b.classList.toggle('playing', !!c.music); b.setAttribute('aria-pressed', !!c.music); });
  }
  function ctx() {
    if (!ac) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
      ac = new A(); master = ac.createGain(); master.gain.value = 0.9; master.connect(ac.destination);
      /* phone speakers can't play deep notes: cut the lows, round off the highs and limit peaks so taps never crackle */
      sfxBus = ac.createGain(); sfxBus.gain.value = NL.cfg().svol;
      const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 320; hp.Q.value = 0.6;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200; lp.Q.value = 0.5;
      const lim = ac.createDynamicsCompressor(); lim.threshold.value = -18; lim.knee.value = 10; lim.ratio.value = 6; lim.attack.value = 0.002; lim.release.value = 0.12;
      sfxBus.connect(hp).connect(lp).connect(lim).connect(master);
      musicBus = ac.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(f1, f2, dur, type, vol, delay = 0) {
    const c = ctx(); if (!c) return; const t = c.currentTime + delay;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t);
    if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, t + dur * 0.85);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(sfxBus); o.start(t); o.stop(t + dur + 0.02);
  }
  let noiseBuf = null;
  function noise(dur, vol, f1, f2, delay = 0) {
    const c = ctx(); if (!c) return; const t = c.currentTime + delay;
    if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = c.createBufferSource(), bp = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noiseBuf; bp.type = 'bandpass'; bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(f1, t); bp.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp).connect(g).connect(sfxBus); s.start(t); s.stop(t + dur + 0.02);
  }
  /* soft, rounded "glass" notes: a sine with a quiet octave, a gentle attack and a natural decay. No noise, no deep thumps. */
  function bell(f, vol, dur = 0.12, delay = 0, bend = 1) {
    const c = ctx(); if (!c) return; const t = c.currentTime + delay;
    [[f, 1], [f * 2, 0.18]].forEach(([fr, a]) => {
      const o = c.createOscillator(), g = c.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(fr, t); if (bend !== 1) o.frequency.linearRampToValueAtTime(fr * bend, t + Math.min(dur, 0.12));
      const d = a < 1 ? dur * 0.5 : dur;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * a, t + 0.012);
      g.gain.setTargetAtTime(0, t + 0.012, d / 4);
      o.connect(g).connect(sfxBus); o.start(t); o.stop(t + d + 0.05); });
  }
  const SFX = {
    tap()   { bell(1180, 0.045, 0.07); },
    soft()  { bell(880, 0.035, 0.07); },
    liquid(){ bell(660, 0.05, 0.14, 0, 1.12); bell(990, 0.03, 0.12, 0.06); },
    pop()   { bell(740, 0.07, 0.12, 0, 1.15); bell(1480, 0.025, 0.08, 0.035); },
    tick(i) { bell(660 + i * 70, 0.03, 0.05); },
    untick(i) { bell(1250 - i * 70, 0.025, 0.05); },
    clunk() { bell(520, 0.07, 0.12, 0, 0.92); },
    night() { bell(587, 0.04, 0.5, 0.02); bell(880, 0.025, 0.6, 0.12); },
    day()   { bell(880, 0.04, 0.3, 0.02); bell(1320, 0.03, 0.3, 0.1); },
    done()  { [784, 988, 1319].forEach((f, i) => bell(f, 0.06, 0.4, i * 0.08)); },
    detent() { bell(1760, 0.018, 0.03); },
    paper() { bell(1050, 0.03, 0.09); bell(1400, 0.02, 0.08, 0.05); },
    open()  { bell(587, 0.045, 0.14, 0, 1.2); bell(880, 0.03, 0.14, 0.06); },
    chime() { [784, 1175].forEach((f, i) => bell(f, 0.07, 0.9, i * 0.16)); },
  };
  NL.sfx = (name, arg) => { if (!NL.soundOn() || !SFX[name]) return; try { SFX[name](arg); } catch (e) {} };

  /* ================= TAPS: ripple + spring + sound ================= */
  const RIPPLE = '.chip,.btn,.sbtn,.tgl,.seg button,.quick a,.quick button,.les,.next,.crit';
  const SPRING = RIPPLE + ',.gcard,.item,.card[href],.ibtn,.unit>summary,details.more>summary';
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest && e.target.closest(RIPPLE); if (!el || still()) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const size = 2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
    const wrap = document.createElement('span'); wrap.className = 'nl-rpl';
    const dot = document.createElement('i');
    dot.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
    wrap.appendChild(dot); el.appendChild(wrap);
    const end = () => { wrap.classList.add('out'); setTimeout(() => wrap.remove(), 450); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
  }, { passive: true });
  document.addEventListener('pointerup', e => {
    const el = e.target.closest && e.target.closest(SPRING); if (!el || still()) return;
    el.animate([{ transform: 'scale(.96)' }, { transform: 'scale(1.025)', offset: 0.55 }, { transform: 'none' }],
      { duration: 320, easing: 'cubic-bezier(.3,.7,.3,1)' });
  }, { passive: true });
  document.addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('a,button,summary,[data-sfx]'); if (!el) return;
    if (el.closest('.rocker') || el.id === 'musicBtn') return;                       // the rocker plays its own sequence
    if (el.closest('.tabs')) { NL.sfx('liquid'); return; }
    NL.sfx(el.dataset.sfx || (el.matches('[data-close],.ghost') ? 'soft' : 'tap'));
  }, true);

  /* ================= CONFETTI BURST ================= */
  NL.burst = (x, y, n = 18) => {
    if (still()) return;
    const cols = ['#d6452b', '#ff7051', '#1f9d55', '#f0a63a', '#efe7d6', '#2f7fb5'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'); p.className = 'nl-bit';
      p.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % cols.length]}`;
      document.body.appendChild(p);
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.5, d = 50 + Math.random() * 60;
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d - 30, rot = Math.random() * 720 - 360;
      p.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${rot / 2}deg) scale(1)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${dx * 1.2}px),calc(-50% + ${dy + 70}px)) rotate(${rot}deg) scale(.8)`, opacity: 0 }],
        { duration: 900 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => p.remove();
    }
  };

  /* ================= ICONS: one line set (24px, 2px stroke), same style as the tab bar. See DESIGN.md ================= */
  const IC = {
    screens: '<rect x="2.5" y="4.5" width="13" height="10" rx="1.8"/><path d="M6 18.5h6M9 14.5v4"/><rect x="16.5" y="8" width="5" height="11" rx="1.4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    plan: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M14.5 3.5v4.5H19M9 12h7M9 16h5"/>',
    book: '<path d="M3.5 5h5.5a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5h-6z"/><path d="M20.5 5H15a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5h6z"/>',
    grammar: '<path d="M2.8 18.5 7.6 5.5h1.3l4.8 13M4.6 14h7.3"/><circle cx="17.6" cy="15.6" r="2.9"/><path d="M20.5 12.2v6.3"/>',
    bag: '<path d="M5 8.5h14l-1 11.5H6z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
    print: '<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/>',
    edit: '<path d="M4.5 19.5h4l10-10a2.8 2.8 0 0 0-4-4l-10 10z"/><path d="m13.5 7 3.5 3.5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16 7l2.5 2.5M14 9l2 2"/>',
    play: '<path d="M7.5 5v14l11-7z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
    pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
    warn: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4M12 17v.01"/>',
    users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0M16 5.6a3.2 3.2 0 0 1 0 6M17.5 14.5a5 5 0 0 1 3 5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="3.5"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/>',
    home: '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v11h13V9"/><path d="M10 20v-5.5h4V20"/>',
    flag: '<path d="M5.5 21V4M5.5 4.5h12l-2.5 4 2.5 4h-12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
    folder: '<path d="M3.5 6.5a2 2 0 0 1 2-2H10l2 2.5h6.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    camera: '<path d="M4 8h3.5l1.5-2.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.3"/>',
    bolt: '<path d="M13 3 5.5 13.5H12l-1 7.5 7.5-10.5H12z"/>',
    music: '<path d="M9 18V5.5l10-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    sound: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    snow: '<path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2"/>',
    blossom: '<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8c-2.4-2.6-1.2-6.3 0-6.3s2.4 3.7 0 6.3ZM14.1 11.3c1.1-3.4 5-3.5 5.3-2.3s-2.4 3.9-5.3 2.3ZM13.3 14c3.3 1.4 2.4 5.2 1.2 5.4s-2.7-3.1-1.2-5.4ZM10.7 14c-1.5 3.3-5.3 2.4-5.4 1.2s2.6-3 5.4-1.2ZM9.9 11.3c-3.1-1.5-2-5.2-.8-5.4"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-13 15"/><path d="M5 19c3-4 6-7 10-9"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    auto: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 4 4 2.5-2.5L20 19"/>',
    up: '<path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"/>',
    down: '<path d="M12 5v14M6.5 13.5 12 19l5.5-5.5M5 21h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    later: '<path d="M7 3.5h10M7 20.5h10M8 3.5c0 4.5 8 4.5 8 8.5s-8 4-8 8.5M16 3.5c0 4.5-8 4.5-8 8.5s8 4 8 8.5"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>',
    chat: '<path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z"/>',
    ruler: '<path d="M3.5 15.5 15.5 3.5l5 5-12 12z"/><path d="m7.5 11.5 2 2M10.5 8.5l2 2M13.5 5.5l2 2"/>',
    help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4M12 16.8v.01"/>',
    layers: '<path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8z"/><path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16 12 20.5l8.5-4.5"/>',
    teach: '<rect x="3.5" y="4" width="17" height="11" rx="1.5"/><path d="M8 20l2-5M16 20l-2-5M7.5 8h6M7.5 11h9"/>',
    repeat: '<path d="M4 11V9.5a3 3 0 0 1 3-3h12.5M17 3.5l3 3-3 3M20 13v1.5a3 3 0 0 1-3 3H4.5M7 20.5l-3-3 3-3"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9-4.3-4.1 5.9-.8z"/>',
    gear: '<path d="M4 7h9M17.5 7H20M4 17h2.5M11 17h9"/><circle cx="15.2" cy="7" r="2.3"/><circle cx="8.8" cy="17" r="2.3"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7.5 7.5 6 7.5-6"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    steps: '<path d="M4 20h4.5v-5H4zM9.75 20h4.5V10h-4.5zM15.5 20H20V4h-4.5z"/>',
  };
  NL.ic = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[name] || ''}</svg>`;
  /* the owned object: rising steps. lv 0..3 lit steps */
  NL.steps = lv => `<span class="lv lv${lv}" aria-hidden="true"><i></i><i></i><i></i></span>`;

  /* ================= THEME REVEAL: the new theme grows out of a point ================= */
  NL.reveal = (apply, x, y) => {
    if (!document.startViewTransition || still()) { apply(); return; }
    document.documentElement.classList.add('nl-vt');
    const vt = document.startViewTransition(apply);
    vt.ready.then(() => {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(() => {});
    vt.finished.finally(() => document.documentElement.classList.remove('nl-vt'));
  };

  /* ================= DAY/NIGHT ROCKER =================
     Built from the reference video: a pill rocker with a purple side wall under the pressed end.
     Switching charges the dots one by one (day→night) or drains them (night→day), the plate leans,
     then snaps over; at night light leaks from under the raised end and the dots glow white. */
  const SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
  const DOTS = 8;
  NL.rockerHTML = dark => `<button class="rocker" id="themeBtn" role="switch" aria-checked="${dark}" aria-label="Night mode">
    <span class="rk-halo"></span>
    <span class="rk-sw"><span class="rk-wall"></span><span class="rk-face"><span class="rk-half rk-d">DAY</span><span class="rk-half rk-n">NIGHT</span></span><span class="rk-flash"></span></span>
    <span class="rk-track"><em class="rk-sun">${SUN}</em><span class="rk-dots">${Array.from({ length: DOTS }, () => `<i${dark ? ' class="on"' : ''}></i>`).join('')}</span><em class="rk-moon">${MOON}</em></span></button>`;
  NL.rockerToggle = (b, toDark, apply) => {
    if (b.classList.contains('charging')) return;
    const dots = [...b.querySelectorAll('.rk-dots i')];
    const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (still()) { b.setAttribute('aria-checked', toDark); dots.forEach(d => d.classList.toggle('on', toDark)); apply(); return; }
    b.classList.add('charging', toDark ? 'to-night' : 'to-day');
    const step = 60;
    dots.forEach((d, i) => setTimeout(() => {
      if (toDark) { dots[i].classList.add('on', 'zap'); NL.sfx('tick', i); }
      else { dots[DOTS - 1 - i].classList.remove('on'); dots[DOTS - 1 - i].classList.add('zap'); NL.sfx('untick', i); }
    }, 40 + i * step));
    const snapAt = 40 + DOTS * step + 60;
    setTimeout(() => {
      b.classList.remove('to-night', 'to-day');
      b.setAttribute('aria-checked', toDark);
      b.classList.add('rk-snap'); NL.sfx('clunk'); NL.sfx(toDark ? 'night' : 'day');
      b.querySelector('.rk-flash').animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(2.6)', opacity: 0 }],
        { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)' });
      b.animate([{ transform: 'scale(1)' }, { transform: 'scale(.94)', offset: 0.25 }, { transform: 'scale(1.05)', offset: 0.6 }, { transform: 'none' }],
        { duration: 460, easing: 'cubic-bezier(.3,.7,.3,1)' });
      NL.reveal(apply, cx, cy);
    }, snapAt);
    setTimeout(() => { b.classList.remove('charging', 'to-night', 'to-day', 'rk-snap'); dots.forEach(d => d.classList.remove('zap')); }, snapAt + 700);
  };

  /* ================= BACKGROUND MUSIC: a gentle generative lo-fi loop, synthesised live =================
     Soft pad chords + bass + a sparse keys melody through an echo. The chord colours follow the season;
     winter adds little bells, autumn a warm vinyl crackle. Nothing is downloaded, so it also works offline. */
  const midi = n => 440 * Math.pow(2, (n - 69) / 12);
  const PROG = {
    winter: [[57, 60, 64, 67, 71], [53, 57, 60, 64, 67], [48, 55, 60, 64, 67], [55, 59, 62, 67, 69]],   // Am9 Fmaj7 C G6
    autumn: [[50, 57, 60, 65, 69], [55, 59, 62, 65, 69], [48, 55, 59, 64, 67], [57, 60, 64, 67, 72]],   // Dm7 G9 Cmaj7 Am7
    spring: [[53, 57, 60, 64, 69], [55, 59, 62, 64, 67], [52, 55, 59, 62, 67], [57, 60, 64, 67, 71]],   // Fmaj7 G6 Em7 Am9
    summer: [[48, 55, 59, 64, 69], [57, 60, 64, 67, 71], [50, 57, 60, 65, 69], [55, 59, 62, 65, 71]],   // C6/9 Am9 Dm7 G7
  };
  const BEAT = 60 / 70;   // 70 bpm
  let mTimer = null, mNext = 0, mStep = 0, echo = null, mFilter = null;
  function mVoice(f, t, dur, type, vol, dest, attack = 0.02, detune = 0) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f; o.detune.value = detune;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.setTargetAtTime(0.0001, t + Math.max(attack, dur * 0.6), dur * 0.35);
    o.connect(g).connect(dest); o.start(t); o.stop(t + dur * 2 + 0.5);
  }
  function crackle(t) {
    const n = ac.createBufferSource(), g = ac.createGain(), hp = ac.createBiquadFilter();
    if (!noiseBuf) noise(0.01, 0.0001, 1000, 1000);
    n.buffer = noiseBuf; hp.type = 'highpass'; hp.frequency.value = 3000;
    g.gain.setValueAtTime(0.02 + Math.random() * 0.03, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
    n.connect(hp).connect(g).connect(musicBus); n.start(t, Math.random() * 0.4, 0.02);
  }
  function schedule() {
    const season = NL.season.current() || 'winter', prog = PROG[season] || PROG.winter;
    while (mNext < ac.currentTime + 0.4) {
      const t = mNext, bar = Math.floor(mStep / 8), eighth = mStep % 8;
      const chord = prog[bar % prog.length];
      if (eighth === 0) {                                     // pad + bass on the bar
        chord.slice(1).forEach((n, i) => { mVoice(midi(n), t, BEAT * 4, 'triangle', 0.028, mFilter, 0.9, -6 + i * 3); mVoice(midi(n), t, BEAT * 4, 'sine', 0.02, mFilter, 1.1, 7); });
        mVoice(midi(chord[0] - 12), t, BEAT * 2.2, 'sine', 0.11, musicBus, 0.04);
      }
      if (eighth === 4) mVoice(midi(chord[0] - 12 + (bar % 2 ? 7 : 0)), t, BEAT * 1.6, 'sine', 0.08, musicBus, 0.04);
      const play = eighth % 2 === 0 ? Math.random() < 0.55 : Math.random() < 0.2;   // sparse keys melody
      if (play) {
        const n = chord[1 + Math.floor(Math.random() * 4)] + 12;
        mVoice(midi(n), t, BEAT * 0.9, 'triangle', 0.05, echo, 0.01);
        mVoice(midi(n) * 2, t, BEAT * 0.4, 'sine', 0.012, echo, 0.005);
      }
      if (season === 'winter' && eighth === 6 && Math.random() < 0.5) {   // little bells
        const n = chord[2 + Math.floor(Math.random() * 3)] + 24;
        [1, 2.76, 5.4].forEach((h, i) => mVoice(midi(n) * h, t, 1.4 / (i + 1), 'sine', 0.018 / (i + 1), echo, 0.003));
      }
      if (season === 'autumn') for (let k = 0; k < 3; k++) if (Math.random() < 0.5) crackle(t + Math.random() * BEAT / 2);
      if (season === 'spring' && eighth === 3 && Math.random() < 0.35) mVoice(midi(chord[3] + 24), t, BEAT * 0.25, 'sine', 0.02, echo, 0.004);
      mNext += BEAT / 2; mStep++;
    }
  }
  /* recorded loops (real instruments, rendered from MIDI with a SoundFont): decoded once, looped sample-exact */
  NL.TRACKS = [
    ['', 'Seasons', 'Live, follows the season'], ['morning-piano', 'Morning Piano', 'Gentle solo piano'],
    ['lofi-study', 'Lo-fi Study', 'Electric piano, soft beat'], ['acoustic-sun', 'Acoustic Sun', 'Fingerpicked guitar'],
    ['soft-strings', 'Soft Strings', 'Strings and harp'], ['marimba-garden', 'Marimba Garden', 'Light and bright'],
    ['cafe-jazz', 'Café Jazz', 'Piano trio with brushes'], ['focus-pads', 'Focus', 'Slow pads for quiet work'],
    ['music-box', 'Music Box', 'Twinkly and calm'], ['flute-breeze', 'Flute Breeze', 'Flute and guitar']];
  const bufs = {}; let src = null, srcGain = null, curTrack = null, want = 0;
  const loadBuf = id => bufs[id] || (bufs[id] = fetch('music/' + id + '.m4a').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })
    .then(a => new Promise((ok, no) => ac.decodeAudioData(a, ok, no))).catch(e => { delete bufs[id]; throw e; }));
  function playTrack(id) {
    const my = ++want;
    loadBuf(id).then(b => {
      if (my !== want || curTrack !== id) return;
      srcGain = ac.createGain(); srcGain.gain.setValueAtTime(0.0001, ac.currentTime); srcGain.gain.exponentialRampToValueAtTime(1, ac.currentTime + 1.5); srcGain.connect(musicBus);
      src = ac.createBufferSource(); src.buffer = b; src.loop = true; src.connect(srcGain); src.start();
    }).catch(() => { if (my === want) { curTrack = ''; startSynth(); } });   // offline and never loaded: fall back to the live music
  }
  function stopTrack() {
    want++; if (!src) return; const s0 = src, g0 = srcGain; src = srcGain = null;
    try { g0.gain.setTargetAtTime(0.0001, ac.currentTime, 0.15); s0.stop(ac.currentTime + 0.8); } catch (e) {}
  }
  function startSynth() {
      if (!echo) {
        mFilter = ac.createBiquadFilter(); mFilter.type = 'lowpass'; mFilter.frequency.value = 1400; mFilter.Q.value = 0.3; mFilter.connect(musicBus);
        echo = ac.createGain(); const d = ac.createDelay(1), fb = ac.createGain(), lp = ac.createBiquadFilter();
        d.delayTime.value = BEAT * 0.75; fb.gain.value = 0.32; lp.type = 'lowpass'; lp.frequency.value = 2200;
        echo.connect(musicBus); echo.connect(d); d.connect(lp).connect(fb).connect(d); lp.connect(musicBus);
      }
      mNext = ac.currentTime + 0.1; mStep = 0; mTimer = setInterval(schedule, 100); schedule();
  }
  NL.music = {
    playing: () => curTrack !== null,
    track: () => curTrack,
    start() {
      if (!ctx() || curTrack !== null) return;
      const id = NL.cfg().track || '';
      curTrack = id;
      musicBus.gain.setTargetAtTime(NL.cfg().mvol * (id ? 0.9 : 0.55), ac.currentTime, 0.6);
      if (id) playTrack(id); else startSynth();
    },
    stop() {
      if (curTrack === null) return; curTrack = null;
      if (mTimer) { clearInterval(mTimer); mTimer = null; }
      stopTrack();
      if (musicBus) musicBus.gain.setTargetAtTime(0, ac.currentTime, 0.2);
    },
    preload(id) { if (id && ctx()) loadBuf(id).catch(() => {}); },
  };
  // browsers only allow audio after a tap: start the music on the first touch if it's switched on
  addEventListener('pointerdown', function first() { if (NL.cfg().music) NL.music.start(); removeEventListener('pointerdown', first, true); }, true);
  document.addEventListener('visibilitychange', () => {
    if (!ac) return;
    if (document.hidden) ac.suspend(); else ac.resume();
  });

  /* ================= SEASON EFFECTS: snow, leaves, petals, fireflies (behind the cards) ================= */
  NL.season = (function () {
    let cv = null, g = null, parts = [], kind = null, raf = 0, W = 0, H = 0, dpr = 1, dark = false, wind = 0, last = 0;
    const byMonth = () => { const m = new Date().getMonth(); return m === 11 || m < 2 ? 'winter' : m < 5 ? 'spring' : m < 8 ? 'summer' : 'autumn'; };
    const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : !matchMedia('(prefers-color-scheme: light)').matches; };
    const AUT = ['#d9480f', '#f08c00', '#e8590c', '#c92a2a', '#c99700', '#a63e00'], PET = ['#f9a8d4', '#fbcfe8', '#f472b6', '#fda4af'];
    function size() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function make(k, init) {
      const p = { x: Math.random() * W, y: init ? Math.random() * H : -20, r: 0, a: Math.random() * Math.PI * 2, s: Math.random() * 0.02 + 0.005, ph: Math.random() * 6.28, vx: 0, vy: 0 };
      if (k === 'winter') { const q = Math.random(); p.r = q < 0.7 ? 0.6 + Math.random() * 0.7 : 1.1 + Math.random() * 1.0; p.vy = 0.25 + p.r * 0.2; p.o = 0.35 + Math.random() * 0.45; }
      if (k === 'autumn') { p.r = 7 + Math.random() * 6; p.vy = 0.55 + Math.random() * 0.5; p.c = AUT[Math.floor(Math.random() * AUT.length)]; p.spin = (Math.random() - 0.5) * 0.06; }
      if (k === 'spring') { p.r = 4 + Math.random() * 3; p.vy = 0.4 + Math.random() * 0.4; p.c = PET[Math.floor(Math.random() * PET.length)]; p.spin = (Math.random() - 0.5) * 0.08; }
      if (k === 'summer') { p.y = Math.random() * H; p.r = 1.4 + Math.random() * 1.8; p.vx = (Math.random() - 0.5) * 0.3; p.vy = (Math.random() - 0.5) * 0.3; }
      return p;
    }
    const COUNT = { winter: 55, autumn: 16, spring: 22, summer: 26 };
    function leaf(p) {
      g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.scale(1, Math.cos(p.ph) * 0.6 + 0.4 || 0.4);
      g.fillStyle = p.c; g.globalAlpha = dark ? 0.75 : 0.85; g.beginPath();
      g.moveTo(0, -p.r); g.quadraticCurveTo(p.r * 0.9, -p.r * 0.2, 0, p.r); g.quadraticCurveTo(-p.r * 0.9, -p.r * 0.2, 0, -p.r); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(0, -p.r * 0.8); g.lineTo(0, p.r * 1.25); g.stroke(); g.restore();
    }
    function frame(ts) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(3, (ts - last) / 16.7 || 1); last = ts;
      if (Math.random() < 0.02) dark = isDark();
      wind += (Math.sin(ts / 4000) * 0.4 - wind) * 0.01;
      g.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.ph += p.s * dt;
        if (kind === 'summer') {
          p.vx += (Math.random() - 0.5) * 0.03; p.vy += (Math.random() - 0.5) * 0.03; p.vx *= 0.99; p.vy *= 0.99;
          p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10; if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
          const glow = 0.35 + 0.65 * Math.abs(Math.sin(p.ph * 2));
          g.globalAlpha = glow * (dark ? 0.9 : 0.7);
          g.fillStyle = dark ? '#d9f99d' : '#f5b301'; g.shadowColor = dark ? '#bef264' : '#fbbf24'; g.shadowBlur = 10;
          g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.28); g.fill(); g.shadowBlur = 0; continue;
        }
        p.x += (Math.sin(p.ph) * (kind === 'winter' ? 0.35 : 0.9) + wind + p.vx) * dt; p.y += (p.vy + 0) * dt;
        p.vx *= 0.96; if (p.spin) p.a += p.spin * dt;
        if (p.y > H + 20 || p.x < -30 || p.x > W + 30) Object.assign(p, make(kind, false), { x: Math.random() * W });
        if (kind === 'winter') {
          g.globalAlpha = p.o; g.fillStyle = dark ? '#fff' : '#9fb3cf';
          g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.28); g.fill();
        } else if (kind === 'autumn') leaf(p);
        else { g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = 0.8; g.fillStyle = p.c; g.beginPath(); g.ellipse(0, 0, p.r, p.r * 0.55 * (Math.abs(Math.cos(p.ph)) + 0.3), 0, 0, 6.28); g.fill(); g.restore(); }
      }
      g.globalAlpha = 1;
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; parts = []; if (cv) { cv.remove(); cv = null; } kind = null; }
    function start(k) {
      if (kind === k) return; stop(); if (still()) return; kind = k;
      cv = document.createElement('canvas'); cv.className = 'nl-season'; cv.setAttribute('aria-hidden', 'true');
      document.body.prepend(cv); g = cv.getContext('2d'); size(); dark = isDark();
      parts = Array.from({ length: Math.round(COUNT[k] * Math.min(1.6, W * H / (400 * 850))) }, () => make(k, true));
      last = performance.now(); raf = requestAnimationFrame(frame);
    }
    addEventListener('resize', () => { if (cv) size(); });
    document.addEventListener('visibilitychange', () => { if (!cv) return; if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } });
    // a tap is a little gust: nearby flakes / leaves get blown away from your finger
    addEventListener('pointerdown', e => { if (document.querySelector('.scrim')) return; for (const p of parts) { const dx = p.x - e.clientX, dy = p.y - e.clientY, d = Math.hypot(dx, dy); if (d < 140 && d > 0) { const f = (140 - d) / 140 * 5; p.vx += dx / d * f; if (kind === 'summer') p.vy += dy / d * f * 0.4; else p.y += dy / d * f * 2; } } }, { passive: true });
    return {
      set(s) { const k = s === 'auto' ? byMonth() : s; if (!s || s === 'off') stop(); else start(k); },
      current() { const s = NL.cfg().season; return s === 'auto' || s === 'off' ? byMonth() : s; },
    };
  })();
  NL.musicBtnHTML = () => `<button class="mbtn${NL.cfg().music ? ' playing' : ''}" id="musicBtn" aria-label="Background music" aria-pressed="${NL.cfg().music}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5.5l10-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg><span class="eq"><i></i><i></i><i></i></span></button>`;
  NL.toggleMusic = () => { const on = !NL.cfg().music; ctx(); NL.setCfg({ music: on }); NL.sfx(on ? 'open' : 'soft'); };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#musicBtn')) NL.toggleMusic(); });

  /* ================= LIQUID-GLASS TAB BAR =================
     A glass lens sits under the active tab. Switching tabs lifts it (it grows and clears like a water
     drop), stretches it along the way, and lands it with a little wobble, the way iOS 26 tab bars do.
     Chromium can also bend what's behind the glass (SVG displacement map in backdrop-filter);
     Safari/iOS doesn't allow that for websites, so there it's blur + specular light only. */
  function dispMap(w, h, r, band, strength) {   // R/G = x/y push toward the centre, strongest at the rim
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), img = g.createImageData(w, h), d = img.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const qx = Math.abs(x + 0.5 - w / 2) - (w / 2 - r), qy = Math.abs(y + 0.5 - h / 2) - (h / 2 - r);
      const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;   // signed distance to the rounded rect
      const depth = -out, k = depth < band ? Math.pow(1 - Math.max(depth, 0) / band, 2) * strength : 0;
      let nx = 0, ny = 0;
      if (qx > 0 || qy > 0) { const L = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) || 1; nx = Math.max(qx, 0) / L; ny = Math.max(qy, 0) / L; }
      else if (qx > qy) nx = 1; else ny = 1;
      nx *= Math.sign(x + 0.5 - w / 2); ny *= Math.sign(y + 0.5 - h / 2);
      const i = (y * w + x) * 4; d[i] = 128 + nx * k * 127; d[i + 1] = 128 + ny * k * 127; d[i + 2] = 128; d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0); return c.toDataURL();
  }
  const canRefract = () => !!window.chrome && !/Edg\/|OPR\//.test(navigator.userAgent) && CSS.supports('backdrop-filter', 'url(#a)') && !/[?&]lg=0/.test(location.search);
  function refractFilters(tabs, lensW, lensH) {
    const w = tabs.clientWidth, h = tabs.clientHeight;
    if (!w || !h) return;   // hidden (e.g. Live class hides the tab bar): try again on the next layout
    let svg = document.getElementById('lg-svg');
    if (!svg) { document.body.insertAdjacentHTML('beforeend', '<svg id="lg-svg" width="0" height="0" style="position:absolute" aria-hidden="true"><defs></defs></svg>'); svg = document.getElementById('lg-svg'); }
    const f = (id, W, H, map, scale) => `<filter id="${id}" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feImage href="${map}" x="0" y="0" width="${W}" height="${H}" result="m" preserveAspectRatio="none"/>
      <feDisplacementMap in="SourceGraphic" in2="m" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    svg.querySelector('defs').innerHTML = f('lg-bar', w, h, dispMap(w, h, Math.min(w, h) / 2, 18, 1), -36) + f('lg-lens', lensW, lensH, dispMap(lensW, lensH, Math.min(lensW, lensH) / 2, 16, 1), -44);
    tabs.classList.add('lg-refract');
  }
  function liquidTabs(tabs) {
    if (!tabs || tabs.dataset.liquid) return; tabs.dataset.liquid = '1';
    tabs.insertAdjacentHTML('afterbegin', '<i class="lens" aria-hidden="true"></i>');
    const lens = tabs.querySelector('.lens');
    const items = () => [...tabs.querySelectorAll('a[data-t],button[data-t]')].filter(a => getComputedStyle(a).display !== 'none');   // Settings is only in the wide menu
    let LW = 72, LH = 56;
    // wide screens turn the bar into a vertical rail on the left (common.css); the lens then travels up and down
    const vert = () => getComputedStyle(tabs).flexDirection === 'column';
    const fitLens = () => { const n = items().length || 1, pl = parseFloat(getComputedStyle(tabs).paddingLeft) || 5;
      LW = vert() ? tabs.clientWidth - 2 * pl : Math.min(72, Math.round((tabs.clientWidth - 10) / n) + 4); lens.style.width = LW + 'px'; LH = lens.offsetHeight || 56; };
    fitLens();
    let curX = null, curEl = null;
    const center = el => vert() ? el.offsetTop + el.offsetHeight / 2 : el.offsetLeft + el.offsetWidth / 2;
    const span = () => vert() ? tabs.clientHeight : tabs.clientWidth;
    const tf = (x, sx = 1, sy = 1) => vert() ? `translate(${tabs.clientWidth / 2 - LW / 2}px,${x - LH / 2}px) scale(${sy},${sx})`
      : `translate(${x - LW / 2}px,${tabs.clientHeight / 2 - LH / 2}px) scale(${sx},${sy})`;
    function place(x) { lens.getAnimations().forEach(a => a.cancel()); lens.style.transform = tf(x); curX = x; tabs.classList.add('has-lens'); }
    function nowX() { const m = new DOMMatrix(getComputedStyle(lens).transform); return vert() ? m.m42 + LH / 2 : m.m41 + LW / 2; }
    function move(to, from) {
      if (from == null || still()) { place(to); return; }
      const dx = to - from, s = Math.sign(dx) || 1, dist = Math.min(1, Math.abs(dx) / 200), dur = 520 + dist * 160;
      lens.getAnimations().forEach(a => a.cancel());
      lens.classList.add('lifted');
      lens.animate([
        { offset: 0, transform: tf(from, 1, 1) },
        { offset: 0.14, transform: tf(from + dx * 0.04, 1.16, 1.16) },                  // lift: the drop swells
        { offset: 0.45, transform: tf(from + dx * 0.55, 1.16 + 0.32 * dist, 1.04 - 0.1 * dist) },   // travel: stretched
        { offset: 0.72, transform: tf(to + s * 5, 0.94, 1.08) },                         // land: squash past the target
        { offset: 0.86, transform: tf(to - s * 1.5, 1.03, 0.98) },
        { offset: 1, transform: tf(to, 1, 1) }],
        { duration: dur, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      setTimeout(() => lens.classList.remove('lifted'), dur * 0.7);
      curX = to; tabs.classList.add('has-lens');
    }
    function sync(animate = true) {
      const on = items().find(el => el.classList.contains('on'));
      if (!on) { tabs.classList.remove('has-lens'); curEl = null; return; }
      if (on === curEl) return;
      const prevIdx = curEl ? items().indexOf(curEl) : -1, idx = items().indexOf(on);
      if (prevIdx >= 0) document.documentElement.dataset.dir = idx > prevIdx ? 'r' : 'l';
      const from = animate && curX != null ? nowX() : null;
      curEl = on; move(center(on), from);
      if (from != null && !still()) {
        const svg = on.querySelector('svg');
        svg && svg.animate([{ transform: 'none' }, { transform: 'scale(.72)', offset: 0.3 }, { transform: 'scale(1.18) translateY(-2px)', offset: 0.65 }, { transform: 'none' }],
          { duration: 480, delay: 200, easing: 'cubic-bezier(.3,.7,.3,1)' });
      }
    }
    new MutationObserver(() => sync(true)).observe(tabs, { subtree: true, attributes: true, attributeFilter: ['class'] });
    // pressing the active tab swells the lens like a drop under your finger
    tabs.addEventListener('pointerdown', e => {
      const t = e.target.closest('[data-t]'); if (!t || t !== curEl || still()) return;
      lens.getAnimations().forEach(a => a.cancel()); lens.classList.add('lifted');
      lens.animate([{ transform: tf(curX) }, { transform: tf(curX, 1.14, 1.14) }], { duration: 180, easing: 'ease-out', fill: 'forwards' });
      const up = () => { removeEventListener('pointerup', up); removeEventListener('pointercancel', up); lens.classList.remove('lifted');
        lens.animate([{ transform: tf(curX, 1.14, 1.14) }, { transform: tf(curX, .96, 1.03), offset: .5 }, { transform: tf(curX) }], { duration: 360, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' }); };
      addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
    let fromFrac = null; try { fromFrac = parseFloat(sessionStorage.getItem('nl.lensFrom')); sessionStorage.removeItem('nl.lensFrom'); } catch (e) {}
    const first = () => {
      if (canRefract()) refractFilters(tabs, LW, LH);
      const on = items().find(el => el.classList.contains('on'));
      if (on && fromFrac != null && !isNaN(fromFrac) && curEl == null) { place(fromFrac * span()); sync(true); fromFrac = null; }
      else { curEl = null; curX = null; sync(false); }
    };
    first(); (document.fonts && document.fonts.ready || Promise.resolve()).then(() => { if (curEl) place(center(curEl)); if (canRefract()) refractFilters(tabs, LW, LH); });
    addEventListener('resize', () => { fitLens(); if (curEl) place(center(curEl)); if (canRefract()) refractFilters(tabs, LW, LH); });
    // tabs that open the other page: the lens travels first, then we go
    tabs.addEventListener('click', e => {
      const a = e.target.closest('a[data-t]'); if (!a) return;
      const href = a.getAttribute('href') || ''; if (href.startsWith('#') || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      items().forEach(el => el.classList.toggle('on', el === a));
      try { sessionStorage.setItem('nl.lensFrom', String(center(a) / span())); } catch (err) {}
      setTimeout(() => { location.href = href; }, still() ? 0 : 430);
    });
  }
  NL.liquidTabs = liquidTabs;
  /** draw a calm share card to a PNG and open the share sheet (or download) */
  NL.shareCard = async function (o) {
    const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    x.fillStyle = '#f4f2ed'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#d6452b'; [[90, 150, 34, 46], [136, 150, 34, 92 - 46], [182, 150, 34, 92]].forEach(([a, b, w, h], i) => { x.fillStyle = i === 2 ? '#d6452b' : '#1b1a17'; x.beginPath(); x.roundRect(a, 196 - [30, 56, 92][i], w, [30, 56, 92][i], 8); x.fill(); });
    x.fillStyle = '#1b1a17'; x.font = '800 40px -apple-system,Segoe UI,Roboto,sans-serif'; x.fillText('Next Level', 240, 180);
    x.font = '600 44px -apple-system,Segoe UI,Roboto,sans-serif'; x.fillStyle = '#6b665c'; x.fillText(o.sub || '', 90, 320);
    x.font = '800 76px -apple-system,Segoe UI,Roboto,sans-serif'; x.fillStyle = '#1b1a17'; x.fillText(o.title || '', 90, 410);
    x.font = '800 300px -apple-system,Segoe UI,Roboto,sans-serif'; x.fillStyle = '#d6452b'; x.fillText(o.big || '', 80, 720);
    x.font = '700 38px -apple-system,Segoe UI,Roboto,sans-serif'; x.fillStyle = '#6b665c'; x.fillText((o.bigl || '').toUpperCase(), 92, 790);
    x.font = '500 42px -apple-system,Segoe UI,Roboto,sans-serif'; x.fillStyle = '#1b1a17';
    let yy = 900; (o.lines || []).forEach(t => { const words = t.split(' '); let line = ''; words.forEach(w => { if (x.measureText(line + w).width > W - 180) { x.fillText(line, 90, yy); yy += 58; line = ''; } line += w + ' '; }); x.fillText(line, 90, yy); yy += 78; });
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    const file = new File([blob], o.file || 'next-level.png', { type: 'image/png' });
    window.__lastShare = { size: blob.size };
    if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer: coarse)').matches) { navigator.share({ files: [file] }).catch(() => {}); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
  };
  

  /* certificate picture (A4 landscape ratio): name, award, reason, group, date */
  NL.certificate = async function (o, preview) {
    const W = 1754, H = 1240, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const F = (w, s) => `${w} ${s}px -apple-system,"Helvetica Neue",Segoe UI,Roboto,sans-serif`;
    x.fillStyle = '#f7f3ea'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#1b1a17'; x.lineWidth = 6; x.strokeRect(60, 60, W - 120, H - 120); x.lineWidth = 2; x.strokeRect(84, 84, W - 168, H - 168);
    const st = [[0, 60], [1, 110], [2, 170]]; st.forEach(([i, h]) => { x.fillStyle = i === 2 ? '#d6452b' : '#1b1a17'; x.beginPath(); x.roundRect(W / 2 - 75 + i * 52, 250 - h, 42, h, 8); x.fill(); });
    x.textAlign = 'center'; x.fillStyle = '#d6452b'; x.font = F(800, 34); x.letterSpacing = '8px'; x.fillText((o.award || 'Star of the week').toUpperCase(), W / 2, 330); x.letterSpacing = '0px';
    x.fillStyle = '#6b665c'; x.font = F(500, 40); x.fillText('This certificate goes to', W / 2, 430);
    let fs = 150; x.font = F(850, fs); while (x.measureText(o.name).width > W - 360 && fs > 70) { fs -= 6; x.font = F(850, fs); }
    x.fillStyle = '#1b1a17'; x.fillText(o.name, W / 2, 600);
    x.strokeStyle = '#d6452b'; x.lineWidth = 5; x.beginPath(); x.moveTo(W / 2 - 300, 640); x.quadraticCurveTo(W / 2, 662, W / 2 + 300, 636); x.stroke();
    x.fillStyle = '#1b1a17'; x.font = F(500, 44); const words = (o.reason || '').split(' '); let line = '', yy = 750;
    words.forEach(w => { if (x.measureText(line + w).width > W - 500) { x.fillText(line.trim(), W / 2, yy); yy += 60; line = ''; } line += w + ' '; }); x.fillText(line.trim(), W / 2, yy);
    x.font = F(600, 32); x.fillStyle = '#6b665c'; x.textAlign = 'left'; x.fillText(o.group || '', 170, H - 170); x.textAlign = 'right'; x.fillText(o.date || '', W - 170, H - 170);
    x.strokeStyle = '#9c968a'; x.lineWidth = 2; x.beginPath(); x.moveTo(W - 520, H - 290); x.lineTo(W - 170, H - 290); x.stroke(); x.font = F(500, 26); x.fillText('Teacher', W - 170, H - 256);
    if (preview) return c;
    const blob = await new Promise(r => c.toBlob(r, 'image/png')); const file = new File([blob], `certificate-${o.name.replace(/\W+/g, '-')}.png`, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer: coarse)').matches) { navigator.share({ files: [file] }).catch(() => {}); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
  };

  /* ================= SPEECH: hear a word or sentence (device voice, offline on most phones) ================= */
  NL.canSay = 'speechSynthesis' in window;
  let voice = null; const pickVoice = () => { const vs = NL.canSay ? speechSynthesis.getVoices() : [];
    voice = vs.find(v => /^en[-_]GB/i.test(v.lang) && /female|serena|kate|libby|sonia/i.test(v.name)) || vs.find(v => /^en[-_]GB/i.test(v.lang)) || vs.find(v => /^en[-_]US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null; };
  if (NL.canSay) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  NL.say = (text, rate = .9) => { if (!NL.canSay) return false;
    const t = String(text || '').replace(/\*\*/g, '').replace(/\*/g, '').replace(/\(.*?\)/g, '').replace(/_+/g, ' blank ').replace(/\s*\/\s*/g, ', ').trim(); if (!t) return false;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = voice ? voice.lang : 'en-GB'; if (voice) u.voice = voice; u.rate = rate; speechSynthesis.speak(u); return true; } catch (e) { return false; } };
  NL.hush = () => { try { NL.canSay && speechSynthesis.cancel(); } catch (e) {} };

  /* ================= HAPTICS =================
     Android: vibrate(). iPhone (iOS 18+): tapping a hidden <input switch> gives a real Taptic tick. Off in More. */
  let hl = null;
  NL.haptic = (kind = 'light') => {
    if (NL.cfg().haptics === false) return;
    try {
      if (navigator.vibrate) { navigator.vibrate(kind === 'strong' ? [12, 40, 18] : 8); return; }
      if (!hl) { hl = document.createElement('label'); hl.setAttribute('aria-hidden', 'true');
        hl.style.cssText = 'position:fixed;left:-200px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
        const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1; hl.appendChild(i); document.body.appendChild(hl); }
      hl.click(); if (kind === 'strong') setTimeout(() => hl.click(), 90);
    } catch (e) {}
  };
  document.addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('.btn,.chip,.tabs a,.tabs button,.blk,.crit,.seg button,[data-haptic]');
    if (el && !el.closest('label[aria-hidden]')) NL.haptic();
  }, true);

  /* ================= LIVE PILL: a "Dynamic Island" for the class that is running =================
     Reads localStorage 'nl.live' = { c, g, start, done, steps:[{m,t,end}], title, gname, uh }.
     Shown on every page except the Live screen itself. Collapsed: dot · step · minutes left.
     Tap: it opens up (step, next, progress, Open / Tick). At each new step it opens by itself with a chime. */
  NL.island = (() => {
    let el = null, iv = 0, lastI = null, openT = 0;
    const read = () => { try { const l = JSON.parse(localStorage.getItem('nl.live')); if (l && l.steps && Date.now() - l.start < 4 * 3600e3) return l; } catch (e) {} return null; };
    const now = l => { const m = (Date.now() - l.start) / 60000; const i = l.steps.findIndex(s => m < s.end); const cur = i < 0 ? null : l.steps[i];
      return { m, i, cur, next: i < 0 ? null : l.steps[i + 1], left: cur ? Math.max(0, Math.ceil(cur.end - m)) : 0, f: cur ? Math.min(1, (m - cur.m) / (cur.end - cur.m)) : 1 }; };
    const clock = (start, m) => new Date(start + m * 60000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    const href = l => `index.html#/live/${l.c}/${encodeURIComponent(l.g)}`;
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    function build() {
      el = document.createElement('div'); el.className = 'isl'; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'Class in progress');
      el.innerHTML = `<div class="isl-c"><span class="isl-dot"></span><span class="isl-t"></span><span class="isl-h"></span><span class="isl-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5"/><circle class="p" cx="18" cy="18" r="15.5"/></svg><b></b></span></div>
        <div class="isl-x"><div class="isl-s"></div><div class="isl-n"></div><div class="isl-bar"><i></i></div>
          <div class="isl-a"><button data-isl="tick">${NL.ic('check')} Done, next step</button><a data-isl="open">Open class</a></div></div>`;
      document.body.appendChild(el);
      el.addEventListener('click', e => {
        const a = e.target.closest('[data-isl]'); const l = read(); if (!l) return;
        if (a && a.dataset.isl === 'open') { e.preventDefault(); location.href = href(l); return; }
        if (a && a.dataset.isl === 'tick') { const n = now(l); if (n.i >= 0) { l.done = l.done || {}; l.done[n.i] = 1; localStorage.setItem('nl.live', JSON.stringify(l)); NL.sfx('done'); NL.haptic('strong'); } toggle(false); paint(); return; }
        toggle(!el.classList.contains('open'));
      });
      document.addEventListener('pointerdown', e => { if (el && el.classList.contains('open') && !el.contains(e.target)) toggle(false); }, true);
    }
    function toggle(on, auto) { if (!el) return; clearTimeout(openT); el.classList.toggle('open', on); if (on && auto) openT = setTimeout(() => toggle(false), 6000); }
    function paint() {
      const l = read(); const onLive = /#\/live\//.test(location.hash);
      document.documentElement.classList.toggle('has-isl', !!l && !onLive);
      if (!l || onLive) { if (el) el.classList.add('gone'); lastI = null; return; }
      if (!el) build(); el.classList.remove('gone');
      const n = now(l);
      el.style.setProperty('--uh', l.uh || 12);
      el.querySelector('.isl-t').textContent = n.cur ? n.cur.t : 'Time is up';
      el.querySelector('.isl-ring b').textContent = n.cur ? n.left : '0';
      el.querySelector('.isl-ring .p').style.strokeDashoffset = String(97.4 * n.f);
      el.querySelector('.isl-h').textContent = `LIVE · ${l.title || ''} · ${l.gname || ''}`;
      el.querySelector('.isl-s').textContent = n.cur ? n.cur.t : 'Time is up. Wrap up and give the homework.';
      el.querySelector('.isl-n').innerHTML = n.next ? `Next: <b>${esc(n.next.t)}</b> at ${clock(l.start, n.next.m)} · ${n.left} min left` : n.cur ? `Last step · ${n.left} min left` : 'Open the class and tap Finish.';
      el.querySelector('.isl-bar i').style.width = (n.f * 100) + '%';
      el.querySelector('[data-isl=tick]').style.display = n.cur && !(l.done || {})[n.i] ? '' : 'none';
      if (lastI !== null && n.i !== lastI) { NL.sfx('chime'); NL.haptic('strong'); toggle(true, true); }
      lastI = n.i;
    }
    function start() { paint(); clearInterval(iv); iv = setInterval(paint, 1000);
      addEventListener('hashchange', paint); addEventListener('storage', paint); document.addEventListener('visibilitychange', paint); }
    return { start, paint, read, now };
  })();
  /* ---------- time machine: one automatic snapshot of all data per day, last 14 kept, in IndexedDB ---------- */
  const idb = () => new Promise((res, rej) => { const r = indexedDB.open(window.USERS ? USERS.dbName('nl-snap') : 'nl-snap', 1); r.onupgradeneeded = () => r.result.createObjectStore('days'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const tx = async (mode, fn) => { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction('days', mode); const st = t.objectStore('days'); const out = fn(st); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); }); };
  NL.snaps = {
    async take(key) { if (NL.guest) return; try { const k = key || new Date().toISOString().slice(0, 10);
      const data = { at: Date.now(), nextLevel: localStorage.getItem('nextLevel'), nextLevel2: localStorage.getItem('nextLevel.2'), nextLevel3: localStorage.getItem('nextLevel.3'), nextLevel4: localStorage.getItem('nextLevel.4'), classScore: localStorage.getItem('classScore') };
      if (!data.nextLevel && !data.classScore) return;
      await tx('readwrite', st => st.put(data, k));
      const keys = (await this.list()).map(x => x.key).filter(x => /^\d{4}-/.test(x)).sort(); while (keys.length > 14) { const old = keys.shift(); await tx('readwrite', st => st.delete(old)); }
    } catch (e) {} },
    async list() { try { const d = await idb(); return await new Promise(res => { const out = []; const c = d.transaction('days').objectStore('days').openCursor();
      c.onsuccess = () => { const cur = c.result; if (cur) { out.push({ key: cur.key, ...cur.value }); cur.continue(); } else res(out.sort((a, b) => b.at - a.at)); }; c.onerror = () => res([]); }); } catch (e) { return []; } },
    async restore(key) { const all = await this.list(); const s = all.find(x => x.key === key); if (!s) return false;
      await this.take('before-restore'); if (s.nextLevel) localStorage.setItem('nextLevel', s.nextLevel); if (s.nextLevel2) localStorage.setItem('nextLevel.2', s.nextLevel2); if (s.nextLevel3) localStorage.setItem('nextLevel.3', s.nextLevel3); if (s.nextLevel4) localStorage.setItem('nextLevel.4', s.nextLevel4); if (s.classScore) localStorage.setItem('classScore', s.classScore); return true; },
    daily() { const k = new Date().toISOString().slice(0, 10); if (localStorage.getItem('nl.snapDay') === k) return; setTimeout(() => this.take().then(() => localStorage.setItem('nl.snapDay', k)), 2500); },
  };
  /* ---------- v1.38 desktop feel: sidebar extras, press ripple, hover light, tooltips, sticky header, scroll reveal ---------- */
  NL.desk = (() => {
    const fine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
    const wide = () => innerWidth >= 1024;
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    const TIP = { studio: ['Grammar Studio', 'G S'], grammar: ['Grammar', 'G G'], tools: ['Tools', ''], today: ['Home', 'G H'], home: ['Home', 'G H'], scores: ['Scores', ''], more: ['Account', ''], settings: ['Settings', ''], course: ['Course map', 'G C'], book: [window.LEVEL && LEVEL.book === '#/g3' ? 'Reading' : 'Science', 'G R'] };
    function sidebar() {
      const tabs = document.getElementById('tabs'); if (!tabs || tabs.querySelector('.nl-sb')) return;
      const onIndex = typeof window.openSearch === 'function';
      const lv = window.LEVEL && LEVEL.info ? LEVEL.info.name : 'Teacher planner';
      tabs.insertAdjacentHTML('afterbegin', `<a class="nl-sb nl-sbb" href="index.html#/" data-tip="Next Level"><img src="icon-192.png" alt=""><span><b>Next Level</b><small>${lv}</small></span></a>`);
      tabs.insertAdjacentHTML('beforeend', `<span class="nl-sb nl-sbsp" aria-hidden="true"></span>` + (onIndex
        ? `<button class="nl-sb nl-sba" data-search data-tip="Search|${isMac ? '⌘' : 'Ctrl'} K">${NL.ic('search')}<span>Search</span><kbd>${isMac ? '⌘' : 'Ctrl'} K</kbd></button>
           <button class="nl-sb nl-sba" id="sbKeys" data-tip="Keyboard shortcuts|?">${NL.ic('bolt')}<span>Shortcuts</span><kbd>?</kbd></button>`
        : ''));
      const k = tabs.querySelector('#sbKeys'); if (k) k.onclick = () => window.keysSheet && keysSheet();
      tabs.querySelectorAll('[data-t]').forEach(a => { const t = TIP[a.dataset.t]; if (t) a.dataset.tip = t[0] + (t[1] ? '|' + t[1] : ''); });
      dispatchEvent(new Event('resize'));   // the lens re-measures now that the brand sits above the tabs
    }
    // press ripple from the exact point
    const RIP = '.kt,.bt,.gcard,.kt-for,.lvcard,.trk,.btn,.chip,.sbtn,.ibtn,.tgl,.ib,.sfield,.tt3 a,.tabs a,.tabs button,.moregrid .card,a.card';
    addEventListener('pointerdown', e => {
      if (e.button > 0) return; const el = e.target.closest(RIP); if (!el) return;
      const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty('--rx', x + 'px'); el.style.setProperty('--ry', y + 'px');
      el.style.setProperty('--rmax', Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) + 'px');
      el.classList.remove('nl-rip'); void el.offsetWidth; el.classList.add('nl-rip');
      clearTimeout(el._ripT); el._ripT = setTimeout(() => el.classList.remove('nl-rip'), 650);
    }, { passive: true, capture: true });
    // the light that follows the cursor over tiles
    const GLOW = '.kt,.bt,.gcard,.kt-for,.lvcard,.trk,.moregrid .card,a.card,.grw,.les';
    let gEl = null, raf = 0, lx = 0, ly = 0;
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return; lx = e.clientX; ly = e.clientY;
      if (raf) return; raf = requestAnimationFrame(() => { raf = 0;
        const el = document.elementFromPoint(lx, ly); const t = el && el.closest && el.closest(GLOW);
        if (t) { const r = t.getBoundingClientRect(); t.style.setProperty('--mx', (lx - r.left) + 'px'); t.style.setProperty('--my', (ly - r.top) + 'px'); }
        gEl = t; tipMove(el);
      });
    }, { passive: true });
    // tooltips: icon-only buttons (aria-label) and the sidebar
    let tip = null, tipFor = null, tipT = 0;
    function tipHide() { clearTimeout(tipT); tipFor = null; if (tip) tip.classList.remove('on'); }
    function tipMove(el) {
      const t = el && el.closest && el.closest('[data-tip],button[aria-label],a[aria-label]');
      if (t === tipFor) return; tipHide(); if (!t || !fine()) return;
      const inSide = !!t.closest('.tabs'); if (inSide && !wide()) return;
      const exp = inSide && innerWidth >= 1280;            // expanded sidebar shows the label already: only the shortcut
      let [txt, key] = (t.dataset.tip || t.getAttribute('aria-label') || '').split('|');
      if (exp && !key) return; if (exp) txt = 'Shortcut';
      if (!txt || (!inSide && t.textContent.trim().length > 2)) return;
      tipFor = t;
      tipT = setTimeout(() => {
        if (tipFor !== t || !document.contains(t)) return;
        if (!tip) { tip = document.createElement('div'); tip.className = 'nl-tip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip); }
        tip.innerHTML = `${esc2(txt)}${key ? `<kbd>${esc2(key)}</kbd>` : ''}`;
        const r = t.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
        let x, y;
        if (inSide) { x = r.right + 10; y = r.top + r.height / 2 - h / 2; }
        else { x = Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2)); y = r.top - h - 8; if (y < 8) y = r.bottom + 8; }
        tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.classList.add('on');
      }, inSide ? 250 : 450);
    }
    const esc2 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    addEventListener('pointerdown', tipHide, true); addEventListener('scroll', tipHide, { passive: true }); addEventListener('hashchange', tipHide);
    document.addEventListener('pointerleave', tipHide);
    // sticky header frosts once the page scrolls (with a little hysteresis so it never flickers)
    let sc = false;
    const onScroll = () => { const y = scrollY; const n = sc ? y > 4 : y > 24; if (n !== sc) { sc = n; document.documentElement.classList.toggle('nl-scrolled', n); } };
    addEventListener('scroll', onScroll, { passive: true });
    // scroll reveal: cards that start below the fold rise in as they arrive
    const RV = '.kt,.bento>.bt,.card,.gcard,.unit,.lvcard,.trk,.grw,.strip,.ktg+h3,#app>h3';
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
      let i = 0; es.forEach(en => { if (!en.isIntersecting) return; const el = en.target; io.unobserve(el);
        el.style.setProperty('--rd', Math.min(i++ * 0.045, 0.3) + 's'); el.classList.add('nl-in');
        setTimeout(() => { el.classList.remove('nl-rv', 'nl-in'); el.style.removeProperty('--rd'); }, 1000); });
    }, { rootMargin: '0px 0px -40px 0px' }) : null;
    const NO_RV = /^#\/(wrap|deck|print|sheet|board|slides|live|course|unit)/;
    function reveal() {
      if (!io || !fine() || !wide() || matchMedia('(prefers-reduced-motion: reduce)').matches || NO_RV.test(location.hash)) return;
      const app = document.getElementById('app'); if (!app) return;
      const vh = innerHeight;
      app.querySelectorAll(RV).forEach(el => {
        if (el.classList.contains('nl-rv') || el.closest('.nl-rv') || el.closest('.sheet,.scrim')) return;
        const r = el.getBoundingClientRect(); if (r.top < vh + 4 || r.height === 0) return;
        el.classList.add('nl-rv'); io.observe(el);
      });
    }
    let rvT = 0;
    function watchApp() {
      const app = document.getElementById('app'); if (!app) return;
      new MutationObserver(() => { clearTimeout(rvT); rvT = setTimeout(reveal, 30); }).observe(app, { childList: true });
      reveal(); onScroll();
    }
    return { boot() { sidebar(); watchApp(); } };
  })();

  const boot = () => { try { NL.desk.boot(); } catch (e) {} liquidTabs(document.getElementById('tabs')); NL.season.set(NL.cfg().season); NL.island.start(); NL.snaps.daily(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
