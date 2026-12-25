// Next Level · the Level Map: the course as 12 floating isometric islands rising like a staircase.
// One island per unit, five steps per island (x.1 x.2 x.3 x.4 Review). Taught steps are raised and lit in the
// unit's colour; each group has a game pawn standing on its next class.
// Look rules (DESIGN.md): soft clay materials, bevelled shapes, warm key light + studio reflections, fog in the
// page colour for depth, motion that settles. Renders only while visible; slow idle at 30 fps.
import * as THREE from './vendor/three/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/three/addons/RoundedBoxGeometry.js';
import { RoomEnvironment } from './vendor/three/addons/RoomEnvironment.js';
import { makeGround, makeTree, makeLamp, makePrecip, pal } from './lowpoly.js';
import { themeOf, themeFor, kit } from './islands.js';

const U = new THREE.Vector3(-1, 0, -1).normalize();   // "up the screen": the way the path climbs
const V = new THREE.Vector3(1, 0, -1).normalize();    // sideways on screen
const STEP_ALONG = 3.9, ZIG = 0.9, RISE = 0.5;
const CAM_DIR = new THREE.Vector3(1, 0.92, 1).normalize();
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const easeOutBack = t => { const c = 1.5; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const hsl = (h, s, l) => new THREE.Color().setHSL(((h % 360) + 360) % 360 / 360, s, l, THREE.SRGBColorSpace);

export function islandPos(i) {
  return new THREE.Vector3().addScaledVector(U, i * STEP_ALONG).addScaledVector(V, (i % 2 ? 1 : -1) * ZIG * (i === 0 ? 0 : 1)).setY(i * RISE);
}

const GEO = {};
function geos() {
  if (GEO.top) return GEO;
  GEO.top = new RoundedBoxGeometry(2.2, 0.34, 2.2, 4, 0.13);
  GEO.soil = new RoundedBoxGeometry(2.08, 0.22, 2.08, 3, 0.09);
  const rock = new THREE.CylinderGeometry(1.2, 0.28, 1.35, 7, 2); rock.translate(0, -0.78, 0);
  const p = rock.attributes.position;   // knock the rock about a bit so it reads as stone, not a cone
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < -0.2 && y > -1.4) { p.setX(i, p.getX(i) * (0.86 + 0.26 * hash(i))); p.setZ(i, p.getZ(i) * (0.86 + 0.26 * hash(i + 9))); } }
  rock.computeVertexNormals(); GEO.rock = rock.toNonIndexed(); GEO.rock.computeVertexNormals();
  GEO.step = new RoundedBoxGeometry(0.46, 1, 0.46, 3, 0.08);
  GEO.trunk = new THREE.CylinderGeometry(0.035, 0.05, 0.22, 6); GEO.trunk.translate(0, 0.11, 0);
  GEO.crown = new THREE.IcosahedronGeometry(0.2, 0); GEO.crown.translate(0, 0.36, 0);
  GEO.crown2 = new THREE.IcosahedronGeometry(0.14, 0); GEO.crown2.translate(0.02, 0.54, 0.01);
  GEO.stone = new THREE.CylinderGeometry(0.24, 0.26, 0.12, 7);
  GEO.pad = new THREE.CylinderGeometry(0.115, 0.13, 1, 7);
  GEO.cloud = new THREE.SphereGeometry(0.3, 18, 12);
  const prof = [[0, 0], [0.2, 0], [0.22, 0.03], [0.2, 0.06], [0.12, 0.1], [0.09, 0.2], [0.075, 0.3], [0.11, 0.33], [0, 0.36]].map(([x, y]) => new THREE.Vector2(x, y));
  GEO.pawn = new THREE.LatheGeometry(prof, 28);
  GEO.head = new THREE.SphereGeometry(0.11, 24, 16); GEO.head.translate(0, 0.45, 0);
  GEO.flagPole = new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6); GEO.flagPole.translate(0, 0.21, 0);
  const fl = new THREE.Shape(); fl.moveTo(0, 0); fl.lineTo(0.2, -0.06); fl.lineTo(0, -0.12);
  GEO.flag = new THREE.ShapeGeometry(fl); GEO.flag.translate(0.012, 0.42, 0);
  GEO.ring = new THREE.TorusGeometry(0.3, 0.025, 8, 40); GEO.ring.rotateX(Math.PI / 2);
  return GEO;
}

