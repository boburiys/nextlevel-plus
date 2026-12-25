// Next Level · the twelve island scenes of the Level Map, one per unit, each its own little world.
// Every builder gets a ctx and places things in "screen" coordinates: v = across the screen (right +),
// u = up the screen (away from the viewer). Models are built facing the viewer (local +z) and turned
// a quarter to sit square in the isometric view. Night: windows, lamps and fires glow. ctx.anim(fn)
// registers a per-frame animation fn(t).
import * as THREE from './vendor/three/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/three/addons/RoundedBoxGeometry.js';
import { hash, hsl, snowy, glowTexture } from './lowpoly.js';

const FACE = Math.PI / 4;   // turn a front-facing model to face the isometric camera

export function themeOf(n) { return THEMES[(n - 1) % THEMES.length]; }

/* ---------- tiny modelling helpers bound to one island ---------- */
export function kit(ctx) {
  const { mat, dark, season, at, g } = ctx;
  const winter = season === 'winter';
  const place = (o, v, u, y = 0, ry = 0) => { const p = at(v, u); o.position.set(p.x, y, p.z); o.rotation.y = FACE + ry; g.add(o); return o; };
  const mesh = (geo, color, o = {}) => { const { cast, r, ...mo } = o; const m = new THREE.Mesh(geo, color && color.isMaterial ? color : mat(color, mo)); m.castShadow = cast !== false; m.receiveShadow = true; return m; };
  const rbox = (w, h, d, color, o = {}) => { const m = mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(w, h, d) * (o.r ?? 0.15)), color, o); return m; };
  const box = (w, h, d, color, o) => mesh(new THREE.BoxGeometry(w, h, d), color, o);
  const cyl = (r1, r2, h, color, seg = 10, o) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), color, o);
  const cone = (r, h, color, seg = 8, o) => mesh(new THREE.ConeGeometry(r, h, seg), color, o);
  const ball = (r, color, o, d = 1) => mesh(new THREE.IcosahedronGeometry(r, d), color, o);
  const glowM = (c, k = 1) => mat(c, { emissive: c, emissiveIntensity: dark ? 1.8 * k : 0.25 * k, roughness: 0.4 });
  const win = (w = 0.07, h = 0.08, lit = true) => box(w, h, 0.012, lit ? glowM(0xffd27a) : (dark ? 0x2b3346 : 0xa9c7dc), { cast: false });
  const roofSnow = (o, sx = 1.04, sy = 0.4) => { if (!winter) return; const sn = o.clone(); sn.material = mat(dark ? 0xb8c4dc : 0xffffff, { flatShading: true }); sn.scale.multiply(new THREE.Vector3(sx, sy, sx)); sn.position.y += 0.02; o.parent && o.parent.add(sn); };
  const halo = (obj, y, size = 0.9, color = 0xffc066) => { if (!dark) return null; const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTexture(), color, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.scale.setScalar(size); m.renderOrder = 1; obj.add(m); return m; };
  const flag = (h = 0.5, color = 0xff6b4a) => { const gr = new THREE.Group(); gr.add(cyl(0.01, 0.012, h, 0xe9e2d4, 6)); gr.children[0].position.y = h / 2;
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.18, -0.05); sh.lineTo(0, -0.1); const f = mesh(new THREE.ShapeGeometry(sh), color, { side: THREE.DoubleSide }); f.position.set(0.01, h, 0); gr.add(f); gr.userData.f = f; return gr; };
  return { place, mesh, rbox, box, cyl, cone, ball, glowM, win, roofSnow, halo, flag, winter };
}

