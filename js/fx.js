// Sparkles for Raptor Ridge: one small pool of glowing stars, drawn in a single pass,
// so bursts stay cheap on an older iPad.
import * as THREE from '../lib/three.module.js';
import { quality } from './quality.js';

export function makeFx(scene, max = 260) {
  const pos = new Float32Array(max * 3), col = new Float32Array(max * 3), size = new Float32Array(max), fade = new Float32Array(max);
  const vel = new Float32Array(max * 3), life = new Float32Array(max), span = new Float32Array(max), grav = new Float32Array(max), big = new Float32Array(max), soft = new Float32Array(max);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(size, 1)); geo.setAttribute('fade', new THREE.BufferAttribute(fade, 1)); geo.setAttribute('soft', new THREE.BufferAttribute(soft, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false,
    uniforms: { uScale: { value: 600 } },
    vertexShader: `attribute float size; attribute float fade; attribute float soft; attribute vec3 color; varying vec3 vC; varying float vF; varying float vS; uniform float uScale;
      void main() { vC = color; vF = fade; vS = soft; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `precision mediump float; varying vec3 vC; varying float vF; varying float vS;
      void main() {
        vec2 p = gl_PointCoord - .5; float d = length(p);
        float glow = max(0., 1. - d * 2.); glow *= glow;
        float ray = max(0., 1. - abs(p.x) * 14.) * max(0., 1. - abs(p.y) * 2.) + max(0., 1. - abs(p.y) * 14.) * max(0., 1. - abs(p.x) * 2.);
        // soft = a plain puff of dust, with no star rays or white centre
        float a = mix(clamp(glow * 1.2 + ray, 0., 1.), smoothstep(.5, .15, d) * .55, vS) * vF; if (a < .02) discard;
        vec3 c = mix(vC, vec3(1.), clamp(glow * glow * 1.6 + ray * .7, 0., 1.) * (1. - vS));
        gl_FragColor = vec4(c, a);
#include <colorspace_fragment>
      }`,
  });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 9; scene.add(pts);
  let next = 0; const c = new THREE.Color();
  // n stars at (x, y, z). colors = list to pick from; speed = how fast they fly out; up = extra lift;
  // time = how long they last; size = how big; g = how hard they fall (below 0 floats up); ring = start on a circle of this radius
  function burst(x, y, z, { n = 10, colors = ['#fff6b0'], speed = 4, up = 3, time = .7, size: s = .9, g = 9, ring = 0, puff = false } = {}) {
    if (quality.light) n = Math.ceil(n * .5);
    for (let k = 0; k < n; k++) {
      const i = next; next = (next + 1) % max;
      const a = Math.random() * 6.283, r = Math.sqrt(Math.random()), sp = speed * (.4 + r * .6);
      pos[i * 3] = x + Math.cos(a) * ring; pos[i * 3 + 1] = y + Math.random() * .4; pos[i * 3 + 2] = z + Math.sin(a) * ring;
      vel[i * 3] = Math.cos(a) * sp; vel[i * 3 + 1] = up * (.5 + Math.random() * .8); vel[i * 3 + 2] = Math.sin(a) * sp;
      c.set(colors[Math.floor(Math.random() * colors.length)]); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      span[i] = life[i] = time * (.6 + Math.random() * .6); big[i] = s * (.6 + Math.random() * .7); grav[i] = g; soft[i] = puff ? 1 : 0;
    }
  }
  function update(dt, viewHeight) {
    mat.uniforms.uScale.value = viewHeight;
    let live = false;
    for (let i = 0; i < max; i++) {
      if (life[i] <= 0) { if (fade[i] !== 0) { fade[i] = 0; size[i] = 0; live = true; } continue; }
      live = true; life[i] -= dt; const t = Math.max(0, life[i] / span[i]);
      vel[i * 3 + 1] -= grav[i] * dt; const drag = 1 - 1.6 * dt; vel[i * 3] *= drag; vel[i * 3 + 2] *= drag;
      pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] = Math.max(.05, pos[i * 3 + 1] + vel[i * 3 + 1] * dt); pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
      fade[i] = Math.min(1, t * 2.2); size[i] = big[i] * (.35 + .65 * Math.sin(Math.min(1, (1 - t) * 4) * 1.57)) * (soft[i] ? 1 + (1 - t) * .8 : .75 + .25 * Math.sin(life[i] * 30 + i));
    }
    pts.visible = live;
    if (live) { geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = geo.attributes.size.needsUpdate = geo.attributes.fade.needsUpdate = geo.attributes.soft.needsUpdate = true; }
  }
  return { burst, update };
}