/**
 * mount(el, { units, pawns, mode:'map'|'island', focus, dark, bg, onPick })
 * units: [{ n, t, hue, steps:[{ c, done }] }]   pawns: [{ unit, step, color, name }]
 * Returns { destroy(), update(opts) }.
 */
export function mount(el, opts) {
  const G = geos();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;   // keeps the pastels clean (ACES greyed them)
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el.appendChild(renderer.domElement);
  renderer.domElement.className = 'w3d-canvas';
  const labels = document.createElement('div'); labels.className = 'w3d-labels'; el.appendChild(labels);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);

  const hemi = new THREE.HemisphereLight(0xfff4e8, 0xb8a58c, 1.1); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffe2c2, 2.4);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03;
  const sc = key.shadow.camera; sc.left = -9; sc.right = 9; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 60;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xbfd4ff, 0.0); scene.add(rim, rim.target);

  const world = new THREE.Group(); scene.add(world);
  const islands = [], clouds = [], pawnObjs = [], glows = [], lamps = [], sheepObjs = [], anims = [], debris = [];
  let precip = null;
  let theme = {};

  function mat(color, o = {}) { return new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0, envMapIntensity: 0.55, ...o }); }

  function build() {
    world.clear(); anims.length = 0; debris.length = 0; if (precip) { scene.remove(precip); precip.userData.dispose(); precip = null; }
    islands.length = 0; clouds.length = 0; pawnObjs.length = 0; glows.length = 0; lamps.length = 0; sheepObjs.length = 0;
    const dark = opts.dark, season = opts.season || 'summer', P = pal(season, dark);
    const IR = 1.45, mini = (v, u) => new THREE.Vector3().addScaledVector(V, v).addScaledVector(U, u);
        opts.units.forEach((u, i) => {
      const g = new THREE.Group(); g.position.copy(islandPos(i)); g.userData = { unit: u.n, i, base: g.position.y, phase: hash(i) * 6.28 };
      const lampAt = (p, k) => { const l = makeLamp(mat, { dark, glowSize: 2.3, halo: false, season }); l.position.set(p.x, 0, p.z); l.rotation.y = k; l.scale.setScalar(0.75); g.add(l); lamps.push(l); };
      if (u.soon) {   // the next book: an island still being built
        const gnd = makeGround(mat, { R: IR, dark, seed: i, segs: 16, lips: 10, season, debris: 2, grass: season === 'winter' ? P.grass : dark ? hsl(40, 0.06, 0.3) : hsl(40, 0.18, 0.82) }); g.add(gnd); debris.push(...gnd.userData.debris);
        const wood = mat(dark ? 0x6b5444 : 0xc49a72), crate = new THREE.BoxGeometry(0.26, 0.26, 0.26);
        [[-0.45, 0.13, 0.4, 0], [-0.12, 0.13, 0.55, 0.4], [-0.3, 0.39, 0.45, 0.2]].forEach(([x, y, z, r]) => { const c = new THREE.Mesh(crate, wood); c.position.set(x, y, z); c.rotation.y = r; c.castShadow = true; g.add(c); });
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6), wood); post.position.set(0.35, 0.35, -0.2); g.add(post);
        const board = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.34, 0.05, 2, 0.02), mat(0xffc23d, { roughness: 0.5 })); board.position.set(0.35, 0.65, -0.17); board.rotation.y = Math.PI / 4; board.castShadow = true; g.add(board);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.26, 10), mat(0xff7a3d)); cone.position.set(0.6, 0.13, 0.45); g.add(cone);
        const crane = new THREE.Group(); const cm = mat(0xf2b33d, { roughness: 0.5 });
        const mast = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.3, 0.07), cm); mast.position.y = 0.65; mast.castShadow = true; const jib = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.06), cm); jib.position.set(0.25, 1.28, 0); jib.castShadow = true;
        const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.5, 4), mat(0x555555)); rope.position.set(0.6, 1.03, 0);
        crane.add(mast, jib, rope); crane.position.set(-0.55, 0, -0.5); crane.rotation.y = 0.6; g.add(crane); g.userData.crane = crane;
        lampAt(mini(0.65, -0.35), 0.5);
        g.userData.houses = []; world.add(g); islands.push(g); return;
      }
      // the island: its own little world (islands.js), with five stepping stones along the front edge, one per class
      const th = themeFor(u.n, (window.LEVEL && window.LEVEL.id) || '1');
      const sand = th.sand ? (season === 'winter' ? P.grass : dark ? hsl(40, 0.2, 0.42) : hsl(42, 0.5, 0.78)) : undefined;
      const gnd = makeGround(mat, { R: IR, dark, seed: i * 3 + 1, segs: 16, lips: 12, season, debris: 3, grass: sand }); g.add(gnd); debris.push(...gnd.userData.debris);
      const ctx = { mat, dark, season, hue: u.hue, g, at: mini, ground: P.grass, anim: f => anims.push(f),
        trees: list => list.forEach(([v, uu, kind, apples], k) => { const t = makeTree(mat, { dark, season, k: i * 31 + k, kind: kind || (hash(i * 7 + k * 3) < (season === 'autumn' || season === 'spring' ? 0.45 : 0.7) ? 'pine' : 'round'), apples }); const p = mini(v, uu); t.position.set(p.x, 0, p.z); t.scale.setScalar(0.5 + hash(i + k * 3) * 0.2); g.add(t); }),
        lampAt: (v, uu) => lampAt(mini(v, uu), i) };
      th.build(ctx, kit(ctx));
      const lp = th.lamp === undefined ? [-1.0, -0.4] : th.lamp; if (lp) ctx.lampAt(lp[0], lp[1]);
      if (season === 'winter') {   // a snowman on every island
        const sm = new THREE.Group(), snow = mat(dark ? 0xc8d4ec : 0xffffff, { roughness: 0.85, flatShading: true });
        [[0.13, 0.11], [0.095, 0.3], [0.07, 0.45]].forEach(([r, y]) => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), snow); b.position.y = y; b.castShadow = true; sm.add(b); });
        const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.08, 6), mat(0xff7a2a)); nose.rotation.x = Math.PI / 2; nose.position.set(0, 0.45, 0.1); sm.add(nose);
        [-0.025, 0.025].forEach(x => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.01, 6, 4), mat(0x1a1a1a)); e.position.set(x, 0.48, 0.062); sm.add(e); });
        const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 10), mat(0x2a2a2e)); hat.position.y = 0.55; sm.add(hat); const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.012, 12), mat(0x2a2a2e)); brim.position.y = 0.515; sm.add(brim);
        const sc = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.018, 6, 14), mat(hsl(u.hue, 0.7, 0.55))); sc.rotation.x = Math.PI / 2; sc.position.y = 0.38; sm.add(sc);
        const sp = th.snowman || [1.02, -0.5], p = mini(sp[0], sp[1]); sm.position.set(p.x, 0, p.z); sm.rotation.y = Math.PI / 4; sm.scale.setScalar(0.8); g.add(sm);
      }
      g.userData.houses = u.steps.map((st, k) => {
        const h = 0.05 + k * 0.025 + (st.done ? 0.03 : 0), vv = -0.72 + k * 0.36, uu = -0.98 + 0.3 * (vv / 0.72) ** 2;
        const m = st.done
          ? mat(hsl(u.hue, 0.7, dark ? 0.55 : 0.58), { emissive: hsl(u.hue, 0.8, 0.5), emissiveIntensity: dark ? 0.6 : 0.14, roughness: 0.45, flatShading: true })
          : mat(P.stone, { roughness: 0.6, flatShading: true });
        const sm = new THREE.Mesh(G.pad, m); sm.scale.set(1, h, 1);
        sm.position.copy(mini(vv, uu)); sm.position.y = h / 2; sm.rotation.y = hash(i * 5 + k) * 2;
        sm.castShadow = sm.receiveShadow = true; sm.userData = { c: st.c, k, top: h }; g.add(sm);
        if (st.done && dark) glows.push(sm);
        if (k === 4) {   // the review stone carries a flag; it flies once the unit is done
          const pole = new THREE.Mesh(G.flagPole, mat(0xe9e2d4)); pole.position.set(sm.position.x + 0.1, h, sm.position.z - 0.1); g.add(pole);
          const flag = new THREE.Mesh(G.flag, mat(st.done ? hsl(u.hue, 0.75, 0.55) : (dark ? 0x6b655c : 0xd6cfc2), { side: THREE.DoubleSide, roughness: 0.6 }));
          flag.position.copy(pole.position); flag.castShadow = true; g.add(flag); g.userData.flag = flag;
        }
        return sm; });

      world.add(g); islands.push(g);
      // stepping stones to the next island
      if (i < opts.units.length - 1) {
        const a = islandPos(i), b = islandPos(i + 1); const lit = u.steps.every(s => s.done);
        for (let k = 1; k <= 4; k++) {
          const f = 0.5 + (k - 2.5) * 0.09, p = a.clone().lerp(b, f); p.y = a.y + (b.y - a.y) * f + 0.05 + Math.sin(f * Math.PI) * 0.2;
          const sMesh = new THREE.Mesh(G.stone, lit ? mat(hsl(u.hue, 0.6, dark ? 0.5 : 0.62), { emissive: hsl(u.hue, 0.8, 0.5), emissiveIntensity: dark ? 0.4 : 0.05 }) : mat(P.stone, { flatShading: true }));
          sMesh.scale.setScalar(0.6 - Math.abs(k - 2.5) * 0.06); sMesh.position.copy(p); sMesh.rotation.y = hash(i * 4 + k) * 1.2; sMesh.castShadow = sMesh.receiveShadow = true;
          sMesh.userData = { base: p.y, phase: hash(i * 7 + k) * 6.28 }; world.add(sMesh); clouds.push(sMesh);
        }
      }
      // a soft cloud now and then, below the path
      if (i % 2 === 0) {
        const cl = new THREE.Group(); const cm = mat(dark ? 0x5a5c66 : 0xffffff, { roughness: 1, transparent: true, opacity: dark ? 0.35 : 0.92, envMapIntensity: 0.2 });
        [[0, 0, 0, 1], [0.32, -0.04, 0.05, 0.8], [-0.3, -0.06, -0.02, 0.75], [0.1, 0.12, -0.1, 0.7]].forEach(([x, y, z, s]) => { const m = new THREE.Mesh(G.cloud, cm); m.position.set(x, y, z); m.scale.set(s * 1.3, s * 0.75, s); cl.add(m); });
        cl.position.copy(islandPos(i)).addScaledVector(V, (i % 4 ? -1 : 1) * 2.4).add(new THREE.Vector3(0, -1.1, 0));
        cl.userData = { drift: true, base: cl.position.clone(), phase: hash(i + 11) * 6.28 }; world.add(cl); clouds.push(cl);
      }
      // labels
    });
    precip = makePrecip({ season, dark, w: 14, h: 10, n: 320 }); if (precip) scene.add(precip);
    // pawns: one per group, standing on its next step
    (opts.pawns || []).forEach((p, k) => {
      const isl = islands.find(g => g.userData.unit === p.unit); if (!isl) return;
      const h = isl.userData.houses[p.step] || isl.userData.houses[0]; if (!h) return;
      const pg = new THREE.Group();
      const m = mat(p.color, { roughness: 0.32, metalness: 0.05, envMapIntensity: 0.9 });
      const body = new THREE.Mesh(G.pawn, m); body.castShadow = true;
      const head = new THREE.Mesh(G.head, m); head.castShadow = true;
      const ring = new THREE.Mesh(G.ring, new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.55 }));
      ring.position.y = 0.01; pg.add(body, head, ring);
      pg.scale.setScalar(0.75);
      const off = (opts.pawns.filter(q => q.unit === p.unit && q.step === p.step).indexOf(p)) * 0.16;
      pg.position.set(h.position.x + off, h.userData.top, h.position.z + off);
      pg.userData = { phase: k * 1.7, ring, base: h.userData.top };
      isl.add(pg); pawnObjs.push(pg);
    });
    labels.innerHTML = opts.units.map(u => `<button class="w3d-l ${u.soon ? 'soon' : ''}" data-u="${u.n}" style="--uh:${u.hue}"><b>${u.soon ? '…' : u.n}</b><span>${u.t}</span></button>`).join('');
    labels.querySelectorAll('.w3d-l').forEach(b => b.onclick = () => opts.onPick && opts.onPick(+b.dataset.u));
  }

  function applyTheme() {
    const dark = opts.dark;
    const winter = (opts.season || 'summer') === 'winter';
    if (winter) {   // a cold sky instead of the warm page: blue at the top, pale near the islands
      const top = dark ? '#0b1424' : '#bcd3ea', low = dark ? '#1b2842' : '#eaf2fa';
      const cvs = document.createElement('canvas'); cvs.width = 2; cvs.height = 256; const cx = cvs.getContext('2d'); const gr = cx.createLinearGradient(0, 0, 0, 256);
      gr.addColorStop(0, top); gr.addColorStop(1, low); cx.fillStyle = gr; cx.fillRect(0, 0, 2, 256);
      const tex = new THREE.CanvasTexture(cvs); tex.colorSpace = THREE.SRGBColorSpace; if (scene.background && scene.background.isTexture) scene.background.dispose();
      scene.background = tex; scene.fog = new THREE.Fog(new THREE.Color(low), 40, 72); el.style.setProperty('--w3d-top', top); el.style.setProperty('--w3d-low', low); el.classList.add('winter');
    } else {
      const bg = new THREE.Color(opts.bg || (dark ? '#12110f' : '#f4f2ed'));
      scene.background = bg; scene.fog = new THREE.Fog(bg, 40, 72);   // only the far islands melt into the page
      el.style.removeProperty('--w3d-top'); el.style.removeProperty('--w3d-low'); el.classList.remove('winter');
    }
    hemi.color.set(dark ? 0x9aa6c8 : 0xfff4e8); hemi.groundColor.set(dark ? 0x2a2620 : 0xc4b096); hemi.intensity = dark ? 0.7 : 0.55;
    if (winter) { hemi.color.set(dark ? 0x8fa6d8 : 0xe2ecff); hemi.groundColor.set(dark ? 0x26324a : 0x9fb2c8); hemi.intensity = dark ? 0.8 : 0.75; }
    key.color.set(dark ? 0xb8c6ff : 0xffe2c2); key.intensity = dark ? 1.7 : 2.9;
    rim.intensity = dark ? 1.1 : 0.35; rim.color.set(dark ? 0xff9a7c : 0xbfd4ff);
    if (winter) { key.color.set(dark ? 0xa8b8ff : 0xfff0dc); key.intensity = dark ? 1.6 : 2.5; rim.color.set(dark ? 0x9ab8ff : 0xa8c8ff); rim.intensity = dark ? 1.2 : 0.6; }
    renderer.toneMappingExposure = dark ? 1.0 : 0.95;
    scene.environmentIntensity = dark ? 0.25 : 0.42;
    theme = { dark };
  }

  // ---------- camera: follows a point along the path; drag to climb ----------
  const target = new THREE.Vector3(); let pathT = 0, pathV = 0, aim = 0, glide = 0, trail = [];
  const LAST = () => opts.units.length - 1, PER = () => el.clientHeight / 3.6;   // islands per screen height of drag (lower = slower)
  const focusIdx = () => Math.max(0, opts.units.findIndex(u => u.n === opts.focus));
  function pointOnPath(t) { const i = Math.floor(t), f = t - i; const L = opts.units.length - 1; const a = islandPos(Math.max(0, Math.min(L, i))), b = islandPos(Math.max(0, Math.min(L, i + 1))); return a.lerp(b, f); }
  function resize() {
    const w = el.clientWidth || 300, h = el.clientHeight || 300; renderer.setSize(w, h, false);
    const half = opts.mode === 'island' ? 2.05 : 3.75; const asp = w / h;
    const hw = Math.max(half * asp, opts.mode === 'island' ? 2.6 : 2.75); const hh = hw / asp;
    cam.left = -hw; cam.right = hw; cam.top = hh; cam.bottom = -hh; cam.updateProjectionMatrix(); dirty = true;
  }
  function placeCamera() {
    el._pathT = pathT;   // read by tests
    target.copy(pointOnPath(pathT)); if (opts.mode === 'map') target.addScaledVector(V, -target.dot(V)); target.y += opts.mode === 'island' ? 0.15 : 0.6;
    cam.position.copy(target).addScaledVector(CAM_DIR, 30); cam.lookAt(target);
    key.position.copy(target).add(new THREE.Vector3(-6, 12, 4)); key.target.position.copy(target);
    rim.position.copy(target).add(new THREE.Vector3(-4, 3, -10)); rim.target.position.copy(target);
  }

  // ---------- input ----------
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null, moved = 0;
  const cv = renderer.domElement;
  cv.style.touchAction = opts.mode === 'map' ? 'none' : 'pan-y';
  cv.addEventListener('pointerdown', e => { down = { y: e.clientY, x: e.clientX, t: performance.now(), pt: pathT }; moved = 0; pathV = 0; glide = 0; trail = [{ t: performance.now(), p: pathT }]; cv.setPointerCapture(e.pointerId); wake(); });
  cv.addEventListener('pointermove', e => {
    if (!down) return; const dy = e.clientY - down.y; moved = Math.max(moved, Math.abs(dy), Math.abs(e.clientX - down.x));
    if (opts.mode === 'map') { const nt = down.pt + dy / PER(); pathV = (nt - pathT); pathT = aim = Math.max(-0.35, Math.min(LAST() + 0.35, nt));
      const now = performance.now(); trail.push({ t: now, p: pathT }); while (trail.length > 2 && now - trail[0].t > 100) trail.shift(); dirty = true; wake(); }
  });
  cv.addEventListener('pointerup', e => {
    if (!down) return; const tap = moved < 8; down = null;
    if (tap) {
      const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, cam); const hit = ray.intersectObjects(islands, true)[0];
      if (hit) { let o = hit.object; while (o && !o.userData.unit) o = o.parent; if (o) { bounce(o); opts.onPick && opts.onPick(o.userData.unit); } }
    } else if (opts.mode === 'map') {   // let go: glide on with the finger's speed and slow down gently; no snapping to islands
      const now = performance.now(), a = trail[0], dt = now - a.t; glide = dt > 0 && now - trail[trail.length - 1].t < 80 ? Math.max(-0.012, Math.min(0.012, (pathT - a.p) / dt)) : 0;
      aim = Math.max(0, Math.min(LAST(), pathT)); wake(); }
  });
  function bounce(o) { o.userData.bounce = performance.now(); wake(); }
  // laptops: two-finger trackpad swipe / mouse wheel climbs the path too, then settles on the nearest island
  let wheelEnd = 0;
  if (opts.mode === 'map') cv.addEventListener('wheel', e => {
    if (e.ctrlKey) return; e.preventDefault();
    const px = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * el.clientHeight : e.deltaY;
    glide = 0; pathT = aim = Math.max(-0.35, Math.min(LAST() + 0.35, pathT - px / PER())); pathV = 0; dirty = true; wake();
    clearTimeout(wheelEnd); wheelEnd = setTimeout(() => { aim = Math.max(0, Math.min(LAST(), pathT)); wake(); }, 160);
  }, { passive: false });

  // ---------- loop ----------
  let lastPathT = 0, swipe = 0;
  let raf = 0, dirty = true, visible = true, t0 = performance.now(), lastFrame = 0, wakeUntil = 0, dive = null;
  let inFrame = false;
  function wake() { wakeUntil = performance.now() + 1500; if (!raf && !inFrame && visible) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0; if (!visible) return;
    const idle = now > wakeUntil;
    if (idle && now - lastFrame < 33 && !dirty) { raf = requestAnimationFrame(frame); return; }   // 30 fps when calm
    const fdt = Math.min(50, now - lastFrame || 16); lastFrame = now; dirty = false; inFrame = true;
    const t = (now - t0) / 1000;
    if (!down && glide && !dive) {   // momentum: ~0.35 s time constant, softer past the first and last island
      pathT += glide * fdt; glide *= Math.pow(pathT < 0 || pathT > LAST() ? 0.98 : 0.9965, fdt);
      if (Math.abs(glide) < 0.00004) glide = 0; aim = Math.max(0, Math.min(LAST(), pathT)); wakeUntil = now + 1500;
      if (pathT < -0.35 || pathT > LAST() + 0.35) glide = 0;
    } else if (!down) { pathT += (aim - pathT) * (1 - Math.pow(dive ? 0.8 : 0.9, fdt / 16.7)); }
    // islands float with the swipe: each hangs on its own soft spring, so they drift, lag and settle at different paces
    const vel = pathT - lastPathT; lastPathT = pathT; swipe += (Math.max(-0.12, Math.min(0.12, vel)) - swipe) * 0.25;
    let moving = Math.abs(swipe) > 0.0005;
    placeCamera();
    if (dive) { const k = Math.min(1, (now - dive.t0) / dive.dur), e = k * k * (3 - 2 * k); const z = 1 + (dive.to - 1) * e; if (cam.zoom !== z) { cam.zoom = z; cam.updateProjectionMatrix(); } if (k < 1) wakeUntil = now + 1500; }
    islands.forEach((g, i) => {
      const enter = Math.min(1, Math.max(0, (t - 0.05 - Math.abs(i - focusIdx()) * 0.06) / 0.7));
      const e = still ? 1 : easeOutBack(enter);
      let y = g.userData.base + (still ? 0 : Math.sin(t * 0.6 + g.userData.phase) * 0.05) - (1 - e) * 1.6;
      if (g.userData.bounce) { const k = (now - g.userData.bounce) / 450; if (k < 1) y += Math.sin(k * Math.PI) * 0.18 * (1 - k); else g.userData.bounce = 0; }
      if (!still) { const f = g.userData.fl || (g.userData.fl = { y: 0, v: 0, k: 0.05 + hash(i + 3) * 0.05, a: 3.2 + hash(i + 8) * 2.2 });
        f.v += (-swipe * f.a - f.y) * f.k; f.v *= 0.86; f.y += f.v; if (Math.abs(f.v) > 0.0004 || Math.abs(f.y) > 0.002) moving = true;
        y += f.y; g.rotation.z = f.v * 1.6; g.rotation.x = -f.v * 1.2; }
      g.position.y = y; g.scale.setScalar(0.6 + 0.4 * Math.min(1, e));
      if (g.userData.flag && !still) g.userData.flag.rotation.y = Math.sin(t * 2.2 + i) * 0.25;
      if (g.userData.blades && !still) g.userData.blades.rotation.z = -t * 0.9 - i;
      if (g.userData.crane && !still) g.userData.crane.rotation.y = 0.6 + Math.sin(t * 0.4) * 0.5;
    });
    clouds.forEach(c => {
      if (still) return;
      if (c.userData.drift) { c.position.copy(c.userData.base).addScaledVector(V, Math.sin(t * 0.12 + c.userData.phase) * 0.6); }
      else { const f = c.userData.fl || (c.userData.fl = { y: 0, v: 0, k: 0.07 + hash(c.userData.phase * 9) * 0.06 }); f.v += (-swipe * 4.5 - f.y) * f.k; f.v *= 0.84; f.y += f.v;
        c.position.y = c.userData.base + Math.sin(t * 0.8 + c.userData.phase) * 0.05 + f.y; c.rotation.z = f.v * 2; }
    });
    pawnObjs.forEach(p => {
      if (still) return;
      const hop = Math.max(0, Math.sin(t * 2.4 + p.userData.phase));
      p.position.y = p.userData.base + Math.pow(hop, 3) * 0.12;
      p.rotation.y = t * 0.6 + p.userData.phase;
      const s = 0.9 + (1 - Math.pow(hop, 3)) * 0.03; p.scale.set(0.9 + (hop < 0.05 ? 0.03 : 0), s, 0.9 + (hop < 0.05 ? 0.03 : 0));
      p.userData.ring.scale.setScalar(1 + ((t * 0.7 + p.userData.phase) % 1) * 0.8);
      p.userData.ring.material.opacity = 0.55 * (1 - ((t * 0.7 + p.userData.phase) % 1));
    });
    if (!still) { anims.forEach(f => { try { f(t); } catch (e) { } }); debris.forEach(d => { d.position.y = d.userData.base + Math.sin(t * 0.7 + d.userData.ph) * 0.06; }); if (precip) { precip.position.copy(target); precip.userData.step(Math.min(0.05, (now - (precip.userData.last || now)) / 1000), t); precip.userData.last = now; } }
    else anims.forEach(f => f(0));
    if (!still) sheepObjs.forEach((sh, k) => { sh.userData.head.rotation.z = -0.45 + Math.sin(t * 1.3 + k * 1.7) * 0.35; });
    if (theme.dark) lamps.forEach((l, k) => { if (l.userData.halo && l.userData.halo.parent) l.userData.halo.material.opacity = 0.9 + Math.sin(t * 3.1 + k * 2) * 0.06; });
    if (theme.dark) glows.forEach((s, k) => { s.material.emissiveIntensity = 0.45 + Math.sin(t * 1.3 + k) * 0.12; });
    if (moving) wakeUntil = Math.max(wakeUntil, now + 200);
    renderer.render(scene, cam);
    // labels follow their islands
    const w = el.clientWidth, h = el.clientHeight, v = new THREE.Vector3();
    labels.querySelectorAll('.w3d-l').forEach((b, i) => {
      const g = islands[i]; if (!g) return;
      v.copy(g.position).add(new THREE.Vector3(0, -1.3, 0)).project(cam);
      const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
      const on = y > 78 && y < h - 10 && (opts.mode === 'map' || g.userData.unit === opts.focus);
      b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; b.style.opacity = on ? 1 : 0; b.style.pointerEvents = on ? 'auto' : 'none';
    });
    inFrame = false;
    raf = requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) wake(); });
  io.observe(el);
  const ro = new ResizeObserver(resize); ro.observe(el);
  const onVis = () => { visible = document.visibilityState === 'visible'; if (visible) wake(); };
  document.addEventListener('visibilitychange', onVis);

  applyTheme(); build();
  pathT = aim = focusIdx() + (opts.mode === 'map' ? 0.9 : 0);
  if (opts.mode === 'map') pathT = aim = Math.min(opts.units.length - 1, Math.max(0, focusIdx() + 0.9));
  lastPathT = pathT;
  resize(); placeCamera(); wake();

  return {
    update(o) { Object.assign(opts, o); applyTheme(); build(); placeCamera(); renderer.render(scene, cam); dirty = true; wake(); },
    /* fly into one island (before the clouds close in) */
    dive(n, dur = 900) { const i = opts.units.findIndex(u => u.n === n); if (i < 0) return; glide = 0; aim = i; if (dur > 0) dive = { t0: performance.now(), dur, to: opts.mode === 'map' ? 3.2 : 2.2 }; const g = islands[i]; if (g) bounce(g); wake(); },
    destroy() { cancelAnimationFrame(raf); raf = 0; visible = false; io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', onVis);
      renderer.dispose(); pmrem.dispose(); scene.traverse(o => { if (o.material) o.material.dispose(); if (o.geometry && !Object.values(GEO).includes(o.geometry)) o.geometry.dispose(); }); el.innerHTML = ''; },
    renderer,
  };
}
