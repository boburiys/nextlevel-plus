// Snow that belongs to the scene. Three depths, real flake shapes, gusts, and a height picture of the island:
// a flake that reaches a roof, a branch or the ground stops there, lies for a moment and melts in.
// Flakes past the edge keep falling and dissolve into the mist below. Nothing ends in mid air.
import * as T from '../vendor/three.js';

/* flake atlas, drawn once: 4 crystals + 3 clumps + 1 soft bokeh disc */
function atlas() {
  const S = 128, c = document.createElement('canvas'); c.width = S * 4; c.height = S * 2; const g = c.getContext('2d');
  const at = (i, f) => { g.save(); g.translate((i % 4) * S + S / 2, (i >> 2) * S + S / 2); f(); g.restore(); };
  g.lineCap = 'round'; g.strokeStyle = g.fillStyle = '#fff';
  const arm = (kind) => { const L = 50; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L); g.stroke(); g.lineWidth = 3.4;
    const br = kind === 0 ? [[18, 13], [29, 16], [40, 9]] : kind === 1 ? [[26, 19], [38, 11]] : kind === 2 ? [[14, 9], [23, 12], [32, 12], [41, 8]] : [[34, 16]];
    for (const [y, l] of br) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, -y); g.lineTo(s * l * .87, -y - l * .5); g.stroke(); }
    if (kind === 3) { g.beginPath(); g.moveTo(0, -L); g.lineTo(-6, -L + 11); g.lineTo(6, -L + 11); g.fill(); } };
  for (let k = 0; k < 4; k++) at(k, () => { g.shadowColor = '#fff'; g.shadowBlur = 5; for (let a = 0; a < 6; a++) { g.save(); g.rotate(a * Math.PI / 3); arm(k); g.restore(); }
    g.globalAlpha = .55; g.beginPath(); for (let a = 0; a < 6; a++) g.lineTo(13 * Math.sin(a * Math.PI / 3), -13 * Math.cos(a * Math.PI / 3)); g.fill(); });
  let s = 5; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let k = 4; k < 7; k++) at(k, () => { for (let i = 0; i < 26; i++) { const a = R() * 6.28, d = R() ** .7 * 28, r = 8 + R() * 13, x = Math.cos(a) * d, y = Math.sin(a) * d * .85, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-60, -60, 120, 120); } });
  at(7, () => { const q = g.createRadialGradient(0, 0, 0, 0, 0, 58); q.addColorStop(0, 'rgba(255,255,255,.6)'); q.addColorStop(.72, 'rgba(255,255,255,.72)'); q.addColorStop(.88, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 60, 0, 7); g.fill(); });
  const t = new T.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t;
}

