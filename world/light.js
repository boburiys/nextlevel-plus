// How everything in the world is lit. The models bring painted colour and soft shade; sun, night, lamps, snow, seasons and mist are added here.
import * as T from '../vendor/three.js';
export const U = { uNight: { value: 0 }, uT: { value: 0 }, uSnow: { value: 0 }, uFar: { value: new T.Vector2(70, 230) }, uLamp: { value: Array.from({ length: 16 }, () => new T.Vector4(0, -99, 0, 0)) } };
export const SKY = `vec3 sky(vec3 d, float n){ float h = d.y; vec3 day = mix(vec3(.66,.81,.94), vec3(.30,.55,.86), smoothstep(-.25,.35,h)); day = mix(day, vec3(.86,.93,.98), smoothstep(-.12,-.62,h));
  vec3 ng = mix(vec3(.13,.17,.31), vec3(.035,.055,.14), smoothstep(-.1,.7,h)); return mix(day, ng, n); }`;
const LEAF = {   // colour of every plant in every season; the second colour is mixed in tree by tree
  spring: { plane: ['#9ccb62', '#7fb955'], mini: ['#9ccb62', '#7fb955'], blossom: ['#ffb3c1', '#ffd0d6'], bush: ['#7dbb5e', '#a3cc62'], hedge: ['#5fa85c', '#5fa85c'], grass: ['#93c95f', '#b3d56a'], birch: ['#b4d468', '#9cc95c'], fruit: ['#ffd9de', '#fff0ee'], cypress: ['#55936a', '#4b8661'], fir: ['#4f9371', '#3f8265'], palm: ['#6db45e', '#7fbf63'] },
  summer: { plane: ['#6fae4e', '#5c9f4c'], mini: ['#6fae4e', '#5c9f4c'], blossom: ['#84bc5a', '#97c763'], bush: ['#5da354', '#7ab358'], hedge: ['#4a9455', '#4a9455'], grass: ['#7fb552', '#a5bf5c'], birch: ['#93c158', '#82b553'], fruit: ['#6fae4e', '#7fb955'], cypress: ['#468059', '#3f7753'], fir: ['#46876a', '#397a5e'], palm: ['#5fab55', '#72b65a'] },
  autumn: { plane: ['#e8973c', '#d9632f'], mini: ['#e8973c', '#d9632f'], blossom: ['#d9704a', '#efa648'], bush: ['#c9a23f', '#b9713c'], hedge: ['#7f9a4a', '#7f9a4a'], grass: ['#c4b457', '#d6bd62'], birch: ['#f3c144', '#eab03a'], fruit: ['#e0823a', '#c9a23f'], cypress: ['#5c8560', '#54795a'], fir: ['#4c8268', '#41755d'], palm: ['#8aa84f', '#9cb058'] },
  winter: { plane: ['#c3d6dc', '#d6e4e6'], mini: ['#c3d6dc', '#d6e4e6'], blossom: ['#e3dbe2', '#d5dfe6'], bush: ['#a9c3bd', '#c2d5d2'], hedge: ['#8fb4a4', '#8fb4a4'], grass: ['#c6d3c4', '#d5dccb'], birch: ['#d3dfe2', '#e0e8e8'], fruit: ['#cddade', '#dbe5e6'], cypress: ['#7ba08f', '#8aab9b'], fir: ['#6f9c8b', '#7fa898'], palm: ['#a3bfae', '#b0c8b8'] } };
export const leafColor = (kind, season, k) => { const [a, b] = (LEAF[season] || LEAF.summer)[kind] || LEAF.summer.bush; return new T.Color(a).lerp(new T.Color(b), k); };
/* the season: chosen on the map or in Settings, otherwise the month decides */
export const seasonNow = (d = new Date()) => { const q = new URLSearchParams(location.search).get('season'); let own; try { own = JSON.parse(localStorage.getItem('nl.audio') || '{}').season; } catch {} return LEAF[q] ? q : LEAF[own] ? own : ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][d.getMonth()]; };

