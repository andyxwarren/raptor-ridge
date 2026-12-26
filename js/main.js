// Raptor Ridge: the game itself. Tables are in data.js, the land in land.js, models in world.js, boss fights in bosses.js.
import * as THREE from '../lib/three.module.js';
import { makeSound } from './sound.js';
import { makeFx } from './fx.js';
import { AREAS, FORMS, PALS, NAMES, RIVALS, BOSSES, MISSIONS, UPG, DIFF, BOOSTS, BUILD, TRAIN, HATS, COLOURS } from './data.js';
import { rng, ringMesh, blobShadow, dotSprite, emojiSprite, glowDisc, picSprite, loadModels, loadSkins, makeDino, playAnim } from './world.js';
import { MAP, areaAt, buildArea, makeCamp, pushWalls, inWater } from './land.js';
import { makeSky } from './weather.js';
import { makeBosses } from './bosses.js';
import { quality, fit } from './quality.js';
import { save as store, PLAYERS, MAX, isTest as TEST } from './save.js';

const $ = id => document.getElementById(id), V2 = (x, z) => ({ x, z }), dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp, rand = rng(99);
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(2) + 'm' : n >= 1e4 ? (n / 1e3).toFixed(n >= 1e5 ? 0 : 1) + 'k' : String(Math.floor(n));
// Painted icons. pic() swaps the emoji we write in text for the painted picture of the same thing.
const PICS = { '🍖': 'food', '🔶': 'amber', '💎': 'crystals', '❤️': 'health', '💥': 'power', '🧺': 'cargo', '🦖': 'pack', '🌱': 'grow', '⚙️': 'settings', '🤖': 'bot', '🥚': 'egg1', '🦷': 'power', '🗺️': 'map', '📖': 'missions', '🏆': 'trophy', '⭐': 'star', '👑': 'crown', '🎉': 'hat', '🎨': 'paint', '⛺': 'camp', '🪺': 'nests', '💨': 'wings' };
const pic = str => { for (const k in PICS) str = str.split(k).join(`<img class="ui" src="ui/${PICS[k]}.webp" alt="">`); return str; };
const face = (key, cls = 'face') => `<img class="${cls}" src="ui/face/${key}.webp" alt="">`;

// ---------- the saved game ----------
const fresh = diff => ({ diff, food: 0, amber: 0, crystals: 0, upg: { bite: 0, health: 0, speed: 0, cargo: 0 }, form: 0, friends: ['zippy'], out: ['zippy'], mis: AREAS.map(() => ({ i: 0, p: 0, ready: false })), gates: 0, beaten: [], seen: [0], cargo: 0, hp: 100, farm: 10, build: { nests: 0, farm: 0, bot: 0, look: 0 }, train: {}, hats: [], colours: [], wear: {}, x: 0, z: 6, time: 20, won: false });
let S = fresh(1), who = null;      // who = { p: player, id: saved game }
// a saved game from storage or a file, with anything missing or odd put right
function tidy(j) {
  const s = fresh(clamp(j.diff | 0, 0, 2)), num = (v, d) => Number.isFinite(+v) ? +v : d;
  for (const k of ['food', 'amber', 'crystals', 'cargo', 'hp', 'farm', 'x', 'z', 'time']) s[k] = Math.max(['x', 'z'].includes(k) ? -1e4 : 0, num(j[k], s[k]));
  for (const k in s.upg) s.upg[k] = clamp(num(j.upg && j.upg[k], 0) | 0, 0, 60); for (const k in s.build) s.build[k] = clamp(num(j.build && j.build[k], 0) | 0, 0, BUILD[k].cost.length);
  const list = (v, ok) => [...new Set(Array.isArray(v) ? v : [])].filter(ok);
  s.friends = list(j.friends, k => PALS[k]); if (!s.friends.length) s.friends = ['zippy']; s.out = list(j.out, k => s.friends.includes(k)); s.gates = clamp(num(j.gates, 0) | 0, 0, AREAS.length - 1); s.beaten = list(j.beaten, k => BOSSES[k]); s.seen = list(j.seen, k => AREAS[k]);
  s.hats = list(j.hats, k => HATS[k]); s.colours = list(j.colours, k => COLOURS[k]); s.won = !!j.won;
  for (const k of s.friends) s.train[k] = clamp(num(j.train && j.train[k], 0) | 0, 0, TRAIN.length);
  for (const k of ['leader', ...s.friends]) { const w = (j.wear || {})[k] || {}; s.wear[k] = { hat: HATS[w.hat] ? w.hat : null, colour: COLOURS[w.colour] ? w.colour : 'none', name: NAMES.includes(w.name) ? w.name : null }; }
  s.mis = AREAS.map((a, i) => { const m = (j.mis || [])[i] || {}; return { i: clamp(num(m.i, 0) | 0, 0, MISSIONS[i].length), p: Math.max(0, num(m.p, 0)), ready: !!m.ready }; });
  while (FORMS[s.form + 1] && levelOf(s) >= FORMS[s.form + 1].at) s.form++; return s;
}
const levelOf = s => 1 + s.upg.bite + s.upg.health + s.upg.speed + s.upg.cargo;
function save() { if (who) store.write(who.p, who.id, S); }
const wearOf = k => S.wear[k] = S.wear[k] || { hat: null, colour: 'none', name: null };
const nameOf = k => wearOf(k).name || PALS[k].name;
const stat = {
  level: () => levelOf(S), base: () => 10 * Math.pow(1.22, S.upg.bite) * FORMS[S.form].atk,
  atk: () => Math.round(stat.base()), maxHp: () => Math.round(100 * Math.pow(1.2, S.upg.health) * FORMS[S.form].hp), speed: () => 7.4 + S.upg.speed * .38, cargoCap: () => Math.round(20 * Math.pow(1.29, S.upg.cargo)),
  palAtk: k => stat.base() * PALS[k].atk * (1 + (S.train[k] || 0) * .15), packAtk: () => S.out.reduce((a, k) => a + stat.palAtk(k), 0),
  power: () => Math.round(stat.base() * 4 + stat.maxHp() * .5 + stat.packAtk() * 3), cost: u => Math.round(u.base * Math.pow(u.grow, S.upg[u.id])),
  slots: () => 3 + S.build.nests, foodScale: () => [1, 4, 18, 70][S.gates],
};

