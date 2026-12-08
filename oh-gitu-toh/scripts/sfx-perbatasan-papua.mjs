// Synthesizes the sound effects for the Papua border video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-perbatasan-papua.mjs
import {echo, fade, gen, highpass, lowpass, mix, mulberry32, normalize, pink, shape, SR, white, writeWav} from './lib/dsp.mjs';

// Spidol (1.2s): a marker pen drawing one long stroke on paper: band-passed scratch with a slight
// grain, steady while the line draws, with a small squeak at the start.
{
  const rnd = mulberry32(71);
  const grain = gen(1.2, () => 0.75 + 0.25 * rnd());
  const make = (seed) => {
    const scratch = lowpass(highpass(white(1.2, seed), 1800), 6500).map((v, i) => v * grain[i]);
    let phase = 0;
    const squeak = gen(1.2, (t) => {
      phase += (2 * Math.PI * (2600 - 500 * Math.min(1, t / 0.12))) / SR;
      return 0.12 * Math.sin(phase) * Math.exp(-t * 30);
    });
    return fade(shape(mix(scratch, squeak), (t) => Math.min(1, t / 0.04) * (0.85 + 0.15 * Math.sin(2 * Math.PI * 7 * t))), 0.01, 0.18);
  };
  writeWav('spidol.wav', normalize(make(72), -7), normalize(make(73), -7));
}

// Penggaris (0.9s): a plastic ruler laid down (a hollow tap) and slid along the paper.
{
  const tap = (seed) => {
    const body = lowpass(white(0.9, seed), 2400);
    let phase = 0;
    const knock = gen(0.9, (t) => {
      phase += (2 * Math.PI * 520) / SR;
      return Math.sin(phase) * Math.exp(-t * 40);
    });
    const slide = shape(lowpass(highpass(white(0.9, seed + 1), 900), 3200), (t) => (t < 0.12 ? 0 : Math.sin(Math.PI * Math.min(1, (t - 0.12) / 0.75)) * 0.45));
    return fade(mix(shape(body, (t) => 0.6 * Math.exp(-t * 55)), knock, slide), 0.002, 0.12);
  };
  writeWav('penggaris.wav', normalize(tap(81), -6), normalize(tap(83), -6));
}

// Sungai (3.5s): a flowing river: a soft pink-noise bed with little random bubbles, panned slightly.
{
  const n = Math.round(3.5 * SR);
  const bed = (seed) => shape(lowpass(highpass(pink(3.5, seed), 200), 2600), (t) => 0.55 + 0.15 * Math.sin(2 * Math.PI * 0.6 * t + seed));
  const L = bed(91);
  const R = bed(92);
  const rnd = mulberry32(93);
  const bubL = new Float32Array(n);
  const bubR = new Float32Array(n);
  for (let at = 0.1; at < 3.3; at += 0.05 + rnd() * 0.14) {
    const start = Math.round(at * SR);
    const len = Math.round((0.03 + rnd() * 0.04) * SR);
    const f0 = 500 + rnd() * 900;
    const p = rnd();
    const g = 0.12 + rnd() * 0.12;
    let phase = 0;
    for (let i = 0; i < len && start + i < n; i++) {
      const u = i / len;
      phase += (2 * Math.PI * f0 * (1 + 0.8 * u)) / SR;
      const v = Math.sin(phase) * Math.sin(Math.PI * u) * g;
      bubL[start + i] += v * (1 - p);
      bubR[start + i] += v * p;
    }
  }
  const wet = (x) => echo(x, [[0.07, 0.2]]);
  writeWav('sungai.wav', normalize(fade(mix(L, wet(bubL)), 0.5, 1.0), -9), normalize(fade(mix(R, wet(bubR)), 0.5, 1.0), -9));
}
