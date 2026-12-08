// Synthesizes the sound effects for the "where does burnt fat go" (lemak hilang) video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-lemak-hilang.mjs
import {brown, fade, gen, highpass, lowpass, mix, normalize, pink, shape, white, writeWav} from './lib/dsp.mjs';

// Langkah lari (16s): jogging footsteps on a running track, about 2.8 steps a second, with soft breathing in between.
{
  const make = (seed) => {
    const steps = gen(16, (t) => {
      const k = Math.floor(t / 0.36);
      const d = t - k * 0.36;
      const f = k % 2 ? 95 : 110;
      return Math.sin(2 * Math.PI * f * d) * Math.exp(-d * 38);
    });
    const scuff = shape(lowpass(highpass(white(16, seed), 900), 3500), (t) => 0.25 * Math.exp(-((t % 0.36) * 60)));
    const breath = shape(lowpass(highpass(pink(16, seed + 1), 300), 1600), (t) => 0.12 * Math.max(0, Math.sin(Math.PI * ((t % 1.44) / 0.72))) ** 2);
    return fade(mix(steps, scuff, breath), 0.4, 0.6);
  };
  writeWav('langkah-lari.wav', normalize(make(201), -14), normalize(make(211), -14));
}

// Api (1.4s): a burst of flame: a soft "whump" and a crackling roar that dies away.
{
  const env = (t) => Math.min(1, t / 0.08) * Math.exp(-t * 2.2);
  const roar = shape(lowpass(brown(1.4, 221), 700), env);
  const hiss = shape(lowpass(highpass(white(1.4, 222), 1500), 6000), (t) => 0.3 * env(t));
  const crackle = gen(1.4, (t, i) => ((i * 2654435761) % 997 < 4 ? (Math.random() - 0.5) * 2 : 0) * env(t));
  const whump = gen(1.4, (t) => Math.sin(2 * Math.PI * (70 + 50 * Math.exp(-t * 20)) * t) * Math.exp(-t * 10));
  writeWav('api.wav', normalize(fade(mix(roar, hiss, shape(crackle, () => 0.5), shape(whump, () => 0.6)), 0.005, 0.2), -6));
}

// Pecah (0.9s): a molecule breaking apart: a quick bright pop followed by little scattering ticks.
{
  const popTone = gen(0.9, (t) => Math.sin(2 * Math.PI * (900 - 500 * Math.min(1, t * 8)) * t) * Math.exp(-t * 30));
  const ticks = [0.08, 0.15, 0.21, 0.3, 0.37, 0.46, 0.55].map((at, i) =>
    gen(0.9, (t) => {
      const d = t - at;
      return d < 0 ? 0 : Math.sin(2 * Math.PI * (1400 + i * 230) * d) * Math.exp(-d * 70) * (0.6 - i * 0.06);
    }),
  );
  writeWav('pecah.wav', normalize(fade(mix(popTone, ...ticks), 0.001, 0.1), -7));
}

// Tarik napas (1.3s): a deep breath in: filtered noise that swells with rising brightness.
{
  const n = pink(1.3, 231);
  const x = shape(lowpass(highpass(n, 400), 2600), (t) => Math.sin(Math.PI * Math.min(1, t / 1.25)) ** 1.3);
  writeWav('tarik-napas.wav', normalize(fade(x, 0.05, 0.15), -9));
}

// Hembus napas (1.2s): a breath out: a breathy "haaa" that starts strong and fades.
{
  const n = pink(1.2, 241);
  const x = shape(lowpass(highpass(n, 250), 1800), (t) => Math.min(1, t / 0.08) * Math.exp(-t * 2.4));
  writeWav('hembus-napas.wav', normalize(fade(x, 0.01, 0.2), -9));
}