// ---------- three.js ----------
// smooth edges take four times the memory, so they go only after a second crash
const canvas = $('view'); let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: quality.crashes < 2, powerPreference: 'high-performance', preserveDrawingBuffer: TEST }); }
catch (e) { Trouble.tell('This device can’t draw the game’s 3D pictures. On an iPad, look for an update in Settings, General, Software Update.', e.message); throw e; }
canvas.addEventListener('webglcontextlost', () => { if (playing) save(); setTimeout(() => { if (renderer.getContext().isContextLost()) Trouble.tell('The device ran short of memory. Your game is saved.', 'drawing stopped'); }, 4000); });
canvas.addEventListener('webglcontextrestored', () => Trouble.clear());
let pixelCap = Math.min(window.devicePixelRatio || 1, quality.light ? 1 : 2); try { pixelCap = Math.min(pixelCap, +localStorage.getItem('raptor-ridge-sharp') || 9); } catch (e) { }
const scene = new THREE.Scene(); scene.background = new THREE.Color('#9ad0ee'); scene.fog = new THREE.Fog('#9ad0ee', 62, 118);
const camera = new THREE.PerspectiveCamera(38, 1, 1, 170);
const sky = makeSky(scene), fx = makeFx(scene);
function resize() { const w = window.innerWidth, h = window.innerHeight; renderer.setPixelRatio(pixelCap); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
window.addEventListener('resize', resize); resize();
const sfx = makeSound(() => !store.db.sound || TEST);
window.addEventListener('pointerdown', () => sfx.wake(), { passive: true });   // iPads only allow sound after a touch
document.addEventListener('click', e => { if (e.target.closest('button')) sfx.tap(); });

const GOLD = ['#ffe24a', '#fff6b0', '#ffb62a'], RAINBOW = ['#ff5a7a', '#ffb62a', '#ffe24a', '#6fe36a', '#5ac8ff', '#b88aff'], WHITE = ['#ffffff', '#fff6b0'];
let shake = 0, cine = 0, paused = true, playing = false; const tmpV = new THREE.Vector3(), camPos = new THREE.Vector3();
const land = [], creatures = [], pieces = [], pals = [], eggs = [], pickups = [], hatching = [], trail = [], boosts = {}, resting = [], extras = [];
let leader, bot, farm, carriedEgg = null, carriedMesh, bossNow = null;
const HOME = { nest: V2(0, 0), farm: V2(11, -6), nests: [V2(-7, 8.5), V2(7, 9)] };
const drops = () => [HOME.nest, ...land.filter(l => l && l.a.i && l.camp).map(l => l.a.camp)];
const near = (list, p) => list.reduce((b, o) => !b || dist(o, p) < dist(b, p) ? o : b, null);

// ---------- things made in code ----------
const strawTex = new THREE.TextureLoader().load('ground/straw.webp', t => { fit(t).colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1); });
function makeNest(p, r = 2.6, ring = '#ffffff') {
  const g = new THREE.Group(), straw = new THREE.Mesh(new THREE.TorusGeometry(1, .4, 7, 16), new THREE.MeshLambertMaterial({ color: '#fff4dc', map: strawTex })); straw.rotation.x = Math.PI / 2; straw.position.y = .3; straw.scale.set(1, 1, .8);
  const inner = new THREE.Mesh(new THREE.CircleGeometry(1, 14), new THREE.MeshLambertMaterial({ color: '#a98a5c', map: strawTex })); inner.rotation.x = -Math.PI / 2; inner.position.y = .18; g.add(straw, inner);
  if (ring) g.add(ringMesh(r, ring)); g.position.set(p.x, 0, p.z); scene.add(g); return g;
}
const eggMats = {};
function makeEgg(kind = 1) { const m = new THREE.Sprite((eggMats[kind] = eggMats[kind] || picSprite(`ui/egg${kind}.webp`)).clone()); m.material.map = eggMats[kind].map; if (!m.material.map) { const w = setInterval(() => { if (eggMats[kind].map) { m.material.map = eggMats[kind].map; m.material.needsUpdate = true; clearInterval(w); } }, 100); } m.scale.set(1.9, 1.9, 1); m.position.y = 1; return m; }
function makeBeam(color = '#fff6b0') { const m = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.3, 14, 14, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .28, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.position.y = 7; return m; }
let hamMat;
function hamGeo() {
  if (hamGeo.g) return hamGeo.g; hamMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const col = (g, c) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g.toNonIndexed(); };
  const meat = col(new THREE.SphereGeometry(.34, 8, 6), '#ff7d96'), bone = col(new THREE.CylinderGeometry(.07, .07, .5, 6), '#fff8ea'), knob = col(new THREE.SphereGeometry(.12, 6, 5), '#fff8ea'); meat.scale(1.25, .8, 1); bone.rotateZ(Math.PI / 2); bone.translate(.52, 0, 0); knob.translate(.78, 0, 0);
  const parts = [meat, bone, knob]; let n = 0; parts.forEach(p => n += p.attributes.position.count); const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let o = 0;
  for (const p of parts) { P.set(p.attributes.position.array, o); N.set(p.attributes.normal.array, o); C.set(p.attributes.color.array, o); o += p.attributes.position.count * 3; }
  const g = hamGeo.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); return g;
}
function makeFarm(p) {
  const g = new THREE.Group(), wood = new THREE.MeshLambertMaterial({ color: '#9a6a3a' }), soil = new THREE.Mesh(new THREE.CircleGeometry(3, 20), new THREE.MeshLambertMaterial({ color: '#8a6238' })); soil.rotation.x = -Math.PI / 2; soil.position.y = .05; g.add(soil);
  for (let i = 0; i < 12; i++) { if (i === 3) continue; const a = i / 12 * 6.283, post = new THREE.Mesh(new THREE.CylinderGeometry(.14, .16, 1.3, 6), wood); post.position.set(Math.cos(a) * 3.2, .65, Math.sin(a) * 3.2); g.add(post); if (i === 2) continue; const a2 = (i + .5) / 12 * 6.283, rail = new THREE.Mesh(new THREE.BoxGeometry(1.75, .16, .1), wood); rail.position.set(Math.cos(a2) * 3.1, .8, Math.sin(a2) * 3.1); rail.rotation.y = -a2 + Math.PI / 2; g.add(rail); }
  hamGeo(); const pile = new THREE.InstancedMesh(hamGeo.g, hamMat, 26), h = new THREE.Object3D(); pile.frustumCulled = false; for (let i = 0; i < 26; i++) { const up = Math.floor(i / 11); h.position.set((rand() - .5) * (3.2 - up), .3 + up * .5, (rand() - .5) * (3.2 - up)); h.rotation.y = rand() * 6; h.scale.setScalar(1.2); h.updateMatrix(); pile.setMatrixAt(i, h.matrix); }
  g.add(pile, ringMesh(3.4, '#ffe0e0')); g.position.set(p.x, 0, p.z); scene.add(g); return { g, pile };
}
function makeBot(color = '#cfd6dc') {
  const g = new THREE.Group(), grey = new THREE.MeshLambertMaterial({ color }), dark = new THREE.MeshLambertMaterial({ color: '#39424a' }), add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  add(new THREE.SphereGeometry(.55, 12, 10), grey, 0, .75, 0).scale.set(1, .9, 1.15); add(new THREE.SphereGeometry(.2, 10, 8), new THREE.MeshBasicMaterial({ color: '#4fe0ff' }), 0, .85, .52); for (const s of [-1, 1]) add(new THREE.CylinderGeometry(.28, .28, .16, 10), dark, s * .5, .28, 0).rotation.z = Math.PI / 2;
  add(new THREE.CylinderGeometry(.03, .03, .5, 5), dark, 0, 1.45, 0); add(new THREE.SphereGeometry(.1, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffd24a' }), 0, 1.72, 0); const bk = add(new THREE.CylinderGeometry(.5, .36, .4, 10, 1, true), new THREE.MeshLambertMaterial({ color: '#c89a5a', side: THREE.DoubleSide }), 0, 1.1, -.45); g.add(blobShadow(.7)); scene.add(g);
  return { g, body: grey, x: 4, z: 3, load: 0, n: 0, bk };
}
// a robot guard for Ember Peak, shaped so the rival code can treat it like a dinosaur
function makeRobot(len) {
  const root = new THREE.Group(), body = new THREE.Group(), steel = new THREE.MeshLambertMaterial({ color: '#5f7488', emissive: '#1a2a38' }), dark = new THREE.MeshLambertMaterial({ color: '#2f3842' }), red = new THREE.MeshBasicMaterial({ color: '#ff5a3a' }), yel = new THREE.MeshLambertMaterial({ color: '#ffc62a' });
  const add = (geo, m, x, y, z, p = body) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.renderOrder = 2; p.add(o); return o; };
  add(new THREE.BoxGeometry(1.5, 1.4, 1), steel, 0, 1.9, 0); add(new THREE.BoxGeometry(1.52, .25, 1.02), yel, 0, 1.45, 0); const head = add(new THREE.SphereGeometry(.55, 12, 10), steel, 0, 3, 0); add(new THREE.BoxGeometry(.75, .2, .2), red, 0, 3.05, .45); add(new THREE.ConeGeometry(.08, .5, 6), yel, 0, 3.75, 0);
  const limbs = []; for (const s of [-1, 1]) { const arm = new THREE.Group(); arm.position.set(s * .95, 2.4, 0); add(new THREE.BoxGeometry(.32, 1.2, .32), dark, 0, -.5, 0, arm); add(new THREE.SphereGeometry(.28, 8, 6), yel, 0, -1.15, 0, arm); body.add(arm); const leg = new THREE.Group(); leg.position.set(s * .42, 1.2, 0); add(new THREE.BoxGeometry(.4, 1.1, .45), dark, 0, -.55, 0, leg); add(new THREE.BoxGeometry(.5, .22, .8), steel, 0, -1.08, .12, leg); body.add(leg); limbs.push([arm, -s], [leg, s]); }
  const s = len / 3.2; body.scale.setScalar(s); root.add(body); const d = { root, body, actions: {}, cur: 'Idle', baseScale: s, height: 3.9 * s, length: len, meshes: [], hit: 0, robot: true }; let t = Math.random() * 9;
  d.mixer = { timeScale: 1, update(dt) { t += dt * (d.cur === 'Idle' ? 1 : 7); const sw = d.cur === 'Idle' ? .06 : .6; for (const [l, k] of limbs) l.rotation.x = Math.sin(t) * sw * k; d.hit = Math.max(0, d.hit - dt * 3); limbs[0][0].rotation.x -= Math.sin(d.hit * 3.1) * 1.8; head.rotation.y = Math.sin(t * .3) * .5; } }; return d;
}
const anim = (d, name, fade, once) => { if (d.robot) { if (name === 'Attack') d.hit = 1; else d.cur = name; } else playAnim(d, name, fade, once); };
function makeTrophy(i) {      // a gold cup at home for each boss beaten
  const gold = new THREE.MeshLambertMaterial({ color: ['#ffcf3a', '#6ac8ff', '#a8e84a', '#ff8a3a'][i], emissive: ['#7a5200', '#1a4a6a', '#3a5a10', '#6a2400'][i] }), g = new THREE.Group(), add = (geo, y, x = 0) => { const m = new THREE.Mesh(geo, gold); m.position.set(x, y, 0); g.add(m); };
  add(new THREE.CylinderGeometry(.7, .8, .3, 10), .15); add(new THREE.CylinderGeometry(.16, .22, .7, 8), .65); add(new THREE.CylinderGeometry(.75, .3, .9, 12), 1.45); add(new THREE.TorusGeometry(.32, .08, 6, 10), 1.5, .78); add(new THREE.TorusGeometry(.32, .08, 6, 10), 1.5, -.78); g.add(glowDisc(2.2, '#ffd24a')); g.position.set(-4.5 + i * 3, 0, -8.5); scene.add(g); extras.push({ g, spin: true }); }

// ---------- dinosaurs ----------
const signMats = {}; for (const [k, c] of [['g', '#47d147'], ['y', '#ffd21f'], ['r', '#ff4a3a']]) signMats[k] = dotSprite(c); const starMat = emojiSprite('💫');
function makeRival(kind, k, x, z, area, isBoss) {
  const d = k.model === 'robot' ? makeRobot(k.len) : makeDino(k.model, k.len, { skin: kind, glow: isBoss ? .6 : .4 });
  const c = { kind, k, d, x, z, sx: x, sz: z, area, rot: rand() * 6.28, r: k.len * .28, state: 'idle', t: rand() * 3, hitT: 0, aggro: false, wander: null, alive: true, pulse: 0, boss: !!isBoss, speed: k.speed || 0 }; c.hp = c.maxHp = k.hp * DIFF[S.diff].hp;
  d.root.add(blobShadow(k.len * (k.model === 'robot' ? .45 : .34))); c.sign = new THREE.Sprite(signMats.g); c.sign.scale.set(.75, .75, 1); c.sign.position.y = d.height + .7; c.stars = new THREE.Sprite(starMat.clone()); const ss = 1.2 + k.len * .1; c.stars.scale.set(ss, ss, 1); c.stars.position.y = d.height + .9; c.stars.visible = false; d.root.add(c.sign, c.stars);
  d.root.position.set(x, 0, z); d.root.rotation.y = c.rot; d.root.visible = false; scene.add(d.root); creatures.push(c); return c;
}
const colourOpts = k => { const c = COLOURS[wearOf(k).colour] || COLOURS.none; return { tint: c[1], glow: c[2] }; };
const leaderSize = () => 1 + Math.min(16, stat.level() - FORMS[S.form].at) * .025;
function setLeader() {
  const old = leader.d, f = FORMS[S.form], c = colourOpts('leader'), d = makeDino('Velociraptor', f.len, { xray: '#dff3ff', skin: f.skin, tint: c.tint, glow: .75 + S.form * .2, own: true, parts: f.parts, hat: wearOf('leader').hat, hatSize: 1.35 });
  if (f.wide) d.body.scale.x *= f.wide; d.root.add(blobShadow(f.len * .3)); leader.halo = glowDisc(f.len * .62, c.glow && c.glow !== 'rainbow' ? c.glow : f.glow); d.root.add(leader.halo);
  if (old) { d.root.position.copy(old.root.position); d.root.rotation.y = old.root.rotation.y; d.root.scale.copy(old.root.scale); scene.remove(old.root); } scene.add(d.root); leader.d = d; leader.r = f.len * .2; leader.size = leader.size || leaderSize();
}
function palBody(key, len = 1) {
  const k = PALS[key], c = colourOpts(key), d = makeDino(k.model, k.len * len, { xray: k.x, skin: key, tint: c.tint, glow: .7, hat: wearOf(key).hat, hatSize: 1.3 }), halo = glowDisc(k.len * .6, c.glow && c.glow !== 'rainbow' ? c.glow : k.x); d.root.add(blobShadow(k.len * .3), halo); scene.add(d.root); d.halo = halo; return d;
}
function addPal(key, at) { const p = { key, k: PALS[key], d: palBody(key), x: at.x, z: at.z, rot: 0, hitT: rand(), hop: 0 }; p.d.root.position.set(p.x, 0, p.z); pals.push(p); return p; }
// make the walking pack and the friends resting at home match the saved choice
const REST = [V2(-13, 3), V2(13, 5), V2(-11, -7), V2(3, 14), V2(-3, 15), V2(16, -1)];
function syncPack() {
  S.out = S.out.slice(0, stat.slots());
  for (let i = pals.length - 1; i >= 0; i--) if (!S.out.includes(pals[i].key)) { scene.remove(pals[i].d.root); pals.splice(i, 1); }
  for (const k of S.out) if (!pals.some(p => p.key === k)) addPal(k, V2(leader.x + 1.5 + pals.length, leader.z + 2));
  for (const r of resting) scene.remove(r.d.root); resting.length = 0;
  S.friends.filter(k => !S.out.includes(k)).forEach((k, i) => { const s = REST[i % REST.length], d = palBody(k); d.root.position.set(s.x, 0, s.z); d.root.rotation.y = Math.atan2(-s.x, 4 - s.z); resting.push({ key: k, d, x: s.x, z: s.z }); });
}
function redress(key) { if (key === 'leader') return setLeader(); const p = pals.find(q => q.key === key); if (p) { scene.remove(p.d.root); p.d = palBody(key); p.d.root.position.set(p.x, 0, p.z); } else syncPack(); }

// ---------- building the world, one area at a time ----------
const bossLogic = makeBosses({ scene, fx, sfx, leader: () => leader, hurt: n => hurtLeader(n), shake: n => shake = Math.max(shake, n), pop: popText, diff: () => S.diff });
function needArea(i) {
  if (land[i]) return land[i].done; const a = AREAS[i], l = land[i] = { a, ready: false, blockers: [] }; Object.assign(l, buildArea(a, scene));
  if (l.gate && S.gates > i) { l.gate.open = true; l.gate.set(1); }
  if (i) { l.camp = makeCamp(a, scene); l.blockers.push(...l.camp.blockers); l.campNest = l.camp.egg; makeNest(l.camp.egg, 2.4, '#fff0b8'); }
  const skins = [...new Set(a.rivals.map(r => r[0])), a.boss].filter(k => k !== 'robot');
  if (TEST) { spawn(i); return l.done = Promise.resolve(); }
  return l.done = loadSkins(skins).then(() => spawn(i));
}
function spawn(i) {
  const l = land[i], a = l.a, mine = [];
  for (const [kind, n, t0, t1] of a.rivals) {
    const k = RIVALS[kind], pad = k.small ? 3.5 : 7 + k.len * .35; let made = 0, tries = 0;
    while (made < n && tries++ < 400) {
      const x = MAP.minX + 6 + rand() * (MAP.maxX - MAP.minX - 12), z = a.z0 + (t0 + rand() * (t1 - t0)) * (a.z1 - a.z0);
      if (z < a.z1 + 6 || Math.hypot(x - a.camp.x, z - a.camp.z) < (i ? 17 : 23) || Math.hypot(x - a.arena.x, z - a.arena.z) < a.arena.r + 5) continue;
      if (l.blockers.some(b => Math.hypot(b.x - x, b.z - z) < b.r + k.len * .4) || mine.some(c => Math.hypot(c.x - x, c.z - z) < pad)) continue; mine.push(makeRival(kind, k, x, z, i)); made++;
    }
  }
  const gold = mine.find(c => c.kind === a.gold); if (gold) { gold.gold = true; const m = new THREE.MeshLambertMaterial({ color: '#ffcf3a', emissive: '#6a4a00' }); gold.d.meshes.forEach(o => o.material = m); }
  const b = l.boss = makeRival(a.boss, BOSSES[a.boss], a.arena.x, a.arena.z - 3, i, true); Object.assign(b, { arena: a.arena, n: 0, pt: 2, rot: 0, met: false }); if (S.beaten.includes(a.boss)) { b.alive = false; b.state = 'gone'; b.sleep = true; }
  a.eggs.forEach(e => {
    if (S.friends.includes(e.pal)) return; const g = new THREE.Group(), m = makeEgg(e.kind); g.add(m, makeBeam(), ringMesh(1.6, '#fff6b0')); g.position.set(e.x, 0, e.z); scene.add(g); eggs.push({ g, e: m, kind: e.kind, x: e.x, z: e.z, pal: e.pal, area: i, taken: false }); });
  a.boosts.forEach(([x, z]) => addPickup(x, z)); l.ready = true;
}
const boostMats = {}; const boostMat = k => boostMats[k] = boostMats[k] || emojiSprite(BOOSTS[k].icon);
function addPickup(x, z, temp) { const k = Object.keys(BOOSTS)[Math.floor(Math.random() * 8)], sp = new THREE.Sprite(boostMat(k)); sp.scale.set(1.8, 1.8, 1); const ring = ringMesh(1.3, '#ffe24a'), gl = glowDisc(1.9, '#ffe24a'); ring.add(gl); gl.rotation.x = 0; gl.position.set(0, 0, .02); sp.position.set(x, 1.4, z); ring.position.set(x, .04, z); scene.add(sp, ring); pickups.push({ k, sp, ring, x, z, cool: 0, temp: temp ? 25 : 0 }); }
function openGate(i) { const l = land[i]; if (!l || !l.gate || l.gate.open) return; l.gate.open = true; l.gate.t = .001; sfx.gate(); fx.burst(0, 3, l.a.z1, { n: 60, colors: RAINBOW, speed: 8, up: 9, time: 1.6, size: 1.5, ring: 4 }); }

// ---------- living world: rustling plants, butterflies or fireflies ----------
const pM = new THREE.Matrix4(), pR = new THREE.Matrix4();
function updatePlants(dt) {
  const walkers = [leader, ...pals], leafCol = [['#7ecb4a', '#b8e06a'], ['#e0c060', '#c8a040'], ['#5ac85a', '#a8f08a'], ['#c87a4a', '#8a5a4a']][leader.area];
  for (const l of land) { if (!l || !l.group.visible) continue; for (const f of l.plants) for (let i = 0; i < f.spots.length; i++) {
    const s = f.spots[i];
    if (f.t[i] <= 0) { if (!leader.moving || Math.abs(s.x - leader.x) > 12 || Math.abs(s.z - leader.z) > 12 || !walkers.some(w => Math.abs(w.x - s.x) < 1.3 && Math.abs(w.z - s.z) < 1.3)) continue; f.t[i] = .7; if (!f.base[i]) { f.base[i] = new THREE.Matrix4(); f.set.get(i, f.base[i]); } if (performance.now() - (updatePlants.at || 0) > 350) { updatePlants.at = performance.now(); sfx.rustle(); } fx.burst(s.x, .8, s.z, { n: 3, colors: leafCol, speed: 2.5, up: 3, time: .6, size: .5, g: 7, puff: true }); }
    f.t[i] -= dt; const t = Math.max(0, f.t[i]); pR.makeRotationZ(Math.sin(t * 34) * .3 * t / .7); pM.multiplyMatrices(f.base[i], pR); f.set.put(i, pM); } }
}
const flies = [];
function makeButterflies() { ['#ffd24a', '#ff8ac8', '#8ad8ff', '#ffffff'].forEach(col => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = col; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(16 + s * 7, 12, 7, 9, s * .5, 0, 7); g.fill(); g.beginPath(); g.ellipse(16 + s * 5, 23, 5, 5, 0, 0, 7); g.fill(); } g.fillStyle = '#3a2a1a'; g.fillRect(15, 6, 2, 22); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }); for (let i = 0; i < 3; i++) { const sp = new THREE.Sprite(m); scene.add(sp); flies.push({ sp, cx: 1e6, cz: 0, a: Math.random() * 6.28, r: 1 + Math.random() * 2.5, v: .6 + Math.random() * .8, ph: Math.random() * 6.28 }); } }); }
function updateButterflies(dt, now) {
  const show = sky.night < .5 && leader.area !== 3;
  for (const [i, b] of flies.entries()) { b.sp.visible = show && !(quality.light && i % 3); if (!b.sp.visible) continue; if (Math.abs(b.cx - leader.x) > 26 || Math.abs(b.cz - leader.z) > 30) { const a = Math.random() * 6.28, d = 8 + Math.random() * 14; b.cx = leader.x + Math.cos(a) * d; b.cz = leader.z + Math.sin(a) * d; } b.a += dt * b.v; b.cx += Math.sin(now / 3000 + b.ph) * dt * .6; b.sp.position.set(b.cx + Math.cos(b.a) * b.r, 1.3 + Math.sin(now / 350 + b.ph) * .5, b.cz + Math.sin(b.a * 1.3) * b.r); b.sp.scale.set(.15 + .5 * Math.abs(Math.sin(now / 55 + b.ph)), .6, 1); }
}
const popAt = {}; function popText(x, z, text, color = '#fff') { const s = screenOf(x, 3, z); if (!s.on || TEST) return; const e = document.createElement('div'); e.className = 'pop'; e.textContent = text; e.style.cssText = `left:${clamp(s.x, 90, window.innerWidth - 90)}px;top:${s.y}px;color:${color}`; document.body.appendChild(e); setTimeout(() => e.remove(), 1100); }

