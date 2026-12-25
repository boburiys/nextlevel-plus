// Next Level · low-poly kit shared by the Level Map (world.js) and the unit villages (village.js).
// Ground, houses, the windmill, trees, sheep, street lamps and clouds. Geometries are cached and shared;
// every material goes through the caller's mat() so each scene can dispose its own.
import * as THREE from './vendor/three/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/three/addons/RoundedBoxGeometry.js';

export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const hsl = (h, s, l) => new THREE.Color().setHSL(((h % 360) + 360) % 360 / 360, s, l, THREE.SRGBColorSpace);
export const shore = (a, seed = 0) => 1 + 0.07 * Math.sin(3 * a + 1.3 + seed) + 0.05 * Math.sin(5 * a + 0.4 + seed * 2) + 0.03 * Math.sin(8 * a + 2 + seed * 3);
export const ROOF_HUES = [0, 38, -36, 72];
const WHITE = new THREE.Color(0xffffff);
/** colours that change with the season (winter · spring · summer · autumn), day or night */
export function pal(season = 'summer', dark = false) {
  const P = {
    summer: { grass: dark ? hsl(130, 0.22, 0.26) : hsl(98, 0.42, 0.56), stone: dark ? 0x34312c : 0xe6dfd2 },
    spring: { grass: dark ? hsl(125, 0.26, 0.28) : hsl(108, 0.5, 0.6), stone: dark ? 0x3a4a38 : 0xcfe6b8 },
    autumn: { grass: dark ? hsl(70, 0.2, 0.25) : hsl(76, 0.4, 0.52), stone: dark ? 0x5a3524 : 0xe0875a },
    winter: { grass: dark ? hsl(220, 0.16, 0.5) : hsl(205, 0.3, 0.95), stone: dark ? 0x4a5266 : 0xaab6c8 },
  }[season] || {};
  return { season, ...P };
}
export const snowy = (c, k = 0.8) => new THREE.Color(c).lerp(WHITE, k);

export function islandGeo(r1, r2, h, segs, y, jitter = 0, seed = 0) {
  const g = new THREE.CylinderGeometry(r1, r2, h, segs, jitter ? 3 : 1); g.translate(0, y, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); if (r < 0.01) continue;
    const f = shore(Math.atan2(z, x), seed) * (jitter ? 1 + (hash(i + seed * 17) - 0.5) * jitter : 1); p.setX(i, x * f); p.setZ(i, z * f); }
  const ng = g.toNonIndexed(); ng.computeVertexNormals(); return ng;
}

