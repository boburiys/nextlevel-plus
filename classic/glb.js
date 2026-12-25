// Next Level · a tiny GLB reader for our own Blender-made models (see nextlevel-tools/blender).
// Reads mesh nodes (POSITION, NORMAL, TEXCOORD_0, indices) and empty nodes; materials are ignored: the app
// paints the palette itself. Returns { meshes: { name: BufferGeometry }, points: { name: Vector3 } }.
import * as THREE from './vendor/three/three.module.min.js';

const cache = new Map();
const TYPES = { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array, 5121: Uint8Array };
const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

export function loadGLB(url) {
  if (!cache.has(url)) cache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); }).then(parse));
  return cache.get(url);
}

function parse(buf) {
  const dv = new DataView(buf);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('not a GLB');
  let off = 12, json = null, bin = null;
  while (off < buf.byteLength) {
    const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true), start = off + 8;
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, start, len)));
    else if (type === 0x004e4942) bin = buf.slice(start, start + len);
    off = start + len;
  }
  const acc = i => { const a = json.accessors[i], v = json.bufferViews[a.bufferView], T = TYPES[a.componentType], n = SIZE[a.type];
    if (v.byteStride && v.byteStride !== n * T.BYTES_PER_ELEMENT) throw new Error('strided accessor');
    return new THREE.BufferAttribute(new T(bin, (v.byteOffset || 0) + (a.byteOffset || 0), a.count * n), n); };
  const meshes = {}, points = {};
  (json.nodes || []).forEach(nd => {
    const m = new THREE.Matrix4();
    if (nd.matrix) m.fromArray(nd.matrix);
    else m.compose(new THREE.Vector3(...(nd.translation || [0, 0, 0])), new THREE.Quaternion(...(nd.rotation || [0, 0, 0, 1])), new THREE.Vector3(...(nd.scale || [1, 1, 1])));
    if (nd.mesh === undefined) { points[nd.name] = new THREE.Vector3().applyMatrix4(m); return; }
    const parts = json.meshes[nd.mesh].primitives.map(p => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', acc(p.attributes.POSITION).clone());
      if (p.attributes.NORMAL !== undefined) g.setAttribute('normal', acc(p.attributes.NORMAL).clone());
      if (p.attributes.TEXCOORD_0 !== undefined) g.setAttribute('uv', acc(p.attributes.TEXCOORD_0).clone());
      if (p.indices !== undefined) g.setIndex(acc(p.indices).clone());
      return g; });
    const g = parts[0]; g.applyMatrix4(m); meshes[nd.name] = g;
  });
  return { meshes, points };
}