// ---------- input: drag to steer, a second finger to sprint ----------
const stick = { on: false, id: null, sx: 0, sy: 0, x: 0, y: 0 }, keys = {}, run = { ids: new Set(), e: 1, on: false };
const letGo = () => { stick.on = false; stick.x = stick.y = 0; run.ids.clear(); };
canvas.addEventListener('pointerdown', e => { if (stick.on) { if (e.pointerId !== stick.id) run.ids.add(e.pointerId); return; } stick.on = true; stick.id = e.pointerId; stick.sx = e.clientX; stick.sy = e.clientY; stick.x = stick.y = 0; try { canvas.setPointerCapture(e.pointerId); } catch (err) { } });
canvas.addEventListener('pointermove', e => { if (!stick.on || e.pointerId !== stick.id) return; let dx = e.clientX - stick.sx, dy = e.clientY - stick.sy; const m = Math.hypot(dx, dy), R = 60; if (m > R) { stick.sx += dx * (1 - R / m); stick.sy += dy * (1 - R / m); dx *= R / m; dy *= R / m; } stick.x = dx / R; stick.y = dy / R; });
const endStick = e => { run.ids.delete(e.pointerId); if (e.pointerId === stick.id) letGo(); };
canvas.addEventListener('pointerup', endStick); canvas.addEventListener('pointercancel', endStick); window.addEventListener('blur', () => { letGo(); for (const k in keys) keys[k] = false; });
window.addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; if (e.key === 'Escape') closePanel(); }); window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
for (const ev of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(ev, e => e.preventDefault());
function moveInput() { let x = stick.x, y = stick.y; if (keys.a || keys.arrowleft) x -= 1; if (keys.d || keys.arrowright) x += 1; if (keys.w || keys.arrowup) y -= 1; if (keys.s || keys.arrowdown) y += 1; const m = Math.hypot(x, y); if (m < .15) return null; const k = Math.min(1, m) / m; return { x: x * k, z: y * k }; }

// ---------- helpers ----------
function toast(msg) { const t = $('toast'); t.innerHTML = pic(msg); t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2000); }
function turnTo(cur, want, dt, rate = 10) { let d = want - cur; d = Math.atan2(Math.sin(d), Math.cos(d)); return cur + d * Math.min(1, dt * rate); }
function pushOut(p, r) { for (const l of land) { if (!l || p.z > l.a.z0 + 8 || p.z < l.a.z1 - 8) continue; for (const b of l.blockers) { const dx = p.x - b.x, dz = p.z - b.z, m = b.r + r; if (dx > m || dx < -m || dz > m || dz < -m) continue; const d = Math.hypot(dx, dz); if (d < m && d > 1e-4) { p.x = b.x + dx / d * m; p.z = b.z + dz / d * m; } } } pushWalls(p, r, S.gates); }
const bumped = {}; function bump(id, v) { if (bumped[id] !== undefined && v > bumped[id]) { const e = $(id).parentNode; e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } bumped[id] = v; }
function flash() { if (TEST) return; const f = document.createElement('div'); f.className = 'flash'; document.body.appendChild(f); setTimeout(() => f.remove(), 700); }
function banner(big, small) { document.querySelectorAll('.banner').forEach(b => b.remove()); const b = document.createElement('div'); b.className = 'banner'; b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = big; b.lastChild.textContent = small; document.body.appendChild(b); setTimeout(() => b.remove(), 3200); }
function confetti(n = 26) { if (TEST) return; const box = document.createElement('div'); box.className = 'confetti'; for (let i = 0; i < n; i++) { const b = document.createElement('i'); b.style.cssText = `left:${Math.random() * 100}%;background:${RAINBOW[i % 6]};animation-delay:${Math.random() * .4}s;animation-duration:${1.1 + Math.random() * .8}s;transform:rotate(${Math.random() * 360}deg)`; box.appendChild(b); } document.body.appendChild(box); setTimeout(() => box.remove(), 2600); }

// ---------- missions ----------
// The area whose missions are showing: the one you are in, or the first with some left to do.
function misArea() { const a = leader ? leader.area : 0; if (a <= S.gates && S.mis[a].i < MISSIONS[a].length) return a; for (let i = 0; i <= S.gates; i++) if (S.mis[i].i < MISSIONS[i].length) return i; return -1; }
function curMission() { const a = misArea(); return a < 0 ? null : { a, m: MISSIONS[a][S.mis[a].i], s: S.mis[a] }; }
function setReady(c) { if (c.s.ready) return; c.s.ready = true; readyT = 0; sfx.drop(); sfx.twinkle(6, .2); drawMission(); }
let readyT = 0;
function checkMission() {      // things already done count straight away
  const c = curMission(); if (!c || c.s.ready) return; const m = c.m;
  if (m.kind === 'level') { c.s.p = Math.min(m.n, stat.level()); if (c.s.p >= m.n) setReady(c); }
  else if (m.kind === 'hatch' && S.friends.includes(m.what)) setReady(c); else if (BOSSES[m.what] && S.beaten.includes(m.what)) setReady(c);
  else if (m.kind === 'build' && Object.keys(BUILD).every(k => S.build[k] >= BUILD[k].cost.length)) setReady(c); else if (m.kind === 'train' && S.friends.every(k => (S.train[k] || 0) >= TRAIN.length)) setReady(c);
}
function missionEvent(kind, what, n = 1) { const c = curMission(); if (!c || c.s.ready || c.m.kind !== kind || (c.m.what && c.m.what !== what)) return; c.s.p = Math.min(c.m.n, c.s.p + n); if (c.s.p >= c.m.n) setReady(c); drawMission(); }
const starsOf = i => S.mis[i].i;
function drawMission() {
  const c = curMission(), el = $('mission'); drawMission.key = c ? c.a + ':' + c.s.i : ''; el.classList.toggle('hidden', !c);
  const a = c ? c.a : leader.area, total = MISSIONS[a].length; $('starTxt').textContent = `${AREAS[a].name} ${starsOf(a)}/${total}`; $('starFill').style.width = (100 * starsOf(a) / total) + '%'; if (!c) return;
  el.classList.toggle('done', c.s.ready); $('misIc').innerHTML = pic(c.s.ready ? '🎁' : c.m.icon); $('misTxt').textContent = c.s.ready ? 'Tap for your reward!' : c.m.text; $('misCnt').textContent = c.s.ready || c.m.n === 1 ? '' : `${fmt(c.s.p)}/${fmt(c.m.n)}`;
  $('growBtn').classList.toggle('want', !c.s.ready && (c.m.kind === 'grow' || c.m.kind === 'level')); $('homeBtn').classList.toggle('want', !c.s.ready && c.m.kind === 'build'); $('packBtn').classList.toggle('want', !c.s.ready && c.m.kind === 'train');
}
function claim() {
  const c = curMission(); if (!c || !c.s.ready) return; const got = []; let gift = null;
  for (const [k, v] of Object.entries(c.m.reward)) {
    if (k === 'hat') { if (!S.hats.includes(v)) { S.hats.push(v); gift = `${HATS[v][0]} New hat: ${HATS[v][1]}!`; } } else if (k === 'colour') { if (!S.colours.includes(v)) { S.colours.push(v); gift = (gift ? gift + ' ' : '') + `🎨 New colours: ${COLOURS[v][0]}!`; } }
    else { S[k] += v; got.push(`${v} ${({ food: '🍖', amber: '🔶', crystals: '💎' })[k]}`); }
  }
  c.s.i++; c.s.p = 0; c.s.ready = false; toast((gift ? gift + ' ' : '') + (got.length ? '+' + got.join(' +') : '')); if (gift) S.newGift = true;
  sfx.win(); confetti(); fx.burst(leader.x, 1.5, leader.z, { n: 30, colors: RAINBOW, speed: 6, up: 8, time: 1.2, size: 1.2 });
  if (c.s.i >= MISSIONS[c.a].length) setTimeout(() => { banner(`${AREAS[c.a].name}: all stars!`, c.a < 3 ? 'The path goes on north' : 'You are the Legend of the Ridge'); confetti(50); }, 900);
  drawMission(); drawHud(); save();
}
$('mission').addEventListener('click', () => { const c = curMission(); if (c && c.s.ready) claim(); });

