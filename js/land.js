// The land of Raptor Ridge: four areas in a row going north, each with its own ground, plants and rocks,
// a wall with a gate at its far end, a camp near its start and a ring of stones around its boss.
import * as THREE from '../lib/three.module.js';
import { AREAS } from './data.js';
import { quality, fit } from './quality.js';
import { rng, fbm, colored, merge, palmGeo, fernGeo, rockGeo, leafGeo, ringMesh, glowDisc, emojiSprite } from './world.js';

export const MAP = { minX: -62, maxX: 62, minZ: AREAS[AREAS.length - 1].z1, maxZ: 30 };
const smooth = THREE.MathUtils.smoothstep, clamp = THREE.MathUtils.clamp;
export const areaAt = z => { for (const a of AREAS) if (z > a.z1) return a.i; return AREAS.length - 1; };

// the sandy path winds from each camp to the boss, and runs straight through the camps and gates
export function pathX(z) {
  const a = AREAS[areaAt(z)], t = clamp((a.camp.z - 6 - z) / (a.camp.z - 6 - (a.arena.z + a.arena.r)), 0, 1);
  return (11 * Math.sin(z * .055 + a.i * 2) + 3 * Math.sin(z * .13 + 1)) * Math.min(1, Math.sin(t * Math.PI) * 1.6);
}
const inArena = (a, x, z, pad = 0) => Math.hypot(x - a.arena.x, z - a.arena.z) < a.arena.r + pad;
// how much of each surface lies at a spot: r = soft clearing around the camp and in patches, g = the area's special surface, b = path
function mix(a, x, z) {
  const camp = a.i ? 11 : 19, dc = Math.hypot(x - a.camp.x, z - a.camp.z), n = fbm(x * .06 + 10 + a.i * 7, z * .06 - 4), m = fbm(x * .045 - 7, z * .045 + 3 + a.i * 5);
  let r = Math.max(smooth(camp + 6 + n * 8 - dc, -4, 4), smooth(n, .62, .7) * .9);
  const da = Math.hypot(x - a.arena.x, z - a.arena.z); if (da < a.arena.r + 4) r *= smooth(da, a.arena.r - 2, a.arena.r + 4);
  let p = 0; if (!(da < a.arena.r - 2)) { const d = Math.abs(x - pathX(z)), w = 2.6 + fbm(x * .2, z * .2) * 1.6; p = smooth(w + 1.4 - d, 0, 1.4); if (a.i === 0) p *= smooth(-6 - z, 0, 5); }
  let g = smooth(m, a.id === 'swamp' ? .5 : .56, a.id === 'swamp' ? .56 : .66) * smooth(dc, camp + 8, camp + 18) * smooth(da, a.arena.r, a.arena.r + 6);
  if (a.id !== 'meadow') g *= 1 - smooth(5 - Math.abs(x - pathX(z)), 0, 2);
  return [r, g, p];
}
export const inWater = (x, z) => { const a = AREAS[areaAt(z)]; if (a.id !== 'swamp') return false; const m = mix(a, x, z); return m[1] > .5 && m[2] < .5; };

const SURF = {   // base, soft patches, special, path (names in ground/ground.json), colours shown until the pictures load
  meadow: { t: ['earth', 'grass', 'forest', 'path'], c: ['#c29a6b', '#6fb544', '#6b6a3c', '#e3cf9c'], rock: 'rock' },
  canyon: { t: ['canyon', 'path', 'redrock', 'path'], c: ['#e89a58', '#e8d29c', '#c4603a', '#e3cf9c'], rock: 'redrock' },
  swamp: { t: ['moss', 'grass', 'water', 'mud'], c: ['#4c8a3c', '#6fb544', '#4cb8b8', '#7a5a40'], rock: 'rock' },
  ember: { t: ['ash', 'earth', 'lavarock', 'mud'], c: ['#66626a', '#9a7a5a', '#4a3e40', '#6a5040'], rock: 'lavarock' },
};
const TL = new THREE.TextureLoader(), texCache = {};
const solid = c => { const k = new THREE.Color(c), t = new THREE.DataTexture(new Uint8Array([k.r * 255, k.g * 255, k.b * 255, 255]), 1, 1); t.needsUpdate = true; return t; };
function surface(name, use) {
  texCache[name] = texCache[name] || TL.loadAsync(`ground/${name}.webp`).then(t => { fit(t); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = quality.light ? 2 : 4; return t; });
  texCache[name].then(use, () => { });
}
export const landLight = { value: new THREE.Color(1.12, 1.1, 1.02) }, landTime = { value: 0 };