const G = {};
function geos() {
  if (G.body) return G;
  G.body = new RoundedBoxGeometry(0.9, 0.62, 0.8, 2, 0.05);
  const tri = new THREE.Shape(); tri.moveTo(-0.58, 0); tri.lineTo(0.58, 0); tri.lineTo(0, 0.5); tri.closePath();
  G.roof = new THREE.ExtrudeGeometry(tri, { depth: 0.96, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 1 }); G.roof.translate(0, 0, -0.48);
  G.found = new RoundedBoxGeometry(1.02, 0.1, 0.92, 2, 0.03);
  G.door = new RoundedBoxGeometry(0.2, 0.32, 0.05, 2, 0.02); G.win = new RoundedBoxGeometry(0.17, 0.17, 0.04, 1, 0.015); G.winS = new RoundedBoxGeometry(0.04, 0.17, 0.17, 1, 0.015);
  G.chim = new RoundedBoxGeometry(0.15, 0.34, 0.15, 1, 0.02);
  G.tower = new THREE.CylinderGeometry(0.3, 0.44, 1.35, 8); G.tower.translate(0, 0.72, 0);
  G.cone = new THREE.ConeGeometry(0.42, 0.5, 8); G.cone.translate(0, 1.64, 0);
  G.arm = new THREE.BoxGeometry(0.035, 0.78, 0.03); G.arm.translate(0, 0.39, 0); G.sail = new THREE.BoxGeometry(0.16, 0.56, 0.015); G.sail.translate(0.09, 0.46, 0);
  G.hub = new THREE.SphereGeometry(0.07, 12, 8);
  G.pole = new THREE.CylinderGeometry(0.012, 0.012, 0.4, 6); const fl = new THREE.Shape(); fl.moveTo(0, 0); fl.lineTo(0.22, -0.06); fl.lineTo(0, -0.13); G.flag = new THREE.ShapeGeometry(fl);
  G.trunk = new THREE.CylinderGeometry(0.05, 0.07, 0.3, 6); G.trunk.translate(0, 0.15, 0);
  G.pine = [new THREE.ConeGeometry(0.34, 0.5, 7), new THREE.ConeGeometry(0.26, 0.42, 7), new THREE.ConeGeometry(0.17, 0.34, 7)]; G.pine.forEach((c, i) => c.translate(0, 0.42 + i * 0.24, 0));
  G.round = new THREE.IcosahedronGeometry(0.3, 0); G.round.translate(0, 0.5, 0); G.round2 = new THREE.IcosahedronGeometry(0.2, 0); G.round2.translate(0.08, 0.74, 0.02);
  G.wool = new THREE.IcosahedronGeometry(0.17, 1); G.woolTop = new THREE.IcosahedronGeometry(0.09, 1); G.face = new RoundedBoxGeometry(0.12, 0.12, 0.13, 2, 0.03);
  G.ear = new THREE.BoxGeometry(0.04, 0.02, 0.07); G.leg = new THREE.CylinderGeometry(0.022, 0.022, 0.13, 5);
  G.lampPost = new THREE.CylinderGeometry(0.022, 0.03, 0.62, 6); G.lampPost.translate(0, 0.31, 0);
  G.lampBase = new THREE.CylinderGeometry(0.05, 0.06, 0.05, 8); G.lampBase.translate(0, 0.025, 0);
  G.lampArm = new THREE.BoxGeometry(0.16, 0.02, 0.02); G.lampArm.translate(0.06, 0.6, 0);
  G.lampHead = new THREE.CylinderGeometry(0.04, 0.06, 0.08, 6); G.lampHead.translate(0.13, 0.55, 0);
  G.lampCap = new THREE.ConeGeometry(0.075, 0.05, 6); G.lampCap.translate(0.13, 0.615, 0);
  G.bulb = new THREE.SphereGeometry(0.035, 10, 8); G.bulb.translate(0.13, 0.52, 0);
  G.cloud = new THREE.IcosahedronGeometry(0.5, 1);
  G.stone = new RoundedBoxGeometry(0.3, 0.06, 0.24, 2, 0.03);
  G.pebble = new THREE.DodecahedronGeometry(0.09, 0);
  G.lip = new THREE.ConeGeometry(0.16, 0.36, 4); G.lip.rotateX(Math.PI);
  G.flower = new THREE.SphereGeometry(0.035, 6, 4);
  G.post = new THREE.CylinderGeometry(0.025, 0.03, 0.24, 5); G.post.translate(0, 0.12, 0);
  G.glow = new THREE.PlaneGeometry(1, 1);
  return G;
}

let glowTex = null;
export function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,214,140,1)'); g.addColorStop(0.25, 'rgba(255,190,100,.55)'); g.addColorStop(0.6, 'rgba(255,170,80,.14)'); g.addColorStop(1, 'rgba(255,160,70,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); glowTex = new THREE.CanvasTexture(c); glowTex.colorSpace = THREE.SRGBColorSpace; return glowTex;
}

const M = (mat, geo, m, cast = true, recv = false) => { const x = new THREE.Mesh(geo, m); x.castShadow = cast; x.receiveShadow = recv; return x; };