// ---------- fighting ----------
function dropFood(c) {
  const total = Math.round(c.k.food * DIFF[S.diff].food * (boosts.double ? 2 : 1)), n = Math.min(c.k.pieces, 12), each = Math.max(1, Math.round(total / n));
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = c.r + .6 + Math.random() * 2.2, m = new THREE.Mesh(hamGeo(), hamMat), p = { x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r }; pushOut(p, .5); m.rotation.y = a; m.scale.setScalar(1 + Math.min(.6, c.k.len * .03)); m.userData.s = m.scale.x; scene.add(m); pieces.push({ m, x: c.x, z: c.z, tx: p.x, tz: p.z, t: 0, v: each, fly: null, age: 0 }); }
}
function defeat(c) {
  c.alive = false; c.state = 'dizzy'; c.t = 0; c.stars.visible = true; c.sign.visible = false; anim(c.d, 'Idle'); dropFood(c); sfx.dizzy(); missionEvent('beat', c.kind);
  fx.burst(c.x, c.d.height * .7, c.z, { n: c.boss ? 60 : 14 + c.k.pieces, colors: c.boss ? RAINBOW : GOLD, speed: c.boss ? 11 : 6, up: c.boss ? 9 : 5, time: c.boss ? 1.6 : .8, size: c.boss ? 1.6 : 1.1 });
  const first = c.boss && !S.beaten.includes(c.kind), pay = c.boss && !first ? .3 : 1; if (c.k.amber) { S.amber += Math.round(c.k.amber * pay); fx.burst(c.x, 1.5, c.z, { n: 8, colors: ['#ffb62a', '#ffd88a'], speed: 2, up: 6, time: 1, size: 1.2, g: 4 }); popText(c.x, c.z, `+${Math.round(c.k.amber * pay)} amber`, '#ffc84a'); } if (c.k.crystals) S.crystals += Math.round(c.k.crystals * pay);
  if (c.gold) giveBoost(Object.keys(BOOSTS)[Math.floor(Math.random() * 7)]); else if (!c.boss && !c.k.small && Math.random() < .08) addPickup(c.x, c.z, true); if (leader.target === c) leader.target = null;
  if (c.boss) { bossLogic.clear(); c.run = null; c.weak = false; $('bossBar').classList.add('hidden'); if (first) { S.beaten.push(c.kind); makeTrophy(c.area); if (c.area < AREAS.length - 1) S.gates = Math.max(S.gates, c.area + 1); else S.won = true; later(1.6, () => bossWin(c)); } save(); }
}
const timers = []; function later(t, fn) { timers.push({ t, fn }); }
function bossWin(c) {
  sfx.win(); confetti(60); if (c.area < AREAS.length - 1) { needArea(c.area + 1); openGate(c.area); cine = 3; cineAt = V2(0, AREAS[c.area].z1); banner('The gate is open!', `Next: ${AREAS[c.area + 1].name}`); }
  else openPanel('You are the Legend of Raptor Ridge!', `<div class="cups">🏆🏆🏆🏆</div><p class="hint">You beat Inferno and brought peace to the whole ridge. Keep playing as long as you like: find every friend, finish every star, or fight any boss again from the Map.</p>`);
}
function giveBoost(k) { const b = BOOSTS[k]; if (b.time) boosts[k] = b.time * (1 + S.build.look * .2); if (k === 'heal') S.hp = stat.maxHp(); if (k === 'freeze') { for (const c of creatures) if (c.alive && dist(c, leader) < 26) { if (c.boss) c.pt += 3; else c.stun = 7; } sfx.ice(); } sfx.boost(); fx.burst(leader.x, 1.2, leader.z, { n: 26, colors: k === 'freeze' ? ['#bfefff', '#fff'] : RAINBOW, speed: k === 'freeze' ? 14 : 5, up: 7, time: 1, size: 1.2, g: 5 }); toast(`${b.icon} ${b.name}`); }
let guard = 0;      // seconds of Frosty's ice shield left
function hurtLeader(n) {
  if (DIFF[S.diff].rivalAtk === 0 || boosts.shield || guard > 0) { if (n > 0) { fx.burst(leader.x, 1.4, leader.z, { n: 6, colors: ['#bfefff', '#fff'], speed: 4, up: 3, time: .4, size: .9, ring: 1.4 }); if (DIFF[S.diff].rivalAtk) sfx.ice(); } return; }
  S.hp -= n * DIFF[S.diff].rivalAtk; leader.hurtT = .25; sfx.ouch(); $('hp').classList.remove('hurt'); void $('hp').offsetWidth; $('hp').classList.add('hurt');
  if (S.hp <= 0) { if (TEST) window.__faint = (window.__faint || 0) + 1; S.hp = Math.round(stat.maxHp() * .6); const c = AREAS[leader.area].camp; moveTo(c.x, c.z + 4); creatures.forEach(q => q.aggro = false); toast('💫 Back to camp for a rest'); }
}
function moveTo(x, z) { leader.x = x; leader.z = z; leader.target = null; trail.length = 0; pals.forEach((p, i) => { p.x = x + (i % 2 ? 1 : -1) * (1.4 + i * .5); p.z = z + 1.6; }); bot.x = x + 3; bot.z = z + 2; bossLogic.clear(); updateCamera(0, true); }
let roarAt = 0, stepT = 0, stepSide = 1, fightAt = 0;
function attackHit(c, dmg, quiet) {
  if (!c.alive || (c.boss && !c.met)) return; c.hp -= dmg * (c.weak ? 2 : 1);
  if (!c.aggro && !c.k.small && performance.now() - roarAt > 2000) { roarAt = performance.now(); if (c.kind === 'robot') sfx.zap(); else sfx.roar(c.boss ? 1 : Math.min(.85, c.k.len / 15), .07); } c.aggro = true; c.pulse = 1;
  if (!quiet) fx.burst(c.x + (leader.x - c.x) * .35, Math.min(2.2, c.d.height * .6), c.z + (leader.z - c.z) * .35, { n: 5, colors: c.weak ? GOLD : WHITE, speed: 5, up: 2.5, time: .35, size: .8 }); if (c.hp <= 0) defeat(c);
}
const around = (p, r, fn) => { for (const c of creatures) if (c.alive && c.d.root.visible && dist(c, p) < r + c.r) fn(c); };
// each friend's own special move, used by itself every few seconds while the pack is fighting
function special(p, t) {
  const a = stat.palAtk(p.key), k = 1 + (S.train[p.key] || 0) * .35; p.spT = p.k.every; popText(p.x, p.z, p.k.move + '!', p.k.x);
  const F = {
    zippy() { p.hop = 1; attackHit(t, a * 3 * k); sfx.chirp(); sfx.whoosh(); fx.burst(t.x, 1.5, t.z, { n: 16, colors: ['#ff8a2a', '#ffd9a0', '#fff'], speed: 6, up: 4, time: .6, size: 1.1 }); },
    tooter() { sfx.honk(); fx.burst(p.x, 1, p.z, { n: 40, colors: ['#7fe8f0', '#ffffff', '#27c7d8'], speed: 11, up: 1.5, time: .7, size: 1.2, g: 1, ring: .6 }); around(p, 8, c => { if (c.boss) c.pt += .9 * k; else c.stun = 2 * k; }); },
    bumper() { attackHit(t, a * 5 * k); shake = Math.max(shake, .25); sfx.thud(); fx.burst(t.x, .4, t.z, { n: 18, colors: ['#e8d9b8', '#fff', '#d8a8ff'], speed: 7, up: 3, time: .6, size: 1.3, ring: 1 }); },
    spike() { p.twirl = .6; sfx.whoosh(); sfx.bonk(); fx.burst(p.x, .8, p.z, { n: 24, colors: ['#8ada3a', '#fff06a', '#fff'], speed: 9, up: 2, time: .5, size: 1.1, ring: 1.5 }); around(p, 5, c => attackHit(c, a * 3 * k)); },
    stretch() { p.hop = 1; sfx.stomp(); shake = Math.max(shake, .4); fx.burst(p.x, .3, p.z, { n: 34, colors: ['#ffb4e0', '#fff', '#e8d9b8'], speed: 13, up: 2, time: .7, size: 1.4, ring: 1 }); around(p, 7, c => { attackHit(c, a * 2.6 * k); if (!c.boss) c.stun = 1.2; }); },
    dash() { p.twirl = .5; sfx.whoosh(); attackHit(t, a * 2 * k); let n = 0; for (const f of pieces) if (!f.fly && f.t >= 1 && Math.hypot(f.x - leader.x, f.z - leader.z) < 14 + 3 * k && S.cargo + n < stat.cargoCap()) { f.fly = 'leader'; f.t = 0; const v = Math.min(f.v, stat.cargoCap() - S.cargo); S.cargo += v; } fx.burst(p.x, .6, p.z, { n: 24, colors: ['#ffd92a', '#fff'], speed: 12, up: 1, time: .5, size: 1 }); },
    melody() { sfx.song(); S.hp = Math.min(stat.maxHp(), S.hp + stat.maxHp() * .18 * k); fx.burst(leader.x, .6, leader.z, { n: 26, colors: ['#ffb4e8', '#a878f0', '#fff0a8'], speed: 1.2, up: 5, time: 1.2, size: 1.2, g: -1, ring: 1.8 }); },
    blaze() { sfx.roar(.55, .12); sfx.fire(); shake = Math.max(shake, .35); for (let i = 0; i < 3; i++) fx.burst(lerp(p.x, t.x, i / 2), 1.2, lerp(p.z, t.z, i / 2), { n: 14, colors: ['#ff5a1a', '#ffb02a', '#ffe66a'], speed: 4, up: 4, time: .6, size: 1.9, g: -1 }); around(t, 3, c => attackHit(c, a * 5 * k)); },
    frosty() { guard = 3 + k; sfx.ice(); fx.burst(leader.x, 1, leader.z, { n: 34, colors: ['#bfefff', '#ffffff', '#7ac8ff'], speed: 3, up: 4, time: 1, size: 1.3, g: 1, ring: 2 }); around(leader, 6, c => { if (!c.boss) c.stun = 1.5; attackHit(c, a * 1.5 * k); }); },
  }; F[p.key](); anim(p.d, 'Attack', .05, true); p.d.cur = null;
}

