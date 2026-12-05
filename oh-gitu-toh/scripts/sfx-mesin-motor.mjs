// Synthesizes the engine sound effects for the motorcycle engine video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-mesin-motor.mjs
import {brown, echo, fade, gen, highpass, lowpass, mix, mulberry32, normalize, pink, shape, SR, white, writeWav} from './lib/dsp.mjs';

const soft = (x, drive) => x.map((v) => Math.tanh(v * drive));
const pan = (x, p) => [x.map((v, i) => v * Math.cos((p(i / SR) * Math.PI) / 2)), x.map((v, i) => v * Math.sin((p(i / SR) * Math.PI) / 2))];

// A single-cylinder four-stroke: one combustion pulse every two crank turns, so pulses/s = rpm / 120.
// Each pulse is a short low thump plus a puff of filtered noise; rpm follows `rpm(t)`.
const thumper = (seconds, rpm, seed) => {
  const rnd = mulberry32(seed);
  const n = Math.round(seconds * SR);
  const out = new Float32Array(n);
  const noise = lowpass(white(seconds, seed + 1), 900);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    phase += rpm(t) / 120 / SR;
    if (phase >= 1) {
      phase -= 1;
      const amp = 0.8 + rnd() * 0.4;
      const len = Math.round(0.06 * SR);
      for (let k = 0; k < len && i + k < n; k++) {
        const tt = k / SR;
        const env = Math.exp(-tt * 55);
        out[i + k] += amp * env * (Math.sin(2 * Math.PI * 70 * tt) * 0.9 + noise[i + k] * 1.6);
      }
    }
  }
  return soft(lowpass(out, 1400), 1.6);
};

// Mesin langsam (6s): idling at ~1400 rpm.
writeWav('mesin-langsam.wav', normalize(fade(thumper(6, () => 1400 + 60 * Math.random(), 11), 0.2, 0.5), -6));

// Mesin gas (4s): revving from idle to ~7000 rpm and holding.
{
  const rpm = (t) => 1500 + 5500 * Math.min(1, Math.max(0, (t - 0.3) / 1.6)) ** 0.7;
  const x = mix(thumper(4, rpm, 21), shape(lowpass(pink(4, 22), 3000), (t) => 0.08 * Math.min(1, t / 1.5)));
  writeWav('mesin-gas.wav', normalize(fade(x, 0.1, 0.5), -5));
}

// Motor lewat (3.5s): a bike passing left to right at ~5500 rpm, pitch dropping as it goes by.
{
  const env = (t) => Math.exp(-(((t - 1.5) / 0.8) ** 2));
  const rpm = (t) => 6200 - 1400 / (1 + Math.exp(-(t - 1.5) * 4));
  const x = shape(thumper(3.5, rpm, 31), (t) => 0.15 + 0.85 * env(t));
  const [l, r] = pan(normalize(fade(x, 0.2, 0.6), -4), (t) => Math.min(1, Math.max(0, (t - 0.4) / 2.2)));
  writeWav('motor-lewat.wav', l, r);
}

// Duar (1.8s): a deep combustion boom with a short rumble tail.
{
  const make = (seed) => {
    const thump = gen(1.8, (t) => Math.sin(2 * Math.PI * (110 * Math.exp(-t * 3) + 38) * t) * Math.exp(-t * 4.5));
    const crack = shape(lowpass(white(1.8, seed), 2500), (t) => Math.exp(-t * 18));
    const rumble = shape(lowpass(brown(1.8, seed + 1), 160), (t) => Math.exp(-t * 2.2));
    return fade(soft(mix(thump, crack, shape(rumble, () => 2.5)), 1.8), 0.002, 0.4);
  };
  writeWav('duar.wav', normalize(echo(make(41), [[0.12, 0.25]]), -2), normalize(echo(make(43), [[0.15, 0.22]]), -2));
}

// Zap (0.9s): an electric spark crackle.
{
  const rnd = mulberry32(51);
  const n = Math.round(0.9 * SR);
  const x = new Float32Array(n);
  const hiss = highpass(white(0.9, 52), 2500);
  for (let k = 0; k < 14; k++) {
    const at = Math.round((0.02 + rnd() * 0.5) * SR);
    const len = Math.round((0.01 + rnd() * 0.03) * SR);
    for (let i = 0; i < len && at + i < n; i++) x[at + i] += hiss[at + i] * (1 - i / len) * (0.5 + rnd());
  }
  const buzz = gen(0.9, (t) => (Math.sin(2 * Math.PI * 120 * t) > 0 ? 1 : -1) * 0.08 * Math.exp(-t * 4));
  writeWav('zap.wav', normalize(fade(mix(x, highpass(buzz, 200)), 0.002, 0.2), -4));
}

// Dengung (2.2s): the coil charging up, a buzzing hum rising in pitch.
{
  let phase = 0;
  const x = gen(2.2, (t) => {
    phase += (2 * Math.PI * (90 + 260 * (t / 2.2) ** 2)) / SR;
    return [1, 0.5, 0.33, 0.25].reduce((s, a, k) => s + a * Math.sin(phase * (k + 1)), 0) * (0.75 + 0.25 * Math.sin(2 * Math.PI * 9 * t));
  });
  writeWav('dengung.wav', normalize(fade(lowpass(x, 3000), 0.15, 0.25), -10));
}

// Semprot (1.0s): the injector clicking and spraying a fine mist.
{
  const click = gen(1.0, (t) => (t < 0.004 ? Math.sin(2 * Math.PI * 2400 * t) : 0));
  const spray = shape(highpass(white(1.0, 61), 3500), (t) => (t < 0.02 ? t / 0.02 : 1) * Math.exp(-Math.max(0, t - 0.45) * 7) * 0.6);
  writeWav('semprot.wav', normalize(fade(mix(click, spray), 0.001, 0.2), -9));
}

// Knalpot (1.4s): three puffs of exhaust.
{
  const make = (seed) => {
    const parts = [0.05, 0.45, 0.85].map((at, k) =>
      shape(lowpass(pink(1.4, seed + k), 700), (t) => (t < at ? 0 : Math.exp(-(t - at) * 9) * (1 - k * 0.2))),
    );
    return fade(mix(...parts), 0.002, 0.3);
  };
  writeWav('knalpot.wav', normalize(make(71), -6), normalize(make(75), -6));
}