function buildGround(a) {
  const south = a.i === 0 ? 40 : 0, north = a.i === AREAS.length - 1 ? 40 : 0, W = MAP.maxX - MAP.minX + 80, ox = MAP.minX - 40, oz = a.z1 - north, D = a.z0 + south - oz;
  const sw = 200, sh = Math.round(sw * D / W), cv = document.createElement('canvas'); cv.width = sw; cv.height = sh; const ctx = cv.getContext('2d'), im = ctx.createImageData(sw, sh);
  for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) {
    const z = oz + (j + .5) / sh * D, m = mix(a, ox + (i + .5) / sw * W, clamp(z, a.z1 + .1, a.z0)), k = (j * sw + i) * 4;
    im.data[k] = m[0] * 255; im.data[k + 1] = m[1] * 255; im.data[k + 2] = m[2] * 255; im.data[k + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);
  const splat = new THREE.CanvasTexture(cv); splat.flipY = false; splat.minFilter = splat.magFilter = THREE.LinearFilter; splat.generateMipmaps = false;
  const S = SURF[a.id], uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uOrigin: { value: new THREE.Vector2(ox, oz) }, uSize: { value: new THREE.Vector2(W, D) }, uTile: { value: 1 / 9 }, uFlow: { value: a.id === 'swamp' ? 1 : 0 } }]);
  ['t0', 't1', 't2', 't3'].forEach((u, i) => { uniforms[u] = { value: solid(S.c[i]) }; }); uniforms.tSplat = { value: splat }; uniforms.uLight = landLight; uniforms.uTime = landTime;
  const mat = new THREE.ShaderMaterial({
    uniforms, fog: true, defines: quality.light ? { LIGHT: 1 } : {},
    vertexShader: `varying vec2 vW;
#include <fog_pars_vertex>
void main(){ vW = position.xz; vec4 mvPosition = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `precision highp float; varying vec2 vW; uniform sampler2D t0,t1,t2,t3,tSplat; uniform vec2 uOrigin,uSize; uniform vec3 uLight; uniform float uTile,uFlow,uTime;
#include <fog_pars_fragment>
      void main(){
        vec2 uv = vW * uTile; vec3 s = texture2D(tSplat,(vW-uOrigin)/uSize).rgb;
        vec2 fl = uFlow * vec2(sin(uTime*.5 + vW.y*.35), cos(uTime*.4 + vW.x*.3)) * .02;      // swamp water sways
        vec3 e = texture2D(t0,uv*1.13).rgb, g = texture2D(t1,uv).rgb, f = texture2D(t2,uv*.93 + fl).rgb, p = texture2D(t3,uv*1.31).rgb;
#ifdef LIGHT
        float big = 1.;
#else
        float big = texture2D(t0, uv*.083 + .37).g / max(.15, texture2D(t0, uv*.083 + .37, 9.).g);      // slow light and dark patches hide the repeat
#endif
        float rough = dot(e, vec3(.33)) - dot(g, vec3(.33));          // makes the borders ragged, following the paint
        float wg = smoothstep(.38,.62, s.r + rough*.25), wf = smoothstep(.4,.6, s.g + rough*.2*(1.-uFlow)), wp = smoothstep(.42,.58, s.b - rough*.15);
        float bank = uFlow * smoothstep(.25,.42, s.g) * (1. - smoothstep(.42,.6, s.g));                  // a darker wet edge round the water
        vec3 c = mix(e, g, wg); c = mix(c, f, wf*(1.0-.35*wg*(1.-uFlow))); c *= 1. - bank*.35; c = mix(c, p, wp);
        c *= uLight * (.75 + .25*clamp(big, .5, 1.5));
        gl_FragColor = vec4(c,1.0);
#include <colorspace_fragment>
#include <fog_fragment>
      }`,
  });
  S.t.forEach((n, i) => surface(n, t => { uniforms['t' + i].value = t; }));
  const geo = new THREE.PlaneGeometry(W, D, 1, 1); geo.rotateX(-Math.PI / 2); geo.translate(ox + W / 2, 0, oz + D / 2);
  const m = new THREE.Mesh(geo, mat); m.matrixAutoUpdate = false; m.frustumCulled = false; return m;
}

// ---------- plants made in code ----------
function cactusGeo() {
  const c = '#5fa04a', d = '#4c8a3e', parts = [], add = (g, col) => parts.push(colored(g, col));
  const tube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 8, r, 8, false), ball = (x, y, z, r) => { const g = new THREE.SphereGeometry(r, 8, 6); g.translate(x, y, z); return g; };
  add(tube([[0, 0, 0], [0, 1.6, 0], [0, 3.4, 0]], .5), c); add(ball(0, 3.4, 0, .5), c);
  add(tube([[.3, 1.5, 0], [1.05, 1.6, 0], [1.2, 2.7, 0]], .3), d); add(ball(1.2, 2.7, 0, .3), d); add(tube([[-.3, 1.0, 0], [-.95, 1.15, 0], [-1.05, 2.0, 0]], .27), d); add(ball(-1.05, 2, 0, .27), d);
  add(ball(0, 3.95, 0, .2), '#ff7ab8'); add(ball(1.2, 3.02, 0, .14), '#ff7ab8'); return merge(parts);
}
function mushroomGeo(cap) {
  const parts = [colored(new THREE.CylinderGeometry(.28, .42, 1.6, 8), '#efe6d2')]; parts[0].translate(0, .8, 0);
  const top = new THREE.SphereGeometry(1.25, 12, 6, 0, 7, 0, Math.PI / 2); top.scale(1, .75, 1); top.translate(0, 1.45, 0); parts.push(colored(top, cap));
  const under = new THREE.CircleGeometry(1.2, 12); under.rotateX(Math.PI / 2); under.translate(0, 1.47, 0); parts.push(colored(under, '#d9c8a8'));
  for (let i = 0; i < 7; i++) { const a = i * 2.4, t = .35 + (i % 3) * .28, s = new THREE.SphereGeometry(.17 + (i % 2) * .06, 6, 4); s.translate(Math.cos(a) * 1.22 * Math.sin(t), 1.45 + .93 * Math.cos(t), Math.sin(a) * 1.22 * Math.sin(t)); parts.push(colored(s, '#fff6e6')); }
  return merge(parts);
}
function deadTreeGeo() {
  const parts = [], limb = (x, y, z, rx, rz, l, r) => { const g = new THREE.CylinderGeometry(r * .35, r, l, 5); g.translate(0, l / 2, 0); g.rotateX(rx); g.rotateZ(rz); g.translate(x, y, z); parts.push(colored(g, '#4a3c3c')); };
  limb(0, 0, 0, .05, .06, 4.2, .42); limb(-.12, 1.9, 0, .2, .9, 2.0, .2); limb(-.15, 2.6, .1, -.5, -.8, 1.8, .17); limb(-.2, 3.2, .1, .8, .3, 1.5, .13); limb(-.1, 1.4, 0, -.9, .2, 1.4, .15); return merge(parts);
}
function crystalGeo() { const parts = []; for (let i = 0; i < 5; i++) { const h = 1 + (i * 37 % 10) / 7, g = new THREE.ConeGeometry(.3, h, 5); g.translate(0, h / 2, 0); g.rotateZ(i ? .55 : 0); g.rotateY(i * 1.57); parts.push(colored(g, i % 2 ? '#ff8a2a' : '#ffc04a')); } return merge(parts); }
function reedGeo() { const parts = []; for (let i = 0; i < 7; i++) { const g = new THREE.ConeGeometry(.06, 1.5 + (i % 3) * .4, 4); g.translate(0, .8, 0); g.rotateZ((i % 3 - 1) * .16); g.translate(Math.cos(i * 2.2) * .4, 0, Math.sin(i * 2.2) * .4); parts.push(colored(g, i % 2 ? '#86b04a' : '#a8c860')); if (i % 3 === 0) { const k = new THREE.CylinderGeometry(.1, .1, .45, 6); k.translate(Math.cos(i * 2.2) * .4, 1.75, Math.sin(i * 2.2) * .4); parts.push(colored(k, '#7a4e2a')); } } return merge(parts); }
function lilyGeo() { const g = new THREE.CircleGeometry(.7, 12, .3, 5.7); g.rotateX(-Math.PI / 2); const f = new THREE.SphereGeometry(.17, 6, 4); f.translate(.15, .1, .1); return merge([colored(g, '#5fb04a'), colored(f, '#ffb4dc')]); }

const vc = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), glowVc = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#ff6a10', emissiveIntensity: .55 });
const leafMats = {}, rockMats = {};
function leafMat(tint) { if (!leafMats[tint]) { const m = leafMats[tint] = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, color: '#55b84a' }); TL.load('ground/leaf.webp', t => { fit(t).colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; m.map = t; m.color.set(tint); m.needsUpdate = true; }); } return leafMats[tint]; }
function rockMat(name) { if (!rockMats[name]) { const m = rockMats[name] = new THREE.MeshLambertMaterial({ vertexColors: true, color: { rock: '#9b9a95', redrock: '#b8603c', lavarock: '#4a4044' }[name] }); surface(name, t => { m.map = t; m.color.set('#ffffff'); if (name === 'lavarock') { m.emissiveMap = t; m.emissive.set('#ff7a20'); m.emissiveIntensity = .35; } m.needsUpdate = true; }); } return rockMats[name]; }

// Many copies of one thing. Keeps every copy's place, and hands the graphics chip only the ones on screen.
class Scatter {
  constructor(meshes, spots, reach) {
    const n = spots.length, m = meshes[0].instanceMatrix; this.meshes = meshes; this.spots = spots; this.buffer = m; m.setUsage(THREE.DynamicDrawUsage); this.all = m.array.slice(); this.slot = new Int16Array(n).fill(-1);
    this.r = Float32Array.from(spots, (s, i) => { const a = this.all, o = i * 16; return reach * Math.max(Math.hypot(a[o], a[o + 1], a[o + 2]), Math.hypot(a[o + 4], a[o + 5], a[o + 6])) + 2; });   // 2 = how far the camera moves between looks
  }
  get(i, into) { into.fromArray(this.all, i * 16); }
  put(i, m) { m.toArray(this.all, i * 16); if (this.slot[i] >= 0) { m.toArray(this.buffer.array, this.slot[i] * 16); this.buffer.needsUpdate = true; } }
  show(inView) {
    let n = 0; for (let i = 0; i < this.spots.length; i++) {
      if (!inView(this.spots[i].x, this.spots[i].z, this.r[i])) { this.slot[i] = -1; continue; }
      this.buffer.array.set(this.all.subarray(i * 16, i * 16 + 16), n * 16); this.slot[i] = n++;
    }
    for (const m of this.meshes) { m.count = n; m.visible = n > 0; } this.buffer.needsUpdate = true;
  }
}

export const GAP = 6;     // half the width of a gate opening
// Builds one area. Returns { group, blockers, plants: [{mesh, spots}], gate, lava: [spots] }
export function buildArea(a, scene) {
  const g = new THREE.Group(), r = rng(2026 + a.i * 71), blockers = [], plants = [], sets = [], S = SURF[a.id], rock = rockMat(S.rock); scene.add(g); g.add(buildGround(a));
  const clearings = [{ ...a.camp, r: a.i ? 12 : 15 }, a.arena, ...a.eggs.map(e => ({ ...e, r: 2 })), ...a.boosts.map(b => ({ x: b[0], z: b[1], r: 2 })), { x: 0, z: a.z0 - 5, r: 8 }, { x: 0, z: a.z1 + 5, r: 8 }];
  const all = [], place = (count, pad, test, out = false) => {
    const list = []; let tries = 0, z0 = a.z0 + (a.i ? -7 : 14), z1 = a.z1 + (a.i < AREAS.length - 1 ? 7 : -14);
    while (list.length < count && tries++ < count * 40) {
      const x = MAP.minX - 12 + r() * (MAP.maxX - MAP.minX + 24), z = z1 + r() * (z0 - z1);
      if (!clearings.every(k => Math.hypot(x - k.x, z - k.z) > k.r + pad) || (test && !test(x, z))) continue;
      if (pad > .6 && Math.abs(x - pathX(z)) < 3 + pad) continue;                 // keep the path clear of big things
      if (pad > .6 && Math.hypot(x - a.arena.x, z - a.arena.z) < a.arena.r + 8 + pad) continue;      // room to walk round the boss's ring
      if (all.some(o => Math.hypot(o.x - x, o.z - z) < pad + o.pad + .8)) continue;
      const o = { x, z, pad }; list.push(o); all.push(o);
    }
    return list;
  };
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const inst = (geos, mats, spots, size, rad = 0, tall = 1, y = 0) => {
    geos = [].concat(geos); mats = [].concat(mats); if (!spots.length) return null; let first;
    geos.forEach((geo, k) => { const im = new THREE.InstancedMesh(geo, mats[k], spots.length); im.frustumCulled = false; if (k) im.instanceMatrix = first.instanceMatrix; else first = im; g.add(im); });
    spots.forEach((s, i) => { const k = size(); q.setFromAxisAngle(up, r() * 6.28); sc.set(k, k * tall * (.85 + r() * .3), k); m4.compose(new THREE.Vector3(s.x, y, s.z), q, sc); first.setMatrixAt(i, m4); if (rad) blockers.push({ x: s.x, z: s.z, r: rad * k }); });
    sets.push(first.set = new Scatter(g.children.slice(-geos.length), spots, Math.max(...geos.map(q => { q.computeBoundingSphere(); return q.boundingSphere.center.length() + q.boundingSphere.radius; }))));
    return first;
  };
  const range = (lo, hi) => () => lo + r() * (hi - lo), dry = (x, z) => mix(a, x, z)[1] < .3, wet = (x, z) => mix(a, x, z)[1] > .75;
  const soft = (geo, mat, spots, size) => { const mesh = inst(geo, mat, spots, size); if (mesh) plants.push({ set: mesh.set, spots, t: spots.map(() => 0), base: [] }); };
  let lava = [];
  if (a.id === 'meadow') {
    inst(palmGeo(), [vc, leafMat('#ffffff')], place(44, 1.2), range(.9, 1.4), .55); soft(fernGeo(), leafMat('#ffffff'), place(90, .3), range(.8, 1.6));
    inst(rockGeo(1), rock, place(26, 1.6), range(1.1, 2.8), 1); inst(rockGeo(2), rock, place(26, 1.2), range(.7, 1.8), 1);
  } else if (a.id === 'canyon') {
    inst(rockGeo(4), rock, place(16, 2.4), range(1.8, 3), .95, 2.6); inst(rockGeo(1), rock, place(24, 1.6), range(1.1, 2.8), 1); inst(rockGeo(2), rock, place(24, 1), range(.6, 1.5), 1);
    inst(cactusGeo(), vc, place(40, .9), range(.7, 1.35), .6); inst(palmGeo({ fronds: 8 }), [vc, leafMat('#fff2a8')], place(8, 1.2), range(.8, 1.1), .55); soft(fernGeo(), leafMat('#ffe07a'), place(70, .3), range(.55, 1.1));
  } else if (a.id === 'swamp') {
    inst(palmGeo({ fronds: 12, len: 3.9, droop: 4.2, wide: .5, thick: .5, tall: .95, bark: '#6a5a48' }), [vc, leafMat('#a8d8a0')], place(40, 1.5, dry), range(.95, 1.5), .7);
    inst(mushroomGeo('#d84a5a'), vc, place(20, 1.2, dry), range(.7, 1.6), .55); inst(mushroomGeo('#8a5ae0'), vc, place(16, 1, dry), range(.6, 1.3), .55);
    inst(rockGeo(1), rock, place(18, 1.5, dry), range(1, 2.3), 1); soft(fernGeo(), leafMat('#b8f0a8'), place(90, .3, dry), range(.8, 1.7)); soft(reedGeo(), vc, place(70, .3, (x, z) => { const k = mix(a, x, z)[1]; return k > .35 && k < .85; }), range(.8, 1.4)); inst(lilyGeo(), vc, place(70, .4, wet), range(.6, 1.3), 0, 1, .06);
  } else {
    lava = place(12, 3.6, (x, z) => Math.abs(x - pathX(z)) > 8 && Math.abs(x) < 56); 
    const lavaMat = new THREE.MeshBasicMaterial({ color: '#ff9a3a' }), disc = new THREE.CircleGeometry(1, 28); disc.rotateX(-Math.PI / 2); const luv = disc.attributes.uv; for (let i = 0; i < luv.count; i++) luv.setXY(i, luv.getX(i) * .8, luv.getY(i) * .8);
    surface('lava', t => { const k = t.clone(); k.needsUpdate = true; lavaMat.map = k; lavaMat.color.set('#ffffff'); lavaMat.needsUpdate = true; });
    const rim = []; for (const s of lava) { s.r = 2.4 + r() * 1.6; const d = new THREE.Mesh(disc, lavaMat); d.position.set(s.x, .07, s.z); d.scale.setScalar(s.r); g.add(d); const gl = glowDisc(s.r * 1.9, '#ff6a1a'); gl.position.set(s.x, .06, s.z); g.add(gl); blockers.push({ x: s.x, z: s.z, r: s.r }); for (let k = 0; k < 12; k++) { const an = k / 12 * 6.283 + r() * .2; rim.push({ x: s.x + Math.cos(an) * s.r, z: s.z + Math.sin(an) * s.r }); } }
    lava.mat = lavaMat; inst(rockGeo(6), rock, rim, range(.45, .8));
    inst(rockGeo(5), rock, place(14, 2.2), range(1.6, 2.6), .95, 2.4); inst(rockGeo(1), rock, place(26, 1.6), range(1.1, 2.8), 1); inst(rockGeo(2), rock, place(22, 1), range(.6, 1.5), 1);
    inst(deadTreeGeo(), vc, place(34, 1), range(.8, 1.5), .45); inst(crystalGeo(), glowVc, place(26, .8), range(.6, 1.4), .5); soft(fernGeo(), leafMat('#d88a5a'), place(40, .3), range(.5, 1));
  }
  // big rocks down both sides, and a wall across the far end with a gap for the gate
  const edge = [], wall = []; const top = a.i === AREAS.length - 1;
  for (let z = a.z1 - (top ? 4 : 0); z <= a.z0 + (a.i ? 0 : 4); z += 5.5) edge.push({ x: MAP.minX - 5 - r() * 3, z: z + r() * 2 }, { x: MAP.maxX + 5 + r() * 3, z: z + r() * 2 });
  if (a.i === 0) for (let x = MAP.minX - 4; x <= MAP.maxX + 4; x += 5.5) edge.push({ x: x + r() * 2, z: a.z0 + 5 + r() * 3 });
  for (let x = GAP + 3.6; x <= MAP.maxX + 6; x += 4.6) for (const s of top ? [1, -1] : [1, -1]) wall.push({ x: s * (x + r()), z: a.z1 - (top ? 5 : 0) + (r() - .5) * 1.6 });
  if (top) for (const x of [-4.5, 0, 4.5]) wall.push({ x, z: a.z1 - 5 });
  inst(rockGeo(3), rock, edge, range(3.2, 5.4)); inst(rockGeo(7), rock, wall, range(2.9, 3.9), 0, 1.35);
  // stones around the boss's ring, open at the front and at the back where the gate is
  const ring = []; for (let i = 0; i < 28; i++) { const an = i / 28 * 6.283, off = Math.abs(Math.sin(an)) > .93; if (off) continue; ring.push({ x: a.arena.x + Math.cos(an) * (a.arena.r + 1.5), z: a.arena.z + Math.sin(an) * (a.arena.r + 1.5) }); }
  inst(rockGeo(8), rock, ring, range(1.4, 2.3), .85);
  return { group: g, blockers, plants, sets, lava, gate: top ? null : makeGate(a, g) };
}

function makeGate(a, parent) {
  const g = new THREE.Group(), wood = new THREE.MeshLambertMaterial({ color: '#9a6a3a' }), dark = new THREE.MeshLambertMaterial({ color: '#6f4a28' }), gold = new THREE.MeshLambertMaterial({ color: '#ffcf3a', emissive: '#6a4a00' });
  const cyl = (r, h, m) => new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.1, h, 8), m);
  for (const s of [-1, 1]) { const p = cyl(.75, 8, dark); p.position.set(s * (GAP + .4), 4, 0); g.add(p); const b = new THREE.Mesh(new THREE.SphereGeometry(.95, 10, 8), gold); b.position.set(s * (GAP + .4), 8.4, 0); g.add(b); }
  const beam = cyl(.5, GAP * 2 + 2.4, dark); beam.rotation.z = Math.PI / 2; beam.position.y = 7.2; g.add(beam);
  const doors = [-1, 1].map(s => { const d = new THREE.Group(); for (let i = 0; i < 5; i++) { const l = cyl(.55, 5.6, i % 2 ? wood : dark); l.position.set(-s * (.6 + i * 1.18), 2.8, 0); g.add(d); d.add(l); } const bar = new THREE.Mesh(new THREE.BoxGeometry(5.8, .5, .4), gold); bar.position.set(-s * 3, 3.2, .6); d.add(bar); d.position.x = s * GAP; return d; });
  // a plank floor through the gateway, so the two kinds of ground don't meet in a hard line
  for (let i = 0; i < 7; i++) { const q = new THREE.Mesh(new THREE.BoxGeometry(GAP * 2, .12, 1.02), i % 2 ? wood : dark); q.position.set(0, .05 + (i % 2) * .02, (i - 3) * 1.06); g.add(q); }
  const lock = new THREE.Sprite(emojiSprite('🔒')); lock.scale.set(3, 3, 1); lock.position.set(0, 5, 1.4); g.add(lock);
  const glow = glowDisc(9, '#ffe27a'); glow.visible = false; g.add(glow);
  g.position.set(0, 0, a.z1); parent.add(g);
  return { t: 0, open: false, lock, glow, set(v) { this.t = v; doors[0].rotation.y = -v * 1.75; doors[1].rotation.y = v * 1.75; lock.visible = v < .1; glow.visible = v > .5; } };
}

// keeps a walker out of the walls. gates = how many gates are open. Mutates p.
export function pushWalls(p, r, gates) {
  p.x = clamp(p.x, MAP.minX, MAP.maxX); p.z = clamp(p.z, MAP.minZ, MAP.maxZ);
  for (const a of AREAS) {
    if (a.i === AREAS.length - 1) break; const d = p.z - a.z1; if (Math.abs(d) > 3.4 + r) continue;
    if (a.i < gates && Math.abs(p.x) < GAP + 1.5) { const m = Math.max(.5, GAP - .6 - r); p.x = clamp(p.x, -m, m); } else p.z = a.z1 + (d > 0 ? 1 : -1) * (3.4 + r);
  }
}

// a camp: a striped tent, a fire, a flag and a round mat where food is dropped off
export function makeCamp(a, scene) {
  const g = new THREE.Group(), L = c => new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide }), c1 = L(['#fff', '#e8574a', '#4a9ad8', '#8a5ae0'][a.i]), c2 = L('#fff3dc'), wood = L('#8a5e36');
  const tent = new THREE.Group(); for (let i = 0; i < 8; i++) { const w = new THREE.ConeGeometry(3, 4, 1, 1, true, i / 8 * 6.283, 6.283 / 8), m = new THREE.Mesh(w, i % 2 ? c1 : c2); m.position.y = 2; tent.add(m); }
  const door = new THREE.Mesh(new THREE.CircleGeometry(1.05, 3, Math.PI / 6 + Math.PI / 3), L('#4a3424')); door.scale.set(1, 1.5, 1); door.position.set(0, .85, 2.35); door.rotation.x = -.55; tent.add(door);
  tent.position.set(-7.5, 0, -1.5); tent.rotation.y = .5; g.add(tent);
  for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, 1.5, 6), wood); l.rotation.set(Math.PI / 2, 0, i * 1.25); l.rotation.order = 'YXZ'; l.rotation.y = i * 1.25; l.position.set(-3.6, .18, 3.6); g.add(l); }
  const fire = glowDisc(2.6, '#ff9a3a'); fire.position.set(-3.6, .06, 3.6); g.add(fire);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.09, .11, 6, 6), wood); pole.position.set(5.6, 3, -3.4); g.add(pole); const fl = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.2, 6, 1), c1); fl.position.set(6.65, 5.3, -3.4); g.add(fl);
  g.add(ringMesh(3.4)); g.position.set(a.camp.x, 0, a.camp.z); scene.add(g);
  return { group: g, flag: fl, fire: { x: a.camp.x - 3.6, z: a.camp.z + 3.6 }, blockers: [{ x: a.camp.x - 7.5, z: a.camp.z - 1.5, r: 2.7 }, { x: a.camp.x - 3.6, z: a.camp.z + 3.6, r: .7 }], egg: { x: a.camp.x + 7.5, z: a.camp.z + 2.5 } };
}