// ---------- every frame ----------
function updateLeader(dt) {
  const mv = cine > 0 ? null : moveInput(), d = leader.d, want = (run.ids.size > 0 || keys.shift || keys[' ']) && !!mv, was = run.on; leader.area = areaAt(leader.z);
  run.on = want && (was ? run.e > 0 : run.e > .25); run.e = clamp(run.e + (run.on ? -dt / 2.5 : dt / 4), 0, 1); if (run.on && !was) sfx.whoosh();
  if (run.on || boosts.dash) { const bx = leader.x - Math.sin(leader.rot) * 1.2, bz = leader.z - Math.cos(leader.rot) * 1.2; if (mv) { fx.burst(bx, .2, bz, { n: 1, colors: DUST[leader.area], speed: 1.2, up: 1.4, time: .5, size: 1.1, g: 1, puff: true }); if (Math.random() < .6) fx.burst(bx + (Math.random() - .5) * 2, .6 + Math.random() * 1.6, bz + (Math.random() - .5) * 2, { n: 1, colors: ['#ffffff', '#dff3ff'], speed: .1, up: 0, time: .28, size: .7, g: 0 }); } }
  const speed = stat.speed() * (boosts.dash ? 1.6 : 1) * (run.on ? 1.5 : 1);
  if (mv) { leader.x += mv.x * speed * dt; leader.z += mv.z * speed * dt; pushOut(leader, leader.r + .4); for (const c of creatures) { if (!c.alive || c.k.small || !c.d.root.visible) continue; const dx = leader.x - c.x, dz = leader.z - c.z, dd = Math.hypot(dx, dz), m = c.r * .85 + leader.r; if (dd < m && dd > 1e-3) { leader.x = c.x + dx / dd * m; leader.z = c.z + dz / dd * m; } } leader.rot = turnTo(leader.rot, Math.atan2(mv.x, mv.z), dt, 12); }
  leader.moving = !!mv; let best = null, bd = 1e9; for (const c of creatures) { if (!c.alive || !c.d.root.visible) continue; const dd = dist(leader, c) - c.r - leader.r; if (dd < 1.6 && dd < bd) { bd = dd; best = c; } } leader.target = best; leader.hitT -= dt;
  if (best) { if (!mv) leader.rot = turnTo(leader.rot, Math.atan2(best.x - leader.x, best.z - leader.z), dt, 10); if (leader.hitT <= 0) { leader.hitT = .55; attackHit(best, stat.base() * (boosts.giant ? 2 : 1)); sfx.bonk(); if (performance.now() - fightAt > 6000 && !best.k.small) sfx.roar(.35 - S.form * .07, .06); fightAt = performance.now(); if (!mv) playAnim(d, 'Attack', .08, true); leader.atkAnim = .5; } }
  if (boosts.fire) { leader.fireT = (leader.fireT || 0) - dt; if (leader.moving) fx.burst(leader.x, .3, leader.z, { n: 1, colors: ['#ff5a1a', '#ffb02a', '#ffe66a'], speed: 1, up: 2, time: .8, size: 1.8, g: -1.5 }); if (leader.fireT <= 0) { leader.fireT = .35; around(leader, 3.5, c => attackHit(c, stat.base() * .6)); } }
  leader.atkAnim = (leader.atkAnim || 0) - dt; if (mv) playAnim(d, 'Run'); else if (leader.atkAnim <= 0) playAnim(d, 'Idle');
  // size: grows with level, pops when it has just grown, and swells with the giant power-up
  leader.size = lerp(leader.size, leaderSize(), Math.min(1, dt * 3)); leader.pop = Math.max(0, (leader.pop || 0) - dt * 1.6); const gs = (boosts.giant ? 1.5 : 1) * leader.size * (1 + Math.sin(leader.pop * 9) * .12 * leader.pop); d.root.scale.setScalar(lerp(d.root.scale.x, gs, Math.min(1, dt * 10)));
  leader.halo.material.opacity = .4 + Math.sin(performance.now() / 420) * .12 + leader.pop * .3 + sky.night * .25; const u = d.meshes[0].material.userData; if (u.rim) u.rim.value = .75 + S.form * .2 + leader.pop * 1.2 + sky.night * .3;
  if (wearOf('leader').colour === 'rainbow') { const h = performance.now() / 4000 % 1; leader.halo.material.color.setHSL(h, 1, .6); if (u.rimColor) u.rimColor.value.setHSL(h, 1, .65); }
  if (d.spin) d.spin.rotation.y += dt * (mv ? 16 : 5); d.root.position.set(leader.x, 0, leader.z); d.root.rotation.y = leader.rot; d.mixer.timeScale = mv ? clamp(speed / 7, .8, 1.8) : 1; d.mixer.update(dt);
  bubble.visible = !!boosts.shield || guard > 0; if (bubble.visible) { bubble.position.set(leader.x, d.height * .5 * gs, leader.z); bubble.scale.setScalar(FORMS[S.form].len * .55 * gs * (1 + Math.sin(performance.now() / 200) * .03)); bubble.material.opacity = Math.min(.3, .12 + (boosts.shield || guard) * .06); } guard = Math.max(0, guard - dt);
  const last = trail[0]; if (!last || dist(last, leader) > .5) { trail.unshift(V2(leader.x, leader.z)); if (trail.length > 70) trail.pop(); }
  const home = drops().some(p => dist(leader, p) < 4.5); S.hp = Math.min(stat.maxHp(), S.hp + dt * stat.maxHp() * (home ? .5 : .012)); leader.hurtT -= dt;
  if (mv) { stepT -= dt * speed / 7.4; if (stepT <= 0) { stepT = .26 + S.form * .04; stepSide = -stepSide; const wet = inWater(leader.x, leader.z); if (wet) sfx.splash(); else sfx.step(S.form * .4); const cols = wet ? ['#c8fff4', '#ffffff', '#7ae0e0'] : DUST[leader.area], bx = leader.x - Math.sin(leader.rot) * .8, bz = leader.z - Math.cos(leader.rot) * .8; fx.burst(bx + Math.cos(leader.rot) * .4 * stepSide, .15, bz - Math.sin(leader.rot) * .4 * stepSide, { n: wet ? 5 : 2, colors: cols, speed: wet ? 2 : .8, up: wet ? 2.6 : 1.1, time: .55, size: .8 + S.form * .2, g: wet ? 8 : 1, puff: !wet }); const p = pals[Math.floor(Math.random() * (pals.length + 1))]; if (p) fx.burst(p.x, .12, p.z, { n: 1, colors: cols, speed: .5, up: .9, time: .45, size: .6, g: 1, puff: true }); } }
}
const DUST = [['#e8d9b8', '#d8c49a', '#f4ead2'], ['#ffd29a', '#f0b070', '#ffe6c0'], ['#c8d8a8', '#a8b888', '#e0ecc8'], ['#a8a0a0', '#88808a', '#ffb07a']];
const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: '#aee8ff', transparent: true, opacity: .25, depthWrite: false })); bubble.visible = false; bubble.renderOrder = 7; scene.add(bubble);
function updatePals(dt) {
  const t = leader.target;
  pals.forEach((p, i) => {
    let goal, attack = false; if (t && t.alive) { const a = Math.atan2(leader.x - t.x, leader.z - t.z) + (Math.floor(i / 2) + 1) * .95 * (i % 2 ? -1 : 1), r = t.r + p.k.len * .3 + .2; goal = V2(t.x + Math.sin(a) * r, t.z + Math.cos(a) * r); attack = true; }
    else { const b = trail[Math.min(trail.length - 1, 4 + Math.floor(leader.r) + i * 4)] || leader, side = (i % 2 ? 1 : -1) * (1 + Math.floor(i / 2) * .6); goal = V2(b.x + Math.cos(leader.rot) * side, b.z - Math.sin(leader.rot) * side); }
    const dd = dist(p, goal), sp = stat.speed() * (boosts.dash ? 1.6 : 1) * (run.on ? 1.5 : 1) * (dd > 6 ? 1.5 : 1.05); if (dd > 30) { p.x = goal.x; p.z = goal.z; }
    if (dd > .5) { const k = Math.min(1, sp * dt / dd); p.x += (goal.x - p.x) * k; p.z += (goal.z - p.z) * k; p.rot = turnTo(p.rot, Math.atan2(goal.x - p.x, goal.z - p.z), dt, 10); playAnim(p.d, 'Run'); p.d.mixer.timeScale = 1.2; } else { if (attack) p.rot = turnTo(p.rot, Math.atan2(t.x - p.x, t.z - p.z), dt, 10); p.d.mixer.timeScale = 1; if (!attack) playAnim(p.d, 'Idle'); }
    if (attack && dd < 2.5) { p.hitT -= dt; if (p.hitT <= 0) { p.hitT = .8; attackHit(t, stat.palAtk(p.key)); if (t.alive) { playAnim(p.d, 'Attack', .08, true); p.d.cur = null; } } }
    p.spT = (p.spT === undefined ? 2 + i * 1.3 : p.spT) - dt; if (attack && t.alive && !t.k.small && dd < (t.boss ? 6 : 3.5) && p.spT <= 0) special(p, t);
    p.hop = Math.max(0, p.hop - dt * 2.4); p.twirl = Math.max(0, (p.twirl || 0) - dt); p.d.root.position.set(p.x, Math.sin(p.hop * Math.PI) * 1.6, p.z); p.d.root.rotation.y = p.rot + p.twirl * 21; p.d.halo.material.opacity = (.55 + sky.night * .25) / (1 + pals.length * .22); if (p.d.spin) p.d.spin.rotation.y += dt * 9; p.d.mixer.update(dt);
  });
  for (const r of resting) { r.d.root.visible = inView(r.x, r.z, r.d.length + 1); if (r.d.root.visible) r.d.mixer.update(dt); }
}
function updateRivals(dt) {
  const pow = stat.power();
  for (const c of creatures) {
    if (c.boss) continue; const dl = Math.abs(c.z - leader.z) > 60 ? 99 : dist(c, leader), d = c.d;
    if (c.state === 'gone') { c.t -= dt; if (c.t <= 0 && dl > 30) { c.alive = true; c.hp = c.maxHp = c.k.hp * DIFF[S.diff].hp; c.state = 'idle'; c.aggro = false; c.stun = 0; c.x = c.sx; c.z = c.sz; d.root.scale.setScalar(1); c.stars.visible = false; c.sign.visible = true; } continue; }
    if (dl > 46 && c.state !== 'flee') { d.root.visible = false; if (c.hp < c.maxHp && c.alive) { c.hp = c.maxHp; c.aggro = false; } continue; } d.root.visible = inView(c.x, c.z, d.length + 1.5);
    if (c.stun > 0 && c.alive) { c.stun -= dt; c.stars.visible = c.stun > 0; anim(d, 'Idle'); d.root.position.set(c.x, 0, c.z); d.mixer.update(dt); continue; }
    if (c.state === 'dizzy') { c.t += dt; c.rot += dt * 9; c.stars.material.rotation += dt * 6; if (c.t > .8) { c.state = 'flee'; c.t = 0; anim(d, 'Run'); } }
    else if (c.state === 'flee') { c.t += dt; c.rot = turnTo(c.rot, Math.atan2(c.x - leader.x, c.z - leader.z), dt, 8); c.x += Math.sin(c.rot) * 7 * dt; c.z += Math.cos(c.rot) * 7 * dt; d.root.scale.setScalar(Math.max(.01, 1 - c.t / 1.3)); if (c.t > 1.3) { c.state = 'gone'; c.t = 22; d.root.visible = false; } }
    else {
      const reach = c.r + leader.r + 1.2, mad = c.k.atk && DIFF[S.diff].rivalAtk > 0; if (DIFF[S.diff].chase && c.k.atk && dl < 9) c.aggro = true; if (c.kind === 'robot' && mad && dl < 12) c.aggro = true; if (c.aggro && c.k.atk && Math.hypot(c.x - c.sx, c.z - c.sz) > 22) c.aggro = false;
      if (c.aggro && mad) { c.rot = turnTo(c.rot, Math.atan2(leader.x - c.x, leader.z - c.z), dt, 5); if (dl > reach) { c.x += Math.sin(c.rot) * c.speed * 1.4 * dt; c.z += Math.cos(c.rot) * c.speed * 1.4 * dt; anim(d, 'Walk'); } else { c.hitT -= dt; if (c.hitT <= 0) { c.hitT = 1.3; hurtLeader(c.k.atk); anim(d, 'Attack', .1, true); } } }
      else if (c.k.small && dl < 5 && c.hp < c.maxHp) { c.rot = turnTo(c.rot, Math.atan2(c.x - leader.x, c.z - leader.z), dt, 8); c.x += Math.sin(c.rot) * c.speed * dt; c.z += Math.cos(c.rot) * c.speed * dt; anim(d, 'Run'); }
      else { c.t -= dt; if (c.t <= 0) { c.t = 2 + Math.random() * 4; c.wander = Math.random() < .6 ? V2(c.sx + (Math.random() - .5) * 10, c.sz + (Math.random() - .5) * 10) : null; } if (c.wander && dist(c, c.wander) > .6) { c.rot = turnTo(c.rot, Math.atan2(c.wander.x - c.x, c.wander.z - c.z), dt, 4); c.x += Math.sin(c.rot) * c.speed * dt; c.z += Math.cos(c.rot) * c.speed * dt; anim(d, 'Walk'); } else anim(d, 'Idle'); }
      pushOut(c, c.r * .6); c.sign.material = c.k.power <= pow * .6 ? signMats.g : c.k.power <= pow * 1.3 ? signMats.y : signMats.r;
    }
    c.pulse = Math.max(0, c.pulse - dt * 6); if (c.state === 'idle') d.body.scale.setScalar(d.baseScale * (1 + c.pulse * .12)); d.root.position.set(c.x, 0, c.z); d.root.rotation.y = c.rot; if (d.root.visible) d.mixer.update(dt);
  }
}
let cineAt = null;
function updateBosses(dt) {
  bossNow = null; bossLogic.updateHazards(dt);
  for (const l of land) {
    const b = l && l.boss; if (!b) continue; const d = b.d, dl = Math.hypot(b.arena.x - leader.x, b.arena.z - leader.z), vis = !b.sleep && Math.abs(b.z - leader.z) < 60; d.root.visible = vis; if (!vis) continue;
    if (b.state === 'dizzy') { b.t += dt; b.rot += dt * 5; d.root.rotation.y = b.rot; d.root.scale.setScalar(Math.max(.01, 1 - b.t * .3)); d.mixer.update(dt); if (b.t > 3.2) { b.sleep = true; b.state = 'gone'; } continue; }
    const inRing = dl < b.arena.r + 1.5 && b.alive;
    if (inRing) { bossNow = b;
      if (!b.met) { b.met = true; cine = 2.4; cineAt = V2((leader.x + b.x) / 2, (leader.z + b.z) / 2); letGo(); b.rot = Math.atan2(leader.x - b.x, leader.z - b.z); playAnim(d, 'Jump', .1, true); sfx.roar(1, .15); later(.6, () => { sfx.stomp(); shake = .7; fx.burst(b.x, .3, b.z, { n: 40, colors: ['#e8d2a8', '#ffffff', '#c9a878'], speed: 12, up: 4, time: .9, size: 1.6, ring: 3 }); }); banner(b.k.name + '!', b.k.tip); }
      $('bossFill').style.width = (100 * b.hp / b.maxHp) + '%'; $('bossName').textContent = b.k.name + (b.angry ? ' 💢' : ''); }
    if (cine <= 0) bossLogic.update(b, dt, inRing); b.sign.material = b.k.power <= stat.power() * .6 ? signMats.g : b.k.power <= stat.power() * 1.3 ? signMats.y : signMats.r;
    b.pulse = Math.max(0, b.pulse - dt * 6); d.body.scale.setScalar(d.baseScale * (1 + b.pulse * .05)); d.root.position.set(b.x, 0, b.z); d.root.rotation.y = b.rot; d.mixer.update(dt);
  }
  $('bossBar').classList.toggle('hidden', !bossNow);
}
function rematch(i) { needArea(i).then(() => { const b = land[i].boss; Object.assign(b, { alive: true, sleep: false, state: 'idle', met: false, angry: false, weak: false, run: null, n: 0, pt: 2, x: b.sx, z: b.sz }); b.hp = b.maxHp = b.k.hp * DIFF[S.diff].hp; b.d.root.scale.setScalar(1); b.stars.visible = false; b.sign.visible = true; hopTo(b.arena.x, b.arena.z + b.arena.r + 6); }); }
function updatePieces(dt) {
  const cap = stat.cargoCap(), reach = boosts.magnet ? 12 : 2.4 + leader.r;
  for (let i = pieces.length - 1; i >= 0; i--) {
    const p = pieces[i], s = p.m.userData.s; if (p.fly) { p.t += dt * 5; const g = p.fly === 'bot' ? bot : leader; p.x = lerp(p.x, g.x, Math.min(1, p.t)); p.z = lerp(p.z, g.z, Math.min(1, p.t)); p.m.position.set(p.x, 1 + Math.sin(Math.min(1, p.t) * 3.14) * .8, p.z); p.m.scale.setScalar(s * (1 - Math.min(.7, p.t * .7))); if (p.t >= 1) { scene.remove(p.m); pieces.splice(i, 1); if (p.fly === 'bot') { bot.load += p.v; bot.n++; } else { sfx.pick(); fx.burst(leader.x, 1.6, leader.z, { n: 2, colors: GOLD, speed: 1.5, up: 3, time: .4, size: .7, g: 3 }); } } continue; }
    if (p.t < 1) { p.t = Math.min(1, p.t + dt * 2.4); p.m.position.set(lerp(p.x, p.tx, p.t), .3 + Math.sin(p.t * 3.14) * 1.6, lerp(p.z, p.tz, p.t)); if (p.t >= 1) { p.x = p.tx; p.z = p.tz; } continue; }
    p.age += dt; if (p.age > 120 || (pieces.length > 160 && p.age > 20)) { scene.remove(p.m); pieces.splice(i, 1); continue; }
    p.m.position.y = .3 + Math.sin(performance.now() / 300 + i) * .06; p.m.rotation.y += dt;
    if (Math.hypot(p.x - leader.x, p.z - leader.z) < reach) { if (S.cargo < cap) { S.cargo += Math.min(p.v, cap - S.cargo); p.fly = 'leader'; p.t = 0; } else if (performance.now() - (updatePieces.at || 0) > 2500) { updatePieces.at = performance.now(); toast('🧺 Full! Take it to a camp'); sfx.full(); } }
  }
}
function updateBot(dt) {
  const b = bot, lv = S.build.bot, cap = 4 + lv * 2, sp = stat.speed() * .72 + lv * .8, home = near(drops(), b); let goal = null, act = null;
  if (dist(b, leader) > 85) { b.x = leader.x + 3; b.z = leader.z + 3; }
  if (b.n < cap) { let bd = 40; for (const p of pieces) { if (p.fly || p.t < 1) continue; const d = Math.hypot(p.x - b.x, p.z - b.z); if (d < bd && Math.hypot(p.x - leader.x, p.z - leader.z) > (S.cargo < stat.cargoCap() ? 3.5 : 0)) { bd = d; goal = p; act = 'get'; } } }
  if (!goal) { goal = b.n ? home : V2(leader.x - 2.5, leader.z + 3); act = b.n ? 'drop' : null; }
  const d = Math.hypot(goal.x - b.x, goal.z - b.z); if (d > (act === 'drop' ? 2 : .8)) { const k = Math.min(1, sp * dt / d); b.x += (goal.x - b.x) * k; b.z += (goal.z - b.z) * k; pushWalls(b, .6, S.gates); b.g.rotation.y = turnTo(b.g.rotation.y, Math.atan2(goal.x - b.x, goal.z - b.z), dt, 8); }
  else if (act === 'drop') { S.food += b.load; if (dist(b, leader) < 40) { popText(b.x, b.z, '+' + fmt(b.load), '#ffd0d8'); sfx.coin(); } b.load = b.n = 0; } else if (act === 'get') { goal.fly = 'bot'; goal.t = 0; }
  b.g.position.set(b.x, Math.abs(Math.sin(performance.now() / 180)) * .08, b.z); b.bk.scale.y = 1 + b.n * .06;
}
const farmCap = () => 30 * (1 + S.build.farm * .7) * stat.foodScale();
function updatePlaces(dt) {
  for (const p of drops()) if (S.cargo > 0 && dist(leader, p) < 3.6) { const n = S.cargo; S.food += n; S.cargo = 0; sfx.drop(); sfx.coin(); toast(`+${fmt(n)} 🍖`); fx.burst(p.x, .8, p.z, { n: Math.min(40, 12 + n), colors: GOLD, speed: 3.5, up: 9, time: 1.1, size: 1.2 }); missionEvent('carry', null, n); save(); }
  S.farm = Math.min(farmCap(), S.farm + dt * farmCap() / 75); if (Math.abs(leader.z) < 60) farm.pile.count = Math.min(26, Math.round(S.farm / farmCap() * (10 + S.build.farm * 2.7)));
  if (dist(leader, HOME.farm) < 3.4 && S.farm >= farmCap() * .12) { const n = Math.floor(S.farm); S.food += n; S.farm -= n; sfx.coin(); toast(`🌾 +${fmt(n)} 🍖`); fx.burst(HOME.farm.x, .8, HOME.farm.z, { n: 24, colors: GOLD, speed: 3, up: 7, time: .9, size: 1.1 }); missionEvent('farm'); }
  for (const e of eggs) { if (e.taken || Math.abs(e.z - leader.z) > 60) continue; e.e.position.y = 1 + Math.sin(performance.now() / 400 + e.x) * .12; if (!carriedEgg && dist(leader, e) < 1.6 + leader.r) { e.taken = true; e.g.visible = false; carriedEgg = e; scene.remove(carriedMesh); carriedMesh = makeEgg(e.kind); scene.add(carriedMesh); sfx.boost(); fx.burst(e.x, 1.2, e.z, { n: 20, colors: RAINBOW, speed: 4, up: 6, time: .9, size: 1.1, g: 5 }); toast('🥚 Take it to a nest!'); } }
  if (carriedEgg) {
    carriedMesh.position.set(leader.x, leader.d.height * leader.d.root.scale.x + 1.3, leader.z);
    for (const n of nestSpots()) { if (n.used || dist(leader, n) > 2.8) continue; n.used = true; const g = new THREE.Group(), m = makeEgg(carriedEgg.kind); g.add(m, makeBeam()); g.position.set(n.x, .2, n.z); scene.add(g); hatching.push({ g, egg: m, t: 0, e: carriedEgg, n }); carriedEgg = null; carriedMesh.visible = false; sfx.drop(); fx.burst(n.x, .8, n.z, { n: 14, colors: GOLD, speed: 3, up: 5, time: .8 }); break; }
  }
  for (let i = hatching.length - 1; i >= 0; i--) {
    const h = hatching[i], was = h.t; h.t += dt; if (Math.floor(h.t / .8) !== Math.floor(was / .8)) { sfx.crack(); fx.burst(h.n.x, 1.2, h.n.z, { n: 5, colors: WHITE, speed: 2.5, up: 3, time: .5, size: .8 }); } h.egg.material.rotation = Math.sin(h.t * 14) * .12 * Math.min(1, h.t); h.egg.scale.setScalar(1.9 + h.t * .08);
    if (h.t > 3.6) { scene.remove(h.g); hatching.splice(i, 1); h.n.used = false; const k = h.e.pal; if (!S.friends.includes(k)) S.friends.push(k); const go = S.out.length < stat.slots(); if (go) { S.out.push(k); addPal(k, h.n); } else syncPack(); sfx.hatch(); later(.7, () => sfx.chirp()); fx.burst(h.n.x, 1.2, h.n.z, { n: 50, colors: RAINBOW, speed: 7, up: 9, time: 1.4, size: 1.4 }); confetti(); banner(`${PALS[k].name} hatched!`, go ? `${PALS[k].move}: ${PALS[k].does}` : 'Waiting at home. Tap Pack to swap friends'); missionEvent('hatch', k); save(); }
  }
  for (let i = pickups.length - 1; i >= 0; i--) { const p = pickups[i]; if (p.temp) { p.temp -= dt; if (p.temp <= 0) { scene.remove(p.sp, p.ring); pickups.splice(i, 1); continue; } } if (Math.abs(p.z - leader.z) > 60) { p.cool -= dt; continue; } p.cool -= dt; const on = p.cool <= 0; if (on && !p.sp.visible) { p.k = Object.keys(BOOSTS)[Math.floor(Math.random() * 8)]; p.sp.material = boostMat(p.k); } p.sp.visible = p.ring.visible = on; p.sp.position.y = 1.4 + Math.sin(performance.now() / 300) * .2; if (on && dist(leader, p) < 1.5 + leader.r) { giveBoost(p.k); p.cool = 42 - S.build.look * 7; if (p.temp) p.temp = .01; } }
  for (const k in boosts) { boosts[k] -= dt; if (boosts[k] <= 0) delete boosts[k]; }
}
const nestSpots = () => [...HOME.nests, ...land.filter(l => l && l.campNest).map(l => l.campNest)];
function updateLand(dt) {
  const z = leader.z; for (const a of AREAS) { if (a.i <= S.gates && z < a.z0 + 75 && z > a.z1 - 75) needArea(a.i); const l = land[a.i]; if (!l) continue; const vis = z < a.z0 + 62 && z > a.z1 - 62; l.group.visible = vis; if (l.camp) { l.camp.group.visible = vis; l.camp.flag.rotation.y = Math.sin(performance.now() / 600) * .25; } if (l.gate && l.gate.open && l.gate.t < 1) l.gate.set(Math.min(1, l.gate.t + dt * .6)); if (l.lava && l.lava.mat && l.lava.mat.map && vis) { l.lava.mat.map.offset.x += dt * .02; l.lava.mat.map.offset.y += dt * .012; } }
  // a short welcome the first time you walk into an area
  if (leader.area !== updateLand.at) { updateLand.at = leader.area; const a = AREAS[leader.area]; if (!S.seen.includes(a.i)) { S.seen.push(a.i); banner(a.name, 'A new part of the ridge'); sfx.win(); save(); } drawMission(); }
  for (const e of extras) if (e.spin && Math.abs(e.g.position.z - z) < 60) e.g.rotation.y += dt * .8;
}

