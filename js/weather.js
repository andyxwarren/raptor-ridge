// The sky of Raptor Ridge: day and night, and each area's own weather. One small cloud of points that follows the camera.
import * as THREE from '../lib/three.module.js';
import { quality } from './quality.js';
import { landLight, landTime } from './land.js';

const C = c => new THREE.Color(c);
// how each time of day looks: sun colour and strength, sky colour, tint of the air, tint of the land
const TIMES = [
  { at: 0, sun: C('#fff2d8'), pow: 1.35, sky: C('#ffffff'), air: C('#ffffff'), land: new THREE.Color(1.12, 1.1, 1.02), night: 0 },
  { at: .5, sun: C('#fff2d8'), pow: 1.35, sky: C('#ffffff'), air: C('#ffffff'), land: new THREE.Color(1.12, 1.1, 1.02), night: 0 },
  { at: .62, sun: C('#ffb46a'), pow: 1.4, sky: C('#ffdcc0'), air: C('#ffcfa6'), land: new THREE.Color(1.16, 1.0, .84), night: 0 },
  { at: .72, sun: C('#a8c0ff'), pow: 1.05, sky: C('#b4c4ff'), air: C('#46589a'), land: new THREE.Color(.62, .72, 1.0), night: 1 },
  { at: .9, sun: C('#a8c0ff'), pow: 1.05, sky: C('#b4c4ff'), air: C('#46589a'), land: new THREE.Color(.62, .72, 1.0), night: 1 },
  { at: 1, sun: C('#fff2d8'), pow: 1.35, sky: C('#ffffff'), air: C('#ffffff'), land: new THREE.Color(1.12, 1.1, 1.02), night: 0 },
];
const DAY = 420;      // seconds for a whole day
// kind: size of a drop, colour, how it moves, how many, how often it comes
const WEATHER = {
  meadow: { kind: 1, color: '#dff0ff', vel: [1.5, -34, 1], n: 1, often: .3, name: 'shower' },
  canyon: { kind: 0, color: '#ffe6b8', vel: [16, -.6, 3], n: .6, often: .45, name: 'sandy wind' },
  swamp: { kind: 1, color: '#e4fff4', vel: [1, -30, 0], n: 1, often: .55, name: 'rain' },
  ember: { kind: 2, color: '#ffb46a', vel: [1.5, 2.2, .5], n: .8, often: 1, name: 'embers' },
};
export function makeSky(scene) {
  const hemi = new THREE.HemisphereLight(0xffffff, 0xb9c2a0, 1.35), sun = new THREE.DirectionalLight(0xfff2d8, 1.35); scene.add(hemi, sun);
  const N = 420, seed = new Float32Array(N * 3); for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(seed, 3));
  const U = { uMid: { value: new THREE.Vector3() }, uMove: { value: new THREE.Vector3() }, uColor: { value: new THREE.Color() }, uKind: { value: 1 }, uAmount: { value: 0 }, uScale: { value: 600 }, uTime: { value: 0 } };
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `uniform vec3 uMid,uMove; uniform float uKind,uScale,uAmount,uTime; varying float vA;
      void main(){ vec3 box = vec3(64.,24.,64.); vec3 p = mod(position*box + uMove - uMid, box) - box*vec3(.5,0.,.5) + uMid; if (uKind > 1.5) p.x += sin(uTime*2. + position.y*40.)*.6;
        vA = step(position.x*.999, uAmount) * (uKind > 1.5 ? .5+.5*sin(uTime*6. + position.z*60.) : 1.); vec4 mv = viewMatrix * vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = uScale*(uKind > .5 && uKind < 1.5 ? .9 : uKind > 1.5 ? .2 : .32)/-mv.z; }`,
    fragmentShader: `precision highp float; uniform vec3 uColor; uniform float uKind; varying float vA;
      void main(){ vec2 p = gl_PointCoord - .5; float a; if (uKind < .5) a = max(0.,1.-abs(p.y)*16.)*max(0.,1.-abs(p.x)*2.)*.7; else if (uKind < 1.5) a = max(0.,1.-abs(p.x)*22.)*max(0.,1.-abs(p.y)*2.)*.65; else a = max(0.,1.-length(p)*2.)*1.4;
        a *= vA; if (a < .02) discard; gl_FragColor = vec4(uColor, min(a,1.));
#include <colorspace_fragment>
      }`,
  })); pts.frustumCulled = false; pts.renderOrder = 8; scene.add(pts);
  let t = 20, cur = null, amount = 0, spell = 0, on = false; const air = new THREE.Color('#9ad0ee'), want = new THREE.Color();
  return {
    night: 0, get raining() { return amount > .4 && U.uKind.value === 1; }, set time(v) { t = v; }, get time() { return t; },
    update(dt, area, mid, viewH) {
      t += dt; const p = (t % DAY) / DAY; let i = 0; while (i < TIMES.length - 2 && TIMES[i + 1].at <= p) i++;
      const a = TIMES[i], b = TIMES[i + 1], k = THREE.MathUtils.smoothstep(p, a.at, b.at);
      sun.color.copy(a.sun).lerp(b.sun, k); sun.intensity = a.pow + (b.pow - a.pow) * k; hemi.color.copy(a.sky).lerp(b.sky, k); landLight.value.copy(a.land).lerp(b.land, k); this.night = a.night + (b.night - a.night) * k;
      sun.position.set(-6 - this.night * 4, 12, 5); landTime.value += dt;
      want.set(area.air).multiply(new THREE.Color().copy(a.air).lerp(b.air, k)); air.lerp(want, Math.min(1, dt * 1.2)); scene.background.copy(air); scene.fog.color.copy(air);
      // weather comes and goes in spells of about 40 seconds
      const w = WEATHER[area.id]; if (cur !== w) { amount = Math.max(0, amount - dt * 1.5); if (amount <= 0) { cur = w; spell = 8 + Math.random() * 15; on = w.often >= 1; U.uKind.value = w.kind; U.uColor.value.set(w.color); } }
      else { spell -= dt; if (spell <= 0) { on = Math.random() < w.often; spell = 30 + Math.random() * 25; } amount += ((on ? w.n : 0) - amount) * Math.min(1, dt * .6); }
      if (cur) { U.uMove.value.x += cur.vel[0] * dt; U.uMove.value.y += cur.vel[1] * dt; U.uMove.value.z += cur.vel[2] * dt; }
      U.uAmount.value = amount; U.uMid.value.set(mid.x, 0, mid.z); U.uScale.value = viewH * 1.45; U.uTime.value += dt; pts.visible = amount > .02; geo.setDrawRange(0, quality.light ? 170 : N);
    },
  };
}