/** grass cap + soil band + rocky underside + hanging grass, radius R, top at y = 0 */
export function makeGround(mat, { R, dark, seed = 0, grass, segs = 22, lips = 26, depth = 3.2, season = 'summer', cliff = 1, debris = 0 }) {
  const g = new THREE.Group(), gr = grass || pal(season, dark).grass, s = R / 4.7;
  const capH = Math.max(0.12, 0.3 * s + 0.05);
  // grass cap with a slightly lighter, bevelled rim
  g.add(M(mat, islandGeo(R * 0.985, R, capH, segs, -capH / 2, 0, seed), mat(gr, { flatShading: true, roughness: 0.9 }), false, true));
  // the cliff: a faceted lathe that tapers to a jagged point, warm soil at the top, purple-brown rock below
  const D = R * 1.05 * cliff, prof = [[0.985, 0], [0.97, 0.06], [0.93, 0.2], [0.86, 0.36], [0.72, 0.52], [0.55, 0.68], [0.36, 0.82], [0.17, 0.93], [0.02, 1]];
  const lg = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r * R, -capH - y * D)), segs);
  const lp = lg.attributes.position, cols = [];
  const frost = season === 'winter';
  const cTop = frost ? (dark ? hsl(215, 0.2, 0.42) : hsl(210, 0.35, 0.86)) : dark ? hsl(24, 0.3, 0.2) : hsl(24, 0.42, 0.36), cMid = dark ? hsl(18, 0.2, 0.22) : hsl(20, 0.3, 0.42), cBot = dark ? hsl(300, 0.12, 0.16) : hsl(320, 0.14, 0.3);
  for (let i = 0; i < lp.count; i++) { const x = lp.getX(i), z = lp.getZ(i), y = lp.getY(i), r = Math.hypot(x, z), f = Math.min(1, (-y - capH) / D);
    if (r > 0.001) { const a = Math.atan2(z, x), col = Math.round((a + Math.PI) / (2 * Math.PI) * segs) % segs, row = Math.round(f * 8);
      const j = 1 + (hash(col * 13 + row * 7 + seed * 31) - 0.5) * 0.34 * Math.sqrt(f) + (col % 2 ? 0.04 : -0.03) * f;
      const k = shore(a, seed) * (f < 0.02 ? 1 : j); lp.setX(i, x * k); lp.setZ(i, z * k);
      if (f > 0.15) lp.setY(i, y - (hash(col * 5 + row + seed) - 0.5) * 0.08 * D * f); }
    else lp.setY(i, y - hash(seed + 3) * 0.25 * D);
    const c = f < 0.12 ? cTop.clone().lerp(cMid, f / 0.12) : cMid.clone().lerp(cBot, Math.min(1, (f - 0.12) / 0.7)); cols.push(c.r, c.g, c.b); }
  lg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const cg = lg.toNonIndexed(); cg.computeVertexNormals();
  g.add(M(mat, cg, mat(0xffffff, { vertexColors: true, flatShading: true, roughness: 0.95, side: THREE.DoubleSide })));
  const lipM = season === 'winter' ? mat(dark ? 0x8fa3c0 : 0xd6ecfa, { flatShading: true, roughness: 0.3 }) : mat(gr.clone().offsetHSL(0, 0, -0.07), { flatShading: true }); geos();
  for (let k = 0; k < lips; k++) { const a = k / lips * Math.PI * 2 + hash(k + seed) * 0.2, r = R * shore(a, seed) * 0.985;
    const m = M(mat, G.lip, lipM, false); m.position.set(Math.cos(a) * r, -capH * 0.85, Math.sin(a) * r); m.scale.setScalar((0.6 + hash(k + 3 + seed) * 0.6) * Math.max(0.42, s)); g.add(m); }
  if (frost) {   // icicles hanging from the rim
    const ice = mat(dark ? 0x9fb6d8 : 0xcfe8fb, { roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.9, flatShading: true });
    for (let k = 0; k < 22; k++) { const a = k / 22 * Math.PI * 2 + hash(k * 7 + seed) * 0.15, r = R * shore(a, seed) * 0.95, L = 0.07 + hash(k * 3 + seed) * 0.16;
      const ic = new THREE.Mesh(new THREE.ConeGeometry(0.022 + hash(k + seed) * 0.012, L, 5), ice); ic.rotation.x = Math.PI; ic.position.set(Math.cos(a) * r, -capH - 0.04 - L / 2, Math.sin(a) * r); g.add(ic); }
  }
  // small rocks floating under the island
  const rk = mat(cMid, { flatShading: true, roughness: 0.95 }); g.userData.debris = [];
  for (let k = 0; k < debris; k++) { const d = M(mat, G.pebble, rk); const a = hash(seed * 3 + k) * 6.283, r = R * (0.25 + hash(seed + k * 5) * 0.4);
    d.position.set(Math.cos(a) * r, -capH - D * (0.75 + hash(k + seed * 2) * 0.5), Math.sin(a) * r); d.scale.setScalar(R * (0.35 + hash(k + 9 + seed) * 0.4)); d.rotation.set(hash(k) * 3, hash(k + 1) * 3, 0);
    d.userData.base = d.position.y; d.userData.ph = hash(k + seed) * 6.28; g.add(d); g.userData.debris.push(d); }
  g.userData.grass = gr; g.userData.capH = capH; return g;
}