// ---------- camera and screen ----------
function updateCamera(dt, snap) {
  const portrait = camera.aspect < 1, grow = (1 + pals.length * .035 + S.form * .07 + (boosts.giant ? .12 : 0) + (run.on ? .06 : 0) + (bossNow ? .16 : 0)) * [.84, 1, 1.18][store.db.view + 1], D = (portrait ? 33 : 25) * grow, tilt = 50 * Math.PI / 180, at = cine > 0 && cineAt ? cineAt : leader;
  tmpV.set(at.x, D * Math.sin(tilt), at.z + D * Math.cos(tilt) - (portrait ? 1.5 : .5)); if (snap) camPos.copy(tmpV); else camPos.lerp(tmpV, Math.min(1, dt * (cine > 0 ? 3 : 5))); camera.position.copy(camPos); if (shake > 0) { shake -= dt; camera.position.x += (Math.random() - .5) * shake; camera.position.y += (Math.random() - .5) * shake; }
  camera.lookAt(camPos.x, 0, camPos.z - camPos.y / Math.tan(tilt) + (portrait ? 1.5 : .5));
  camera.updateMatrixWorld(); view.setFromProjectionMatrix(viewM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  // only the plants and rocks on screen are drawn; the list is made again when the camera has moved a little
  if (snap || Math.abs(camPos.x - cullAt.x) + Math.abs(camPos.z - cullAt.z) + Math.abs(camPos.y - cullAt.y) > 1.5 || cullAt.n !== built() || cullAt.w !== camera.aspect) { cullAt.copy(camPos); cullAt.n = built(); cullAt.w = camera.aspect; for (const l of land) if (l) l.sets.forEach(s => s.show(inView)); }
}
// is a round thing of this radius, standing here, on the screen?
const view = new THREE.Frustum(), viewM = new THREE.Matrix4(), ball = new THREE.Sphere(), cullAt = new THREE.Vector3(1e9, 0, 0), built = () => land.filter(Boolean).length;
function inView(x, z, r) { ball.center.set(x, 0, z); ball.radius = r; return view.intersectsSphere(ball); }
function screenOf(x, y, z) { tmpV.set(x, y, z).project(camera); return { x: (tmpV.x * .5 + .5) * window.innerWidth, y: (-tmpV.y * .5 + .5) * window.innerHeight, on: tmpV.z < 1 && Math.abs(tmpV.x) < 1.05 && Math.abs(tmpV.y) < 1.05 }; }
// where the arrow points: always the next useful thing
function bestPrey(kind) { const pow = stat.power(); let b = null, bs = -1; for (const c of creatures) { if (!c.alive || c.boss || (kind && c.kind !== kind)) continue; if (!kind && c.k.power > pow * 1.1) continue; const s = (kind ? 1 : c.k.food / (1 + c.maxHp / (stat.base() * 2 + stat.packAtk() * 1.4) * .5)) / (12 + dist(c, leader)) * (c.area === leader.area ? 1 : .3); if (s > bs) { bs = s; b = c; } } return b; }
function towards(area) { const a = leader.area; if (area === a) return null; return area > a ? V2(0, AREAS[a].z1 - 6) : V2(0, AREAS[a].z0 + 6); }
// the way there: through the gateway first if it is in another area
function missionTarget() { if (!leader) return null; const t = nextGoal(); return t && towards(areaAt(t.z)) && Math.abs(t.z - leader.z) > 14 ? towards(areaAt(t.z)) : roundRing(t); }
// a boss's ring of stones is in the way: point round the front of it
function roundRing(t) {
  if (!t || t.boss) return t; const a = AREAS[leader.area].arena, r = a.r + 1, out = p => Math.hypot(p.x - a.x, p.z - a.z) > r; if (!out(leader) || !out(t)) return t;
  const dx = t.x - leader.x, dz = t.z - leader.z, k = clamp(((a.x - leader.x) * dx + (a.z - leader.z) * dz) / (dx * dx + dz * dz || 1), 0, 1); if (out(V2(leader.x + dx * k, leader.z + dz * k))) return t;
  const front = a.z + r + 5, side = leader.z > front - 3 ? Math.sign(t.x) : Math.sign(leader.x); return V2((side || 1) * (r + 4), front);
}
function nextGoal() {
  const c = curMission(); if (carriedEgg) return near(nestSpots().filter(n => !n.used), leader); const wantEgg = c && c.m.kind === 'hatch' && c.a === leader.area && eggs.find(e => !e.taken && e.pal === c.m.what); if (wantEgg && dist(wantEgg, leader) < 45) return wantEgg; if (S.cargo >= stat.cargoCap()) return near(drops(), leader);
  if (!c) return S.won ? null : bestPrey(); if (c.s.ready) return null; const m = c.m, go = towards(c.a);
  if (BOSSES[m.what]) { if (stat.power() < BOSSES[m.what].power * .55 && S.diff > 0) return S.cargo > stat.cargoCap() * .6 ? near(drops(), leader) : bestPrey(); const b = land[c.a] && land[c.a].boss; const ar = AREAS[c.a].arena, front = ar.z + ar.r + 4; return go || (b && bossNow === b ? b : V2(0, leader.z < front && Math.abs(leader.x) > 5 && Math.hypot(leader.x, leader.z - ar.z) > ar.r - 2 ? front : ar.z + 6)); }      // in by the front opening
  if (go && m.kind !== 'farm' && m.kind !== 'grow' && m.kind !== 'level' && m.kind !== 'build' && m.kind !== 'train') return go;
  if (m.kind === 'beat') { const k = RIVALS[m.what]; if (S.diff > 0 && k.power > stat.power() * 1.2) return S.cargo > stat.cargoCap() * .6 ? near(drops(), leader) : bestPrey(); return bestPrey(m.what); }
  if (m.kind === 'hatch') { if (hatching.length) return null; return eggs.find(e => !e.taken && e.pal === m.what) || null; } if (m.kind === 'farm') return HOME.farm;
  if (m.kind === 'carry' && S.cargo >= Math.min(stat.cargoCap(), m.n - c.s.p)) return near(drops(), leader);
  if ((m.kind === 'grow' || m.kind === 'level') && UPG.some(u => S.food >= stat.cost(u)) && S.cargo < 5) return null; if (S.cargo > stat.cargoCap() * .75) return near(drops(), leader); return bestPrey();
}
const canGrow = () => UPG.some(u => S.food >= stat.cost(u) && !(u.max && S.upg[u.id] >= u.max)), canBuild = () => Object.keys(BUILD).some(k => S.amber >= (BUILD[k].cost[S.build[k]] ?? 1e9)), canTrain = () => S.friends.some(k => S.crystals >= (TRAIN[S.train[k] || 0] ?? 1e9));
function drawHud() {
  const mh = stat.maxHp(); $('lvlN').textContent = stat.level(); $('hpFill').style.width = (100 * S.hp / mh) + '%'; $('hpTxt').textContent = `${fmt(Math.ceil(S.hp))}/${fmt(mh)}`; bump('foodN', S.food); bump('amberN', S.amber); bump('crysN', S.crystals);
  $('powN').textContent = fmt(stat.power()); $('foodN').textContent = fmt(S.food); $('amberN').textContent = fmt(S.amber); $('crysN').textContent = fmt(S.crystals); $('growDot').classList.toggle('on', canGrow()); $('homeDot').classList.toggle('on', canBuild()); $('packDot').classList.toggle('on', canTrain() || !!S.newGift);
  const cap = stat.cargoCap(); $('cargoFill').style.width = (100 * S.cargo / cap) + '%'; $('cargoTxt').textContent = `${fmt(S.cargo)}/${fmt(cap)}`; $('cargo').classList.toggle('full', S.cargo >= cap); $('runFill').style.width = (run.e * 100) + '%'; $('runFill').classList.toggle('on', run.on);
  const bs = $('boosts'); let html = ''; for (const k in boosts) html += `<div class="boost">${BOOSTS[k].icon}<i><u style="width:${Math.min(100, Math.round(100 * boosts[k] / (BOOSTS[k].time * (1 + S.build.look * .2))))}%"></u></i></div>`; if (bs.dataset.h !== html) { bs.innerHTML = html; bs.dataset.h = html; }
}
const barPool = []; let tgt = null, tgtT = 0;
function drawOverlays(dt) {
  const s = screenOf(leader.x, 0, leader.z + 1.2 + leader.r); $('cargo').style.transform = `translate(${s.x}px,${s.y + 8}px)`; tgtT -= dt; if (tgtT <= 0) { tgtT = .25; tgt = missionTarget(); } const t = tgt, a = $('arrow'), d = t ? dist(t, leader) : 0;
  if (t && d > 4 && cine <= 0) { a.style.display = ''; const ang = Math.atan2(t.z - leader.z, t.x - leader.x), R = Math.min(window.innerWidth, window.innerHeight) * .17, ls = screenOf(leader.x, 1, leader.z); a.style.transform = `translate(${ls.x + Math.cos(ang) * R}px,${ls.y + Math.sin(ang) * R * .8}px)`; $('arrowTip').style.transform = `rotate(${ang}rad)`; $('arrowTxt').textContent = Math.round(d) + 'm'; } else a.style.display = 'none';
  let n = 0; const root = $('bars3d'); for (const c of creatures) { if (!c.alive || c.hp >= c.maxHp || c.boss || !c.d.root.visible) continue; const p = screenOf(c.x, c.d.height + 1.3, c.z); if (!p.on) continue; let el = barPool[n]; if (!el) { el = document.createElement('div'); el.className = 'eb'; el.innerHTML = '<i></i>'; root.appendChild(el); barPool[n] = el; } el.style.display = ''; el.style.transform = `translate(${p.x}px,${p.y}px)`; el.firstChild.style.width = (100 * c.hp / c.maxHp) + '%'; if (++n >= 10) break; } for (let i = n; i < barPool.length; i++) barPool[i].style.display = 'none';
}

// ---------- panels ----------
let panel = '';
function openPanel(title, html, kind = '') { const box = $('panelBox'), keep = kind && kind === panel ? box.scrollTop : 0; panel = kind; $('panelT').textContent = title; $('panelBody').innerHTML = pic(html); $('panel').classList.remove('hidden'); box.scrollTop = keep; paused = true; letGo(); }
function closePanel() { if (!playing) return; $('panel').classList.add('hidden'); panel = ''; paused = false; }
$('panelX').addEventListener('click', closePanel); $('panel').addEventListener('pointerdown', e => { if (e.target === $('panel')) closePanel(); });
const row = (big, mid, btn = '', cls = '') => `<div class="row ${cls}"><div class="big">${big}</div><div class="mid">${mid}</div>${btn}</div>`;
function openGrow() {
  const v = { bite: () => fmt(stat.atk()), health: () => fmt(stat.maxHp()), speed: () => stat.speed().toFixed(1), cargo: () => fmt(stat.cargoCap()) }, next = FORMS[S.form + 1];
  const after = u => { S.upg[u.id]++; const x = v[u.id](); S.upg[u.id]--; return x; };
  openPanel('Grow stronger', UPG.map(u => { const maxed = u.max && S.upg[u.id] >= u.max, cost = stat.cost(u); return row(u.icon, `<b>${u.name}</b>${maxed ? v[u.id]() + ' (best)' : `${v[u.id]()} ➜ ${after(u)}`}`, `<button data-u="${u.id}" ${maxed || S.food < cost ? 'disabled' : ''}>${maxed ? '★' : fmt(cost) + ' 🍖'}</button>`); }).join('') + (next ? `<div class="next"><span>Level ${stat.level()}</span><i><u style="width:${100 * (stat.level() - FORMS[S.form].at) / (next.at - FORMS[S.form].at)}%"></u></i><span>${next.name} at ${next.at}</span></div>` : '<p class="hint">You have reached your best shape: Legend!</p>'), 'grow');
}
function grewStronger() {
  leader.pop = 1; const next = FORMS[S.form + 1]; if (!next || leader.changing || stat.level() < next.at) return; leader.changing = true;
  loadSkins([next.skin]).then(() => { leader.changing = false; S.form++; setLeader(); leader.size = .3; leader.pop = 1.6; S.hp = stat.maxHp(); shake = .4; later(.9, () => sfx.roar(.5 - S.form * .08, .1)); sfx.evolve(); confetti(40); flash(); fx.burst(leader.x, 1.5, leader.z, { n: 80, colors: RAINBOW, speed: 10, up: 11, time: 1.7, size: 1.6 }); fx.burst(leader.x, .3, leader.z, { n: 30, colors: GOLD, speed: 1, up: 9, time: 1.4, size: 1.3, g: -1, ring: 2.2 }); banner(`New shape: ${next.name}!`, 'Bigger, stronger and brighter'); save(); const n2 = FORMS[S.form + 1]; if (n2) loadSkins([n2.skin]).then(() => { if (stat.level() >= n2.at) grewStronger(); }); }); closePanel();
}
const stars = (n, of) => '<span class="stars">' + '★'.repeat(n) + '☆'.repeat(of - n) + '</span>';
function openPack() {
  S.newGift = false; const full = S.out.length >= stat.slots(), dress = k => `<button class="sq" data-dress="${k}" aria-label="Hats and colours">🎩</button>`;
  openPanel('Your pack', `<p class="hint">${S.out.length} of ${stat.slots()} friends can come along. Build more nests at home to bring more.</p>` + row(face(FORMS[S.form].skin), `<b>${FORMS[S.form].name}</b>Bite ${fmt(stat.atk())}`, dress('leader')) +
    S.friends.map(k => { const t = S.train[k] || 0, cost = TRAIN[t], on = S.out.includes(k); return row(face(k), `<b>${nameOf(k)}</b>${PALS[k].move}: ${PALS[k].does}<br>${stars(t, TRAIN.length)}`, `<div class="btns"><button data-train="${k}" ${!cost || S.crystals < cost ? 'disabled' : ''}>${cost ? cost + ' 💎' : 'Best!'}</button>${dress(k)}<button class="sq ${on ? 'on' : ''}" data-out="${k}" ${!on && full ? 'disabled' : ''} aria-label="${on ? 'Coming along' : 'Resting at home'}">${on ? '✔' : '💤'}</button></div>`, on ? '' : 'rest'); }).join('') +
    Object.keys(PALS).filter(k => !S.friends.includes(k)).map(k => { const a = AREAS.find(q => q.eggs.some(e => e.pal === k)); return row(`<span class="shade">${face(k)}</span>`, `<b>???</b>An egg in ${a ? a.name : 'the ridge'}`); }).join(''), 'pack');
}
function openDress(k) {
  const w = wearOf(k), pick = (on, attr, icon, label, ok) => `<button class="pick ${on ? 'on' : ''}" ${attr} ${ok ? '' : 'disabled'}><span>${ok ? icon : '🔒'}</span><small>${label}</small></button>`;
  openPanel(k === 'leader' ? 'Dress your leader' : `Dress ${nameOf(k)}`, `<div class="dressTop">${face(k === 'leader' ? FORMS[S.form].skin : k, 'face large')}${k === 'leader' ? '' : `<div class="namer"><button class="sq" data-name="-1">◀</button><b>${nameOf(k)}</b><button class="sq" data-name="1">▶</button></div>`}</div><h3>Hats</h3><div class="grid">` + pick(!w.hat, 'data-hat=""', '🚫', 'No hat', true) + Object.entries(HATS).map(([h, [ic, n]]) => pick(w.hat === h, `data-hat="${h}"`, ic, n, S.hats.includes(h))).join('') + '</div><h3>Colours</h3><div class="grid">' + Object.entries(COLOURS).map(([c, [n, , g]]) => pick(w.colour === c, `data-colour="${c}"`, `<i class="dot" style="background:${g === 'rainbow' ? 'conic-gradient(#ff5a7a,#ffe24a,#6fe36a,#5ac8ff,#b88aff,#ff5a7a)' : g || '#fff'}"></i>`, n, c === 'none' || S.colours.includes(c))).join('') + '</div><p class="hint">Earn hats and colours by finishing missions. <button class="link" id="packBack">Back to your pack</button></p>', 'dress'); openDress.k = k;
}
function openHome() {
  openPanel('Build up your home', Object.entries(BUILD).map(([k, b]) => { const l = S.build[k], c = b.cost[l]; return row(b.icon, `<b>${b.name}</b>${b.says[l]}<br>${stars(l, b.cost.length)}`, `<button data-build="${k}" ${c === undefined || S.amber < c ? 'disabled' : ''}>${c === undefined ? 'Best!' : c + ' 🔶'}</button>`); }).join('') + `<p class="hint">Find amber by beating bigger rivals and finishing missions.</p>`, 'home');
}
function openMap() {
  openPanel('Raptor Ridge', '<div class="map">' + AREAS.slice().reverse().map(a => { const open = a.i <= S.gates, here = leader.area === a.i, done = starsOf(a.i), all = MISSIONS[a.i].length; return `<div class="area ${a.id} ${open ? '' : 'locked'}"><div class="aIc">${open ? a.icon : '<img class="ui" src="ui/gate.webp" alt="Locked">'}</div><div class="mid"><b>${a.name}</b>${open ? `⭐ ${done}/${all}${S.beaten.includes(a.boss) ? ' 🏆' : ''}${here ? ' <em>You are here</em>' : ''}` : `Beat ${BOSSES[AREAS[a.i - 1].boss].name} to open the gate`}</div>${open ? `<div class="btns"><button data-go="${a.i}">${a.i ? '⛺' : '🏠'} Go</button>${S.beaten.includes(a.boss) ? `<button data-boss="${a.i}">👑 Again</button>` : ''}</div>` : ''}</div>`; }).join('') + '</div>', 'map');
}
function hopTo(x, z) { closePanel(); const l = $('hop'); l.classList.add('on'); sfx.hop(); const i = areaAt(z); const go = () => { moveTo(x, z); leader.area = i; for (const k in boosts) if (k === 'freeze') delete boosts[k]; setTimeout(() => l.classList.remove('on'), 250); fx.burst(x, 1, z, { n: 40, colors: RAINBOW, speed: 6, up: 8, time: 1, size: 1.2 }); }; paused = true; Promise.all([needArea(i), new Promise(r => setTimeout(r, TEST ? 0 : 450))]).then(() => { paused = false; go(); }); if (TEST) { paused = false; go(); } }
function openMenu() {
  openPanel('Settings', row('🎚️', `<b>How hard</b>${DIFF[S.diff].name}`, '<button id="diffBtn">Change</button>') + row(store.db.sound ? '🔊' : '🔇', '<b>Sound</b>', `<button id="muteBtn">${store.db.sound ? 'On' : 'Off'}</button>`) + row('🔭', `<b>View</b>${['Close', 'Normal', 'Far'][store.db.view + 1]}`, '<button id="viewBtn">Change</button>') + row('🖼️', `<b>Picture</b>${quality.light ? 'Lighter, for older iPads' : 'Full'}`, '<button id="lightBtn">Change</button>') + row('💾', '<b>Your games</b>Saved by itself as you play', '<button id="gamesBtn">Go back</button>') + `<p class="hint">Drag anywhere to run. Hold a second finger to sprint. <br><span id="version">${window.Update && window.Update.about() || $('ver').textContent}</span></p>`, 'menu');
}
$('panelBody').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const D = b.dataset;
  if (D.u) { const u = UPG.find(x => x.id === D.u), c = stat.cost(u); if (S.food < c) return; S.food -= c; const was = stat.maxHp(); S.upg[u.id]++; if (u.id === 'health') S.hp = Math.min(stat.maxHp(), S.hp + stat.maxHp() - was + stat.maxHp() * .2); sfx.grow(); fx.burst(leader.x, .3, leader.z, { n: 22, colors: ['#6fe36a', '#d8ffb0', '#fff6b0'], speed: .6, up: 6, time: 1, size: 1.1, g: -1, ring: 1.4 }); missionEvent('grow'); checkMission(); openGrow(); grewStronger(); drawHud(); save(); }
  else if (D.build) { const k = D.build, c = BUILD[k].cost[S.build[k]]; if (!(S.amber >= c)) return; S.amber -= c; S.build[k]++; sfx.build(); confetti(14); homeLook(); missionEvent('build'); openHome(); drawHud(); save(); }
  else if (D.train) { const k = D.train, c = TRAIN[S.train[k] || 0]; if (!(S.crystals >= c)) return; S.crystals -= c; S.train[k] = (S.train[k] || 0) + 1; sfx.evolve(); missionEvent('train'); openPack(); drawHud(); save(); }
  else if (D.out) { const k = D.out; if (S.out.includes(k)) S.out = S.out.filter(q => q !== k); else if (S.out.length < stat.slots()) S.out.push(k); else return; loadSkins([k]).then(syncPack); sfx.chirp(); openPack(); save(); }
  else if (D.dress) openDress(D.dress); else if (b.id === 'packBack') openPack();
  else if (D.name) { const k = openDress.k, i = NAMES.indexOf(nameOf(k)); wearOf(k).name = NAMES[(i + +D.name + NAMES.length) % NAMES.length]; openDress(k); save(); }
  else if (D.hat !== undefined) { wearOf(openDress.k).hat = D.hat || null; redress(openDress.k); sfx.coin(); openDress(openDress.k); save(); } else if (D.colour) { wearOf(openDress.k).colour = D.colour; redress(openDress.k); sfx.twinkle(5); openDress(openDress.k); save(); }
  else if (D.go) { const c = AREAS[+D.go].camp; hopTo(c.x, c.z + 5); } else if (D.boss) rematch(+D.boss);
  else if (b.id === 'diffBtn') { S.diff = (S.diff + 1) % 3; creatures.forEach(c => { const f = c.hp / c.maxHp; c.maxHp = c.k.hp * DIFF[S.diff].hp; c.hp = f * c.maxHp; }); openMenu(); save(); }
  else if (b.id === 'muteBtn') { store.db.sound = !store.db.sound; store.put(); openMenu(); sfx.coin(); } else if (b.id === 'viewBtn') { store.db.view = store.db.view === 1 ? -1 : store.db.view + 1; store.put(); openMenu(); } else if (b.id === 'gamesBtn') { save(); location.reload(); }
  else if (b.id === 'lightBtn') { save(); quality.choose(!quality.light); try { localStorage.removeItem('raptor-ridge-sharp'); } catch (err) { } location.reload(); }
});
$('growBtn').addEventListener('click', openGrow); $('packBtn').addEventListener('click', openPack); $('homeBtn').addEventListener('click', openHome); $('mapBtn').addEventListener('click', openMap); $('menuBtn').addEventListener('click', openMenu);
// what the home looks like after building: extra nests, a shinier bot and a lookout tower
function homeLook() {
  for (let i = extras.length - 1; i >= 0; i--) if (extras[i].home) { scene.remove(extras[i].g); extras.splice(i, 1); }
  for (let i = 0; i < S.build.nests; i++) extras.push({ g: makeNest([V2(-13, 3), V2(-11, -7), V2(3, 14)][i], 2, null), home: true }); bot.body.color.set(['#cfd6dc', '#bfe0ff', '#b8f0c0', '#ffe08a', '#ffb4d8', '#d0b0ff', '#ffcf3a'][S.build.bot]);
  if (S.build.look) { const g = new THREE.Group(), w = new THREE.MeshLambertMaterial({ color: '#8a5e36' }), h = 2.5 + S.build.look * 1.1; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.13, .17, h, 6), w); l.position.set(x, h / 2, z); g.add(l); } const f = new THREE.Mesh(new THREE.BoxGeometry(2.7, .2, 2.7), w); f.position.y = h; const r = new THREE.Mesh(new THREE.ConeGeometry(2.2, 1.4, 4), new THREE.MeshLambertMaterial({ color: '#e8574a' })); r.rotation.y = Math.PI / 4; r.position.y = h + 2.4; g.add(f, r); for (const x of [-1, 1]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 1.7, 6), w); l.position.set(x, h + .9, 1); g.add(l); } g.position.set(17, 0, 7); scene.add(g); extras.push({ g, home: true }); }
}