export function makeSnow({ count = 5200, height, ext = 16, lamps = [], box = [44, 27, 44] }) {
  const geo = new T.InstancedBufferGeometry(); const q = new T.PlaneGeometry(1, 1); geo.index = q.index; geo.setAttribute('position', q.attributes.position); geo.setAttribute('uv', q.attributes.uv);
  const a = new Float32Array(count * 4), b = new Float32Array(count * 4); let s = 77; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) { a.set([R(), R(), R(), R()], i * 4); b.set([R(), R(), R(), R()], i * 4); }
  geo.setAttribute('a', new T.InstancedBufferAttribute(a, 4)); geo.setAttribute('b', new T.InstancedBufferAttribute(b, 4)); geo.instanceCount = count;
  const L = lamps.slice(0, 12).map(l => new T.Vector3(...l)); while (L.length < 12) L.push(new T.Vector3(0, -99, 0));
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: {
      uT: { value: 0 }, uMap: { value: atlas() }, uH: { value: height }, uExt: { value: ext }, uBox: { value: new T.Vector3(...box) }, uC: { value: new T.Vector3(0, 9, 0) },
      uNight: { value: 0 }, uAmt: { value: 1 }, uFocus: { value: 34 }, uPx: { value: 900 }, uL: { value: L }, uWind: { value: new T.Vector2(.55, .18) } },
    vertexShader: `
      attribute vec4 a, b; uniform float uT, uExt, uNight, uAmt, uFocus, uPx; uniform vec3 uBox, uC, uL[12]; uniform vec2 uWind; uniform sampler2D uH;
      varying vec2 vUv; varying float vA; varying vec3 vCol; varying float vTile;
      float hgt(vec2 p){ vec2 q = vec2(p.x, -p.y) / uExt * .5 + .5; if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1.) return -99.; float h = texture2D(uH, q).r; return h < .002 ? -99. : h * 18. - 2.; }
      // slow gusts: the whole air moves together, small eddies ride on top
      vec2 gust(float t, vec3 p){ return uWind * (sin(t * .21) * .6 + sin(t * .083 + 1.7) * .9 + .5) + .35 * vec2(sin(p.z * .22 + t * .37) + .5 * sin(p.y * .5 + t * .9), cos(p.x * .19 + t * .31)); }
      void main(){
        float size = mix(.05, .24, pow(b.x, 3.2)); float v = mix(.75, 1.75, b.y) * (.75 + size * 4.); // bigger flakes fall faster
        float H = uBox.y; float cyc = H / v, ph = a.w * cyc + uT, k = floor(ph / cyc), f = fract(ph / cyc);
        vec3 r = fract(a.xyz + k * vec3(.7548, .5698, .3819));                    // a new column every time it restarts
        float fall = f * H; float h, below, tau = 0.; vec3 p; float sw = 1. - size * 3.;
        for (int n = 0; n < 3; n++) {        // when it has landed, go back to the moment of landing, so it lies still
          float t = uT - tau, fl = fall - tau * v; p = vec3((r.x - .5) * uBox.x, uC.y + H * .5 - fl, (r.z - .5) * uBox.z);
          p.xz += uWind * (fl / v) * .55 + sw * .32 * vec2(sin(t * (1.1 + b.z) + a.x * 40.), cos(t * (.9 + b.w) + a.y * 40.)) + gust(t, p) * .5;
          p.x = mod(p.x + uBox.x * .5, uBox.x) - uBox.x * .5; p.z = mod(p.z + uBox.z * .5, uBox.z) - uBox.z * .5;
          h = hgt(p.xz); below = h - (uC.y + H * .5 - fall); tau = h > -90. ? clamp(below / v, 0., 2.6) : 0.;
        }
        float rest = 1., lie = 0.;
        if (tau > 0.) { lie = tau / 2.6; p.y = h + size * .25; rest = 1. - smoothstep(.3, 1., lie); }
        float edge = smoothstep(0., .06, f) * smoothstep(1., .8, f);                // appears high above, dissolves in the mist below
        float side = smoothstep(.5, .40, abs(p.x) / uBox.x) * smoothstep(.5, .40, abs(p.z) / uBox.z);
        vec4 mv = viewMatrix * vec4(p, 1.); float d = -mv.z;
        float coc = clamp(abs(d - uFocus) / d * .11 - .012, 0., .9) * step(d, uFocus);               // out of focus only near the lens
        float s = size * 1.25 + coc * .75; float px = s / d * uPx; float grow = max(1., 1.5 / px); s *= grow;
        // tumbling: the flake turns in space, so it narrows and widens as it falls
        float spin = (b.z - .5) * 2.4 * uT * (1. - step(.001, lie)) + a.z * 6.28, tilt = mix(.35, 1., abs(cos(uT * (.6 + b.w * 1.6) * (1. - step(.001, lie)) + a.x * 9.)));
        vec2 c = position.xy; c.y *= mix(tilt, 1., clamp(coc * 6., 0., 1.)); c = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * c;
        if (lie > 0.) c.y *= .45;
        mv.xy += c * s; gl_Position = projectionMatrix * mv;
        float crystal = step(9., px) * step(coc, .02); float tile = coc > .05 ? 7. : crystal > .5 ? floor(b.w * 3.99) : 4. + floor(b.w * 2.99); vTile = tile;
        vUv = (vec2(mod(tile, 4.), 1. - floor(tile / 4.)) + uv) / vec2(4., 2.);
        vA = rest * edge * side * (coc > .05 ? clamp(.02 / (coc * coc + .02), .05, .55) : .92) / (grow * grow) * step(b.y * .999, uAmt) * smoothstep(1.2, 4.5, d);
        vec3 col = mix(vec3(1.), vec3(.50, .60, .86), uNight); float w = 0.;
        for (int i = 0; i < 12; i++) { vec3 q = uL[i] - p; w += 1. / (1. + dot(q, q) * 1.6); }
        vCol = col + uNight * min(w, 1.) * vec3(1.15, .55, .12); vA *= mix(1., .62 + min(w, .9), uNight);
      }`,
    fragmentShader: `uniform sampler2D uMap; varying vec2 vUv; varying float vA; varying vec3 vCol; varying float vTile; uniform float uNight;
      void main(){ float t = texture2D(uMap, vUv).a; float sh = texture2D(uMap, vUv, 2.6).a * (1. - uNight) * .62;   // by day a soft blue edge, so white still reads on snow and pale sky
        float al = max(t, sh); if (al * vA < .004) discard; gl_FragColor = vec4(mix(vec3(.44,.58,.82), vCol, clamp(t / max(al, .001), 0., 1.)), al * vA); }` });
  const mesh = new T.Mesh(geo, m); mesh.frustumCulled = false; mesh.renderOrder = 20;
  return { mesh, u: m.uniforms };
}