/** a cute house, 0.9 wide; door on +z, windows on +x and front. lit = warm windows */
export function makeHouse(mat, { dark, k = 0, hue = 200, lit, cafe, flowers = true, simple = false, season = 'summer' }) {
  geos(); const g = new THREE.Group();
  const winM = mat(lit ? 0xffd27a : (dark ? 0x2b3346 : 0xa9c7dc), lit ? { emissive: 0xffb74a, emissiveIntensity: dark ? 1.6 : 0.35, roughness: 0.3 } : { roughness: 0.2, metalness: 0.1 });
  const fo = M(mat, G.found, mat(dark ? 0x6e675c : 0xd8ccb6), !simple, true); fo.position.y = 0.05; g.add(fo);
  const b = M(mat, G.body, mat(hsl(32 + k * 14, dark ? 0.12 : 0.42, dark ? 0.62 : 0.9)), true, true); b.position.y = 0.41; g.add(b);
  const roofC = hsl(hue + ROOF_HUES[k % 4], dark ? 0.4 : 0.58, dark ? 0.38 : 0.56);
  const r = M(mat, G.roof, mat(roofC, { flatShading: true }), true, !simple); r.position.y = 0.72; g.add(r);
  if (season === 'winter') { const sn = M(mat, G.roof, mat(dark ? 0xb8c4dc : 0xfbfdff, { flatShading: true, roughness: 0.9 }), false, true); sn.position.y = 0.76; sn.scale.set(0.98, 0.94, 1.03); g.add(sn); }
  const d = M(mat, G.door, mat(dark ? 0x4a3526 : 0x8a5e3c), false); d.position.set(-0.12, 0.27, 0.41); g.add(d);
  const w1 = M(mat, G.win, winM, false); w1.position.set(0.22, 0.47, 0.41); g.add(w1);
  [-0.2, 0.2].forEach(z => { const w = M(mat, G.winS, winM, false); w.position.set(0.46, 0.45, z); g.add(w); });
  const ch = M(mat, G.chim, mat(dark ? 0x7a5a4a : 0xb86e52)); ch.position.set(0.24, 1.0, -0.22); g.add(ch);
  if (cafe && !simple) {
    const aw = new THREE.Group(); aw.position.set(-0.12, 0.5, 0.48); aw.rotation.x = 0.5;
    for (let s = 0; s < 4; s++) { const st = M(mat, new THREE.BoxGeometry(0.1, 0.02, 0.26), mat(s % 2 ? 0xfffaf0 : hsl(hue + 180, 0.6, 0.55))); st.position.x = -0.15 + s * 0.1; aw.add(st); }
    g.add(aw);
    const tb = M(mat, new THREE.CylinderGeometry(0.12, 0.12, 0.03, 12), mat(0xfffaf0)); tb.position.set(0.3, 0.24, 0.72); const lg = M(mat, new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), mat(0x6b5a4a)); lg.position.set(0.3, 0.12, 0.72); g.add(tb, lg);
  }
  if (lit && flowers && !simple && season !== 'winter') for (let f = 0; f < 5; f++) { const m = M(mat, G.flower, mat(hsl([350, 45, 280, 15, 200][f], 0.75, 0.62)), false); m.position.set(0.12 + f * 0.07, 0.07, 0.52 + hash(f + k) * 0.06); g.add(m); }
  g.userData.winM = winM; g.userData.chimney = new THREE.Vector3(0.24, 1.2, -0.22);
  return g;
}