// ---------- the loop ----------
let last = 0, hudT = 0, saveT = 0, twinkT = 0, fpsT = 0, fpsN = 0, slowN = 0;
function twinkle() {
  const j = n => (Math.random() - .5) * n, soft = (x, y, z, colors, o = {}) => fx.burst(x, y, z, { n: 1, colors, speed: .2, up: .8, time: .8, size: 1, g: -.5, ...o }), close = p => Math.abs(p.z - leader.z) < 36;
  for (const e of eggs) if (!e.taken && close(e)) soft(e.x + j(1.4), .6 + Math.random() * 1.6, e.z + j(1.4), WHITE); for (const p of pickups) if (p.sp.visible && close(p)) soft(p.x + j(1.6), .5 + Math.random() * 1.6, p.z + j(1.6), GOLD); for (const c of creatures) if (c.gold && c.alive && close(c)) soft(c.x + j(3), 1 + Math.random() * 2.5, c.z + j(3), GOLD, { size: 1.2 }); for (const e of extras) if (e.spin && close(e.g.position)) soft(e.g.position.x + j(1.6), 1 + Math.random() * 1.6, e.g.position.z + j(1.6), GOLD);
  for (const l of land) if (l && l.camp && close(l.camp.fire)) soft(l.camp.fire.x + j(.7), .5, l.camp.fire.z + j(.7), ['#ff7a2a', '#ffc84a'], { up: 3, size: 1.5, n: 2 });
  if (sky.night > .4 && Math.random() < .8) soft(leader.x + j(34), .6 + Math.random() * 2, leader.z + j(40), leader.area === 3 ? ['#ffb04a'] : ['#e8ff8a', '#fff6a0'], { time: 2.2, speed: 1, up: .3, size: .8, g: 0 });
  if (leader.area !== 3 && Math.random() < .4) soft(leader.x + j(30), 6 + Math.random() * 3, leader.z + j(30), [['#7ecb4a', '#e8b84a'], ['#ffdca0', '#e8b070'], ['#8ae08a', '#c8f0a0']][leader.area], { speed: 1.5, up: -.4, time: 3.2, size: .45, g: 1.1, puff: true });
  if (Object.keys(boosts).length) fx.burst(leader.x, .4, leader.z, { n: 1, colors: RAINBOW, speed: .5, up: 2.5, time: .7, size: .9, g: -1, ring: 1 });
}
function step(dt) {
  if (cine > 0) cine -= dt;
  if (!paused) {
    for (let i = timers.length - 1; i >= 0; i--) if ((timers[i].t -= dt) <= 0) timers.splice(i, 1)[0].fn();
    updateLand(dt); updatePlants(dt); updateButterflies(dt, performance.now()); updateLeader(dt); updatePals(dt); updateRivals(dt); updateBosses(dt); updatePieces(dt); updateBot(dt); updatePlaces(dt); S.x = leader.x; S.z = leader.z; S.time = sky.time;
    const c = curMission(); if (c && c.s.ready) { readyT += dt; if (readyT > 5) { readyT = 0; claim(); } } twinkT -= dt; if (twinkT <= 0) { twinkT = .22; twinkle(); }
  }
  sky.update(paused ? 0 : dt, AREAS[leader.area], leader, renderer.domElement.height); fx.update(dt, renderer.domElement.height * 1.45); updateCamera(dt); hudT -= dt; if (hudT <= 0) { hudT = .1; checkMission(); const c = curMission(); if ((c ? c.a + ':' + c.s.i : '') !== drawMission.key) drawMission(); drawHud(); }
  if (window.__noDraw) return; drawOverlays(dt); renderer.render(scene, camera);
}
function frame(t) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (!playing) return; step(dt); if (document.hidden) return;
  if (!paused) { saveT += dt; if (saveT > 6) { saveT = 0; save(); } }
  // if the device is slow, lower the sharpness a little and remember it
  fpsT += dt; fpsN++; if (fpsT > 3) { const fps = fpsN / fpsT; fpsT = fpsN = 0; if (paused) return; slowN = fps < 32 && pixelCap <= 1 ? slowN + 1 : 0; if (slowN > 3) quality.slow(); const low = quality.light ? .75 : 1; if (fps < 42 && pixelCap > low) { pixelCap = fps < 24 && pixelCap > 1 ? 1 : Math.max(low, pixelCap - .25); try { localStorage.setItem('raptor-ridge-sharp', pixelCap); } catch (e) { } resize(); } }
}
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) save(); }); window.addEventListener('pagehide', () => { if (playing) save(); });

