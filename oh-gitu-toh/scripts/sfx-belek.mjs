// Synthesizes the sound effects for the eye-crust ("belek") video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-belek.mjs
import {fade, gen, highpass, lowpass, mix, normalize, shape, SR, white, writeWav} from './lib/dsp.mjs';

// Alarm (1.6s): a digital alarm clock: three quick double-beeps.
{
  let phase = 0;
  const x = gen(1.6, (t) => {
    phase += (2 * Math.PI * 2100) / SR;
    const k = t % 0.5;
    const on = (k < 0.09 || (k > 0.14 && k < 0.23)) && t < 1.45 ? 1 : 0;
    const tone = Math.sign(Math.sin(phase)) * 0.35 + Math.sin(phase) * 0.65;
    return tone * on;
  });
  const soft = lowpass(x, 6000);
  writeWav('alarm.wav', normalize(fade(soft, 0.005, 0.05), -8));
}

// Kedip (0.25s): a soft, quick "fwip" of an eyelid closing and opening (a tiny filtered air swish).
{
  const make = (seed) =>
    fade(
      shape(lowpass(highpass(white(0.25, seed), 1500), 5200), (t) => Math.sin(Math.PI * Math.min(1, t / 0.22)) ** 2),
      0.005,
      0.03,
    );
  writeWav('kedip.wav', normalize(make(11), -10), normalize(make(12), -10));
}

// Tetes (0.35s): a small water drop "plip": a quick upward pitch sweep with a fast decay.
{
  let phase = 0;
  const drop = gen(0.35, (t) => {
    phase += (2 * Math.PI * (700 + 1500 * Math.min(1, t / 0.05))) / SR;
    return Math.sin(phase) * Math.min(1, t / 0.003) * Math.exp(-t * 22);
  });
  const splash = shape(highpass(white(0.35, 21), 3000), (t) => 0.08 * Math.exp(-t * 60));
  writeWav('tetes.wav', normalize(mix(drop, splash), -7));
}