/** the Review windmill; blades face the camera. done = flag on top */
export function makeWindmill(mat, { dark, hue = 200, lit, simple = false, season = 'summer' }) {
  geos(); const g = new THREE.Group();
  const winM = mat(lit ? 0xffd27a : (dark ? 0x2b3346 : 0xa9c7dc), lit ? { emissive: 0xffb74a, emissiveIntensity: dark ? 1.6 : 0.35, roughness: 0.3 } : { roughness: 0.2, metalness: 0.1 });
  g.add(M(mat, G.tower, mat(dark ? 0xb9b1a3 : 0xf6efe2, { flatShading: true }), true, true));
  g.add(M(mat, G.cone, mat(season === 'winter' ? snowy(hsl(hue, 0.55, dark ? 0.42 : 0.55), dark ? 0.55 : 0.82) : hsl(hue, 0.55, dark ? 0.42 : 0.55), { flatShading: true })));
  const d = M(mat, G.door, mat(dark ? 0x4a3526 : 0x8a5e3c), false); d.position.set(0.27, 0.2, 0.27); d.rotation.y = Math.PI / 4; g.add(d);
  const w = M(mat, G.win, winM, false); w.position.set(0.24, 0.85, 0.24); w.rotation.y = Math.PI / 4; g.add(w);
  const blades = new THREE.Group(); blades.position.set(0.36, 1.32, 0.36); blades.rotation.y = Math.PI / 4;
  const bladeM = mat(dark ? 0xd8cfc0 : 0xfffaf0, { roughness: 0.7 }), armM = mat(dark ? 0x5a4434 : 0x9a7454);
  for (let b = 0; b < 4; b++) { const arm = new THREE.Group(); arm.rotation.z = b * Math.PI / 2; arm.add(M(mat, G.arm, armM, !simple), M(mat, G.sail, bladeM, !simple)); blades.add(arm); }
  blades.add(M(mat, G.hub, armM, false)); g.add(blades);
  if (lit) { const pole = M(mat, G.pole, mat(0xe9e2d4)); pole.position.set(0, 2.05, 0);
    const flag = M(mat, G.flag, mat(hsl(hue, 0.8, 0.55), { side: THREE.DoubleSide })); flag.position.set(0.012, 2.24, 0); g.add(pole, flag); g.userData.flag = flag; }
  g.userData.blades = blades; g.userData.winM = winM; return g;
}

export function makeTree(mat, { dark, k = 0, season = 'summer', kind, apples }) {
  geos(); const t = new THREE.Group(); t.rotation.y = hash(k) * 6;
  const trunkM = mat(dark ? 0x4a3a2c : 0x8e6a4c); t.add(M(mat, G.trunk, trunkM));
  const pine = kind ? kind === 'pine' : hash(k + 5) < 0.5;
  let gc = hsl(100 + hash(k + 1) * 50, dark ? 0.25 : 0.42, dark ? 0.26 + hash(k) * 0.06 : 0.38 + hash(k + 2) * 0.1);
  if (pine) {
    if (season === 'winter') gc = gc.clone().offsetHSL(0.02, -0.1, -0.04);
    G.pine.forEach((c, i) => { let col = gc.clone().offsetHSL(0, 0, i * 0.035); if (season === 'winter') col = snowy(col, dark ? [0.15, 0.3, 0.5][i] : [0.25, 0.5, 0.82][i]); t.add(M(mat, c, mat(col, { flatShading: true }))); });
  } else if (season === 'winter') {   // bare branches with a little snow
    const br = new THREE.CylinderGeometry(0.018, 0.03, 0.34, 5); br.translate(0, 0.17, 0);
    [[0, 0.28, 0, 0.0, 1.25], [0.5, 0.36, 0.9, 0.7, 0.9], [-0.55, 0.4, 2.3, 0.75, 0.8], [0.35, 0.48, 4.0, 0.6, 0.7]].forEach(([rz, y, ry, lean, sc]) => {
      const b = M(mat, br, trunkM); b.position.y = y; b.rotation.set(0, ry, lean * (rz >= 0 ? 1 : -1)); b.scale.setScalar(sc); t.add(b); });
    const dab = M(mat, G.woolTop, mat(dark ? 0xb8c4dc : 0xffffff, { roughness: 1 }), false); dab.position.set(0.05, 0.62, 0); dab.scale.set(0.8, 0.35, 0.8); t.add(dab);
  } else {
    if (season === 'autumn') gc = hsl([16, 28, 40, 6, 48][Math.floor(hash(k + 9) * 5)], dark ? 0.5 : 0.78, dark ? 0.34 : 0.52);
    if (season === 'spring' && hash(k + 11) < 0.55) gc = hsl([340, 330, 350][Math.floor(hash(k + 12) * 3)], dark ? 0.35 : 0.65, dark ? 0.55 : 0.82);
    t.add(M(mat, G.round, mat(gc, { flatShading: true }))); t.add(M(mat, G.round2, mat(gc.clone().offsetHSL(0, 0, 0.05), { flatShading: true })));
    if (apples) { const am = mat(season === 'autumn' ? 0xf0a020 : 0xe03a2a, { roughness: 0.4 }), ag = new THREE.IcosahedronGeometry(0.035, 0);
      for (let j = 0; j < 6; j++) { const a = j / 6 * 6.283 + hash(k + j) , ap = new THREE.Mesh(ag, am); ap.position.set(Math.cos(a) * 0.2, 0.34 + hash(k * 3 + j) * 0.18, Math.sin(a) * 0.2); t.add(ap); } }
  }
  t.userData.ph = hash(k) * 6; return t;
}