/* ---------- the twelve worlds ---------- */
const THEMES = [
  // 1 · Arrivals: a little airport
  { key: 'airport', build(c, K) {
    const run = new THREE.Group(); run.add(K.box(2.1, 0.03, 0.46, c.dark ? 0x3a3d45 : 0x5b6070, { cast: false }));
    for (let i = -4; i <= 4; i++) { const d = K.box(0.14, 0.035, 0.03, 0xf4f1e8, { cast: false }); d.position.x = i * 0.22; run.add(d); }
    K.place(run, 0.05, 0.12, 0.016);
    const plane = new THREE.Group(); const white = 0xf6f3ec, acc = hsl(c.hue, 0.65, 0.55);
    const body = K.cyl(0.075, 0.06, 0.62, white, 12); body.rotation.z = Math.PI / 2; plane.add(body);
    const nose = K.cone(0.075, 0.14, acc, 12); nose.rotation.z = -Math.PI / 2; nose.position.x = 0.38; plane.add(nose);
    const wing = K.rbox(0.18, 0.02, 0.7, white, { r: 0.3 }); wing.position.set(0.04, -0.01, 0); plane.add(wing);
    const tail = K.rbox(0.12, 0.16, 0.02, acc, { r: 0.3 }); tail.position.set(-0.28, 0.08, 0); plane.add(tail);
    const tw = K.rbox(0.09, 0.02, 0.26, white, { r: 0.3 }); tw.position.set(-0.28, 0.02, 0); plane.add(tw);
    const prop = K.box(0.012, 0.2, 0.02, 0x333333); prop.position.x = 0.46; plane.add(prop);
    for (let k = -1; k <= 1; k += 2) { const wh = K.cyl(0.03, 0.03, 0.02, 0x2a2a2a, 8); wh.rotation.x = Math.PI / 2; wh.position.set(0.08, -0.1, k * 0.1); plane.add(wh); }
    for (let k = 0; k < 4; k++) { const w = K.win(0.04, 0.035, true); w.position.set(0.12 - k * 0.08, 0.03, 0.075); plane.add(w); }
    K.place(plane, -0.2, 0.12, 0.13, 0);
    c.anim(t => { prop.rotation.x = t * 30; plane.position.y = 0.13 + Math.sin(t * 2) * 0.004; });
    const tower = new THREE.Group(); tower.add(K.cyl(0.08, 0.1, 0.62, 0xe9e2d4, 8)); tower.children[0].position.y = 0.31;
    const cab = K.cyl(0.16, 0.12, 0.13, K.glowM(0x9fd8ff, 0.6), 8); cab.position.y = 0.68; tower.add(cab);
    const cap = K.cyl(0.18, 0.18, 0.03, hsl(c.hue, 0.55, 0.5), 8); cap.position.y = 0.76; tower.add(cap); K.roofSnow(cap, 1, 1.2);
    const bcn = K.ball(0.025, K.glowM(0xff4040, 2)); bcn.position.y = 0.8; tower.add(bcn);
    K.place(tower, -0.75, 0.75); c.anim(t => { bcn.visible = Math.sin(t * 4) > 0; });
    const sock = new THREE.Group(); sock.add(K.cyl(0.008, 0.008, 0.36, 0xe9e2d4, 5)); sock.children[0].position.y = 0.18;
    const sk = K.cone(0.04, 0.16, 0xff7a3d, 8); sk.rotation.z = Math.PI / 2; sk.position.set(0.08, 0.34, 0); sock.add(sk); K.place(sock, 0.85, 0.6);
    c.anim(t => { sk.rotation.y = Math.sin(t * 0.8) * 0.4; });
    c.trees([[0.9, 0.95], [-1.05, 0.15], [0.35, 0.95]]);
  } },
  // 2 · People: a park
  { key: 'park', build(c, K) {
    const plaza = K.cyl(0.62, 0.62, 0.02, c.dark ? 0x6b6458 : 0xe9dcc2, 20, { cast: false }); K.place(plaza, 0, 0.35, 0.012);
    const f = new THREE.Group(); f.add(K.cyl(0.3, 0.32, 0.1, 0xd9d2c4, 16)); f.children[0].position.y = 0.05;
    const water = K.cyl(0.26, 0.26, 0.02, c.season === 'winter' ? 0xd6ecfa : (c.dark ? 0x2a5a8a : 0x6cc4ef), 16, { roughness: 0.15, metalness: 0.1 }); water.position.y = 0.1; f.add(water);
    f.add(K.cyl(0.04, 0.05, 0.26, 0xd9d2c4, 8)); f.children[2].position.y = 0.2;
    const bowl = K.cyl(0.12, 0.05, 0.05, 0xd9d2c4, 12); bowl.position.y = 0.34; f.add(bowl);
    const drops = []; if (c.season !== 'winter') for (let k = 0; k < 8; k++) { const d = K.ball(0.018, c.dark ? 0x8fc8ff : 0x9fdcff, { cast: false }, 0); f.add(d); drops.push(d); }
    c.anim(t => drops.forEach((d, k) => { const q = ((t * 0.9 + k / 8) % 1), a = k / 8 * 6.283; d.position.set(Math.cos(a) * q * 0.2, 0.37 + Math.sin(q * Math.PI) * 0.12 - q * 0.2, Math.sin(a) * q * 0.2); }));
    K.place(f, 0, 0.35);
    [[-0.75, 0.25, 0.4], [0.75, 0.25, -0.4]].forEach(([v, u, r]) => { const b = new THREE.Group(); const wood = c.dark ? 0x7a5a3c : 0xb07a4a;
      b.add(K.rbox(0.36, 0.03, 0.12, wood)); b.children[0].position.y = 0.12; const back = K.rbox(0.36, 0.1, 0.025, wood); back.position.set(0, 0.2, -0.06); b.add(back);
      [-0.15, 0.15].forEach(x => { const l = K.box(0.03, 0.12, 0.1, 0x3d4250); l.position.set(x, 0.06, 0); b.add(l); }); K.place(b, v, u, 0, r); });
    const bedCol = c.season === 'autumn' ? [24, 36, 12] : c.season === 'winter' ? null : [350, 45, 285];
    [[-0.55, 0.95], [0.6, 0.9], [-0.2, -0.35]].forEach(([v, u], k) => { const bed = new THREE.Group(); bed.add(K.cyl(0.2, 0.22, 0.06, c.dark ? 0x4a3a2c : 0x8e6a4c, 10)); bed.children[0].position.y = 0.03;
      if (bedCol) for (let j = 0; j < 7; j++) { const a = j / 7 * 6.283, fl = K.ball(0.035, hsl(bedCol[(j + k) % 3], 0.75, c.dark ? 0.45 : 0.62), { cast: false }, 0); fl.position.set(Math.cos(a) * 0.12, 0.09, Math.sin(a) * 0.12); bed.add(fl); }
      else { const sn = K.ball(0.16, 0xffffff, { cast: false }); sn.scale.set(1, 0.3, 1); sn.position.y = 0.06; bed.add(sn); }
      K.place(bed, v, u); });
    c.trees([[-1.0, 0.75, 'round'], [1.0, 0.6, 'round'], [-0.95, -0.05, 'round'], [0.2, 1.05, 'round']]);
  } },
  // 3 · Days: a clock tower that tells the real time
  { key: 'clock', lamp: null, build(c, K) {
    const sq = K.cyl(0.55, 0.55, 0.02, c.dark ? 0x6b6458 : 0xe4d8c2, 8, { cast: false }); K.place(sq, 0, 0.4, 0.012);
    const tw = new THREE.Group(); const brick = c.dark ? hsl(16, 0.3, 0.38) : hsl(16, 0.45, 0.58);
    const base = K.rbox(0.36, 0.95, 0.36, brick, { r: 0.06 }); base.position.y = 0.48; tw.add(base);
    const top = K.rbox(0.42, 0.06, 0.42, 0xf1ebe0, { r: 0.2 }); top.position.y = 0.98; tw.add(top);
    const roof = K.cone(0.32, 0.42, hsl(c.hue, 0.5, c.dark ? 0.4 : 0.52), 4); roof.position.y = 1.22; roof.rotation.y = FACE; tw.add(roof); K.roofSnow(roof, 1.04, 0.55);
    const faces = [];
    [[0, 0.181, 0], [0.181, 0, Math.PI / 2]].forEach(([x, z, ry]) => { const fg = new THREE.Group(); fg.position.set(x, 0.78, z); fg.rotation.y = ry;
      const disc = K.cyl(0.12, 0.12, 0.02, K.glowM(0xfff6e0, 0.5), 20); disc.rotation.x = Math.PI / 2; fg.add(disc);
      const hh = K.box(0.016, 0.07, 0.01, 0x2a2622); hh.geometry.translate(0, 0.035, 0); hh.position.z = 0.014; const mh = K.box(0.012, 0.1, 0.01, 0x2a2622); mh.geometry.translate(0, 0.05, 0); mh.position.z = 0.02;
      fg.add(hh, mh); tw.add(fg); faces.push([hh, mh]); });
    for (let k = 0; k < 2; k++) { const w = K.win(0.06, 0.1, true); w.position.set(-0.08 + k * 0.16, 0.42, 0.182); tw.add(w); }
    K.place(tw, 0.05, 0.45);
    c.anim(() => { const d = new Date(), m = d.getMinutes() + d.getSeconds() / 60, h = (d.getHours() % 12) + m / 60; faces.forEach(([hh, mh]) => { hh.rotation.z = -h / 12 * 6.283; mh.rotation.z = -m / 60 * 6.283; }); });
    const sun = new THREE.Group(); sun.add(K.cyl(0.14, 0.16, 0.05, 0xd9d2c4, 12)); const gn = K.cone(0.05, 0.12, 0x9a8f7c, 3); gn.position.y = 0.08; sun.add(gn); K.place(sun, 0.75, 0.05);
    c.lampAt(-0.5, -0.05); c.trees([[-0.95, 0.8], [0.95, 0.8], [-1.0, 0.05, 'round'], [0.5, 1.0]]);
  } },
  // 4 · Work and education: a school
  { key: 'school', lamp: [0.3, -0.5], build(c, K) {
    const s = new THREE.Group(); const brick = c.dark ? hsl(8, 0.35, 0.36) : hsl(8, 0.5, 0.56), trim = 0xf3eee4;
    const b = K.rbox(1.0, 0.42, 0.5, brick, { r: 0.05 }); b.position.y = 0.21; s.add(b);
    const rf = K.rbox(1.06, 0.05, 0.56, trim, { r: 0.2 }); rf.position.y = 0.44; s.add(rf); K.roofSnow(rf, 1.0, 1.6);
    const bell = K.rbox(0.2, 0.2, 0.2, trim, { r: 0.1 }); bell.position.y = 0.56; s.add(bell);
    const bcap = K.cone(0.18, 0.18, hsl(c.hue, 0.5, 0.5), 4); bcap.rotation.y = FACE; bcap.position.y = 0.75; s.add(bcap); K.roofSnow(bcap, 1.05, 0.6);
    const bl = K.ball(0.04, 0xe6b422); bl.position.set(0, 0.55, 0.1); s.add(bl);
    const door = K.rbox(0.14, 0.22, 0.02, c.dark ? 0x4a3526 : 0x7a4e2e); door.position.set(0, 0.11, 0.255); s.add(door);
    for (let k = 0; k < 4; k++) { const w = K.win(0.1, 0.1, k !== 1); w.position.set([-0.38, -0.2, 0.2, 0.38][k], 0.26, 0.255); s.add(w); }
    [-0.12, 0.12].forEach(z => { const w = K.win(0.012, 0.1, true); w.rotation.y = Math.PI / 2; w.position.set(0.505, 0.26, z); s.add(w); });
    K.place(s, 0, 0.45);
    const fl = K.flag(0.6, hsl(c.hue, 0.75, 0.55)); K.place(fl, -0.85, 0.2); c.anim(t => { fl.userData.f.rotation.y = Math.sin(t * 2.4) * 0.35; });
    const bus = new THREE.Group(); const yel = c.dark ? 0xc9a020 : 0xffc531;
    const bb = K.rbox(0.5, 0.18, 0.2, yel, { r: 0.15 }); bb.position.y = 0.13; bus.add(bb);
    for (let k = 0; k < 4; k++) { const w = K.win(0.08, 0.06, false); w.position.set(-0.17 + k * 0.11, 0.17, 0.101); bus.add(w); }
    [-0.15, 0.15].forEach(x => [-0.1, 0.1].forEach(z => { const wh = K.cyl(0.045, 0.045, 0.03, 0x2a2a2a, 10); wh.rotation.x = Math.PI / 2; wh.position.set(x, 0.045, z); bus.add(wh); }));
    K.place(bus, 0.75, -0.25, 0, 0.1);
    c.trees([[-1.0, 0.85], [1.0, 0.85, 'round'], [-1.05, -0.2], [0.55, 1.05]]);
  } },
  // 5 · Places: a lighthouse on the beach
  { key: 'lighthouse', sand: true, build(c, K) {
    const grassPatch = K.cyl(0.8, 0.85, 0.03, c.ground, 9, { flatShading: true, cast: false }); K.place(grassPatch, -0.3, 0.55, 0.015);
    const lh = new THREE.Group(); const red = c.dark ? 0xb8402e : 0xe0503a, white = c.dark ? 0xd8d0c4 : 0xfaf6ee;
    for (let k = 0; k < 4; k++) { const seg = K.cyl(0.15 - k * 0.022, 0.17 - k * 0.022, 0.24, k % 2 ? red : white, 12); seg.position.y = 0.12 + k * 0.24; lh.add(seg); }
    const gal = K.cyl(0.12, 0.12, 0.03, 0x3d4250, 12); gal.position.y = 0.98; lh.add(gal);
    const lamp = K.cyl(0.07, 0.07, 0.12, K.glowM(0xfff0b0, 1.4), 10); lamp.position.y = 1.06; lh.add(lamp);
    const rf = K.cone(0.1, 0.12, red, 10); rf.position.y = 1.18; lh.add(rf); K.roofSnow(rf, 1.05, 0.6);
    if (c.dark) { const beam = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.1, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      beam.geometry.translate(0, -0.55, 0); beam.rotation.z = Math.PI / 2; const piv = new THREE.Group(); piv.position.y = 1.06; piv.add(beam); lh.add(piv); c.anim(t => { piv.rotation.y = t * 0.9; }); }
    K.place(lh, -0.35, 0.55);
    const cab = new THREE.Group(); const cw = c.dark ? hsl(10, 0.3, 0.35) : hsl(10, 0.45, 0.5);
    const cb = K.rbox(0.36, 0.22, 0.28, cw, { r: 0.06 }); cb.position.y = 0.11; cab.add(cb);
    const tri = new THREE.Shape(); tri.moveTo(-0.22, 0); tri.lineTo(0.22, 0); tri.lineTo(0, 0.16); tri.closePath();
    const rg = new THREE.ExtrudeGeometry(tri, { depth: 0.32, bevelEnabled: false }); rg.translate(0, 0, -0.16); const r = K.mesh(rg, 0x4a3d3a, { flatShading: true }); r.position.y = 0.22; cab.add(r); K.roofSnow(r, 1.03, 0.6);
    const w = K.win(0.07, 0.07, true); w.position.set(0.08, 0.12, 0.141); cab.add(w);
    K.place(cab, 0.4, 0.7);
    const boat = new THREE.Group(); const hull = K.mesh(new THREE.SphereGeometry(0.18, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), c.dark ? 0x6b4a34 : 0x9a6a46, { flatShading: true, side: THREE.DoubleSide });
    hull.scale.set(1.6, 0.6, 0.7); hull.position.y = 0.1; boat.add(hull); K.place(boat, 0.65, -0.35, 0.02, 0.6);
    const umb = new THREE.Group(); umb.add(K.cyl(0.008, 0.008, 0.3, 0xe9e2d4, 5)); umb.children[0].position.y = 0.15; const top = K.cone(0.16, 0.08, 0xff6b6b, 8); top.position.y = 0.32; umb.add(top);
    if (c.season === 'summer' || c.season === 'spring') K.place(umb, -0.2, -0.45);
    c.trees([[-1.0, 0.95], [0.25, 1.05], [-0.9, 0.2]]);
  } },
  // 6 · That's entertainment: ferris wheel + circus tent
  { key: 'fair', build(c, K) {
    const fw = new THREE.Group(); const frame = c.dark ? 0xc8ccd6 : 0xf3f0ea;
    [-0.18, 0.18].forEach(x => { const l = K.box(0.03, 0.62, 0.03, frame); l.position.set(x, 0.31, 0.04); l.rotation.z = x > 0 ? 0.28 : -0.28; fw.add(l); });
    const wheel = new THREE.Group(); wheel.position.y = 0.6; fw.add(wheel);
    const rim = K.mesh(new THREE.TorusGeometry(0.42, 0.015, 6, 28), frame); wheel.add(rim);
    const cabs = [];
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; const sp = K.box(0.012, 0.42, 0.012, frame, { cast: false }); sp.geometry.translate(0, 0.21, 0); sp.rotation.z = a; wheel.add(sp);
      const cb = K.rbox(0.09, 0.08, 0.08, hsl(k * 45, 0.7, 0.58), { r: 0.25 }); cb.position.set(Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0); wheel.add(cb); cabs.push(cb);
      if (c.dark) { const bl = K.ball(0.014, K.glowM(hsl(k * 45, 0.9, 0.6), 2), { cast: false }, 0); bl.position.set(Math.cos(a + 0.4) * 0.42, Math.sin(a + 0.4) * 0.42, 0.02); wheel.add(bl); } }
    K.place(fw, -0.45, 0.6);
    c.anim(t => { wheel.rotation.z = t * 0.35; cabs.forEach(cb => { cb.rotation.z = -wheel.rotation.z; }); });
    const tent = new THREE.Group(); const tg = new THREE.ConeGeometry(0.42, 0.5, 12, 1).toNonIndexed(); const tc = [];
    for (let i = 0; i < tg.attributes.position.count; i++) { const f = Math.floor(i / 6) % 2; const cc = new THREE.Color(f ? 0xf4efe6 : (c.dark ? 0xb8402e : 0xe0503a)); tc.push(cc.r, cc.g, cc.b); }
    tg.setAttribute('color', new THREE.Float32BufferAttribute(tc, 3)); const tm = K.mesh(tg, 0xffffff, { vertexColors: true, flatShading: true }); tm.position.y = 0.55; tent.add(tm);
    const base = K.cyl(0.42, 0.42, 0.3, c.dark ? 0xd8d0c4 : 0xfaf6ee, 12); base.position.y = 0.15; tent.add(base);
    const fl = K.flag(0.16, 0xffc531); fl.position.y = 0.78; tent.add(fl);
    const door = K.box(0.14, 0.2, 0.02, c.dark ? 0x3a2622 : 0x5a2a22); door.position.set(0, 0.1, 0.42); tent.add(door);
    K.place(tent, 0.5, 0.25); K.roofSnow(tm, 1.02, 0.5);
    const balloons = []; [[0.95, -0.15, 340], [0.75, -0.35, 200], [1.0, 0.2, 50]].forEach(([v, u, h], k) => { const b = new THREE.Group(); b.add(K.cyl(0.003, 0.003, 0.4, 0xdddddd, 3, { cast: false })); b.children[0].position.y = 0.2;
      const bl = K.ball(0.07, hsl(h, 0.75, 0.6), {}, 1); bl.scale.y = 1.2; bl.position.y = 0.45; b.add(bl); K.place(b, v, u); balloons.push(b); });
    c.anim(t => balloons.forEach((b, k) => { b.rotation.z = Math.sin(t * 1.3 + k) * 0.08; }));
    c.trees([[-1.05, 0.15, 'round'], [0.25, 1.05], [-0.95, 1.0]]);
  } },
  // 7 · Travel and transportation: a mountain, a road and a hot-air balloon
  { key: 'mountain', lamp: [0.2, -0.62], build(c, K) {
    const rock = c.dark ? hsl(28, 0.25, 0.35) : hsl(32, 0.5, 0.6);
    const mt = (r, h, v, u, k) => { const gm = new THREE.ConeGeometry(r, h, 6, 3); const p = gm.attributes.position;
      for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < h / 2 - 0.01 && y > -h / 2 + 0.01) { p.setX(i, p.getX(i) * (0.85 + hash(i + k) * 0.3)); p.setZ(i, p.getZ(i) * (0.85 + hash(i + k + 7) * 0.3)); } }
      const ng = gm.toNonIndexed(); ng.computeVertexNormals(); const m = K.mesh(ng, rock, { flatShading: true }); m.position.y = h / 2;
      const snowCap = K.cone(r * 0.36, h * 0.36, 0xffffff, 6, { flatShading: true }); snowCap.position.y = h * 0.82 + 0.005; const gr = new THREE.Group(); gr.add(m, snowCap);
      if (c.season === 'winter') { snowCap.scale.setScalar(1.6); snowCap.position.y = h * 0.7; }
      K.place(gr, v, u, 0, hash(k) * 2); };
    mt(0.6, 1.1, -0.2, 0.55, 1); mt(0.42, 0.75, 0.45, 0.65, 2); mt(0.3, 0.5, -0.75, 0.25, 3);
    const road = new THREE.Group(); const asphalt = c.dark ? 0x2d3038 : 0x4a4f5c;
    for (let k = 0; k < 7; k++) { const sgm = K.box(0.34, 0.02, 0.13, asphalt, { cast: false }); const a = -0.9 + k * 0.3; sgm.position.set(a, 0.01, Math.sin(k * 1.1) * 0.12 - 0.05); sgm.rotation.y = Math.cos(k * 1.1) * 0.35; road.add(sgm); }
    K.place(road, 0, -0.35, 0.01);
    const car = new THREE.Group(); const cb = K.rbox(0.2, 0.07, 0.1, 0xe0503a, { r: 0.3 }); cb.position.y = 0.06; car.add(cb); const ct = K.rbox(0.11, 0.06, 0.09, K.glowM(0xbfe4ff, 0.3), { r: 0.3 }); ct.position.set(-0.01, 0.11, 0); car.add(ct);
    [-0.06, 0.06].forEach(x => [-0.05, 0.05].forEach(z => { const wh = K.cyl(0.025, 0.025, 0.02, 0x222222, 8); wh.rotation.x = Math.PI / 2; wh.position.set(x, 0.025, z); car.add(wh); }));
    K.place(car, 0, -0.35, 0.02); c.anim(t => { const q = (t * 0.12) % 1, x = -0.85 + q * 1.7; car.position.copy(c.at(x, -0.35 + Math.sin((x + 0.9) / 0.3 * 1.1) * 0.08)); car.position.y = 0.02; });
    const bal = new THREE.Group(); const env = K.ball(0.2, hsl(c.hue + 180, 0.65, 0.6), {}, 1); env.scale.y = 1.15; env.position.y = 0.32; bal.add(env);
    const stripe = K.mesh(new THREE.TorusGeometry(0.2, 0.025, 6, 20), 0xffc531); stripe.rotation.x = Math.PI / 2; stripe.position.y = 0.3; bal.add(stripe);
    const bk = K.rbox(0.09, 0.07, 0.09, 0x9a6a46, { r: 0.2 }); bal.add(bk);
    for (let k = 0; k < 4; k++) { const r = K.box(0.004, 0.16, 0.004, 0x555555, { cast: false }); r.position.set((k % 2 ? 1 : -1) * 0.04, 0.1, (k < 2 ? 1 : -1) * 0.04); bal.add(r); }
    K.place(bal, 0.75, 0.2, 1.1); c.anim(t => { bal.position.y = 1.05 + Math.sin(t * 0.7) * 0.08; bal.rotation.y = FACE + t * 0.1; });
    c.trees([[-1.0, -0.05], [0.95, -0.05], [1.0, 0.7]]);
  } },
  // 8 · Food and drink: a farm
  { key: 'farm', build(c, K) {
    const barn = new THREE.Group(); const red = c.dark ? hsl(4, 0.4, 0.34) : hsl(4, 0.55, 0.5);
    const bb = K.rbox(0.5, 0.36, 0.44, red, { r: 0.05 }); bb.position.y = 0.18; barn.add(bb);
    const tri = new THREE.Shape(); tri.moveTo(-0.3, 0); tri.lineTo(-0.2, 0.14); tri.lineTo(0, 0.24); tri.lineTo(0.2, 0.14); tri.lineTo(0.3, 0); tri.closePath();
    const rg = new THREE.ExtrudeGeometry(tri, { depth: 0.48, bevelEnabled: false }); rg.translate(0, 0, -0.24); const r = K.mesh(rg, c.dark ? 0x3a3236 : 0x5a4a4e, { flatShading: true }); r.position.y = 0.36; barn.add(r); K.roofSnow(r, 1.03, 0.7);
    const door = K.box(0.2, 0.22, 0.02, 0xf3eee4); door.position.set(0, 0.11, 0.225); barn.add(door);
    [0.6, -0.6].forEach(a => { const x = K.box(0.02, 0.27, 0.01, red, { cast: false }); x.rotation.z = a; x.position.set(0, 0.11, 0.237); barn.add(x); });
    const loft = K.win(0.08, 0.08, true); loft.position.set(0, 0.42, 0.24); barn.add(loft);
    K.place(barn, -0.45, 0.6);
    const crop = c.season === 'winter' ? 0xf4f7fb : c.season === 'autumn' ? 0xe0b040 : c.season === 'spring' ? 0x9ad86a : 0x5fb04a;
    for (let k = 0; k < 4; k++) { const row = K.rbox(0.9, 0.06, 0.1, c.dark ? 0x4a3526 : 0x8a5e3c, { r: 0.3 }); K.place(row, 0.45, -0.05 + k * 0.17, 0.03);
      if (c.season !== 'winter') for (let j = 0; j < 6; j++) { const pl = K.cone(0.04, 0.12, crop, 5); const p = c.at(0.08 + j * 0.15, -0.05 + k * 0.17); pl.position.set(p.x, 0.1, p.z); c.g.add(pl); } }
    [[-0.25, -0.15], [-0.05, -0.3], [-0.4, -0.4]].forEach(([v, u]) => { const pk = K.ball(0.07, c.dark ? 0xc06020 : 0xff8a2a, {}, 1); pk.scale.y = 0.75; K.place(pk, v, u, 0.05); });
    const hay = K.cyl(0.09, 0.09, 0.14, 0xe6c264, 10); hay.rotation.x = Math.PI / 2; K.place(hay, -0.85, 0.05, 0.09);
    const apples = c.season === 'summer' || c.season === 'autumn';
    c.trees([[0.95, 0.75, 'round', apples], [-1.0, 0.85, 'round', apples], [0.3, 1.0]]);
  } },
  // 9 · Shopping: a market
  { key: 'market', build(c, K) {
    const sq = K.rbox(1.5, 0.03, 0.9, c.dark ? 0x6b6458 : 0xe9dcc2, { r: 0.3, cast: false }); K.place(sq, 0, 0.3, 0.012);
    [[-0.5, 0.55, 200], [0.15, 0.65, 0], [0.6, 0.1, 140]].forEach(([v, u, h], k) => {
      const st = new THREE.Group(); const wood = c.dark ? 0x6b4a34 : 0xa8784e;
      const tb = K.rbox(0.42, 0.16, 0.2, wood, { r: 0.1 }); tb.position.y = 0.08; st.add(tb);
      [-0.19, 0.19].forEach(x => { const p = K.box(0.02, 0.42, 0.02, wood); p.position.set(x, 0.21, -0.08); st.add(p); });
      const aw = new THREE.Group(); aw.position.set(0, 0.44, 0.02); aw.rotation.x = 0.35;
      for (let j = 0; j < 6; j++) { const sgm = K.box(0.075, 0.015, 0.28, j % 2 ? 0xfaf6ee : hsl(h, 0.6, 0.55), {}); sgm.position.x = -0.19 + j * 0.076; aw.add(sgm); }
      st.add(aw); if (K.winter) { const sn = K.box(0.46, 0.02, 0.3, 0xffffff); sn.position.y = 0.02; aw.add(sn); }
      const fruit = [[350, 0.55], [30, 0.55], [55, 0.6], [100, 0.45]][k % 4];
      for (let j = 0; j < 6; j++) { const f = K.ball(0.035, hsl(fruit[0] + (j % 2) * 20, 0.75, fruit[1]), { cast: false }, 0); f.position.set(-0.14 + (j % 3) * 0.14, 0.19, (j < 3 ? -0.04 : 0.04)); st.add(f); }
      if (c.dark) { const bulb = K.ball(0.02, K.glowM(0xffd27a, 2), { cast: false }, 0); bulb.position.set(0, 0.38, 0.05); st.add(bulb); K.halo(st, 0.02, 0.7); }
      K.place(st, v, u, 0, 0); });
    const crates = new THREE.Group(); [[0, 0, 0], [0.13, 0, 0.02], [0.06, 0.12, 0.01]].forEach(([x, y, z]) => { const cr = K.rbox(0.12, 0.12, 0.12, c.dark ? 0x7a5a3c : 0xc49a72, { r: 0.08 }); cr.position.set(x, 0.06 + y, z); crates.add(cr); });
    K.place(crates, -0.75, -0.05);
    const cart = new THREE.Group(); const bkt = K.rbox(0.16, 0.1, 0.12, 0xc8ccd6, { r: 0.15 }); bkt.position.y = 0.11; cart.add(bkt); const hd = K.box(0.01, 0.1, 0.12, 0x555555); hd.position.set(-0.09, 0.17, 0); cart.add(hd);
    [-0.05, 0.05].forEach(x => [-0.05, 0.05].forEach(z => { const wh = K.cyl(0.018, 0.018, 0.01, 0x222222, 6); wh.rotation.x = Math.PI / 2; wh.position.set(x, 0.02, z); cart.add(wh); }));
    K.place(cart, -0.1, -0.2, 0, 0.5);
    c.trees([[-1.0, 0.9, 'round'], [1.0, 0.8], [-1.05, 0.25]]);
  } },
  // 10 · The great outdoors: a camp by a lake
  { key: 'camp', lamp: null, build(c, K) {
    const lake = K.mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.03, 10), c.season === 'winter' ? (c.dark ? 0x8fa3c0 : 0xd6ecfa) : (c.dark ? 0x1f4a6c : 0x5ec4e6), { roughness: 0.15, metalness: 0.1, cast: false });
    lake.scale.set(1.3, 1, 0.9); K.place(lake, 0.5, 0.55, 0.008);
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283, st = K.ball(0.05, c.dark ? 0x5c574e : 0xbdb5a6, { flatShading: true }, 0); const p = c.at(0.5 + Math.cos(a) * 0.54, 0.55 + Math.sin(a) * 0.38); st.position.set(p.x, 0.02, p.z); st.scale.y = 0.6; c.g.add(st); }
    const canoe = K.mesh(new THREE.SphereGeometry(0.12, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), c.dark ? 0x8a4a2a : 0xd0703a, { flatShading: true, side: THREE.DoubleSide }); canoe.scale.set(2.2, 0.5, 0.6);
    const cg = new THREE.Group(); canoe.position.y = 0.05; cg.add(canoe); K.place(cg, 0.5, 0.5, 0.01, 0.4); c.anim(t => { cg.position.y = 0.01 + Math.sin(t * 1.4) * 0.006; });
    const tent = new THREE.Group(); const tc = c.dark ? 0xa08a2a : 0xf2c53d; const tri = new THREE.Shape(); tri.moveTo(-0.24, 0); tri.lineTo(0.24, 0); tri.lineTo(0, 0.3); tri.closePath();
    const tg = new THREE.ExtrudeGeometry(tri, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1 }); tg.translate(0, 0, -0.21); const tm = K.mesh(tg, tc, { flatShading: true }); tent.add(tm);
    const op = K.mesh(new THREE.ShapeGeometry((() => { const sh = new THREE.Shape(); sh.moveTo(-0.08, 0); sh.lineTo(0.08, 0); sh.lineTo(0, 0.16); sh.closePath(); return sh; })()), c.dark ? K.glowM(0xffb060, 0.8) : 0x5a4a2a, { side: THREE.DoubleSide, cast: false }); op.position.z = 0.222; tent.add(op);
    K.roofSnow(tm, 1.02, 1.0); K.place(tent, -0.45, 0.5, 0, 0.2);
    const fire = new THREE.Group(); [0, 1.2, 2.4].forEach(a => { const lg = K.cyl(0.018, 0.018, 0.18, 0x6b4a34, 5); lg.rotation.set(Math.PI / 2, a, 0.3); lg.position.y = 0.03; fire.add(lg); });
    const fl1 = K.cone(0.05, 0.14, K.glowM(0xff8a2a, 2.2), 5, { cast: false }), fl2 = K.cone(0.03, 0.1, K.glowM(0xffd04a, 2.5), 5, { cast: false }); fl1.position.y = 0.1; fl2.position.y = 0.09; fire.add(fl1, fl2);
    K.halo(fire, 0.015, 1.3, 0xff9a40); c.anim(t => { const k = 0.85 + Math.sin(t * 11) * 0.08 + Math.sin(t * 17) * 0.06; fl1.scale.set(1, k, 1); fl2.scale.set(1, 2 - k, 1); fl1.rotation.y = t * 2; });
    K.place(fire, -0.1, 0.05);
    [[-0.3, -0.05], [0.12, 0.2]].forEach(([v, u], k) => { const lg = K.cyl(0.04, 0.04, 0.2, 0x7a5a3c, 7); lg.rotation.z = Math.PI / 2; K.place(lg, v, u, 0.04, k); });
    c.trees([[-1.0, 0.8], [-0.95, 0.15], [-0.6, 1.0], [0.1, 1.05], [1.05, 0.5], [0.95, -0.1], [-1.1, -0.45]]);
  } },
  // 11 · The body: a football pitch and a podium
  { key: 'sport', lamp: [1.0, -0.3], build(c, K) {
    const pitchCol = c.season === 'winter' ? 0xe8eef6 : (c.dark ? hsl(130, 0.3, 0.28) : hsl(118, 0.45, 0.48));
    const pitch = new THREE.Group(); pitch.add(K.rbox(1.5, 0.03, 0.9, pitchCol, { r: 0.2, cast: false }));
    const line = (w, d, x, z) => { const l = K.box(w, 0.035, d, 0xffffff, { cast: false }); l.position.set(x, 0.002, z); pitch.add(l); };
    line(1.36, 0.015, 0, 0.38); line(1.36, 0.015, 0, -0.38); line(0.015, 0.77, 0.68, 0); line(0.015, 0.77, -0.68, 0); line(0.015, 0.77, 0, 0);
    const ring = K.mesh(new THREE.TorusGeometry(0.14, 0.008, 4, 24), 0xffffff, { cast: false }); ring.rotation.x = Math.PI / 2; ring.position.y = 0.02; pitch.add(ring);
    [-0.68, 0.68].forEach(x => { const gl = new THREE.Group(); [-0.13, 0.13].forEach(z => { const p = K.box(0.015, 0.16, 0.015, 0xffffff); p.position.set(0, 0.08, z); gl.add(p); }); const cb = K.box(0.015, 0.015, 0.28, 0xffffff); cb.position.y = 0.16; gl.add(cb);
      const net = K.box(0.08, 0.16, 0.26, 0xffffff, { transparent: true, opacity: 0.35, cast: false }); net.position.set(Math.sign(x) * 0.04, 0.08, 0); gl.add(net); gl.position.x = x; pitch.add(gl); });
    K.place(pitch, 0.05, 0.3, 0.015);
    const ball = K.ball(0.04, 0xffffff, {}, 1); K.place(ball, 0.25, 0.15, 0.06); c.anim(t => { const q = Math.abs(Math.sin(t * 2.2)); ball.position.y = 0.06 + q * 0.06; ball.rotation.x = t * 3; });
    const pod = new THREE.Group(); [[0, 0.2, 0xe6b422], [-0.17, 0.13, 0xc0c4cc], [0.17, 0.09, 0xcd7f42]].forEach(([x, h, col]) => { const b = K.rbox(0.16, h, 0.16, col, { r: 0.1, metalness: 0.4, roughness: 0.35 }); b.position.set(x, h / 2, 0); pod.add(b); });
    K.place(pod, -0.8, -0.25);
    const tr = new THREE.Group(); tr.add(K.cyl(0.03, 0.05, 0.05, 0xe6b422, 8, { metalness: 0.6, roughness: 0.3 })); const cup = K.cyl(0.06, 0.03, 0.08, 0xe6b422, 10, { metalness: 0.6, roughness: 0.3 }); cup.position.y = 0.07; tr.add(cup);
    K.place(tr, -0.8, -0.25, 0.2); c.anim(t => { tr.rotation.y = t * 0.8; });
    c.trees([[-1.05, 0.85], [1.05, 0.9], [1.1, 0.35, 'round']]);
  } },
  // 12 · Modern lives: glass towers, a wind turbine and solar panels
  { key: 'city', lamp: [0.05, -0.55], build(c, K) {
    const plaza = K.rbox(1.2, 0.03, 0.8, c.dark ? 0x4a4e58 : 0xd4d8de, { r: 0.3, cast: false }); K.place(plaza, -0.1, 0.45, 0.012);
    const glass = c.dark ? 0x2a3a58 : 0x8fc4e8;
    [[-0.45, 0.65, 0.3, 1.1], [-0.05, 0.75, 0.26, 0.8], [0.3, 0.55, 0.24, 0.6], [-0.4, 0.2, 0.22, 0.5]].forEach(([v, u, w, h], k) => {
      const t = new THREE.Group(); const b = K.rbox(w, h, w, glass, { r: 0.04, metalness: 0.3, roughness: 0.15 }); b.position.y = h / 2; t.add(b);
      const rows = Math.floor(h / 0.09); for (let r = 0; r < rows; r++) for (let s = 0; s < 2; s++) { const lit = hash(k * 31 + r * 3 + s) > (c.dark ? 0.35 : 0.9);
        const w1 = K.box(w * 0.32, 0.035, 0.008, lit ? K.glowM(0xffe2a0, 0.9) : (c.dark ? 0x1c2638 : 0xd8ecfa), { cast: false }); w1.position.set((s - 0.5) * w * 0.45, 0.06 + r * 0.09, w / 2 + 0.003); t.add(w1);
        const w2 = w1.clone(); w2.rotation.y = Math.PI / 2; w2.position.set(w / 2 + 0.003, 0.06 + r * 0.09, (0.5 - s) * w * 0.45); t.add(w2); }
      const cap = K.rbox(w * 1.05, 0.03, w * 1.05, K.winter ? 0xffffff : 0xe9e2d4, { r: 0.2 }); cap.position.y = h + 0.015; t.add(cap);
      K.place(t, v, u); });
    const ant = new THREE.Group(); ant.add(K.box(0.012, 0.25, 0.012, 0xc8ccd6)); ant.children[0].position.y = 0.12; const bl = K.ball(0.02, K.glowM(0xff4040, 2), { cast: false }, 0); bl.position.y = 0.26; ant.add(bl);
    K.place(ant, -0.45, 0.65, 1.1); c.anim(t => { bl.visible = Math.sin(t * 3) > -0.2; });
    const wt = new THREE.Group(); wt.add(K.cyl(0.018, 0.03, 0.95, 0xf3f0ea, 8)); wt.children[0].position.y = 0.47;
    const hub = new THREE.Group(); hub.position.set(0, 0.95, 0.04); wt.add(hub); hub.add(K.ball(0.035, 0xf3f0ea, {}, 1));
    for (let k = 0; k < 3; k++) { const bd = K.rbox(0.04, 0.38, 0.012, 0xf3f0ea, { r: 0.4 }); bd.geometry.translate(0, 0.19, 0); bd.rotation.z = k * 2.094; hub.add(bd); }
    K.place(wt, 0.85, 0.5); c.anim(t => { hub.rotation.z = -t * 1.6; });
    for (let k = 0; k < 3; k++) { const p = new THREE.Group(); const pn = K.rbox(0.22, 0.015, 0.14, c.dark ? 0x1c2a4a : 0x2c4a8a, { r: 0.2, metalness: 0.5, roughness: 0.25 }); pn.rotation.x = -0.5; pn.position.y = 0.09; p.add(pn);
      const leg = K.box(0.015, 0.08, 0.015, 0x888888); leg.position.y = 0.04; p.add(leg); K.place(p, 0.35 + k * 0.25, -0.35); }
    const dish = new THREE.Group(); const d = K.mesh(new THREE.SphereGeometry(0.1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2.4), 0xf3f0ea, { side: THREE.DoubleSide }); d.rotation.x = -0.9; d.position.y = 0.14; dish.add(d); dish.add(K.box(0.02, 0.1, 0.02, 0x888888)); dish.children[1].position.y = 0.05;
    K.place(dish, -0.85, -0.2);
    c.trees([[-1.05, 0.6, 'round'], [0.15, 1.05, 'round'], [1.0, -0.05, 'round']]);
  } },
];

