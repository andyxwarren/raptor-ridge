// Shapes, sprites and dinosaur models for Raptor Ridge. The land itself is in land.js.
import * as THREE from '../lib/three.module.js';
import { GLTFLoader } from '../lib/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from '../lib/jsm/utils/SkeletonUtils.js';
import { quality, fit } from './quality.js';
import { mergeVertices } from '../lib/jsm/utils/BufferGeometryUtils.js';

// ---------- small helpers ----------
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function hash2(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash2(xi, zi), b = hash2(xi + 1, zi), c = hash2(xi, zi + 1), d = hash2(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, z) { return vnoise(x, z) * .6 + vnoise(x * 2.1, z * 2.1) * .3 + vnoise(x * 4.3, z * 4.3) * .1; }

// ---------- scenery ----------
export function colored(geo, color) {
  const c = new THREE.Color(color), n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo;
}
export function merge(list) {
  let n = 0, ni = 0; for (const g of list) { n += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3), U = new Float32Array(n * 2), I = new Uint32Array(ni); let o = 0, oi = 0;
  for (const g of list) {
    P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); C.set(g.attributes.color.array, o * 3); if (g.attributes.uv) U.set(g.attributes.uv.array, o * 2);
    const cnt = g.attributes.position.count;
    if (g.index) for (let i = 0; i < g.index.count; i++) I[oi++] = g.index.array[i] + o; else for (let i = 0; i < cnt; i++) I[oi++] = i + o;
    o += cnt;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(P, 3)); out.setAttribute('normal', new THREE.BufferAttribute(N, 3)); out.setAttribute('color', new THREE.BufferAttribute(C, 3)); out.setAttribute('uv', new THREE.BufferAttribute(U, 2)); out.setIndex(new THREE.BufferAttribute(I, 1));
  return out;
}
export function leafGeo(len, wid, droop, color) {
  // a curved palm frond made of a strip that arches up then droops
  const seg = 6, pos = [], idx = [], uv = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, w = wid * Math.sin(Math.PI * Math.min(1, t * 1.15 + .08)) * (1 - t * .25);
    const x = t * len, y = Math.sin(t * Math.PI * .75) * len * .28 - t * t * droop;
    pos.push(x, y + w * .25, -w, x, y, 0, x, y + w * .25, w); uv.push(.04 + t * .92, .06, .04 + t * .92, .5, .04 + t * .92, .94);
    if (i < seg) { const a = i * 3, b = a + 3; idx.push(a, b, a + 1, a + 1, b, b + 1, a + 1, b + 1, a + 2, a + 2, b + 1, b + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return colored(g, color);
}
export function palmGeo({ fronds = 9, len = 3.4, droop = 2.6, wide = .55, thick = .28, tall = 1, bark = '#9a7a52', a = '#ffffff', b = '#d9ecd0' } = {}) {
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(.35, 2.2 * tall, 0), new THREE.Vector3(1.0, 4.4 * tall, .1), new THREE.Vector3(1.2, 6.2 * tall, .1)]);
  const trunk = [colored(new THREE.TubeGeometry(curve, 8, thick, 6, false), bark)], parts = [];
  const top = curve.getPoint(1);
  for (let i = 0; i < fronds; i++) {
    const g = leafGeo(len + (i % 3) * .5, wide, droop + (i % 2) * .8, i % 2 ? b : a);
    g.rotateZ(.25 + (i % 3) * .12); g.rotateY(i / fronds * Math.PI * 2 + .3); g.translate(top.x, top.y, top.z); parts.push(g);
  }
  const nut = colored(new THREE.SphereGeometry(.45, 6, 5), '#6f5a36'); nut.translate(top.x, top.y - .1, top.z); trunk.push(nut);
  return [merge(trunk), merge(parts)];
}
export function fernGeo(a = '#ffffff', b = '#d2e8ca') {
  const parts = [];
  for (let i = 0; i < 7; i++) { const g = leafGeo(1.5 + (i % 3) * .25, .32, .9, i % 2 ? b : a); g.rotateZ(.5); g.rotateY(i / 7 * Math.PI * 2); parts.push(g); }
  return merge(parts);
}
export function rockGeo(seed) {
  const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, r = rng(seed);
  const jit = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(3)).join();
    if (!jit.has(k)) jit.set(k, .78 + r() * .44);
    const s = jit.get(k); p.setXYZ(i, p.getX(i) * s, Math.max(-.3, p.getY(i) * s * .8), p.getZ(i) * s);
  }
  g.computeVertexNormals();
  const n = p.count, a = new Float32Array(n * 3), base = new THREE.Color('#ffffff'), dark = new THREE.Color('#a9a6a2'), c = new THREE.Color();
  for (let i = 0; i < n; i++) { c.copy(dark).lerp(base, THREE.MathUtils.clamp(p.getY(i) * .7 + .5, 0, 1)); a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  const nn = g.attributes.normal, uv = new Float32Array(n * 2);   // each flat face takes the painting from the side it faces most
  for (let i = 0; i < n; i++) { const ax = Math.abs(nn.getX(i)), ay = Math.abs(nn.getY(i)), az = Math.abs(nn.getZ(i)), k = .42; if (ay >= ax && ay >= az) { uv[i * 2] = p.getX(i) * k; uv[i * 2 + 1] = p.getZ(i) * k; } else if (ax >= az) { uv[i * 2] = p.getZ(i) * k; uv[i * 2 + 1] = p.getY(i) * k; } else { uv[i * 2] = p.getX(i) * k; uv[i * 2 + 1] = p.getY(i) * k; } }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

// ---------- flat helpers drawn on the ground ----------
export function ringMesh(radius, color = '#ffffff', dashed = true) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.strokeStyle = color; g.lineWidth = 9; g.lineCap = 'round'; if (dashed) g.setLineDash([20, 17]);
  g.beginPath(); g.arc(128, 128, 116, 0, 7); g.stroke();
  g.fillStyle = color; g.globalAlpha = .13; g.beginPath(); g.arc(128, 128, 116, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2.2, radius * 2.2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = .04; m.renderOrder = 1; return m;
}
let shadowTex;
export function blobShadow(r) {
  if (!shadowTex) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 4, 32, 32, 30); gr.addColorStop(0, 'rgba(0,0,0,.42)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); shadowTex = new THREE.CanvasTexture(c);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = .03; m.scale.set(r * 2, r * 2, 1); m.renderOrder = 1; return m;
}
export function dotSprite(color) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.beginPath(); g.arc(32, 32, 26, 0, 7); g.fill(); g.fillStyle = color; g.beginPath(); g.arc(32, 32, 20, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true });
}
export function picSprite(file) {
  const m = new THREE.SpriteMaterial({ transparent: true, alphaTest: .05 });
  new THREE.TextureLoader().load(file, t => { t.colorSpace = THREE.SRGBColorSpace; m.map = t; m.needsUpdate = true; });
  return m;
}
export function emojiSprite(ch, size = 96) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  g.font = `${size * .78}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, size / 2, size / 2 + size * .04);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true });
}

// ---------- dinosaur models ----------
export const MODEL_FILES = ['Velociraptor', 'Parasaurolophus', 'Triceratops', 'Stegosaurus', 'Apatosaurus', 'TRex'];
const lib = {};
export async function loadModels(onProgress) {
  const loader = new GLTFLoader(); let done = 0;
  await Promise.all(MODEL_FILES.map(async name => {
    const g = await loader.loadAsync(`models/${name}.glb`);
    const meshes = [];
    g.scene.traverse(o => { if (o.isSkinnedMesh) meshes.push(o); });
    const box = new THREE.Box3();
    for (const m of meshes) {
      const geo = m.geometry; geo.deleteAttribute('normal');
      const merged = mergeVertices(geo, 1e-4); merged.computeVertexNormals(); m.geometry = merged;
      merged.computeBoundingBox(); box.union(merged.boundingBox);
      m.frustumCulled = false;
    }
    const anims = {}; for (const a of g.animations) anims[a.name.split('_').pop()] = a;
    lib[name] = { scene: g.scene, anims, length: box.max.z - box.min.z, height: box.max.y - box.min.y, mats: [...new Set(meshes.map(m => m.material.name))] };
    onProgress && onProgress(++done / MODEL_FILES.length);
  }));
  return lib;
}
// Painted skins: a side-view painting is wrapped onto the model from the side. Each is loaded the first time it is needed.
const skins = {}; let skinCfg, pending = {};
export function loadSkins(keys) {
  return Promise.all(keys.map(k => pending[k] = pending[k] || loadSkin(k)));
}
async function loadSkin(key) {
  try { skinCfg = skinCfg || fetch('skins/skins.json').then(r => r.json()); const cfg = await skinCfg, sk = cfg.skins[key]; if (!sk) return;
    const src = lib[sk.model], P = cfg.proj[sk.model]; if (!src || !P) return;
    const tex = await new THREE.TextureLoader().loadAsync(sk.file), v = new THREE.Vector3();
    fit(tex).colorSpace = THREE.SRGBColorSpace; tex.anisotropy = quality.light ? 1 : 4;
    if (!src.hasUv) {
      src.hasUv = true; src.scene.updateMatrixWorld(true);
      src.scene.traverse(m => {
        if (!m.isSkinnedMesh) return; m.skeleton.update();
        const n = m.geometry.attributes.position.count, uv = new Float32Array(n * 2);
        for (let i = 0; i < n; i++) {
          m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld);
          uv[i * 2] = (P.W / 2 - (v.z - P.cx) / P.sc) / P.W; uv[i * 2 + 1] = 1 - (P.H / 2 - (v.y - P.cy) / P.sc) / P.H;
        }
        m.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      });
    }
    skins[key] = { tex, model: sk.model, mats: new Map() };
  } catch (e) { pending[key] = null; }
}
export function hasSkin(key) { return !!skins[key]; }
// Makes a dinosaur's skin brighter and adds a rim of light around its edges, so it stands out from the ground.
// rim = how strong the edge light is; bright = how much brighter than the painting. Both can be changed later through material.userData.
function shine(m, rim, bright, rimColor = '#fff1c2') {
  m.userData.rim = { value: rim }; m.userData.bright = { value: bright }; m.userData.rimColor = { value: new THREE.Color(rimColor) };
  m.onBeforeCompile = sh => {
    sh.uniforms.uRim = m.userData.rim; sh.uniforms.uBright = m.userData.bright; sh.uniforms.uRimColor = m.userData.rimColor;
    sh.fragmentShader = 'uniform float uRim; uniform float uBright; uniform vec3 uRimColor;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      diffuseColor.rgb *= uBright;
      float rimF = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
      totalEmissiveRadiance += mix(diffuseColor.rgb * 2.2, uRimColor, .3) * (pow(rimF, 3.0) * uRim);     // mostly the skin's own colour, so dark dinosaurs stay dark`);
  };
  m.customProgramCacheKey = () => 'shine';
  return m;
}
function skinMat(key, tint = '#ffffff', glow = 0, own = false) {
  const sk = skins[key], id = tint + glow; let m = own ? null : sk.mats.get(id);
  if (!m) { m = new THREE.MeshLambertMaterial({ map: sk.tex, color: tint }); if (glow && quality.light && glow <= .4) m.color.multiplyScalar(1 + glow * .22); else if (glow) shine(m, glow, 1 + glow * .22); if (!own) sk.mats.set(id, m); }
  return m;
}
// a soft pool of coloured light on the ground under a dinosaur
let glowTex;
export function glowDisc(r, color) {
  if (!glowTex) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(.45, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); glowTex = new THREE.CanvasTexture(c);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTex, color, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.rotation.x = -Math.PI / 2; m.position.y = .05; m.scale.set(r * 2, r * 2, 1); m.renderOrder = 1; return m;
}
// Spikes, crests and fans fixed to a dinosaur's bones, so they move with it.
// Each part: { bone, at: how far along the bone, h: height, r: width, color, lean: tilt back, n: how many in a row, gap: space between them, flat: squash into a fin }
const partMats = new Map(), UP = new THREE.Vector3(0, 1, 0);
function addParts(body, parts) {
  body.updateMatrixWorld(true);
  const q = new THREE.Quaternion(), up = new THREE.Vector3(), made = [];
  for (const p of parts) {
    const bone = body.getObjectByName(p.bone); if (!bone) continue;
    bone.getWorldQuaternion(q); up.copy(UP).applyQuaternion(q.invert());      // which way is up, as the bone sees it
    let m = partMats.get(p.color); if (!m) { m = shine(new THREE.MeshLambertMaterial({ color: p.color, flatShading: true }), .5, 1.1); partMats.set(p.color, m); }
    const dir = up.clone().addScaledVector(UP, -(p.lean || 0)).normalize(), n = p.n || 1;   // the bone's own y runs along it, so this leans the spike backwards
    for (let i = 0; i < n; i++) {
      const k = 1 - Math.abs(i - (n - 1) / 2) / n * (p.taper || 0), cone = new THREE.Mesh(new THREE.ConeGeometry(p.r * k, p.h * k, 5), m);
      cone.quaternion.setFromUnitVectors(UP, dir);
      cone.position.set(0, (p.at || 0) + i * (p.gap || 0), 0).addScaledVector(up, p.lift || 0).addScaledVector(dir, p.h * k * .5);
      cone.renderOrder = 2; bone.add(cone); made.push(cone);
    }
  }
  return made;
}
// Hats, built from simple shapes about 1 unit wide, standing on y = 0.
const hatMats = {}, HM = (c, e = 0) => hatMats[c + e] = hatMats[c + e] || new THREE.MeshLambertMaterial({ color: c, emissive: e ? c : '#000000', emissiveIntensity: e, side: THREE.DoubleSide });
export function makeHat(kind) {
  const g = new THREE.Group(), add = (geo, m, x = 0, y = 0, z = 0, rx = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); o.renderOrder = 2; g.add(o); return o; };
  const cone = (r, h, n = 14) => new THREE.ConeGeometry(r, h, n), cyl = (a, b, h, n = 16, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open), ball = r => new THREE.SphereGeometry(r, 10, 8);
  if (kind === 'party') { add(cone(.45, 1.2), HM('#ff4f8b'), 0, .6); add(new THREE.TorusGeometry(.4, .06, 6, 16), HM('#ffe24a'), 0, .14, 0, Math.PI / 2); add(new THREE.TorusGeometry(.25, .05, 6, 16), HM('#5ac8ff'), 0, .55, 0, Math.PI / 2); add(ball(.17), HM('#ffffff'), 0, 1.25); }
  else if (kind === 'crown') { const m = HM('#ffcf3a', .25); add(cyl(.5, .45, .4, 16, true), m, 0, .2); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; add(cone(.14, .4, 4), m, Math.cos(a) * .48, .55, Math.sin(a) * .48); add(ball(.07), HM(i % 2 ? '#ff4a6a' : '#4ac8ff', .3), Math.cos(a) * .5, .22, Math.sin(a) * .5); } }
  else if (kind === 'cowboy') { const m = HM('#a8693a'); add(cyl(.95, .95, .07), m, 0, .06); add(cyl(.38, .5, .55), m, 0, .35); add(cyl(.51, .52, .12), HM('#d8483a'), 0, .16); }
  else if (kind === 'helmet') { const m = HM('#c2c8d2', .1); add(new THREE.SphereGeometry(.55, 14, 8, 0, 7, 0, Math.PI / 2), m, 0, 0); add(new THREE.TorusGeometry(.55, .07, 6, 18), HM('#ffcf3a', .2), 0, .05, 0, Math.PI / 2); for (const s of [-1, 1]) add(cone(.16, .75, 8), HM('#fff3dc'), s * .68, .5, 0, 0, -s * .5); }
  else if (kind === 'pirate') { const m = HM('#26242e'); add(cyl(.42, .5, .5), m, 0, .25); for (const s of [-1, 1]) { const b = add(new THREE.CircleGeometry(.85, 16, 0, Math.PI), m, 0, .04, s * .34, -s * .2); b.scale.y = .85; } add(ball(.17), HM('#ffffff'), 0, .42, .47); add(ball(.17), HM('#ffffff'), 0, .42, -.47); }
  else if (kind === 'flowers') { add(new THREE.TorusGeometry(.5, .08, 6, 18), HM('#4fa83c'), 0, .08, 0, Math.PI / 2); ['#ff7ab8', '#ffe24a', '#ffffff', '#b88aff', '#ff9a4a', '#7ad8ff', '#ff7ab8', '#ffe24a'].forEach((c, i) => { const a = i / 8 * 6.283, x = Math.cos(a) * .5, z = Math.sin(a) * .5; add(ball(.17), HM(c, .1), x, .18, z).scale.y = .6; add(ball(.07), HM('#ffb01a', .3), x, .29, z); }); }
  else if (kind === 'wizard') { const m = HM('#4a3ab8'); add(cyl(.85, .85, .06), m, 0, .05); add(cone(.5, 1.5), m, 0, .8); add(cyl(.5, .52, .14), HM('#ffcf3a', .2), 0, .15); for (let i = 0; i < 6; i++) { const a = i * 2.2, y = .4 + i * .13, r = .5 * (1 - (y - .05) / 1.5) + .03; add(new THREE.OctahedronGeometry(.08), HM('#fff6b0', .6), Math.cos(a) * r, y, Math.sin(a) * r); } }
  else if (kind === 'propeller') { ['#ff4a4a', '#ffd21f', '#4aa8ff', '#5ad15a'].forEach((c, i) => add(new THREE.SphereGeometry(.52, 8, 8, i * Math.PI / 2, Math.PI / 2, 0, Math.PI / 2), HM(c))); add(cyl(.04, .04, .3), HM('#5a5a66'), 0, .62); const sp = add(new THREE.BoxGeometry(1.3, .05, .2), HM('#ffd21f', .2), 0, .78); sp.name = 'spin'; }
  else if (kind === 'star') { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + Math.PI / 2, r = i % 2 ? .28 : .62; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const geo = new THREE.ExtrudeGeometry(sh, { depth: .16, bevelEnabled: false }); geo.translate(0, 0, -.08); add(geo, HM('#ffe24a', .6), 0, .85).name = 'spin'; add(cyl(.42, .45, .12), HM('#ffcf3a', .3), 0, .06); }
  return g;
}
// Finds the top of a model's head once, from the points that move with its head bone (in the resting pose).
function headTop(src) {
  if (src.head) return src.head; let bone; src.scene.updateMatrixWorld(true); src.scene.traverse(o => { if (o.name === 'Head') bone = bone || o; });
  const pts = [], v = new THREE.Vector3();
  src.scene.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const hi = m.skeleton.bones.findIndex(b => b.name === 'Head'), si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight; for (let i = 0; i < si.count; i++) { let w = 0; for (let k = 0; k < 4; k++) if (si.getComponent(i, k) === hi) w += sw.getComponent(i, k); if (w > .6) { m.getVertexPosition(i, v); pts.push(v.clone().applyMatrix4(m.matrixWorld)); } } });
  const zs = pts.map(p => p.z).sort((a, b) => a - b), xs = pts.map(p => Math.abs(p.x)).sort((a, b) => a - b), len = zs[zs.length - 1] - zs[0], zc = zs[0] + len * .42;
  const near = pts.filter(p => Math.abs(p.z - zc) < len * .16 && Math.abs(p.x) < xs[xs.length - 1] * .6), y = Math.max(...(near.length ? near : pts).map(p => p.y));
  return src.head = { p: new THREE.Vector3(0, y, zc), w: Math.max(xs[Math.floor(xs.length * .8)] * 2, len * .3) };
}
const xrayCache = new Map();
function xray(color) {
  let m = xrayCache.get(color);
  if (!m) { m = new THREE.MeshBasicMaterial({ color, depthFunc: THREE.GreaterDepth, depthWrite: false }); xrayCache.set(color, m); }
  return m;
}
// Makes one dinosaur. length is its size in world units. opts: skin, tint, glow, own (its own material), parts, xray, flat (colour if the skin is missing).
export function makeDino(model, length, opts = {}) {
  const src = lib[model], root = new THREE.Group(), body = cloneSkinned(src.scene);
  const s = length / src.length; body.scale.setScalar(s); root.add(body);
  const meshes = []; body.traverse(o => { if (o.isSkinnedMesh) meshes.push(o); });
  for (const m of meshes) {
    m.renderOrder = 2;
    m.material = opts.skin && skins[opts.skin] ? skinMat(opts.skin, opts.tint, opts.glow || 0, opts.own) : shine(new THREE.MeshLambertMaterial({ color: opts.flat || '#8a9a8a' }), .5, 1);
    if (opts.xray && (!quality.light || opts.own)) {      // seen through trees; only the leader in the lighter look
      const x = new THREE.SkinnedMesh(m.geometry, xray(opts.xray)); x.bind(m.skeleton, m.bindMatrix); x.frustumCulled = false; x.renderOrder = 1;
      m.parent.add(x);
    }
  }
  if (opts.parts) addParts(body, opts.parts);
  let hat = null; if (opts.hat) {
    const h = headTop(src), bone = body.getObjectByName('Head'); hat = makeHat(opts.hat); const k = h.w * (opts.hatSize || 1.15);
    root.updateMatrixWorld(true); hat.scale.setScalar(k * s); hat.position.copy(h.p).multiplyScalar(s); hat.position.y -= k * s * .1; root.add(hat); root.updateMatrixWorld(true); bone.attach(hat);
  }
  const mixer = new THREE.AnimationMixer(body), actions = {};
  for (const k in src.anims) actions[k] = mixer.clipAction(src.anims[k]);
  const out = { root, body, mixer, actions, cur: null, baseScale: s, height: src.height * s, length, meshes, spin: hat && hat.getObjectByName('spin') };
  playAnim(out, 'Idle', 0);
  mixer.update(Math.random() * 2);
  return out;
}
export function playAnim(d, name, fade = .16, once = false) {
  if (d.cur === name && !once) return;
  const next = d.actions[name]; if (!next) return;
  const prev = d.actions[d.cur];
  next.reset(); next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); next.clampWhenFinished = once;
  if (prev && prev !== next && fade > 0) { next.crossFadeFrom(prev, fade, false); } else if (prev && prev !== next) prev.stop();
  next.play(); d.cur = name;
}
export function modelInfo(name) { return lib[name]; }