let dotTex = null;
function dotTexture() { if (dotTex) return dotTex; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.55, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); dotTex = new THREE.CanvasTexture(c); dotTex.colorSpace = THREE.SRGBColorSpace; return dotTex; }
/** falling snow / leaves / petals in a box (w × h × w). step(dt) moves them; summer gives null */
/** falling snow / leaves / petals in a box (w × h × w) around the group's origin. step(dt, t) moves them; summer gives null.
    Snow is three layers of fine flakes (sizes in CSS px): mostly tiny and slow, a few larger and nearer-looking. */
export function makePrecip({ season, dark, w = 12, h = 9, n = 260 }) {
  if (season === 'summer' || !season) return null;
  const pr = Math.min(2, devicePixelRatio || 1), grp = new THREE.Group(); grp.renderOrder = 3;
  const layers = season === 'winter'
    ? [{ k: 0.55, size: 2.0, op: 0.8, fall: 0.3, sway: 0.1 }, { k: 0.32, size: 3.2, op: 0.92, fall: 0.42, sway: 0.14 }, { k: 0.13, size: 4.8, op: 0.95, fall: 0.58, sway: 0.2 }]
    : [{ k: season === 'autumn' ? 0.45 : 0.8, size: season === 'autumn' ? 7.5 : 5.5, op: 0.95, fall: 0.75, sway: 0.45 }];
  const cols = season === 'winter' ? [0xffffff] : season === 'autumn' ? [0xd9480f, 0xf08c00, 0xe8590c, 0xc92a2a, 0xc99700] : [0xf9a8d4, 0xfbcfe8, 0xffffff, 0xf472b6];
  const steps = layers.map(L => {
    const m = Math.round(n * L.k * (season === 'winter' ? 2.2 : 1)), pos = new Float32Array(m * 3), col = new Float32Array(m * 3), ph = new Float32Array(m);
    for (let i = 0; i < m; i++) { pos[i * 3] = (Math.random() - 0.5) * w; pos[i * 3 + 1] = Math.random() * h - h * 0.35; pos[i * 3 + 2] = (Math.random() - 0.5) * w; ph[i] = Math.random() * 6.283;
      const c = new THREE.Color(cols[i % cols.length]); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mt = new THREE.PointsMaterial({ size: L.size * pr, sizeAttenuation: false, vertexColors: true, map: dotTexture(), transparent: true, opacity: L.op * (dark ? 0.85 : 1), depthWrite: false });
    const pts = new THREE.Points(geo, mt); pts.frustumCulled = false; pts.renderOrder = 3; grp.add(pts);
    return (dt, t) => { for (let i = 0; i < m; i++) { const j = i * 3;
        pos[j + 1] -= dt * L.fall * (0.8 + (i % 5) * 0.08);
        pos[j] += dt * (Math.sin(t * 0.7 + ph[i]) * L.sway + 0.05); pos[j + 2] += dt * Math.cos(t * 0.55 + ph[i]) * L.sway * 0.7;
        if (pos[j + 1] < -h * 0.35) { pos[j + 1] += h; pos[j] = (Math.random() - 0.5) * w; pos[j + 2] = (Math.random() - 0.5) * w; }
        if (pos[j] > w / 2) pos[j] -= w; }
      geo.attributes.position.needsUpdate = true; };
  });
  grp.userData.step = (dt, t) => steps.forEach(f => f(dt, t));
  grp.userData.dispose = () => grp.children.forEach(c => { c.geometry.dispose(); c.material.dispose(); });
  return grp;
}

export function makeSheep(mat, { dark }) {
  geos(); const s = new THREE.Group(), woolM = mat(dark ? 0xc9c6c0 : 0xfffdf7, { flatShading: true, roughness: 1 }), faceM = mat(0x3a3330);
  const b = M(mat, G.wool, woolM); b.scale.set(1.3, 0.95, 1); b.position.y = 0.26; s.add(b);
  const tt = M(mat, G.woolTop, woolM, false); tt.position.set(0.05, 0.4, 0); s.add(tt);
  const hd = new THREE.Group(); hd.position.set(0.22, 0.3, 0); const h = M(mat, G.face, faceM, false); h.position.x = 0.05; hd.add(h);
  [-1, 1].forEach(sd => { const e = M(mat, G.ear, faceM, false); e.position.set(0.03, 0.04, sd * 0.08); e.rotation.x = sd * 0.5; hd.add(e); });
  s.add(hd);
  [[0.12, 0.08], [0.12, -0.08], [-0.12, 0.08], [-0.12, -0.08]].forEach(([x, z]) => { const l = M(mat, G.leg, faceM, false); l.position.set(x, 0.065, z); s.add(l); });
  s.userData.head = hd; return s;
}

/** a street lamp. At night the bulb glows and a soft warm pool of light sits on the grass under it.
 *  light: also add a real (unshadowed) point light: use for a few lamps only */
export function makeLamp(mat, { dark, light = false, glowSize = 1, halo: withHalo = true }) {
  geos(); const g = new THREE.Group(), metal = mat(dark ? 0x2c2f38 : 0x3d4250, { roughness: 0.5, metalness: 0.3 });
  g.add(M(mat, G.lampBase, metal), M(mat, G.lampPost, metal), M(mat, G.lampArm, metal, false), M(mat, G.lampHead, mat(dark ? 0xffe2a0 : 0xe8e0c8, dark ? { emissive: 0xffb040, emissiveIntensity: 1.3 } : { transparent: true, opacity: 0.9 }), false), M(mat, G.lampCap, metal, false));
  const bulb = M(mat, G.bulb, mat(dark ? 0xffe2a0 : 0xfff3d6, dark ? { emissive: 0xffc566, emissiveIntensity: 3 } : { emissive: 0xffe6b0, emissiveIntensity: 0.15 }), false); g.add(bulb);
  if (dark) {
    const tex = glowTexture();
    const halo = new THREE.Mesh(G.glow, new THREE.MeshBasicMaterial({ map: tex, color: 0xffcf7a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    const pq = new THREE.Quaternion(); halo.onBeforeRender = (r, sc, cam) => { halo.parent.getWorldQuaternion(pq); halo.quaternion.copy(pq.invert().multiply(cam.quaternion)); };
    halo.position.set(0.13, 0.52, 0); halo.scale.setScalar(0.75 * glowSize); halo.renderOrder = 2; if (withHalo) g.add(halo);
    const pool = new THREE.Mesh(G.glow, new THREE.MeshBasicMaterial({ map: tex, color: 0xffb860, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(0.13, 0.012, 0); pool.scale.setScalar(1.5 * glowSize); pool.renderOrder = 1; g.add(pool);
    if (light) { const pl = new THREE.PointLight(0xffb45a, 2.2, 3.2, 1.6); pl.position.set(0.13, 0.48, 0); g.add(pl); }
    g.userData.halo = halo; g.userData.pool = pool;
  }
  g.userData.bulb = bulb; return g;
}

export function makeCloud(mat, { dark, opacity }) {
  geos(); const c = new THREE.Group(), cm = mat(dark ? 0x4a5068 : 0xffffff, { roughness: 1, flatShading: true, transparent: true, opacity: opacity ?? (dark ? 0.5 : 0.97), envMapIntensity: 0.3 });
  [[0, 0, 0, 1], [0.55, -0.08, 0.1, 0.78], [-0.5, -0.1, -0.05, 0.72], [0.15, 0.25, -0.12, 0.7], [-0.2, 0.15, 0.3, 0.6]].forEach(([a, b, d, f]) => { const m = M(mat, G.cloud, cm, false); m.position.set(a, b, d); m.scale.set(f * 1.25, f * 0.78, f); c.add(m); });
  return c;
}

export { G as GEO, geos };