/* ---------- more worlds for the other levels (F2, PT1, PT2): one per unit topic ---------- */
const gable = (K, w, h, d, color) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return K.mesh(g, color, { flatShading: true }); };
const house = (c, K, w, h, d, wall, roof, lit = true) => { const g = new THREE.Group(); const b = K.rbox(w, h, d, wall, { r: 0.05 }); b.position.y = h / 2; g.add(b);
  const r = gable(K, w + 0.08, h * 0.6, d + 0.06, roof); r.position.y = h; g.add(r); K.roofSnow(r, 1.03, 0.6);
  const door = K.rbox(w * 0.22, h * 0.5, 0.02, c.dark ? 0x4a3526 : 0x7a4e2e); door.position.set(-w * 0.2, h * 0.25, d / 2 + 0.005); g.add(door);
  const wn = K.win(w * 0.2, h * 0.24, lit); wn.position.set(w * 0.2, h * 0.58, d / 2 + 0.006); g.add(wn); return g; };
const MORE = [
  // Relationships · Communication · Connections: a café with parasols and fairy lights
  { key: 'cafe', build(c, K) {
    const deck = K.rbox(1.3, 0.03, 0.75, c.dark ? 0x6b5444 : 0xc9a27a, { r: 0.3, cast: false }); K.place(deck, 0.05, 0.1, 0.015);
    const cafe = house(c, K, 0.62, 0.38, 0.4, c.dark ? hsl(35, 0.3, 0.5) : hsl(38, 0.55, 0.82), hsl(c.hue, 0.45, c.dark ? 0.35 : 0.5));
    const aw = new THREE.Group(); for (let k = 0; k < 6; k++) { const s = K.box(0.1, 0.012, 0.18, k % 2 ? 0xf6f1e8 : hsl(c.hue, 0.7, 0.55), { cast: false }); s.position.set(-0.25 + k * 0.1, 0, 0); aw.add(s); }
    aw.rotation.x = 0.45; aw.position.set(0, 0.32, 0.28); cafe.add(aw); K.place(cafe, -0.2, 0.62);
    const steam = [];
    [[-0.55, 0.05], [0.1, 0.0], [0.62, 0.2]].forEach(([v, u], k) => { const t = new THREE.Group(); t.add(K.cyl(0.13, 0.13, 0.02, 0xf3eee4, 14)); t.children[0].position.y = 0.17; t.add(K.cyl(0.012, 0.012, 0.17, 0x3d4250, 6)); t.children[1].position.y = 0.085;
      const p = K.cone(0.22, 0.1, k === 1 ? 0xf6f1e8 : hsl(c.hue + k * 40, 0.65, 0.58), 8); p.position.y = 0.46; t.add(p); t.add(K.cyl(0.006, 0.006, 0.3, 0xe9e2d4, 4)); t.children[3].position.y = 0.3;
      [-1, 1].forEach(s => { const ch = K.rbox(0.07, 0.1, 0.07, c.dark ? 0x7a5a3c : 0xb07a4a, { r: 0.2 }); ch.position.set(s * 0.2, 0.05, 0); t.add(ch); });
      const cup = K.cyl(0.022, 0.018, 0.035, 0xffffff, 8); cup.position.set(0.03, 0.2, 0.02); t.add(cup);
      for (let j = 0; j < 3; j++) { const sm = K.ball(0.012, 0xffffff, { cast: false, transparent: true, opacity: 0.6 }, 0); sm.position.set(0.03, 0.22, 0.02); t.add(sm); steam.push([sm, j / 3]); }
      K.place(t, v, u); });
    c.anim(t => steam.forEach(([s, o]) => { const q = (t * 0.5 + o) % 1; s.position.y = 0.22 + q * 0.14; s.scale.setScalar(0.6 + q); s.material.opacity = 0.6 * (1 - q); }));
    const bulbs = []; for (let k = 0; k < 9; k++) { const b = K.ball(0.016, K.glowM(hsl(40 + k * 35, 0.9, 0.65), 1.6), { cast: false }, 0); const p = c.at(-0.95 + k * 0.24, 0.98); b.position.set(p.x, 0.5 - Math.sin(k / 8 * Math.PI) * 0.1, p.z); c.g.add(b); bulbs.push(b); }
    c.anim(t => bulbs.forEach((b, k) => { b.scale.setScalar(0.8 + 0.3 * Math.sin(t * 2 + k)); }));
    c.trees([[-1.05, 0.85, 'round'], [1.05, 0.75, 'round']]);
  } },
  // Living · Lifestyles: three little homes, a fence and smoke from the chimney
  { key: 'homes', build(c, K) {
    const cols = [[200, 0.35], [20, 0.5], [120, 0.3]];
    [[-0.6, 0.6, 0.42, 0.3], [0.05, 0.75, 0.5, 0.36], [0.65, 0.5, 0.4, 0.28]].forEach(([v, u, w, h], k) => {
      const hh = house(c, K, w, h, 0.34, hsl(cols[k][0], cols[k][1], c.dark ? 0.42 : 0.72), c.dark ? 0x4a3d3a : hsl(8, 0.45, 0.45), k !== 2); K.place(hh, v, u, 0, (k - 1) * 0.15); });
    const ch = K.box(0.06, 0.16, 0.06, 0x8a5a44); K.place(ch, 0.18, 0.75, 0.46);
    const smoke = []; for (let j = 0; j < 5; j++) { const s = K.ball(0.03, c.dark ? 0x8a8e98 : 0xeeeeee, { cast: false, transparent: true, opacity: 0.7 }, 0); c.g.add(s); smoke.push(s); }
    const cp = c.at(0.18, 0.75); c.anim(t => smoke.forEach((s, j) => { const q = (t * 0.25 + j / 5) % 1; s.position.set(cp.x + q * 0.15, 0.55 + q * 0.5, cp.z - q * 0.05); s.scale.setScalar(0.6 + q * 1.4); s.material.opacity = 0.7 * (1 - q); }));
    for (let k = 0; k < 9; k++) { const p = K.box(0.025, 0.12, 0.025, 0xf3eee4); K.place(p, -0.95 + k * 0.24, 0.12, 0.06); }
    const rail = K.box(1.95, 0.02, 0.015, 0xf3eee4); K.place(rail, 0.01, 0.12, 0.09);
    const mb = new THREE.Group(); mb.add(K.box(0.015, 0.16, 0.015, 0x5a4a3c)); mb.children[0].position.y = 0.08; const bx = K.rbox(0.08, 0.06, 0.12, hsl(c.hue, 0.6, 0.5), { r: 0.4 }); bx.position.y = 0.18; mb.add(bx); K.place(mb, 0.85, -0.15);
    c.trees([[-1.0, 0.95], [1.0, 0.95, 'round', true], [-1.05, 0.15, 'round']]);
  } },
  // Work · Work and business: an office tower, a bus stop and a briefcase
  { key: 'office', lamp: [0.9, -0.35], build(c, K) {
    const t = new THREE.Group(); const wall = c.dark ? hsl(215, 0.12, 0.38) : hsl(215, 0.12, 0.8);
    const b = K.rbox(0.5, 1.05, 0.42, wall, { r: 0.03 }); b.position.y = 0.525; t.add(b);
    for (let r = 0; r < 8; r++) for (let s = 0; s < 3; s++) { const lit = hash(r * 7 + s) > (c.dark ? 0.3 : 0.85); const w = K.win(0.1, 0.07, lit); w.position.set(-0.15 + s * 0.15, 0.18 + r * 0.11, 0.212); t.add(w); }
    const door = K.box(0.16, 0.14, 0.02, K.glowM(0x9fd8ff, 0.5)); door.position.set(0, 0.07, 0.215); t.add(door);
    const sign = K.rbox(0.16, 0.16, 0.16, hsl(c.hue, 0.7, 0.55), { r: 0.25 }); sign.position.y = 1.15; t.add(sign); c.anim(tt => { sign.rotation.y = tt * 0.6; });
    K.place(t, -0.3, 0.6);
    const low = K.rbox(0.5, 0.36, 0.38, c.dark ? hsl(30, 0.2, 0.4) : hsl(30, 0.3, 0.74), { r: 0.04 }); low.position.y = 0.18; const lg = new THREE.Group(); lg.add(low);
    for (let s = 0; s < 3; s++) { const w = K.win(0.1, 0.08, s !== 1); w.position.set(-0.15 + s * 0.15, 0.22, 0.193); lg.add(w); } K.place(lg, 0.45, 0.7);
    const stop = new THREE.Group(); stop.add(K.box(0.02, 0.3, 0.02, 0x3d4250)); stop.children[0].position.set(-0.15, 0.15, 0); stop.add(K.box(0.02, 0.3, 0.02, 0x3d4250)); stop.children[1].position.set(0.15, 0.15, 0);
    const rf = K.rbox(0.38, 0.02, 0.16, hsl(c.hue, 0.6, 0.5), { r: 0.3 }); rf.position.y = 0.31; stop.add(rf); const bench = K.rbox(0.26, 0.025, 0.07, 0xb07a4a); bench.position.y = 0.09; stop.add(bench); K.place(stop, 0.35, -0.2);
    const bc = new THREE.Group(); const bb = K.rbox(0.22, 0.15, 0.07, c.dark ? 0x5a3a24 : 0x8a5a34, { r: 0.15 }); bb.position.y = 0.075; bc.add(bb);
    const hd = K.mesh(new THREE.TorusGeometry(0.035, 0.008, 6, 12, Math.PI), 0x2a2a2a); hd.position.y = 0.15; bc.add(hd); K.place(bc, -0.75, -0.2, 0, 0.4);
    c.trees([[-1.0, 0.95, 'round'], [1.0, 0.95, 'round'], [0.95, 0.3]]);
  } },
  // Health: a clinic with a red cross, an ambulance and a runner on a track
  { key: 'clinic', lamp: null, build(c, K) {
    const cl = new THREE.Group(); const wall = c.dark ? 0xcfd3da : 0xfbfbf8, red = c.dark ? 0xc0392b : 0xe74c3c;
    const b = K.rbox(0.8, 0.4, 0.42, wall, { r: 0.05 }); b.position.y = 0.2; cl.add(b);
    const cx = new THREE.Group(); cx.add(K.box(0.16, 0.05, 0.02, red), K.box(0.05, 0.16, 0.02, red)); cx.position.set(0, 0.3, 0.215); cl.add(cx);
    for (let s = 0; s < 4; s++) { if (s === 1 || s === 2) continue; const w = K.win(0.1, 0.09, true); w.position.set(-0.3 + s * 0.2, 0.22, 0.212); cl.add(w); }
    const rcx = new THREE.Group(); rcx.add(K.box(0.2, 0.02, 0.06, red), K.box(0.06, 0.02, 0.2, red)); rcx.position.y = 0.41; cl.add(rcx);
    const door = K.box(0.14, 0.16, 0.02, K.glowM(0x9fd8ff, 0.5)); door.position.set(0, 0.08, 0.214); cl.add(door);
    K.place(cl, -0.35, 0.7);
    const amb = new THREE.Group(); const ab = K.rbox(0.42, 0.2, 0.22, wall, { r: 0.15 }); ab.position.y = 0.14; amb.add(ab);
    const st = K.box(0.43, 0.03, 0.225, red); st.position.y = 0.12; amb.add(st); const lt = K.ball(0.025, K.glowM(0x4aa3ff, 2), { cast: false }, 0); lt.position.set(0.08, 0.26, 0); amb.add(lt);
    [-0.13, 0.13].forEach(x => [-0.11, 0.11].forEach(z => { const wh = K.cyl(0.045, 0.045, 0.03, 0x2a2a2a, 10); wh.rotation.x = Math.PI / 2; wh.position.set(x, 0.045, z); amb.add(wh); }));
    K.place(amb, -0.6, 0.0, 0, 0.3); c.anim(t => { lt.visible = Math.sin(t * 6) > 0; });
    const tr = K.mesh(new THREE.TorusGeometry(0.32, 0.05, 4, 32), c.dark ? 0x7a3a2a : 0xd2694a, { cast: false }); tr.rotation.x = Math.PI / 2; tr.scale.set(1.4, 1, 1); tr.position.y = 0.012;
    const track = new THREE.Group(); track.add(tr); const runner = K.ball(0.05, hsl(c.hue, 0.75, 0.55)); runner.position.y = 0.07; track.add(runner); K.place(track, 0.55, 0.2);
    c.anim(t => { const a = t * 0.9; runner.position.x = Math.cos(a) * 0.32 * 1.4; runner.position.z = Math.sin(a) * 0.32; runner.position.y = 0.07 + Math.abs(Math.sin(t * 8)) * 0.03; });
    c.trees([[-1.05, 0.9, 'round', true], [1.05, 0.85, 'round', true], [0.2, 1.05]]);
  } },
  // Mind: a tower of books and a glowing lightbulb idea
  { key: 'mind', lamp: [-0.9, -0.3], build(c, K) {
    const stack = new THREE.Group(); let y = 0;
    for (let k = 0; k < 7; k++) { const h = 0.08 + hash(k + 3) * 0.05, w = 0.5 - k * 0.025; const bk = K.rbox(w, h, 0.34, hsl(c.hue + k * 47, 0.55, c.dark ? 0.4 : 0.6), { r: 0.15 }); bk.position.y = y + h / 2; bk.rotation.y = (hash(k) - 0.5) * 0.5; stack.add(bk);
      const pg = K.box(w * 0.96, h * 0.7, 0.02, 0xf6f1e4, { cast: false }); pg.position.set(0, y + h / 2, 0.165); pg.rotation.y = bk.rotation.y; stack.add(pg); y += h; }
    K.place(stack, -0.35, 0.55);
    const bulb = new THREE.Group(); const gl = K.ball(0.16, K.glowM(0xffe27a, c.dark ? 1.6 : 0.8), { transparent: true, opacity: 0.92 }, 2); gl.position.y = 0.22; bulb.add(gl);
    const base = K.cyl(0.07, 0.08, 0.1, 0x9a9fa8, 10); base.position.y = 0.05; bulb.add(base); [0.02, 0.05, 0.08].forEach(yy => { const r = K.cyl(0.085, 0.085, 0.012, 0x7a7f88, 10); r.position.y = yy; bulb.add(r); });
    K.halo(bulb, 0.02, 1.2, 0xffe27a); const bp = new THREE.Group(); bp.add(bulb); K.place(bp, -0.35, 0.55, y + 0.05);
    c.anim(t => { bulb.position.y = Math.sin(t * 1.4) * 0.05; bulb.rotation.y = t * 0.5; });
    const ch = new THREE.Group(); const seat = K.rbox(0.3, 0.1, 0.28, hsl(c.hue + 180, 0.45, 0.5), { r: 0.3 }); seat.position.y = 0.12; ch.add(seat); const back = K.rbox(0.3, 0.24, 0.08, hsl(c.hue + 180, 0.45, 0.45), { r: 0.3 }); back.position.set(0, 0.24, -0.12); ch.add(back);
    K.place(ch, 0.5, 0.45, 0, -0.3);
    const lp = new THREE.Group(); lp.add(K.cyl(0.01, 0.01, 0.42, 0x3d4250, 6)); lp.children[0].position.y = 0.21; const sh = K.cone(0.08, 0.09, 0xf3eee4, 10, { side: THREE.DoubleSide }); sh.position.y = 0.44; lp.add(sh); K.place(lp, 0.75, 0.6);
    const open = new THREE.Group(); [-1, 1].forEach(s => { const pgx = K.rbox(0.14, 0.012, 0.18, 0xf6f1e4, { r: 0.3 }); pgx.position.set(s * 0.07, 0.02, 0); pgx.rotation.z = -s * 0.15; open.add(pgx); }); K.place(open, 0.35, -0.25);
    c.trees([[-1.0, 0.95, 'round'], [1.0, 0.95], [0.95, 0.05, 'round']]);
  } },
  // Art · The arts: a gallery with columns, an easel and a spinning sculpture
  { key: 'gallery', build(c, K) {
    const g = new THREE.Group(); const stone = c.dark ? 0xc8c2b6 : 0xf3eee4;
    const st = K.rbox(0.9, 0.06, 0.5, stone, { r: 0.1 }); st.position.y = 0.03; g.add(st);
    const back = K.rbox(0.8, 0.4, 0.2, stone, { r: 0.04 }); back.position.set(0, 0.26, -0.13); g.add(back);
    for (let k = 0; k < 5; k++) { const col = K.cyl(0.03, 0.035, 0.36, stone, 10); col.position.set(-0.32 + k * 0.16, 0.24, 0.15); g.add(col); }
    const ent = K.rbox(0.9, 0.05, 0.5, stone, { r: 0.1 }); ent.position.y = 0.44; g.add(ent);
    const ped = gable(K, 0.92, 0.18, 0.5, hsl(c.hue, 0.35, c.dark ? 0.45 : 0.75)); ped.position.y = 0.465; g.add(ped); K.roofSnow(ped, 1.02, 0.6);
    const banner = K.box(0.12, 0.24, 0.01, hsl(c.hue, 0.7, 0.55)); banner.position.set(0, 0.26, -0.025); g.add(banner);
    K.place(g, -0.2, 0.65);
    const easel = new THREE.Group(); [-0.07, 0.07].forEach(x => { const l = K.box(0.015, 0.5, 0.015, 0x8a5a34); l.position.set(x, 0.24, 0); l.rotation.z = x > 0 ? -0.12 : 0.12; easel.add(l); });
    const cv = K.box(0.26, 0.2, 0.015, 0xfbf8f0); cv.position.set(0, 0.34, 0.02); easel.add(cv);
    [[-0.06, 0.38, 20], [0.05, 0.31, 200], [0.04, 0.4, 50], [-0.05, 0.3, 120]].forEach(([x, yy, h]) => { const d = K.cyl(0.035, 0.035, 0.01, hsl(h, 0.75, 0.55), 8, { cast: false }); d.rotation.x = Math.PI / 2; d.position.set(x, yy, 0.03); easel.add(d); });
    K.place(easel, 0.7, 0.15, 0, -0.3);
    const sc = new THREE.Group(); sc.add(K.rbox(0.16, 0.18, 0.16, stone, { r: 0.1 })); sc.children[0].position.y = 0.09;
    const art = new THREE.Group(); art.position.y = 0.3; sc.add(art); const tk = K.mesh(new THREE.TorusKnotGeometry(0.07, 0.022, 48, 6), hsl(c.hue + 160, 0.6, 0.55), { roughness: 0.3, metalness: 0.2 }); art.add(tk);
    K.place(sc, -0.7, 0.0); c.anim(t => { art.rotation.y = t * 0.7; art.rotation.x = Math.sin(t * 0.5) * 0.3; });
    c.trees([[-1.05, 0.85, 'round'], [1.0, 0.9, 'round'], [0.6, 1.05]]);
  } },
  // Money: a giant piggy bank, coin stacks and a spinning coin
  { key: 'money', build(c, K) {
    const pig = new THREE.Group(); const pink = c.dark ? hsl(340, 0.35, 0.55) : hsl(340, 0.65, 0.78);
    const body = K.ball(0.3, pink, { flatShading: false }, 2); body.scale.set(1.25, 0.95, 1); body.position.y = 0.36; pig.add(body);
    const sn = K.cyl(0.08, 0.09, 0.08, hsl(340, 0.55, c.dark ? 0.5 : 0.7), 12); sn.rotation.x = Math.PI / 2; sn.position.set(0, 0.36, 0.32); pig.add(sn);
    [-0.03, 0.03].forEach(x => { const n = K.ball(0.014, 0x5a2a3a, { cast: false }, 0); n.position.set(x, 0.36, 0.365); pig.add(n); });
    [-0.11, 0.11].forEach(x => { const e = K.ball(0.025, 0x2a2026, { cast: false }, 0); e.position.set(x, 0.48, 0.25); pig.add(e); const ear = K.cone(0.07, 0.1, pink, 6); ear.position.set(x * 1.4, 0.63, 0.08); ear.rotation.z = -x * 2; pig.add(ear); });
    [[-0.2, 0.15], [0.2, 0.15], [-0.2, -0.15], [0.2, -0.15]].forEach(([x, z]) => { const l = K.cyl(0.06, 0.06, 0.12, pink, 8); l.position.set(x, 0.06, z); pig.add(l); });
    const slot = K.box(0.14, 0.01, 0.03, 0x5a2a3a); slot.position.set(0, 0.645, 0); pig.add(slot);
    K.place(pig, -0.3, 0.55, 0, 0.35);
    const gold = c.dark ? 0xc9a030 : 0xf2c14e; const coin = K.cyl(0.09, 0.09, 0.02, gold, 18, { metalness: 0.6, roughness: 0.3 }); coin.rotation.x = Math.PI / 2;
    const cg = new THREE.Group(); cg.add(coin); K.place(cg, -0.3, 0.55, 0.9); c.anim(t => { const q = (t * 0.35) % 1; cg.position.y = 0.95 - q * 0.3; cg.rotation.y = t * 3; cg.visible = q < 0.92; });
    [[0.45, 0.6, 6], [0.7, 0.35, 4], [0.3, 0.2, 3], [0.8, 0.75, 8]].forEach(([v, u, n]) => { const s = new THREE.Group(); for (let k = 0; k < n; k++) { const cn = K.cyl(0.08, 0.08, 0.03, gold, 16, { metalness: 0.6, roughness: 0.35 }); cn.position.set((hash(k + v * 9) - 0.5) * 0.01, 0.015 + k * 0.032, 0); s.add(cn); } K.place(s, v, u); });
    c.trees([[-1.05, 0.9, 'round'], [1.05, 0.2, 'round'], [0.2, 1.05]]);
  } },
  // Science and technology · Innovation: an observatory, a satellite dish and a little robot
  { key: 'observatory', lamp: [0.95, -0.3], build(c, K) {
    const ob = new THREE.Group(); const wall = c.dark ? 0xc8ccd6 : 0xf3f0ea;
    const base = K.cyl(0.32, 0.34, 0.38, wall, 16); base.position.y = 0.19; ob.add(base);
    const dome = new THREE.Group(); dome.position.y = 0.38; ob.add(dome);
    dome.add(K.mesh(new THREE.SphereGeometry(0.32, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), c.dark ? 0x9aa4b4 : 0xd8dee8, { metalness: 0.4, roughness: 0.3 }));
    const slit = K.box(0.08, 0.3, 0.33, 0x1c2230, { cast: false }); slit.position.set(0, 0.16, 0.02); slit.rotation.x = 0.5; dome.add(slit);
    const tube = K.cyl(0.04, 0.05, 0.36, 0xe9e2d4, 10); tube.position.set(0, 0.28, 0.18); tube.rotation.x = 0.9; dome.add(tube);
    const door = K.rbox(0.1, 0.18, 0.02, c.dark ? 0x4a3526 : 0x7a4e2e); door.position.set(0, 0.09, 0.335); ob.add(door);
    K.place(ob, -0.35, 0.6); c.anim(t => { dome.rotation.y = Math.sin(t * 0.25) * 0.9; });
    const dish = new THREE.Group(); dish.add(K.box(0.03, 0.3, 0.03, 0x888888)); dish.children[0].position.y = 0.15;
    const dh = new THREE.Group(); dh.position.y = 0.3; dish.add(dh); const d = K.mesh(new THREE.SphereGeometry(0.18, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2.4), 0xf3f0ea, { side: THREE.DoubleSide }); d.rotation.x = -1.0; dh.add(d);
    const feed = K.ball(0.02, K.glowM(0xff6b4a, 1.5), { cast: false }, 0); feed.position.set(0, 0.1, 0.12); dh.add(feed);
    K.place(dish, 0.55, 0.65); c.anim(t => { dh.rotation.y = t * 0.4; });
    const bot = new THREE.Group(); const bm = c.dark ? 0xaab4c4 : 0xe4e8ee; const tor = K.rbox(0.16, 0.16, 0.12, bm, { r: 0.25 }); tor.position.y = 0.14; bot.add(tor);
    const head = K.rbox(0.13, 0.1, 0.1, bm, { r: 0.3 }); head.position.y = 0.28; bot.add(head); [-0.03, 0.03].forEach(x => { const e = K.ball(0.014, K.glowM(0x4ad0ff, 2), { cast: false }, 0); e.position.set(x, 0.29, 0.052); bot.add(e); });
    const an = K.ball(0.015, K.glowM(0xff4a4a, 2), { cast: false }, 0); an.position.y = 0.37; bot.add(an); bot.add(K.box(0.006, 0.05, 0.006, 0x888888)); bot.children[bot.children.length - 1].position.y = 0.345;
    [-0.05, 0.05].forEach(x => { const l = K.box(0.04, 0.06, 0.05, 0x7a7f88); l.position.set(x, 0.03, 0); bot.add(l); });
    K.place(bot, 0.3, 0.05); c.anim(t => { bot.rotation.y = Math.sin(t * 0.8) * 0.6; head.rotation.y = Math.sin(t * 1.7) * 0.4; an.visible = Math.sin(t * 5) > 0; });
    c.trees([[-1.05, 0.85], [1.05, 0.95, 'round'], [-1.0, 0.1, 'round']]);
  } },
  // Natural world: a cliff with a waterfall, a pond and a rainbow
  { key: 'waterfall', lamp: null, build(c, K) {
    const rock = c.dark ? 0x5a5e66 : 0x9a9488;
    [[-0.55, 0.75, 0.42, 0.9], [0.0, 0.85, 0.38, 1.05], [0.45, 0.75, 0.36, 0.8], [-0.95, 0.55, 0.26, 0.45], [0.85, 0.5, 0.25, 0.4]].forEach(([v, u, r, h], k) => {
      const m = K.ball(r, rock, { flatShading: true }, 0); m.scale.set(1, h / r * 0.6, 0.8); m.position.y = h * 0.35; const gg = new THREE.Group(); gg.add(m);
      if (c.season !== 'winter') { const top = K.ball(r * 0.85, c.ground, { flatShading: true }, 0); top.scale.set(1, 0.25, 0.8); top.position.y = h * 0.62; gg.add(top); } K.place(gg, v, u, 0, k); });
    const water = c.season === 'winter' ? 0xd6ecfa : (c.dark ? 0x3a6a9a : 0x7fd0f5);
    const fall = K.box(0.18, 0.62, 0.04, water, { transparent: true, opacity: 0.85, roughness: 0.1, cast: false }); K.place(fall, -0.22, 0.62, 0.33);
    const pond = K.cyl(0.45, 0.45, 0.02, water, 18, { roughness: 0.1, metalness: 0.1, cast: false }); pond.scale.set(1.3, 1, 0.7); K.place(pond, -0.2, 0.2, 0.012);
    const drops = []; if (c.season !== 'winter') for (let k = 0; k < 10; k++) { const d = K.ball(0.02, 0xffffff, { cast: false, transparent: true, opacity: 0.8 }, 0); c.g.add(d); drops.push(d); }
    const fp = c.at(-0.22, 0.55); c.anim(t => drops.forEach((d, k) => { const q = (t * 0.8 + k / 10) % 1; d.position.set(fp.x + (hash(k) - 0.5) * 0.15, 0.62 - q * 0.6, fp.z + 0.05 + q * 0.1); }));
    [[-0.5, 0.15], [0.05, 0.1]].forEach(([v, u]) => { const lp = K.cyl(0.05, 0.05, 0.01, 0x4a9a4a, 8, { cast: false }); K.place(lp, v, u, 0.028); });
    if (!c.dark && c.season !== 'winter') { const rb = new THREE.Group(); [0, 40, 60, 130, 220, 280].forEach((h, k) => { const a = K.mesh(new THREE.TorusGeometry(0.6 - k * 0.035, 0.018, 4, 24, Math.PI), hsl(h, 0.8, 0.62), { cast: false, transparent: true, opacity: 0.7 }); rb.add(a); }); K.place(rb, 0.45, 0.35, 0.0, -0.3); }
    const deer = new THREE.Group(); const fur = c.dark ? 0x7a5a3c : 0xb07a4a; const db = K.rbox(0.2, 0.09, 0.08, fur, { r: 0.4 }); db.position.y = 0.16; deer.add(db);
    const nk = K.rbox(0.05, 0.12, 0.05, fur, { r: 0.4 }); nk.position.set(0.09, 0.24, 0); nk.rotation.z = -0.4; deer.add(nk); const hd = K.rbox(0.08, 0.05, 0.05, fur, { r: 0.4 }); hd.position.set(0.14, 0.3, 0); deer.add(hd);
    [[-0.07, -0.025], [-0.07, 0.025], [0.07, -0.025], [0.07, 0.025]].forEach(([x, z]) => { const l = K.box(0.018, 0.12, 0.018, fur); l.position.set(x, 0.06, z); deer.add(l); });
    K.place(deer, 0.6, -0.15, 0, -0.5); c.anim(t => { hd.position.y = 0.3 + Math.max(0, Math.sin(t * 0.7)) * -0.08; });
    c.trees([[-1.0, 0.05], [1.05, 0.85], [0.95, 0.2, 'round']]);
  } },
  // Media: a broadcast tower, a big screen and a camera
  { key: 'studio', lamp: [-0.95, -0.3], build(c, K) {
    const tw = new THREE.Group(); const red = c.dark ? 0xb8402e : 0xe0503a, white = 0xf3f0ea;
    for (let k = 0; k < 5; k++) { const s = K.cyl(0.09 - k * 0.016, 0.1 - k * 0.016, 0.24, k % 2 ? white : red, 4); s.position.y = 0.12 + k * 0.24; s.rotation.y = FACE; tw.add(s); }
    const bl = K.ball(0.035, K.glowM(0xff3030, 2.5), { cast: false }, 0); bl.position.y = 1.24; tw.add(bl); K.halo(tw, 1.24, 0.5, 0xff4040);
    const rings = []; for (let k = 0; k < 3; k++) { const r = K.mesh(new THREE.TorusGeometry(0.1, 0.006, 4, 24), K.glowM(hsl(c.hue, 0.8, 0.6), 1.5), { cast: false }); r.rotation.x = Math.PI / 2; r.position.y = 1.24; tw.add(r); rings.push(r); }
    K.place(tw, -0.6, 0.65);
    c.anim(t => { bl.visible = Math.sin(t * 3) > -0.3; rings.forEach((r, k) => { const q = (t * 0.6 + k / 3) % 1; r.scale.setScalar(1 + q * 4); r.material.opacity = 1 - q; r.material.transparent = true; }); });
    const scr = new THREE.Group(); [-0.3, 0.3].forEach(x => { const l = K.box(0.03, 0.3, 0.03, 0x3d4250); l.position.set(x, 0.15, 0); scr.add(l); });
    const frame = K.rbox(0.72, 0.44, 0.04, 0x2a2e38, { r: 0.08 }); frame.position.y = 0.5; scr.add(frame);
    const sm = K.glowM(hsl(c.hue, 0.7, 0.55), 1.2); const face = K.box(0.66, 0.38, 0.01, sm, { cast: false }); face.position.set(0, 0.5, 0.022); scr.add(face);
    const bars = []; for (let k = 0; k < 5; k++) { const b = K.box(0.07, 0.2, 0.01, 0xffffff, { cast: false }); b.position.set(-0.2 + k * 0.1, 0.45, 0.03); scr.add(b); bars.push(b); }
    K.place(scr, 0.25, 0.7); c.anim(t => { const hh = ((c.hue + t * 12) % 360) / 360; sm.color.setHSL(hh, 0.7, 0.55); sm.emissive.setHSL(hh, 0.8, 0.5); bars.forEach((b, k) => { b.scale.y = 0.4 + Math.abs(Math.sin(t * 2 + k)) * 0.9; b.position.y = 0.4 + b.scale.y * 0.1; }); });
    const cam = new THREE.Group(); [0, 2.094, 4.19].forEach(a => { const l = K.box(0.012, 0.3, 0.012, 0x3d4250); l.position.set(Math.sin(a) * 0.06, 0.14, Math.cos(a) * 0.06); l.rotation.set(Math.cos(a) * 0.2, 0, -Math.sin(a) * 0.2); cam.add(l); });
    const body = K.rbox(0.16, 0.1, 0.1, 0x2a2e38, { r: 0.2 }); body.position.y = 0.32; cam.add(body); const lens = K.cyl(0.035, 0.04, 0.08, 0x1a1c22, 10); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.32, 0.08); cam.add(lens);
    const rec = K.ball(0.012, K.glowM(0xff3030, 2.5), { cast: false }, 0); rec.position.set(0.06, 0.38, 0.04); cam.add(rec); K.place(cam, 0.55, -0.05, 0, Math.PI + 0.6); c.anim(t => { rec.visible = Math.sin(t * 4) > 0; });
    c.trees([[-1.05, 0.1, 'round'], [1.05, 0.85, 'round'], [0.95, 0.25]]);
  } },
  // Psychology: a hedge maze with a little explorer finding the way
  { key: 'maze', lamp: [0.95, -0.35], build(c, K) {
    const M = ['#######', '#.....#', '#.###.#', '#.#...#', '#.#.###', '#...#.#', '###.#.#'], S = 0.16, hedge = c.season === 'winter' ? (c.dark ? hsl(140, 0.2, 0.32) : hsl(140, 0.25, 0.5)) : (c.season === 'autumn' ? hsl(30, 0.5, 0.42) : (c.dark ? 0x2f5a34 : 0x4f9a4c));
    const mz = new THREE.Group(); const floor = K.rbox(S * 7 + 0.04, 0.02, S * 7 + 0.04, c.dark ? 0x6b6458 : 0xe9dcc2, { r: 0.1, cast: false }); floor.position.y = 0.01; mz.add(floor);
    M.forEach((row, r) => [...row].forEach((ch, k) => { if (ch !== '#') return; const h = K.rbox(S, 0.14, S, hedge, { r: 0.25, flatShading: true }); h.position.set((k - 3) * S, 0.08, (r - 3) * S); mz.add(h); }));
    const path = [[3, 6], [3, 5], [2, 5], [1, 5], [1, 4], [1, 3], [1, 2], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [5, 2], [5, 3], [4, 3], [3, 3], [3, 4]].map(([x, z]) => [(x - 3) * S, (z - 3) * S]);
    const me = K.ball(0.045, hsl(c.hue, 0.8, 0.55)); mz.add(me); const goal = K.ball(0.04, K.glowM(0xffd34a, 2), { cast: false }, 1); goal.position.set(0, 0.16, (4 - 3) * S); mz.add(goal); K.halo(goal, 0, 0.5, 0xffd34a);
    K.place(mz, -0.15, 0.5, 0, 0);
    c.anim(t => { const L = path.length - 1, q = (Math.max(0, t) * 1.2) % (L + 3), i = Math.max(0, Math.min(L - 1, Math.floor(Math.min(q, L - 0.001)))), f = Math.max(0, Math.min(1, q - i)); const a = path[i], b = path[i + 1];
      me.position.set(a[0] + (b[0] - a[0]) * f, 0.06 + Math.abs(Math.sin(t * 9)) * 0.02, a[1] + (b[1] - a[1]) * f); goal.position.y = 0.16 + Math.sin(t * 2) * 0.03; });
    const qm = new THREE.Group(); const arc = K.mesh(new THREE.TorusGeometry(0.06, 0.018, 6, 16, Math.PI * 1.4), hsl(c.hue + 180, 0.65, 0.55)); arc.rotation.z = -0.6; arc.position.y = 0.26; qm.add(arc);
    const st = K.box(0.03, 0.06, 0.03, hsl(c.hue + 180, 0.65, 0.55)); st.position.y = 0.17; qm.add(st); const dt = K.ball(0.02, hsl(c.hue + 180, 0.65, 0.55), {}, 1); dt.position.y = 0.1; qm.add(dt);
    K.place(qm, 0.85, 0.65); c.anim(t => { qm.rotation.y = t * 0.8; qm.position.y = Math.sin(t * 1.5) * 0.03; });
    c.trees([[-1.05, 0.95, 'round'], [1.0, 0.1, 'round'], [-1.0, 0.0]]);
  } },
  // Survival: a smoking volcano, boulders and a lookout tent
  { key: 'volcano', lamp: null, build(c, K) {
    const v = new THREE.Group(); const rock = c.dark ? 0x4a3e38 : 0x7a5e4e;
    const cone = K.mesh(new THREE.CylinderGeometry(0.18, 0.62, 0.8, 9, 3), rock, { flatShading: true }); cone.position.y = 0.4; v.add(cone);
    if (c.season === 'winter') { const cap = K.mesh(new THREE.CylinderGeometry(0.19, 0.32, 0.25, 9), 0xffffff, { flatShading: true }); cap.position.y = 0.69; v.add(cap); }
    const lava = K.cyl(0.15, 0.15, 0.02, K.glowM(0xff6a1a, 2.2), 9, { cast: false }); lava.position.y = 0.805; v.add(lava); K.halo(v, 0.85, 1.0, 0xff7a2a);
    const flow = K.box(0.05, 0.42, 0.02, K.glowM(0xff6a1a, 1.8), { cast: false }); flow.position.set(0.02, 0.58, 0.3); flow.rotation.x = 0.44; v.add(flow);
    K.place(v, -0.25, 0.62);
    const smoke = []; for (let j = 0; j < 7; j++) { const s = K.ball(0.07, c.dark ? 0x6a6e78 : 0xd8d8d8, { cast: false, transparent: true, opacity: 0.8 }, 1); c.g.add(s); smoke.push(s); }
    const vp = c.at(-0.25, 0.62); c.anim(t => { smoke.forEach((s, j) => { const q = (t * 0.18 + j / 7) % 1; s.position.set(vp.x + Math.sin(q * 4 + j) * 0.12, 0.9 + q * 0.9, vp.z - q * 0.1); s.scale.setScalar(0.6 + q * 2.2); s.material.opacity = 0.8 * (1 - q); }); lava.material.emissiveIntensity = (c.dark ? 2.2 : 0.6) * (0.8 + 0.2 * Math.sin(t * 3)); });
    [[0.55, 0.3, 0.13], [0.75, 0.6, 0.09], [-0.85, 0.05, 0.11], [0.3, -0.25, 0.07]].forEach(([vv, u, r], k) => { const b = K.ball(r, rock, { flatShading: true }, 0); b.scale.y = 0.7; K.place(b, vv, u, r * 0.6, k); });
    const tent = new THREE.Group(); const tg = gable(K, 0.34, 0.24, 0.32, hsl(c.hue, 0.65, 0.5)); tent.add(tg); const pole = K.box(0.012, 0.36, 0.012, 0x8a5a34); pole.position.set(0.24, 0.18, 0.1); tent.add(pole);
    const fl = K.flag(0.1, 0xffc531); fl.position.set(0.24, 0.26, 0.1); tent.add(fl); K.place(tent, 0.65, 0.0, 0, -0.3); c.anim(t => { fl.userData.f.rotation.y = Math.sin(t * 3) * 0.4; });
    const fire = new THREE.Group(); [0, 1.57].forEach(a => { const l = K.box(0.16, 0.025, 0.025, 0x6b4a34); l.rotation.y = a; l.position.y = 0.015; fire.add(l); });
    const fm = K.cone(0.05, 0.12, K.glowM(0xffa030, 2), 6, { cast: false }); fm.position.y = 0.08; fire.add(fm); K.halo(fire, 0.02, 0.6, 0xffa030); K.place(fire, 0.25, 0.1); c.anim(t => { fm.scale.set(1, 0.8 + Math.sin(t * 11) * 0.2, 1); });
    c.trees([[-1.0, 0.95], [1.05, 0.85], [0.95, 0.3]]);
  } },
  // The future: a rocket on its launch pad with a gantry
  { key: 'rocket', lamp: [0.95, -0.35], build(c, K) {
    const pad = K.cyl(0.4, 0.44, 0.06, c.dark ? 0x4a4e58 : 0xc8ccd4, 14); K.place(pad, -0.2, 0.55, 0.03);
    const r = new THREE.Group(); const white = c.dark ? 0xd8dce4 : 0xf6f6f2, acc = hsl(c.hue, 0.7, 0.55);
    const body = K.cyl(0.12, 0.13, 0.6, white, 14); body.position.y = 0.42; r.add(body); const nose = K.cone(0.12, 0.26, acc, 14); nose.position.y = 0.85; r.add(nose); K.roofSnow(nose, 1.05, 0.5);
    const win = K.cyl(0.05, 0.05, 0.02, K.glowM(0x9fd8ff, 1), 12); win.rotation.x = Math.PI / 2; win.position.set(0, 0.55, 0.125); r.add(win);
    for (let k = 0; k < 3; k++) { const fn = K.rbox(0.02, 0.2, 0.14, acc, { r: 0.2 }); const a = k / 3 * 6.283; fn.position.set(Math.sin(a) * 0.14, 0.2, Math.cos(a) * 0.14); fn.rotation.y = a; r.add(fn); }
    const flame = K.cone(0.08, 0.22, K.glowM(0xffa030, 2.2), 10, { cast: false }); flame.rotation.x = Math.PI; flame.position.y = 0.0; r.add(flame); K.halo(r, 0.05, 0.8, 0xffa030);
    const rp = new THREE.Group(); rp.add(r); K.place(rp, -0.2, 0.55, 0.06);
    c.anim(t => { const k = (t % 9) / 9; const lift = k > 0.75 ? Math.pow((k - 0.75) / 0.25, 2) * 0.25 : 0; r.position.y = lift + Math.sin(t * 20) * 0.003; flame.scale.set(1, 0.7 + Math.sin(t * 14) * 0.2 + lift * 3, 1); });
    const gt = new THREE.Group(); const steel = hsl(10, 0.6, c.dark ? 0.4 : 0.55);
    [[-0.06, -0.06], [0.06, -0.06], [-0.06, 0.06], [0.06, 0.06]].forEach(([x, z]) => { const l = K.box(0.02, 1.0, 0.02, steel); l.position.set(x, 0.5, z); gt.add(l); });
    for (let k = 0; k < 6; k++) { const h = K.box(0.14, 0.015, 0.14, steel); h.position.y = 0.12 + k * 0.17; gt.add(h); } const arm = K.box(0.22, 0.02, 0.03, steel); arm.position.set(0.15, 0.7, 0); gt.add(arm);
    K.place(gt, 0.2, 0.6);
    const sats = new THREE.Group(); const sat = K.rbox(0.08, 0.08, 0.08, 0xe9e2d4, { r: 0.2 }); sats.add(sat); [-1, 1].forEach(s => { const p = K.box(0.14, 0.005, 0.06, c.dark ? 0x1c2a4a : 0x2c4a8a, { metalness: 0.5 }); p.position.x = s * 0.12; sats.add(p); });
    K.place(sats, 0.7, 0.6, 1.0); c.anim(t => { sats.rotation.y = t * 0.5; sats.position.y = 1.0 + Math.sin(t) * 0.05; });
    for (let k = 0; k < 6; k++) { const st = K.ball(0.012, K.glowM(0xffffff, 2), { cast: false }, 0); K.place(st, -0.9 + hash(k) * 1.8, 0.7 + hash(k + 5) * 0.4, 0.9 + hash(k + 9) * 0.5); }
    c.trees([[-1.05, 0.1, 'round'], [1.05, 0.15], [0.75, -0.15, 'round']]);
  } },
  // Mystery: a castle on the hill, mist and a big magnifying glass
  { key: 'castle', build(c, K) {
    const cs = new THREE.Group(); const stone = c.dark ? 0x7a7680 : 0xb8b2a8, roof = hsl(c.hue, 0.45, c.dark ? 0.3 : 0.42);
    const keep = K.rbox(0.56, 0.5, 0.36, stone, { r: 0.03, flatShading: true }); keep.position.y = 0.25; cs.add(keep);
    for (let k = 0; k < 6; k++) { const m = K.box(0.06, 0.06, 0.06, stone); m.position.set(-0.24 + k * 0.096, 0.53, 0.15); cs.add(m); }
    [[-0.32, 0.72], [0.32, 0.62]].forEach(([x, h]) => { const t = K.cyl(0.1, 0.11, h, stone, 10, { flatShading: true }); t.position.set(x, h / 2, 0); cs.add(t);
      const cn = K.cone(0.14, 0.26, roof, 10); cn.position.set(x, h + 0.13, 0); cs.add(cn); K.roofSnow(cn, 1.04, 0.55); const fl = K.flag(0.12, hsl(c.hue + 30, 0.75, 0.55)); fl.position.set(x, h + 0.24, 0); cs.add(fl); });
    const gate = K.mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 12, 1, false, 0, Math.PI), 0x2a2026); gate.rotation.x = Math.PI / 2; gate.rotation.z = Math.PI; gate.position.set(0, 0.12, 0.185); cs.add(gate);
    const gb = K.box(0.16, 0.12, 0.02, 0x2a2026); gb.position.set(0, 0.06, 0.185); cs.add(gb);
    const wl = K.win(0.05, 0.08, true); wl.position.set(0.32, 0.45, 0.105); cs.add(wl); const w2 = K.win(0.05, 0.08, false); w2.position.set(-0.12, 0.36, 0.185); cs.add(w2);
    K.place(cs, -0.2, 0.65); c.anim(t => { wl.visible = Math.sin(t * 1.3) + Math.sin(t * 3.7) > -0.8; });
    const mist = []; for (let k = 0; k < 6; k++) { const m = K.ball(0.16, c.dark ? 0x8a8e9a : 0xffffff, { cast: false, transparent: true, opacity: c.dark ? 0.25 : 0.45 }, 1); m.scale.set(1.6, 0.4, 1); c.g.add(m); mist.push(m); }
    c.anim(t => mist.forEach((m, k) => { const p = c.at(-1 + ((t * 0.05 + k / 6) % 1) * 2, 0.25 + hash(k) * 0.4); m.position.set(p.x, 0.08 + hash(k + 3) * 0.08, p.z); }));
    const mg = new THREE.Group(); const ring = K.mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 24), 0x3d342a); mg.add(ring);
    const lens = K.cyl(0.1, 0.1, 0.01, 0xcfeaff, 20, { transparent: true, opacity: 0.45, roughness: 0.05, cast: false }); lens.rotation.x = Math.PI / 2; mg.add(lens);
    const hd = K.rbox(0.035, 0.2, 0.035, 0x6b4a34, { r: 0.3 }); hd.position.y = -0.2; mg.add(hd); mg.rotation.set(-1.2, 0, 0.6);
    K.place(mg, 0.6, 0.05, 0.08); c.anim(t => { mg.rotation.z = 0.6 + Math.sin(t * 0.8) * 0.15; });
    const fp = []; for (let k = 0; k < 5; k++) { const f = K.cyl(0.025, 0.03, 0.006, c.dark ? 0x2a2a2a : 0x6b5a4a, 6, { cast: false }); f.scale.set(1, 1, 1.5); K.place(f, 0.15 + k * 0.12, -0.3 + (k % 2) * 0.07, 0.016); }
    c.trees([[-1.0, 0.95], [1.0, 0.9], [-1.05, 0.15], [0.95, 0.4]]);
  } },
];
const BYKEY = Object.fromEntries([...THEMES, ...MORE].map(t => [t.key, t]));
// unit n of each level → the world that shows its topic (Level 1 is the original twelve, in order)
const LEVEL_WORLDS = {
  '2': ['cafe', 'homes', 'mountain', 'fair', 'office', 'clinic', 'mind', 'gallery', 'money', 'observatory', 'waterfall', 'studio'],
  '3': ['cafe', 'mountain', 'airport', 'clock', 'office', 'sport', 'farm', 'observatory', 'gallery', 'maze'],
  '4': ['cafe', 'homes', 'volcano', 'rocket', 'city', 'school', 'park', 'castle', 'market', 'studio'],
};
export function themeFor(n, lv) { const k = (LEVEL_WORLDS[lv] || [])[n - 1]; return (k && BYKEY[k]) || themeOf(n); }