/* high detail: what each surface is made of. [scan, how often it repeats per step, light and dark, depth, snow may lie on it] */
const SKIN = { plaster: ['plaster', .45, .5, .7], brick: ['brick', .62, .62, 1.1], stone: ['stone', .8, .7, 1.1], clay: ['clay', .7, .6, .9], wood: ['wood', .9, .75, 1.], trim: ['wood', .7, .22, .45], snow: ['snow', .5, .3, .8], rock: ['rock', .32, .85, 1.5], turf: ['turf', .42, .7, 1.2], cloth: ['cloth', 1.1, .0, .5], paint: ['clay', .9, .35, .4] };
export const KINDS = ['paint', 'gloss', 'leaf', 'glow', 'water', 'cloth', 'clear', ...Object.keys(SKIN).filter(k => k !== 'paint' && k !== 'cloth')];
const scans = {}, scan = (f, rep) => { const k = f + rep; if (scans[k]) return scans[k]; const t = new T.TextureLoader().load(`./world/skin/${f}.webp`); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep * 64, rep * 64); t.anisotropy = 8; return scans[k] = t; };
/* one physical material per kind of surface, all with the same additions */
export function surface(kind, { flat = false, ground = false, hd = false } = {}) {
  const S = hd && SKIN[kind];
  const m = new T.MeshStandardMaterial({ vertexColors: true, flatShading: flat, roughness: { gloss: .3, water: .14, glow: 1, clear: .1 }[kind] || .86, metalness: 0, side: kind === 'leaf' ? T.DoubleSide : T.FrontSide }); m.forceSinglePass = true; if (kind === 'clear') { m.transparent = true; m.depthWrite = false; m.roughness = .1; }
  if (kind === 'leaf') m.color.set('#ffffff');
  if (S) { m.normalMap = scan(S[0] + '-n', S[1]); m.normalScale.setScalar(S[3]); m.roughnessMap = scan(S[0] + '-d', S[1]); m.roughness = 1; } if (hd) { m.envMapIntensity = { gloss: 1.6, water: 1.5 }[kind] || 1; if (kind === 'gloss') m.roughness = .22; }
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; varying vec3 vWn; varying float vRnd;').replace('#include <project_vertex>', `#include <project_vertex>
      vec4 wq = vec4(transformed, 1.); vec3 wn = objectNormal; vRnd = 0.;
      #ifdef USE_INSTANCING
        wq = instanceMatrix * wq; wn = mat3(instanceMatrix) * wn; vRnd = fract(instanceMatrix[3].x * 3.7 + instanceMatrix[3].z * 1.9);
      #endif
      vWp = (modelMatrix * wq).xyz; vWn = normalize(mat3(modelMatrix) * wn);`);
    if (kind === 'leaf') s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        { float hgt = max(0., position.y); float ph = instanceMatrix[3].x * .7 + instanceMatrix[3].z * .5; transformed.x += hgt * .018 * sin(uT * 1.1 + ph) + .012 * sin(uT * 3.3 + position.x * 5. + ph); transformed.z += hgt * .012 * cos(uT * .9 + ph); }
      #endif`).replace('#include <common>', '#include <common>\nuniform float uT;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform float uNight, uT, uSnow; uniform vec2 uFar; uniform vec4 uLamp[16]; varying vec3 vWp; varying vec3 vWn; varying float vRnd; float vShade, vSn = 0.; ${SKY}
      float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float hs(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }   // even far from the centre, where h21 falls into rows
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }`)
    .replace('#include <color_fragment>', `vShade = 1.;
      #if defined( USE_COLOR_ALPHA )
        diffuseColor.rgb *= vColor.rgb; vShade = vColor.a;
      #elif defined( USE_COLOR )
        diffuseColor.rgb *= vColor;
      #endif
      #ifdef FLAT_SHADED
        vec3 upN = normalize(cross(dFdx(vWp), dFdy(vWp)));
      #else
        vec3 upN = normalize(vWn);
      #endif
      ${kind === 'glow' || kind === 'water' || kind === 'cloth' || kind === 'clear' ? '' : `{ float worn = ${ground ? 'smoothstep(.02, -.10, vColor.g - vColor.r) * .62' : '0.'}; float n = vn(vWp.xz * 1.3) * .6 + vn(vWp.xz * 5.) * .4; float sn = uSnow * smoothstep(.42 + n * .22, .74 + n * .12, upN.y) * (1. - worn * (.55 + n * .6)); ${kind === 'gloss' ? 'sn *= smoothstep(.45, .7, vn(vWp.xz * .5)) * .75;' : ''} ${kind === 'leaf' ? 'sn = uSnow * smoothstep(-.1, .8, upN.y + n * .3) * .8;' : ''}
        ${S ? `diffuseColor.rgb *= mix(1., texture2D(roughnessMap, vRoughnessMapUv).r * 2., ${S[2].toFixed(2)});` : ''} vSn = sn;
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.40,.55,.82), vec3(.97,.98,1.), smoothstep(.1, .85, vShade)), sn); }`}
      diffuseColor.a = 1.;`)
    .replace('#include <normal_fragment_maps>', S ? `vec3 bare = normal;
      #include <normal_fragment_maps>
      { vec2 q = vWp.xz * 9.; float e = .35; vec3 g = vec3(vn(q + vec2(e, 0.)) - vn(q - vec2(e, 0.)), 0., vn(q + vec2(0., e)) - vn(q - vec2(0., e))); vec3 lump = normalize(bare - (viewMatrix * vec4(g, 0.)).xyz * .20); normal = normalize(mix(normal, lump, clamp(vSn * 1.15, 0., 1.))); }` : '#include <normal_fragment_maps>')
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      ${hd ? `{ vec2 c = floor(vWp.xz * 70.); vec3 vd = normalize(cameraPosition - vWp); float gl = hs(c + floor(vd.xz * 14.)); totalEmissiveRadiance += vec3(.9, .96, 1.) * step(.9965, gl) * vSn * smoothstep(.3, .8, vShade) * mix(1.4, .5, uNight); }` : ''}
      { vec3 w = vec3(0.); for (int i = 0; i < 16; i++) { vec3 q = uLamp[i].xyz - vWp; float d2 = dot(q, q); float nl = .35 + .65 * max(0., dot(upN, q * inversesqrt(d2 + .001))); w += uLamp[i].w * nl / (1. + d2 * .55) * smoothstep(36., 9., d2); } totalEmissiveRadiance += diffuseColor.rgb * vec3(1.,.50,.17) * w * uNight * 3.4 * (.4 + .6 * vShade); }
      ${kind === 'leaf' ? 'totalEmissiveRadiance += diffuseColor.rgb * vec3(.10,.12,.05) * (1. - uNight) * (1. - uSnow);' : ''}
      ${kind === 'glow' ? 'float tw = .82 + .18 * sin(uT * 2.1 + floor(vWp.x * 2.3) * 2.4); totalEmissiveRadiance += mix(vec3(.55,.40,.20), vec3(4.6,2.5,.85) * tw, uNight);' : ''}`)
        .replace('#include <dithering_fragment>', `${kind === 'clear' ? '{ vec3 cd = normalize(vWp - cameraPosition); float cf = pow(1. - abs(dot(cd, upN)), 2.2); gl_FragColor.rgb = mix(gl_FragColor.rgb, sky(reflect(cd, upN), uNight) + .25 * (1. - uNight), .5); gl_FragColor.a = .13 + .62 * cf; }' : ''}{ vec3 d = normalize(vWp - cameraPosition); ${kind === 'gloss' || kind === 'water' ? `{ float fr = pow(1. - max(0., dot(-d, upN)), 3.); float rp = ${kind === 'water' ? 'upN.y < .6 ? vn(vec2((vWp.x + vWp.z) * 3.4, vWp.y * .8 + uT * 2.6)) * .6 + vn(vec2((vWp.x - vWp.z) * 7., vWp.y * 1.5 + uT * 3.6)) * .4 : vn(vWp.xz * 1.6 + uT * .22) * .5 + vn(vWp.xz * 3.7 - uT * .3) * .5' : '.5'}; vec3 r = reflect(d, normalize(upN + vec3(rp - .5, 0., rp - .5) * ${kind === 'water' ? '.5' : '.06'})); gl_FragColor.rgb = mix(gl_FragColor.rgb, sky(r, uNight), (.05 + .42 * fr) * ${kind === 'water' ? '.8' : '.7'} * (1. - .4 * uNight)); ${kind === 'water' ? 'gl_FragColor.rgb += (upN.y < .6 ? smoothstep(.52, .8, rp) * vec3(.42) : smoothstep(.72, .95, rp) * vec3(.20)) * (1. - uNight * .7);' : ''} }` : ''}
      float df = length(vWp - cameraPosition), mist = smoothstep(-1.4, -9.5, vWp.y) * .82; mist = max(mist, smoothstep(uFar.x, uFar.y, df) * .78); gl_FragColor.rgb = mix(gl_FragColor.rgb, sky(vec3(d.x, d.y * .4, d.z), uNight), mist); }
      #include <dithering_fragment>`);
  }; m.customProgramCacheKey = () => kind + flat + ground + hd; return m;
}

