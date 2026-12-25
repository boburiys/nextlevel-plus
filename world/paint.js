// Soft white pictures (clouds, glows, snowflakes) worked out number by number.
// Never use a 2D canvas for these: Safari's privacy protection adds coloured noise to everything read back from one.
import * as T from '../vendor/three.js';
const over = (a, q) => a + q * (1 - a);
function texture(A, w, h, mip) { const d = new Uint8Array(w * h * 4).fill(255); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) d[((h - 1 - y) * w + x) * 4 + 3] = Math.round(Math.min(1, A[y * w + x]) * 255);
  const t = new T.DataTexture(d, w, h); t.magFilter = T.LinearFilter; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.generateMipmaps = !!mip; t.needsUpdate = true; return t; }

export function haloMap() { const S = 128, A = new Float32Array(S * S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) A[y * S + x] = Math.pow(Math.max(0, 1 - Math.hypot(x - 63.5, y - 63.5) / 63), 2.6); return texture(A, S, S); }

export function puffMap() { const W = 512, H = 256, A = new Float32Array(W * H); let s = 9; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 110; i++) { const a = R() * 2 - 1, cx = 256 + a * 180, cy = 150 - (1 - a * a) * 62 * R() + R() * 22, r = (22 + R() * 46) * (1.1 - Math.abs(a) * .6);
    for (let y = Math.max(0, Math.ceil(cy - r)); y < Math.min(H, cy + r); y++) for (let x = Math.max(0, Math.ceil(cx - r)); x < Math.min(W, cx + r); x++) { const px = x - cx, py = y - cy + r * .2, t = (-.4 * r * py + Math.sqrt(.16 * r * r * py * py + 3.84 * r * r * (px * px + py * py))) / (1.92 * r * r); if (t < 1) A[y * W + x] = over(A[y * W + x], .3 * (1 - t)); } }
  return texture(A, W, H); }

/* 4 crystals, 3 clumps, 1 soft disc, in 4 x 2 tiles. A crystal is one half arm, folded twelve times */
export function flakeMap() { const S = 128, W = S * 4, H = S * 2, A = new Float32Array(W * H), at = (k, f) => { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) A[((k >> 2) * S + y) * W + (k % 4) * S + x] = f(x + .5 - S / 2, y + .5 - S / 2); };
  const seg = (x, y, bx, by, cx, cy) => { const dx = cx - bx, dy = cy - by, t = Math.max(0, Math.min(1, ((x - bx) * dx + (y - by) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - bx - t * dx, y - by - t * dy); }, L = 50, six = Math.PI / 3;
  [[[18, 13], [29, 16], [40, 9]], [[26, 19], [38, 11]], [[14, 9], [23, 12], [32, 12], [41, 8]], [[34, 16]]].forEach((br, k) => at(k, (x, y) => { const r = Math.hypot(x, y); let a = Math.atan2(x, -y); a = Math.abs(a - Math.round(a / six) * six); const u = r * Math.sin(a), v = r * Math.cos(a);
    let d = seg(u, v, 0, 0, 0, L) - 2.5; for (const [h, l] of br) d = Math.min(d, seg(u, v, 0, h, l * .87, h + l * .5) - 1.7); if (k === 3) d = Math.min(d, Math.max(L - 11 - v, (u - (L - v) * 6 / 11) * .878));
    const ink = Math.max(0, Math.min(1, .5 - d)), glow = .45 * Math.exp(-(Math.max(0, d) ** 2) / 12.5), hex = r * Math.cos(six / 2 - a) < 13 * .866 ? .55 : 0; return over(over(glow, ink), hex); }));
  let s = 5; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let k = 4; k < 7; k++) { const B = []; for (let i = 0; i < 26; i++) { const a = R() * 6.28, d = R() ** .7 * 28, r = 8 + R() * 13; B.push([Math.cos(a) * d, Math.sin(a) * d * .85, r]); } at(k, (x, y) => B.reduce((q, [bx, by, r]) => over(q, .55 * Math.max(0, 1 - Math.hypot(x - bx, y - by) / r)), 0)); }
  const st = [[0, .6], [.72, .72], [.88, .5], [1, 0]]; at(7, (x, y) => { const t = Math.hypot(x, y) / 58; for (let i = 1; i < 4; i++) if (t < st[i][0]) { const [a, p] = st[i - 1], [b, q] = st[i]; return p + (q - p) * (t - a) / (b - a); } return 0; });
  return texture(A, W, H, true); }
