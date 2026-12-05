// Synthesizes the soda / old-pharmacy sound effects for the Coca-Cola video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-coca-cola.mjs
import {fade, gen, highpass, lowpass, mix, mulberry32, normalize, pink, samples, shape, SR, white, writeWav} from './lib/dsp.mjs';

// Tiny carbonation bubbles: short chirps whose pitch rises as the bubble collapses.
// `rate(t)` is the number of bubbles per second at time t.
const bubbles = (seconds, seed, rate, fMin = 1800, fMax = 7000) => {
  const r = mulberry32(seed);
  const out = new Float32Array(samples(seconds));
  for (let i = 0; i < out.length; i++) {
    if (r() < rate(i / SR) / SR) {
      const f0 = fMin + (fMax - fMin) * r() ** 2;
      const len = samples(0.004 + 0.014 * r());
      const amp = 0.2 + 0.8 * r();
      for (let j = 0; j < len && i + j < out.length; j++) {
        const t = j / SR;
        out[i + j] += amp * Math.sin(2 * Math.PI * f0 * (1 + 30 * t) * t) * Math.exp(-t / (len / SR / 3));
      }
    }
  }
  return out;
};

// Buka botol (1.6s): cap "pop", then a fizzy hiss that settles.
{
  const make = (seed) => {
    const pop = gen(1.6, (t) => Math.sin(2 * Math.PI * (420 - 250 * Math.min(1, t / 0.03)) * t) * Math.exp(-t / 0.025));
    const click = shape(highpass(white(1.6, seed), 1500), (t) => Math.exp(-t / 0.006));
    const hiss = shape(lowpass(highpass(white(1.6, seed + 1), 3000), 11000), (t) => (t < 0.02 ? t / 0.02 : Math.exp(-(t - 0.02) / 0.35)));
    const fizz = bubbles(1.6, seed + 2, (t) => 900 * Math.exp(-t / 0.6));
    return fade(mix(pop.map((v) => v * 0.9), click.map((v) => v * 0.5), hiss.map((v) => v * 0.35), fizz.map((v) => v * 0.25)), 0.001, 0.3);
  };
  writeWav('buka-botol.wav', normalize(make(101), -3), normalize(make(111), -3));
}

// Soda dituang (3.5s): a liquid stream into a glass, with the fizz building up.
{
  const make = (seed) => {
    const stream = shape(highpass(lowpass(pink(3.5, seed), 1100), 180), (t) => {
      const on = Math.min(1, t / 0.15) * (t < 2.6 ? 1 : Math.max(0, 1 - (t - 2.6) / 0.3));
      return on * (0.75 + 0.25 * Math.sin(2 * Math.PI * 9 * t + Math.sin(2 * Math.PI * 2.3 * t)));
    });
    const fizz = bubbles(3.5, seed + 3, (t) => 250 + 1100 * Math.min(1, t / 2) * (t < 2.8 ? 1 : Math.exp(-(t - 2.8) / 0.5)));
    return fade(mix(stream, lowpass(fizz, 9000).map((v) => v * 0.3)), 0.05, 0.4);
  };
  writeWav('soda-tuang.wav', normalize(make(121), -5), normalize(make(131), -5));
}

// Desis soda (6s): a steady, quiet carbonation crackle for a full glass.
{
  const make = (seed) =>
    fade(mix(bubbles(6, seed, () => 650), highpass(white(6, seed + 4), 7000).map((v) => v * 0.02)), 0.6, 1.0);
  writeWav('desis-soda.wav', normalize(make(141), -8), normalize(make(151), -8));
}

// Ulekan apoteker (2.4s): a pestle grinding in a stone mortar, three strokes.
{
  const make = (seed) =>
    fade(
      shape(highpass(lowpass(white(2.4, seed), 1800), 250), (t) => {
        const phase = (t % 0.8) / 0.8;
        return Math.sin(Math.PI * phase) ** 2 * (0.7 + 0.3 * Math.sin(2 * Math.PI * 23 * t));
      }),
      0.02,
      0.2,
    );
  writeWav('ulekan.wav', normalize(make(161), -6), normalize(make(171), -6));
}