/* windows: glass by day, warm rooms when the lesson is prepared. aPane numbers the panes, so they light one after another */
export function glassMaterial() {
  return new T.ShaderMaterial({ uniforms: { ...U, uOn: { value: 0 }, uB: { value: new T.Vector2(0, 1) } }, vertexColors: true,
    vertexShader: 'attribute float aPane; varying float vP, vY; varying vec3 vW, vC; uniform vec2 uB; void main(){ vP = aPane; vC = color.rgb; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vY = position.y; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uOn, uNight, uT; varying float vP, vY; varying vec3 vW, vC; ${SKY}
      void main(){ vec3 d = normalize(vW - cameraPosition); float g = fract(vY * .9 + vW.x * .25); vec3 glass = mix(vec3(.23,.36,.47), sky(normalize(vec3(-d.x, .3, d.z)), uNight), .38 + .14 * smoothstep(.45, .5, g) * (1. - smoothstep(.62, .67, g))) * mix(1., .55, uNight);
        float on = smoothstep(vP - .001, vP + .12, uOn * 1.121 - .001) * step(.001, uOn); float fl = 1. + .04 * sin(uT * 2.7 + vP * 40.) * sin(uT * 1.1 + vP * 17.); vec3 warm = mix(vec3(1.,.70,.33), vec3(1.,.86,.56), .5 + .5 * sin(vY * 3.)) * fl; warm = mix(mix(glass, warm, .86), warm, uNight);
        gl_FragColor = vec4(mix(glass, warm, on), 1.); float df = length(vW - cameraPosition); gl_FragColor.rgb = mix(gl_FragColor.rgb, sky(vec3(d.x, d.y * .4, d.z), uNight), smoothstep(90., 230., df) * .78); }` });
}
export function panes(geo) {   // which triangles belong to the same pane
  const p = geo.attributes.position, ix = geo.index, n = p.count, par = Array.from({ length: n }, (_, i) => i), f = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, at = new Map(), v = new T.Vector3();
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i); const k = v.x.toFixed(3) + v.y.toFixed(3) + v.z.toFixed(3); at.has(k) ? par[f(i)] = f(at.get(k)) : at.set(k, i); } if (ix) for (let i = 0; i < ix.count; i += 3) { const a = f(ix.getX(i)); par[f(ix.getX(i + 1))] = a; par[f(ix.getX(i + 2))] = f(a); }
  const box = new Map(); for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i); const r = f(i); (box.get(r) || box.set(r, new T.Box3()).get(r)).expandByPoint(v); } const roots = [...box.entries()].sort((a, b) => a[1].min.y - b[1].min.y || a[1].min.x - b[1].min.x), id = new Map(roots.map(([r], i) => [r, i / roots.length])), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = id.get(f(i)); geo.setAttribute('aPane', new T.BufferAttribute(a, 1)); return roots.map(([, b]) => b.getCenter(new T.Vector3())); }
