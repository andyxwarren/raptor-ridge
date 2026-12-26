// Boss fights. Every attack first draws a red, orange or green shape on the ground, so a child can see where not to stand.
// Each attack is a small script: "yield* wait(t)" means carry on t seconds later.
import * as THREE from '../lib/three.module.js?v=b730f5a419';
import { playAnim, emojiSprite, glowDisc } from './world.js?v=a10963d3f5';

function* wait(t, each) { while (t > 0) { const dt = yield; t -= dt; if (each) each(dt, t); } }

export function makeBosses(G) {     // G: { scene, fx, sfx, leader(), hurt(n), shake(n), pop(x,z,text,color), diff(), banner }
  const { scene, fx, sfx } = G, pools = {}, hazards = [];
  const tex = draw => { const c = document.createElement('canvas'); c.width = c.height = 256; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const TEX = {
    ring: tex(g => { g.fillStyle = 'rgba(255,255,255,.3)'; g.strokeStyle = '#fff'; g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.stroke(); }),
    lane: tex(g => { g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(6, 0, 244, 256); g.fillStyle = '#fff'; g.fillRect(0, 0, 14, 256); g.fillRect(242, 0, 14, 256); g.globalAlpha = .6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(60, i * 64 + 56); g.lineTo(128, i * 64 + 14); g.lineTo(196, i * 64 + 56); g.lineTo(128, i * 64 + 36); g.fill(); } }),
    cone: tex(g => { g.fillStyle = 'rgba(255,255,255,.35)'; g.strokeStyle = '#fff'; g.lineWidth = 8; g.beginPath(); g.moveTo(128, 252); g.arc(128, 252, 244, -Math.PI / 2 - .5, -Math.PI / 2 + .5); g.closePath(); g.fill(); g.stroke(); }),
    pool: tex(g => { const r = g.createRadialGradient(128, 128, 20, 128, 128, 124); r.addColorStop(0, '#fff'); r.addColorStop(.8, 'rgba(255,255,255,.85)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }),
  };
  function mark(kind, color) {
    const pool = pools[kind] = pools[kind] || []; let m = pool.find(o => !o.visible);
    if (!m) { const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2); if (kind === 'lane' || kind === 'cone') { geo.rotateY(Math.PI); geo.translate(0, 0, .5); } m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: TEX[kind], transparent: true, depthWrite: false })); m.renderOrder = 1; scene.add(m); pool.push(m); }
    m.visible = true; m.material.color.set(color); m.material.opacity = .9; m.rotation.y = 0; return m;
  }
  const spikeGeo = new THREE.ConeGeometry(.9, 4.2, 6), spikeMats = {}; spikeGeo.translate(0, 2.1, 0);
  // a warning circle that goes off after T seconds
  function circle(x, z, r, T, color, fire) { const m = mark('ring', color); m.position.set(x, .08, z); hazards.push({ m, x, z, r, t: T, T, fire }); }
  function clear() { for (const h of hazards) { h.m.visible = false; if (h.spike) scene.remove(h.spike); } hazards.length = 0; for (const k in pools) for (const m of pools[k]) m.visible = false; }
  const L = () => G.leader(), dist = (a, x, z) => Math.hypot(a.x - x, a.z - z), pulse = m => { m.material.opacity = .55 + .45 * Math.sin(performance.now() / 70); };
  const warn = b => [2, 1.5, 1.1][G.diff()] * (b.angry ? .8 : 1), DUST = ['#e8d2a8', '#ffffff', '#c9a878'];
  const inside = (b, x, z, pad) => { const dx = x - b.arena.x, dz = z - b.arena.z, d = Math.hypot(dx, dz), m = b.arena.r - pad; return d > m ? { x: b.arena.x + dx / d * m, z: b.arena.z + dz / d * m } : { x, z }; };

  const MOVES = {
    *stomp(b) {
      const l = L(), x = l.x, z = l.z, T = warn(b); let go = false; circle(x, z, 4.8, T, '#ff3a2a', () => { go = true; }); sfx.warn(); sfx.roar(1, .09); playAnim(b.d, 'Jump', .1, true);
      yield* wait(T); sfx.stomp(); G.shake(.5); fx.burst(x, .3, z, { n: 28, colors: DUST, speed: 9, up: 3, time: .7, size: 1.3, ring: 2 }); if (dist(L(), x, z) < 4.8) G.hurt(b.k.atk); playAnim(b.d, 'Idle', .2);
    },
    *spin(b) {
      const r = Math.max(8, b.k.len * .5), T = warn(b); circle(b.x, b.z, r, T, '#ffa01a'); sfx.warn(); sfx.roar(.9, .08); yield* wait(T);
      sfx.whoosh(); sfx.thud(); G.shake(.45); fx.burst(b.x, .4, b.z, { n: 36, colors: ['#e8d2a8', '#ffffff', '#ffb46a'], speed: 14, up: 2, time: .7, size: 1.4, ring: 4 });
      const l = L(); if (dist(l, b.x, b.z) < r) { G.hurt(b.k.atk * .8); const a = Math.atan2(l.x - b.x, l.z - b.z); l.x += Math.sin(a) * 3; l.z += Math.cos(a) * 3; }
      yield* wait(.7, dt => { b.rot += dt * 9; });
    },
    *charge(b) {
      const w = b.k.len * .42, T = warn(b) * 1.1, m = mark('lane', '#ff3a2a'); let a = b.rot; sfx.warn(); sfx.roar(.8, .1); playAnim(b.d, 'Attack', .1);
      yield* wait(T, (dt, left) => { const l = L(); if (left > T * .35) a = Math.atan2(l.x - b.x, l.z - b.z); b.rot = a; m.position.set(b.x, .07, b.z); m.rotation.y = a; m.scale.set(w, 1, 34); pulse(m); if (Math.random() < .4) fx.burst(b.x - Math.sin(a) * 3, .3, b.z - Math.cos(a) * 3, { n: 1, colors: DUST, speed: 3, up: 2, time: .5, size: 1.4, puff: true }); });
      m.visible = false; playAnim(b.d, 'Run', .08); b.d.mixer.timeScale = 2; let hit = false, gone = 0, stop = false; sfx.whoosh();
      while (!stop) { const dt = yield, s = 30 * dt; b.x += Math.sin(a) * s; b.z += Math.cos(a) * s; gone += s; fx.burst(b.x, .3, b.z, { n: 2, colors: DUST, speed: 4, up: 2, time: .6, size: 1.6, puff: true }); const l = L(); if (!hit && dist(l, b.x, b.z) < w * .55 + l.r) { hit = true; G.hurt(b.k.atk * 1.2); l.x += Math.cos(a) * 3.5; l.z -= Math.sin(a) * 3.5; } stop = gone > 36 || Math.hypot(b.x + Math.sin(a) - b.arena.x, b.z + Math.cos(a) - b.arena.z) > b.arena.r - 3; }
      const p = inside(b, b.x, b.z, 3); b.x = p.x; b.z = p.z; b.d.mixer.timeScale = 1; sfx.stomp(); sfx.dizzy(); G.shake(.6); fx.burst(b.x, 2, b.z, { n: 30, colors: DUST, speed: 8, up: 6, time: .8, size: 1.4 }); playAnim(b.d, 'Idle', .1);
      b.weak = true; b.stars.visible = true; G.pop(b.x, b.z, 'Dizzy! Go, go, go!', '#ffe24a'); yield* wait(3, dt => { b.stars.material.rotation += dt * 5; b.rot += Math.sin(performance.now() / 200) * dt; }); b.weak = false; b.stars.visible = false;
    },
    *bolts(b) {
      sfx.warn(); sfx.roar(.8, .08); playAnim(b.d, 'Jump', .1, true); const T = warn(b) * .9;
      for (let i = 0; i < 6; i++) { const l = L(), p = inside(b, l.x + (i ? (Math.random() - .5) * 7 : 0), l.z + (i ? (Math.random() - .5) * 7 : 0), 1), r = 3.1; circle(p.x, p.z, r, T, '#ffe21a', () => { bolt(p.x, p.z); if (dist(L(), p.x, p.z) < r) G.hurt(b.k.atk * .6); }); yield* wait(.42); }
      yield* wait(T);
    },
    *spikes(b) {
      sfx.warn(); sfx.roar(.9, .08); playAnim(b.d, 'Attack', .1, true); const T = warn(b), col = b.k.name === 'Inferno' ? '#ff6a1a' : '#5ad13a';
      for (let i = 0; i < 9; i++) { const l = L(), a = Math.random() * 6.283, d = i % 3 ? 2 + Math.random() * 8 : 0, p = inside(b, l.x + Math.cos(a) * d, l.z + Math.sin(a) * d, 1), r = 2.3; circle(p.x, p.z, r, T, '#ff3a2a', h => { spikeMats[col] = spikeMats[col] || new THREE.MeshLambertMaterial({ color: col, emissive: col, emissiveIntensity: .25, flatShading: true }); const s = new THREE.Mesh(spikeGeo, spikeMats[col]); s.position.set(p.x, 0, p.z); s.scale.y = .01; scene.add(s); hazards.push({ m: s, spike: s, t: .9, T: .9 }); sfx.thud(); fx.burst(p.x, .5, p.z, { n: 8, colors: [col, '#fff'], speed: 5, up: 4, time: .5, size: 1 }); if (dist(L(), p.x, p.z) < r) G.hurt(b.k.atk * .6); }); yield* wait(.16); }
      yield* wait(T);
    },
    *puddles(b) {
      sfx.warn(); playAnim(b.d, 'Attack', .1, true); const T = warn(b);
      for (let i = 0; i < 5; i++) { const l = L(), a = i * 1.26, d = i ? 5 : 0, p = inside(b, l.x + Math.cos(a) * d, l.z + Math.sin(a) * d, 2), r = 3; circle(p.x, p.z, r, T, '#7aff3a', () => { const m = mark('pool', '#6ae03a'); m.position.set(p.x, .06, p.z); m.scale.set(r * 2, 1, r * 2); hazards.push({ m, x: p.x, z: p.z, r, t: 6, T: 6, pool: b.k.atk * .22, tick: 0 }); fx.burst(p.x, .4, p.z, { n: 10, colors: ['#8aff4a', '#d8ffb0'], speed: 4, up: 5, time: .6, size: .9 }); sfx.pick(); }); yield* wait(.2); }
      yield* wait(T);
    },
    *fire(b) {
      const T = warn(b), R = 17, m = mark('cone', '#ff6a1a'); let a = b.rot; sfx.warn(); sfx.roar(1, .12); playAnim(b.d, 'Attack', .1, true);
      yield* wait(T, (dt, left) => { const l = L(); if (left > T * .3) a = Math.atan2(l.x - b.x, l.z - b.z); b.rot = a; m.position.set(b.x, .07, b.z); m.rotation.y = a; m.scale.set(R * 1.05, 1, R * 1.05); pulse(m); });
      let tick = 0; const turn = Math.sign(Math.sin(Math.atan2(L().x - b.x, L().z - b.z) - a)) || 1; sfx.fire(); G.shake(.3);
      yield* wait(1.7, dt => { a += turn * dt * .35; b.rot = a; m.rotation.y = a; m.material.opacity = .35; for (let i = 0; i < 4; i++) { const an = a + (Math.random() - .5) * .9, d = 3 + Math.random() * (R - 4); fx.burst(b.x + Math.sin(an) * d, .4 + Math.random(), b.z + Math.cos(an) * d, { n: 1, colors: ['#ff5a1a', '#ffb02a', '#ffe66a'], speed: 1, up: 3, time: .5, size: 2.4, g: -2 }); } tick -= dt; const l = L(), da = Math.atan2(l.x - b.x, l.z - b.z) - a; if (tick <= 0 && dist(l, b.x, b.z) < R && Math.abs(Math.atan2(Math.sin(da), Math.cos(da))) < .5) { tick = .45; G.hurt(b.k.atk * .4); } });
      m.visible = false;
    },
  };
  const boltMat = new THREE.MeshBasicMaterial({ color: '#fff6a0', transparent: true, opacity: .9 }), boltGeo = new THREE.CylinderGeometry(.16, .3, 14, 5);
  function bolt(x, z) { const m = new THREE.Mesh(boltGeo, boltMat); m.position.set(x, 7, z); m.rotation.z = .12; scene.add(m); hazards.push({ m, spike: m, still: true, t: .16, T: .16 }); sfx.zap(); G.shake(.2); fx.burst(x, .4, z, { n: 16, colors: ['#ffe24a', '#fff', '#8ad4ff'], speed: 8, up: 5, time: .5, size: 1.2 }); }

  function updateHazards(dt) {
    for (let i = hazards.length - 1; i >= 0; i--) {
      const h = hazards[i]; if (!h) continue;       // fainting clears the list part-way through
      h.t -= dt; const k = 1 - Math.max(0, h.t) / h.T;
      if (h.spike) { if (!h.still) h.m.scale.y = Math.max(.01, Math.min(1, k * 9) * Math.min(1, h.t * 5)); if (h.t <= 0) { scene.remove(h.spike); hazards.splice(i, 1); } continue; }
      if (h.pool) { h.m.material.opacity = Math.min(.75, h.t); h.tick -= dt; if (h.tick <= 0 && dist(L(), h.x, h.z) < h.r * .85) { h.tick = .5; G.hurt(h.pool); } if (h.t <= 0) { h.m.visible = false; hazards.splice(i, 1); } continue; }
      h.m.scale.setScalar(h.r * 2.14 * (.6 + .4 * Math.min(1, k * 3))); h.m.scale.y = 1; h.m.material.opacity = .5 + .5 * Math.sin(k * k * 40);
      if (h.t <= 0) { h.m.visible = false; hazards.splice(i, 1); if (h.fire) h.fire(h); }
    }
  }
  // one step of a boss's fight; near = the leader is in the ring
  function update(b, dt, near) {
    const l = L(), d = b.d;
    if (!near) { if (b.run) { b.run = null; b.weak = false; b.stars.visible = false; clear(); } b.pt = 1.5; b.d.mixer.timeScale = 1; playAnim(d, 'Idle'); const dx = b.sx - b.x, dz = b.sz - b.z, m = Math.hypot(dx, dz); if (m > .5) { b.x += dx / m * 6 * dt; b.z += dz / m * 6 * dt; } b.hp = Math.min(b.maxHp, b.hp + dt * b.maxHp * .05); if (b.hp > b.maxHp * .55) b.angry = false; return; }
    if (!b.angry && b.hp < b.maxHp * .5) { b.angry = true; sfx.roar(1, .15); G.shake(.5); G.pop(b.x, b.z, 'Grrr! He is cross now!', '#ff9a6a'); fx.burst(b.x, d.height * .8, b.z, { n: 30, colors: ['#ff4a2a', '#ffb02a'], speed: 6, up: 6, time: 1, size: 1.4 }); }
    if (b.run) { if (b.run.next(dt).done) { b.run = null; b.pt = [2.6, 1.9, 1.3][G.diff()] * (b.angry ? .75 : 1); playAnim(d, 'Idle', .2); } }
    else {
      let dr = Math.atan2(l.x - b.x, l.z - b.z) - b.rot; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); b.rot += dr * Math.min(1, dt * 2.5);
      const dx = b.sx - b.x, dz = b.sz - b.z, m = Math.hypot(dx, dz); if (m > 1) { b.x += dx / m * 3 * dt; b.z += dz / m * 3 * dt; playAnim(d, 'Walk'); } else playAnim(d, 'Idle');
      b.pt -= dt; if (b.pt <= 0) { const mv = b.k.moves[b.n++ % b.k.moves.length]; b.run = MOVES[mv](b); b.run.next(0); }
    }
  }
  return { update, updateHazards, clear, moves: MOVES };
}
