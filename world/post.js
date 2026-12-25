// High detail only: soft shade where things meet, a warm glow round lamps and windows, a light finish.
// The scene is drawn once into a sharp off-screen picture with its depth; everything here works on that picture.
import * as T from '../vendor/three.js';
const VS = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export function makePost(ren) {
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), sc = new T.Scene(), oc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; sc.add(quad);
  const main = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4, depthTexture: new T.DepthTexture(4, 4, T.UnsignedIntType) }); main.isXRRenderTarget = true; main.texture.colorSpace = T.SRGBColorSpace;   // the flag asks three.js for the same colours as on the screen
  const half = () => new T.WebGLRenderTarget(4, 4, { depthBuffer: false }), a1 = half(), a2 = half(), g1 = half(), g2 = half(), g3 = half(), g4 = half();
  const mk = (u, f) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])), vertexShader: VS, fragmentShader: 'varying vec2 v;\n' + f });
  const shade = mk({ tD: main.depthTexture, pi: new T.Matrix4(), p: new T.Matrix4(), px: new T.Vector2() }, `uniform sampler2D tD; uniform mat4 pi, p; uniform vec2 px;
    vec3 at(vec2 q){ vec4 w = pi * vec4(vec3(q, texture2D(tD, q).x) * 2. - 1., 1.); return w.xyz / w.w; }
    void main(){ float z = texture2D(tD, v).x; if (z > .9999) { gl_FragColor = vec4(1.); return; } vec3 P = at(v), r = at(v + vec2(px.x, 0.)) - P, l = P - at(v - vec2(px.x, 0.)), u = at(v + vec2(0., px.y)) - P, d = P - at(v - vec2(0., px.y));
      vec3 N = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d)); float ph = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, o = 0.;
      for (int s = 0; s < 2; s++) { float R = s == 0 ? .28 : 1.15, k = 0.; vec2 e = vec2(p[0][0], p[1][1]) * R / -P.z * .5; for (int i = 0; i < 9; i++) { float f = (float(i) + .5) / 9., a = ph + f * 6.2832 * 3.; vec3 q = at(v + vec2(cos(a), sin(a)) * e * f) - P; float dd = dot(q, q); k += max(0., dot(q, N) - .012 - .0006 * -P.z) / (dd + .02 * R) * max(0., 1. - dd / (R * R * 2.2)); } o += k / 9. * (s == 0 ? .16 : .75); }
      gl_FragColor = vec4(clamp(1. - o, 0., 1.), 0., 0., 1.); }`);
  const smooth = mk({ t: null, tD: main.depthTexture, d: new T.Vector2(), nf: new T.Vector2() }, `uniform sampler2D t, tD; uniform vec2 d, nf; float ln(vec2 q){ float z = texture2D(tD, q).x; return nf.x * nf.y / (nf.y - z * (nf.y - nf.x)); }
    void main(){ float c = ln(v), s = 0., w = 0.; for (int i = -3; i <= 3; i++) { vec2 q = v + d * float(i); float k = exp(-float(i * i) * .16) * max(.0001, 1. - abs(ln(q) - c) * 2.5); s += texture2D(t, q).r * k; w += k; } gl_FragColor = vec4(s / w, 0., 0., 1.); }`);
  const warm = mk({ t: main.texture }, 'uniform sampler2D t; void main(){ vec3 c = min(texture2D(t, v).rgb, vec3(1.2)); gl_FragColor = vec4(c * smoothstep(.80, .98, c.r) * smoothstep(.22, .55, c.r - c.b), 1.); }');
  const blur = mk({ t: null, d: new T.Vector2() }, 'uniform sampler2D t; uniform vec2 d; void main(){ vec3 s = vec3(0.); float w = 0.; for (int i = -6; i <= 6; i++) { float k = exp(-float(i * i) * .07); s += texture2D(t, v + d * float(i)).rgb * k; w += k; } gl_FragColor = vec4(s / w, 1.); }');
  const last = mk({ t: main.texture, tA: null, tG: null, tH: null, night: 0 }, `uniform sampler2D t, tA, tG, tH; uniform float night; void main(){ vec3 c = texture2D(t, v).rgb; float a = texture2D(tA, v).r; c *= mix(mix(vec3(.30, .34, .52), vec3(.10, .12, .26), night), vec3(1.), a);
      c += (texture2D(tG, v).rgb * .55 + texture2D(tH, v).rgb * .75) * mix(.35, 1., night); c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1.07); c = mix(c, c * c * (3. - 2. * c), .16 * (1. - night)); gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255., 1.); }`);
  const run = (m, to) => { quad.material = m; ren.setRenderTarget(to); ren.render(sc, oc); }; let W = 0, H = 0;
  return { main, render(scene, cam, night) { const s = ren.getDrawingBufferSize(new T.Vector2()); if (s.x !== W || s.y !== H) { W = s.x; H = s.y; main.setSize(W, H); for (const [x, k] of [[a1, 2], [a2, 2], [g1, 4], [g2, 4], [g3, 10], [g4, 10]]) x.setSize(Math.max(2, W / k | 0), Math.max(2, H / k | 0)); }
      ren.setRenderTarget(main); ren.render(scene, cam); const was = ren.shadowMap.needsUpdate; let u = shade.uniforms; u.pi.value.copy(cam.projectionMatrixInverse); u.p.value.copy(cam.projectionMatrix); u.px.value.set(1.5 / W, 1.5 / H); run(shade, a1);
      u = smooth.uniforms; u.nf.value.set(cam.near, cam.far); u.t.value = a1.texture; u.d.value.set(2 / W, 0); run(smooth, a2); u.t.value = a2.texture; u.d.value.set(0, 2 / H); run(smooth, a1);
      run(warm, g1); u = blur.uniforms; for (const [i, o, dx, dy] of [[g1, g2, 4, 0], [g2, g1, 0, 4], [g1, g3, 10, 0], [g3, g4, 0, 10]]) { u.t.value = i.texture; u.d.value.set(dx / W, dy / H); run(blur, o); }
      u = last.uniforms; u.tA.value = a1.texture; u.tG.value = g1.texture; u.tH.value = g4.texture; u.night.value = night; run(last, null); ren.shadowMap.needsUpdate = was; },
    dispose() { [main, a1, a2, g1, g2, g3, g4].forEach(x => x.dispose()); main.depthTexture.dispose(); } };
}
