// Synthesizes the sound effects for the HIV video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-hiv.mjs
import {fade, gen, highpass, lowpass, mix, normalize, shape, white, writeWav} from './lib/dsp.mjs';

// Gelembung (0.9s): new viruses budding off a cell: five soft "blip" pops that rise in pitch.
{
  const pops = [0, 0.14, 0.3, 0.44, 0.6].map((at, i) =>
    gen(0.9, (t) => {
      const d = t - at;
      if (d < 0) return 0;
      const f = 380 + i * 90 + 900 * Math.exp(-d * 40);
      return Math.sin(2 * Math.PI * f * d) * Math.exp(-d * 22) * 0.5;
    }),
  );
  writeWav('gelembung.wav', normalize(fade(lowpass(mix(...pops), 3500), 0.003, 0.05), -10));
}

// Turun (1.4s): a warning tone that slides down, for a count that keeps falling.
{
  const tone = gen(1.4, (t) => {
    const f = 660 * Math.pow(0.45, t / 1.4);
    const env = Math.min(1, t / 0.05) * Math.max(0, 1 - t / 1.4);
    return (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * 2 * f * t)) * env * (0.75 + 0.25 * Math.sin(2 * Math.PI * 6 * t));
  });
  writeWav('turun.wav', normalize(fade(tone, 0.01, 0.15), -12));
}

// Naik (1.2s): the same tone sliding up, with a soft shimmer, for a count that recovers.
{
  const tone = gen(1.2, (t) => {
    const f = 330 * Math.pow(2.2, t / 1.2);
    const env = Math.min(1, t / 0.08) * (t < 1.0 ? 1 : Math.max(0, 1 - (t - 1.0) / 0.2));
    return (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(2 * Math.PI * 3 * f * t)) * env;
  });
  const air = shape(lowpass(highpass(white(1.2, 701), 3000), 8000), (t) => 0.12 * Math.min(1, t / 1.0));
  writeWav('naik.wav', normalize(fade(mix(tone, air), 0.01, 0.12), -12));
}