// ---------- start screen: pick a picture, then a saved game ----------
let pickP = null;
function showPlayers() {
  $('startBody').innerHTML = `<p class="ask">Who is playing?</p><div class="players">${PLAYERS.map(p => { const n = store.games(p).length; return `<button data-p="${p}">${face(p)}${n ? '<em>⭐</em>' : ''}</button>`; }).join('')}</div>`; pickP = null;
}
function showGames(p) {
  pickP = p; const g = store.games(p); if (!g.length) return showDiffs(p);
  $('startBody').innerHTML = `<div class="who">${face(p)}<button class="link" data-act="back">Not you?</button></div><div class="games">` + g.map((q, i) => { const s = tidy(q.S), a = s.gates; return `<div class="game"><button class="play" data-play="${q.id}"><span>▶</span><span class="gm"><b>${AREAS[a].icon} ${AREAS[a].name}</b><small>Level ${levelOf(s)} · ⭐ ${s.mis.reduce((t, m) => t + m.i, 0)} · ${DIFF[s.diff].name}</small></span></button><button class="sq" data-act="copy" data-id="${q.id}" aria-label="Copy">📄</button><button class="sq" data-act="file" data-id="${q.id}" aria-label="Save to a file">💾</button><button class="sq" data-act="del" data-id="${q.id}" aria-label="Delete">🗑️</button></div>`; }).join('') + `</div><div class="gameBtns">${g.length < MAX ? '<button data-act="new">➕ New game</button>' : ''}<button data-act="open">📂 Open a file</button></div>`;
}
function showDiffs(p) { $('startBody').innerHTML = `<div class="who">${face(p)}<button class="link" data-act="back">Not you?</button></div><div id="diffs"><button data-d="0"><span><img class="ui" src="ui/egg1.webp" alt=""></span><b>Easy</b></button><button data-d="1"><span><img class="ui" src="ui/pack.webp" alt=""></span><b>Medium</b></button><button data-d="2"><span><img class="ui" src="ui/power.webp" alt=""></span><b>Hard</b></button></div>${store.games(p).length ? '' : '<div class="gameBtns"><button data-act="open">📂 Open a file</button></div>'}`; }
$('startBody').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const D = b.dataset, p = pickP;
  if (D.p) { pickP = D.p; showGames(D.p); } else if (D.act === 'back') showPlayers(); else if (D.act === 'new') showDiffs(p); else if (D.act === 'copy') { store.copy(p, D.id); showGames(p); } else if (D.act === 'file') store.file(p, D.id);
  else if (D.act === 'del') { if (b.classList.contains('sure')) { store.remove(p, D.id); if (store.games(p).length) showGames(p); else showPlayers(); } else { b.classList.add('sure'); b.textContent = 'Sure?'; setTimeout(() => { b.classList.remove('sure'); b.textContent = '🗑️'; }, 3000); } }
  else if (D.act === 'open') { const f = $('file'); f.value = ''; f.onchange = async () => { const g = f.files[0] && await store.open(p, f.files[0]); if (g) showGames(p); else startMsg('That file did not open as a saved game.'); }; f.click(); }
  else if (D.play) start(p, D.play); else if (D.d !== undefined) { const g = store.add(p, fresh(+D.d)); if (g) start(p, g.id); else startMsg('This player has six saved games already. Delete one first.'); }
});
function startMsg(t) { const m = $('loading'); m.textContent = t; m.classList.remove('hidden'); setTimeout(() => m.classList.add('hidden'), 3500); }
const start = (p, id) => begin(p, id).catch(e => { Trouble.tell('Something went wrong while the game was starting.', e.message); console.error(e); });
async function begin(p, id) {
  const g = store.find(p, id); S = tidy(g.S); who = { p, id }; $('startBody').classList.add('hidden'); $('loading').classList.remove('hidden'); $('loading').textContent = 'Waking the dinosaurs…';
  await loadSkins([FORMS[S.form].skin, ...S.friends]); if (FORMS[S.form + 1]) loadSkins([FORMS[S.form + 1].skin]);
  const a = areaAt(clamp(S.z, MAP.minZ, MAP.maxZ)); if (a > S.gates) { S.x = 0; S.z = 6; } startWorld(); await needArea(leader.area); await picturesIn(6000); save(); go();
}
// waits until every picture asked for so far has arrived, but never longer than ms
const loading = { n: 0 }; THREE.DefaultLoadingManager.onStart = (u, done, all) => loading.n = all - done; THREE.DefaultLoadingManager.onProgress = (u, done, all) => loading.n = all - done;
async function picturesIn(ms) { const end = performance.now() + ms; while (loading.n > 0 && performance.now() < end) await new Promise(r => setTimeout(r, 60)); }
function startWorld() {
  leader = { x: S.x, z: S.z, rot: Math.PI, moving: false, hitT: 0, target: null, hurtT: 0, d: null, r: 1, area: areaAt(S.z) }; setLeader(); sky.time = S.time; updateLand.at = leader.area;
  makeNest(HOME.nest, 3.6); HOME.nests.forEach(n => makeNest(n, 2.6, '#fff0b8')); farm = makeFarm(HOME.farm); bot = makeBot(); bot.x = leader.x + 3; bot.z = leader.z + 2; carriedMesh = makeEgg(); carriedMesh.visible = false; scene.add(carriedMesh); makeButterflies(); S.beaten.forEach(k => makeTrophy(AREAS.findIndex(a => a.boss === k))); homeLook(); syncPack(); moveTo(leader.x, leader.z);
}
function go() { $('start').classList.add('hidden'); $('hud').classList.remove('hidden'); playing = true; paused = false; drawMission(); drawHud(); updateCamera(0, true); if (curMission() && S.mis[0].i === 0 && S.mis[0].p === 0) banner('Drag to run!', 'Bump into rivals and follow the arrow'); }
async function boot() {
  await loadModels(p => $('loading').textContent = `Waking the dinosaurs… ${Math.round(p * 100)}%`); if (TEST) await loadSkins([...FORMS.map(f => f.skin), ...Object.keys(PALS), ...Object.keys(RIVALS), ...Object.keys(BOSSES)]);
  $('loading').classList.add('hidden'); if (store.db.last && store.find(store.db.last.p, store.db.last.id)) showGames(store.db.last.p); else showPlayers();
  if (!TEST) requestAnimationFrame(frame);
  window.__game = { info: renderer.info, stick, keys, stat, step: dt => { if (playing) step(dt); }, land, creatures, pals, pieces, eggs, spots: HOME, attackHit, giveBoost, missionTarget, curMission, claim, missionEvent, needArea, moveTo, openGate, hopTo, rematch, special, sky, updateCamera, openMap, openPack, openDress, openHome, openGrow, openMenu, closePanel, boosts, get S() { return S; }, get leader() { return leader; }, get paused() { return paused; }, start(diff = 1, patch = {}) { S = tidy(Object.assign(fresh(diff), patch)); startWorld(); needArea(leader.area); go(); } }; window.__ready = true; Trouble.clear();
}
boot().catch(e => { Trouble.tell('Something went wrong while the game was starting.', e.message); console.error(e); });
