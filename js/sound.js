// Sound effects for Raptor Ridge. Every sound is made here from simple tones and hiss,
// so there are no sound files and nothing is borrowed from anywhere.
export function makeSound(isOff) {
  let ac, out, hiss;
  const ready = () => {
    if (isOff()) return false;
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5;
        out = ac.createGain(); out.gain.value = .8; out.connect(comp); comp.connect(ac.destination);
        hiss = ac.createBuffer(1, ac.sampleRate * .6, ac.sampleRate);
        const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ac.state === 'suspended') ac.resume();
      return true;
    } catch (e) { return false; }
  };
  // one note: f = pitch, d = length, type = wave, vol = loudness, to = pitch it slides to, at = delay, a = fade-in
  const note = (f, d, { type = 'sine', vol = .12, to = 0, at = 0, a = .005 } = {}) => {
    if (!ready()) return;
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .02);
  };
  // a bell-like note: the pitch plus two quieter, higher partials
  const bell = (f, d, vol = .1, at = 0) => { note(f, d, { type: 'sine', vol, at }); note(f * 2, d * .7, { type: 'sine', vol: vol * .4, at }); note(f * 3.01, d * .4, { type: 'sine', vol: vol * .18, at }); };
  // a puff of filtered hiss: thumps, whooshes and rumbles
  const puff = (d, { vol = .15, from = 1200, to = 200, at = 0, kind = 'lowpass', q = .7 } = {}) => {
    if (!ready()) return;
    const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = hiss; f.type = kind; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + d);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * .2, d + .05);
  };
  const SCALE = [1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637];   // a bright five-note scale
  const twinkle = (n = 6, at = 0, vol = .05) => { for (let i = 0; i < n; i++) bell(SCALE[Math.floor(Math.random() * SCALE.length)], .22, vol, at + i * .05 + Math.random() * .03); };
  let combo = 0, comboT = 0;
  return {
    wake: ready,
    tap: () => note(880, .05, { type: 'triangle', vol: .06, to: 1200 }),
    bonk: () => { const k = .9 + Math.random() * .25; note(210 * k, .11, { type: 'sine', vol: .16, to: 80 }); puff(.07, { vol: .09, from: 1800, to: 300 }); },
    // food pieces: each one a step higher when they come quickly, like running up a xylophone
    pick: () => { const now = performance.now(); combo = now - comboT < 450 ? Math.min(combo + 1, 14) : 0; comboT = now; bell(660 * Math.pow(1.0595, combo * 2 % 24 > 14 ? 14 : combo), .12, .07); },
    full: () => { note(330, .12, { type: 'triangle', vol: .09 }); note(262, .18, { type: 'triangle', vol: .09, at: .12 }); },
    drop: () => { bell(784, .16, .1); bell(1047, .2, .1, .08); bell(1568, .3, .08, .16); },
    coin: () => { bell(1319, .1, .08); bell(1976, .25, .08, .06); },
    win: () => { [523, 659, 784, 1047].forEach((f, i) => { bell(f, .3, .12, i * .11); note(f / 2, .25, { type: 'triangle', vol: .06, at: i * .11 }); }); bell(1319, .6, .1, .46); twinkle(8, .5); },
    ouch: () => { note(190, .16, { type: 'triangle', vol: .12, to: 95 }); puff(.08, { vol: .05, from: 700, to: 200 }); },
    boost: () => { note(330, .35, { type: 'triangle', vol: .09, to: 1320 }); puff(.3, { vol: .05, from: 500, to: 5000, kind: 'bandpass', q: 2 }); twinkle(6, .18); },
    dizzy: () => { note(900, .32, { type: 'sine', vol: .08, to: 300 }); note(1400, .08, { type: 'triangle', vol: .08, at: .3, to: 1900 }); puff(.1, { vol: .08, from: 2500, to: 600, at: .3 }); },
    warn: () => { note(110, .5, { type: 'sawtooth', vol: .05, to: 150 }); },
    stomp: () => { note(90, .45, { type: 'sine', vol: .35, to: 38 }); puff(.5, { vol: .22, from: 500, to: 60 }); },
    crack: () => { puff(.04, { vol: .12, from: 5000, to: 2500, kind: 'highpass' }); note(1500, .04, { type: 'square', vol: .03 }); },
    hatch: () => { puff(.12, { vol: .14, from: 4000, to: 800 }); [784, 988, 1175, 1568].forEach((f, i) => bell(f, .3, .11, .08 + i * .09)); twinkle(10, .4); },
    grow: () => { [523, 659, 784].forEach((f, i) => bell(f, .16, .09, i * .06)); note(262, .3, { type: 'triangle', vol: .07, to: 523 }); },
    evolve: () => { note(196, .9, { type: 'triangle', vol: .1, to: 784 }); puff(.9, { vol: .06, from: 300, to: 6000, kind: 'bandpass', q: 1.5 }); [784, 988, 1175, 1568, 1976].forEach((f, i) => bell(f, .4, .11, .7 + i * .1)); twinkle(12, 1.1); },
    // a soft footfall; big = heavier feet
    step: (big = 0) => { puff(.06, { vol: .035 + big * .03, from: 500 - big * 200, to: 110 }); },
    // a friendly roar: a wobbling growl that falls away. size 0 = small and chirpy, 1 = huge and deep
    roar: (size = .4, vol = .09) => {
      if (!ready()) return;
      const t = ac.currentTime, d = .35 + size * .6, f0 = 330 - size * 235, o = ac.createOscillator(), wob = ac.createOscillator(), wg = ac.createGain(), lp = ac.createBiquadFilter(), g = ac.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(f0 * .8, t); o.frequency.linearRampToValueAtTime(f0 * 1.15, t + d * .25); o.frequency.exponentialRampToValueAtTime(f0 * .6, t + d);
      wob.frequency.value = 22 + size * 8; wg.gain.value = f0 * .12; wob.connect(wg); wg.connect(o.frequency);
      lp.type = 'lowpass'; lp.Q.value = 3; lp.frequency.setValueAtTime(500 + (1 - size) * 700, t); lp.frequency.linearRampToValueAtTime(1100 + (1 - size) * 1200, t + d * .3); lp.frequency.exponentialRampToValueAtTime(300, t + d);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .05); g.gain.setValueAtTime(vol, t + d * .5); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(lp); lp.connect(g); g.connect(out); o.start(t); wob.start(t); o.stop(t + d + .05); wob.stop(t + d + .05);
      puff(d, { vol: vol * .35, from: 900, to: 250, kind: 'bandpass', q: 1 });
    },
    // a baby dinosaur's squeak
    chirp: () => { note(1100, .09, { type: 'triangle', vol: .07, to: 1700 }); note(1500, .12, { type: 'triangle', vol: .07, to: 1150, at: .1 }); },
    // Tooter's horn: two friendly notes
    honk: () => { note(392, .22, { type: 'square', vol: .06, to: 415 }); note(294, .32, { type: 'square', vol: .06, at: .2, to: 311 }); note(196, .5, { type: 'triangle', vol: .08, at: .2 }); },
    thud: () => { note(130, .25, { type: 'sine', vol: .25, to: 50 }); puff(.2, { vol: .14, from: 900, to: 120 }); },
    whoosh: () => { puff(.3, { vol: .1, from: 400, to: 3000, kind: 'bandpass', q: 1.2 }); },
    rustle: () => { puff(.16, { vol: .035, from: 5000, to: 2500, kind: 'highpass' }); puff(.1, { vol: .03, from: 3500, to: 6000, kind: 'bandpass', q: 1, at: .07 }); },
    zap: () => { note(1800, .16, { type: 'sawtooth', vol: .06, to: 200 }); puff(.18, { vol: .12, from: 6000, to: 600, kind: 'highpass' }); },
    fire: () => { puff(.58, { vol: .16, from: 400, to: 1400, kind: 'bandpass', q: .8 }); puff(.58, { vol: .14, from: 1400, to: 300, at: .5 }); puff(.58, { vol: .1, from: 900, to: 200, at: 1 }); },
    gate: () => { puff(.55, { vol: .14, from: 300, to: 120 }); note(80, .6, { type: 'triangle', vol: .16, to: 60 }); note(110, .4, { type: 'sawtooth', vol: .035, to: 70, at: .2 }); [523, 659, 784, 1047, 1319].forEach((f, i) => bell(f, .4, .11, .7 + i * .1)); },
    build: () => { for (let i = 0; i < 3; i++) { note(420, .06, { type: 'square', vol: .06, at: i * .16, to: 260 }); puff(.05, { vol: .08, from: 2200, to: 700, at: i * .16 }); } bell(784, .2, .09, .5); bell(1175, .3, .09, .6); },
    song: () => { [659, 784, 988, 784, 1175].forEach((f, i) => note(f, .28, { type: 'triangle', vol: .08, at: i * .17 })); },
    ice: () => { [2093, 2637, 3136].forEach((f, i) => bell(f, .35, .06, i * .06)); puff(.3, { vol: .05, from: 7000, to: 3000, kind: 'highpass' }); },
    splash: () => { puff(.14, { vol: .045, from: 1800, to: 500, kind: 'bandpass', q: 1 }); },
    hop: () => { note(392, .3, { type: 'triangle', vol: .09, to: 1175 }); twinkle(5, .2); },
    twinkle,
  };
}
