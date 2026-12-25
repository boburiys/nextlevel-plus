/* Drawing kit for the Explain tab: every picture is an original flat drawing on a 320 × 180 panel with its own background,
   so it looks the same in light and dark mode, on a phone and on the class screen. */
const SXD = (() => {
  const INK = '#22303c', n = v => +(+v).toFixed(1);
  const g = (x, y, s, ...e) => `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">${e.join('')}</g>`;
  const T = (x, y, s, z = 12, f = INK, a = 'middle') => `<text x="${n(x)}" y="${n(y)}" font-family="-apple-system,system-ui,sans-serif" font-size="${z}" font-weight="700" fill="${f}" text-anchor="${a}">${s}</text>`;
  const c = (x, y, r, f, st = 'none', w = 1.5) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" stroke="${st}" stroke-width="${w}"/>`;
  const e = (x, y, a, b, f, st = 'none', w = 1.5) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}" stroke="${st}" stroke-width="${w}"/>`;
  const r = (x, y, w, h, f, q = 0, st = 'none', k = 1.5) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${q}" fill="${f}" stroke="${st}" stroke-width="${k}"/>`;
  const p = (d, f = 'none', st = 'none', w = 2, da = '') => `<path d="${d}" fill="${f}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${da ? ` stroke-dasharray="${da}"` : ''}/>`;
  const head = (x, y, a, f, k = 7) => p(`M${n(x)} ${n(y)} L${n(x - k * Math.cos(a - .5))} ${n(y - k * Math.sin(a - .5))} L${n(x - k * Math.cos(a + .5))} ${n(y - k * Math.sin(a + .5))}Z`, f, f, 1);
  const ar = (x, y, X, Y, f = INK, w = 2.4, da = '') => { const a = Math.atan2(Y - y, X - x); return p(`M${n(x)} ${n(y)} L${n(X - 5 * Math.cos(a))} ${n(Y - 5 * Math.sin(a))}`, 'none', f, w, da) + head(X, Y, a, f, 5 + w); };
  const cv = (x, y, a, b, X, Y, f = INK, w = 2.4, da = '') => { const t = Math.atan2(Y - b, X - a); return p(`M${n(x)} ${n(y)} Q${n(a)} ${n(b)} ${n(X - 4 * Math.cos(t))} ${n(Y - 4 * Math.sin(t))}`, 'none', f, w, da) + head(X, Y, t, f, 5 + w); };
  const ln = (x, y, X, Y, f = INK, w = 1.4, da = '') => p(`M${n(x)} ${n(y)} L${n(X)} ${n(Y)}`, 'none', f, w, da);
  const tag = (x, y, s, f = INK, z = 12) => { const w = s.length * z * .58 + 14; return r(x - w / 2, y - z * .95, w, z * 1.5, f, z * .75) + T(x, y + z * .17, s, z, '#fff'); };
  const svg = (bg, ...x) => `<svg viewBox="0 0 320 180" aria-hidden="true">${r(0, 0, 320, 180, bg)}${x.join('')}</svg>`;
  const rep = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  const O = {
    sun: (x, y, s = 1) => g(x, y, s, rep(8, i => { const a = i * Math.PI / 4; return ln(20 * Math.cos(a), 20 * Math.sin(a), 27 * Math.cos(a), 27 * Math.sin(a), '#f2a51f', 3.4); }), c(0, 0, 15, '#ffc93c')),
    cloud: (x, y, s = 1, f = '#fff') => g(x, y, s, p('M-26 8 a11 11 0 0 1 3 -21 a16 16 0 0 1 30 -4 a13 13 0 0 1 17 13 a7 7 0 0 1 0 12Z', f, '#8fa9b8', 1.2)),
    tree: (x, y, s = 1, f = '#4f9d57') => g(x, y, s, p('M-4 0 L-3 -26 h6 L4 0Z', '#8a5a35'), c(-11, -31, 13, f), c(11, -31, 13, f), c(0, -43, 15, f)),
    grass: (x, y, s = 1, f = '#4f9d57') => g(x, y, s, p('M0 0 Q-2 -12 -9 -17 Q-6 -8 -4 0 M0 0 Q1 -14 0 -22 Q4 -12 4 0 M4 0 Q8 -10 14 -14 Q10 -6 8 0Z', f, f, 2)),
    plant: (x, y, s = 1) => g(x, y, s, p('M0 0 Q-2 -22 0 -46', 'none', '#3d8447', 3.5), p('M0 -14 Q-22 -16 -26 -32 Q-6 -34 0 -14Z M0 -24 Q22 -26 26 -42 Q6 -44 0 -24Z M0 -44 Q-14 -50 -12 -66 Q4 -60 0 -44Z', '#5fb067', '#3d8447', 1.3)),
    leaf: (x, y, s = 1, f = '#5fb067') => g(x, y, s, p('M-14 6 Q-12 -14 14 -12 Q14 10 -14 6Z', f, '#3d6b3a', 1.2), ln(-16, 8, 8, -7, '#3d6b3a')),
    hopper: (x, y, s = 1) => g(x, y, s, p('M-18 0 Q-6 -9 14 -5 Q19 -2 14 2 Q-4 5 -18 0Z', '#8cc152', '#51762a', 1.3), p('M-4 0 L-12 -15 L-17 9 M5 2 L3 10 M11 2 L12 10 M15 -5 Q20 -14 26 -13', 'none', '#51762a', 1.8), c(14, -3, 1.5, INK)),
    frog: (x, y, s = 1) => g(x, y, s, p('M-19 10 Q-22 -4 -6 -9 Q4 -16 15 -9 Q22 0 12 7 L12 11 L-4 11Z', '#57a773', '#2f6b48', 1.4), p('M-8 10 Q-24 14 -20 0', 'none', '#2f6b48', 2.4), c(9, -11, 4.5, '#fff', '#2f6b48'), c(10, -11, 2, INK), p('M9 0 Q14 1 18 -3', 'none', '#2f6b48', 1.4)),
    snake: (x, y, s = 1) => g(x, y, s, p('M-22 9 Q-12 -3 -4 7 Q6 16 9 1 Q9 -11 18 -12', 'none', '#b5742f', 7), e(19, -12, 6, 4.4, '#b5742f'), c(21, -13, 1.2, '#fff'), p('M25 -12 l5 1', 'none', '#d33', 1.4)),
    eagle: (x, y, s = 1) => g(x, y, s, p('M0 2 Q-16 -18 -34 -14 Q-24 -9 -24 -3 Q-14 -2 -8 7Z M0 2 Q16 -18 34 -14 Q24 -9 24 -3 Q14 -2 8 7Z', '#7a5230', '#4b3019', 1.2), e(0, 5, 6, 11, '#7a5230'), c(0, -6, 5, '#fff', '#4b3019', 1), p('M-2 -3 L0 2 L2 -3Z', '#f2a51f'), p('M-5 14 L0 22 L5 14Z', '#fff', '#4b3019', 1)),
    fish: (x, y, s = 1, f = '#ef8f4c', dead) => g(x, y, s, p('M-14 0 Q0 -12 14 0 Q0 12 -14 0Z M-12 0 L-21 -7 L-21 7Z', f, '#8c4a1f', 1.2), dead ? p('M6 -3 l4 4 m0 -4 l-4 4', 'none', INK, 1.4) : c(8, -1.5, 1.7, INK)),
    sheep: (x, y, s = 1) => g(x, y, s, ln(-7, 8, -7, 17, INK, 2.6), ln(6, 8, 6, 17, INK, 2.6), c(-9, 0, 8, '#fff', '#a9a49a'), c(0, -4, 9, '#fff', '#a9a49a'), c(8, 1, 8, '#fff', '#a9a49a'), r(-9, -3, 18, 11, '#fff'), e(17, -4, 5, 6.5, '#4b4b4b'), c(18.5, -5.5, 1.1, '#fff')),
    man: (x, y, s = 1, f = '#4f7fd8', arms = 'M-9 -26 L-15 -9 M9 -26 L15 -9') => g(x, y, s, p('M-4 -10 L-6 8 M4 -10 L6 8', 'none', '#37475a', 5.5), p(arms, 'none', '#e3b38c', 4.5), r(-9.5, -31, 19, 23, f, 6), c(0, -41, 9, '#e9bd97'), p('M-9 -42 Q-8 -52 0 -51.500 Q8 -52 9 -42 Q0 -48 -9 -42Z', '#3a2a20')),
    face: (x, y, s = 1, f = '#edc4a0') => g(x, y, s, p('M-26 44 L-24 24 Q-36 8 -30 -14 Q-22 -38 4 -36 Q26 -34 28 -12 L28 -6 L37 8 Q37 11 29 12 L29 20 Q28 28 14 27 L14 44Z', f, '#a9764f', 1.6)),
    earth: (x, y, q = 24) => c(x, y, q, '#4f9fd8', '#2d6a99', 1.4) + g(x, y, q / 24, p('M-14 -14 Q-4 -21 5 -16 Q2 -8 -6 -6 Q-8 2 -14 0 Q-20 -6 -14 -14Z M4 -4 Q14 -10 19 -3 Q17 10 8 15 Q2 8 4 -4Z M-10 8 Q-4 8 -4 16 Q-9 16 -10 8Z', '#6fb56b')),
    moon: (x, y, q = 10) => c(x, y, q, '#d9d6cc', '#8f8b7f', 1) + c(x - q * .3, y - q * .2, q * .22, '#bcb8ab') + c(x + q * .3, y + q * .35, q * .16, '#bcb8ab'),
    flame: (x, y, s = 1, a = '#f2792b', b = '#ffd45e') => g(x, y, s, p('M0 0 Q-15 -7 -10 -22 Q-6 -20 -5 -16 Q-6 -31 3 -40 Q3 -29 9 -23 Q17 -9 0 0Z', a), p('M0 -1 Q-7 -5 -4 -13 Q0 -19 1 -23 Q7 -9 0 -1Z', b)),
    drop: (x, y, s = 1, f = '#4aa3df') => g(x, y, s, p('M0 -11 Q9 1 6.500 6 Q0 13 -6.500 6 Q-9 1 0 -11Z', f, '#2d6a99', 1)),
    atom: (x, y, q, f, s, tf = '#fff') => c(x, y, q, f, 'rgba(0,0,0,.28)', 1) + (s ? T(x, y + q * .36, s, q * 1.05, tf) : ''),
    beaker: (x, y, w, h, f, lv = .7) => r(x + 2, y + h * (1 - lv), w - 4, h * lv - 2, f, 4) + p(`M${x - 4} ${y} h4 v${h - 6} q0 6 6 6 h${w - 12} q6 0 6 -6 v${-(h - 6)} h4`, 'none', '#5b7282', 2.4),
    factory: (x, y, s = 1) => g(x, y, s, p('M-28 0 V-20 L-14 -29 V-20 L0 -29 V-20 L14 -29 V0Z', '#8c94a0', '#555e69', 1.3), r(16, -44, 9, 44, '#a5615a'), rep(3, i => r(-23 + i * 13, -13, 7, 6, '#ffe08a'))),
    car: (x, y, s = 1, f = '#d65a4a') => g(x, y, s, p('M-24 0 V-9 Q-23 -13 -16 -13 L-10 -22 H8 L15 -13 Q24 -12 24 -6 V0Z', f, '#7f2f26', 1.3), p('M-8 -19 H-1 V-13 H-12Z M2 -19 H7 L11 -13 H2Z', '#dff0f7'), c(-13, 0, 5, INK), c(13, 0, 5, INK), c(-13, 0, 2, '#ccc'), c(13, 0, 2, '#ccc')),
    bulbgerm: (x, y, s = 1, f = '#7cb342') => g(x, y, s, rep(8, i => { const a = i * Math.PI / 4; return ln(6 * Math.cos(a), 6 * Math.sin(a), 11 * Math.cos(a), 11 * Math.sin(a), f, 2.4); }), c(0, 0, 7.5, f), c(-2.5, -1, 1.2, INK), c(2.5, -1, 1.2, INK), p('M-3 3 Q0 1 3 3', 'none', INK, 1.2)),
    star: (x, y, q, f = '#ffe08a') => p(rep(8, i => { const a = i * Math.PI / 4 - Math.PI / 2, z = i % 2 ? q * .38 : q; return `${i ? 'L' : 'M'}${n(x + z * Math.cos(a))} ${n(y + z * Math.sin(a))}`; }) + 'Z', f),
    wave: (x, y, w, a, k, f = '#d65a4a', q = 2.2) => p(`M${x} ${y} ` + rep(k * 2, i => `q${n(w / k / 4)} ${i % 2 ? a : -a} ${n(w / k / 2)} 0 `), 'none', f, q),
    bolt: (x, y, s = 1, f = '#f2b51f') => g(x, y, s, p('M2 -13 L-8 3 H-1 L-3 13 L8 -4 H1Z', f, '#a87708', 1)),
    X: (x, y, s = 1) => g(x, y, s, c(0, 0, 9, '#c8402a'), p('M-4 -4 L4 4 M4 -4 L-4 4', 'none', '#fff', 2.6)),
    ok: (x, y, s = 1) => g(x, y, s, c(0, 0, 9, '#1d7f46'), p('M-4.500 0 L-1 4 L5 -4', 'none', '#fff', 2.6)),
    sky: (k = 26) => rep(k, i => c((i * 73 + 17) % 320, (i * 47 + 11) % 180, i % 4 ? .7 : 1.2, '#fff')) };
  return { g, T, c, e, r, p, ar, cv, ln, tag, svg, rep, O, INK, sky: '#dff0f7', cream: '#fbf3e2', mint: '#e6f3e4', pink: '#fbe8e2', night: '#151b33', head };
})();
window.SXD = SXD;
