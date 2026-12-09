// Synthesizes the sound effects for the "what is the body doing during a fever" (demam) video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-demam.mjs
import {fade, gen, highpass, lowpass, mix, normalize, shape, white, writeWav} from './lib/dsp.mjs';

// Brrr (1.4s): shivering: rapid teeth chatter (short clicks at ~14 per second) over a low trembling hum.
{
  const clicks = gen(1.4, (t) => {
    const period = 1 / 14;
    const d = t % period;
    const k = Math.floor(t / period);
    const amp = 0.6 + 0.4 * Math.sin(k * 2.1);
    return d < 0.012 ? Math.sin(2 * Math.PI * (2400 + (k % 3) * 300) * d) * Math.exp(-d * 400) * amp : 0;
  });
  const clack = shape(highpass(white(1.4, 601), 1800), (t) => {
    const d = t % (1 / 14);
    return d < 0.01 ? Math.exp(-d * 500) * 0.5 : 0;
  });
  const hum = gen(1.4, (t) => Math.sin(2 * Math.PI * 110 * t) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 14 * t)) * 0.12);
  writeWav('brrr.wav', normalize(fade(mix(clicks, clack, hum), 0.02, 0.25), -11));
}

// Sirene (1.3s): a white blood cell raising the alarm: a small two-tone siren, three cycles.
{
  const siren = gen(1.3, (t) => {
    const f = Math.floor(t / 0.21) % 2 ? 880 : 1175;
    return (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(2 * Math.PI * f * 2 * t)) * 0.4;
  });
  writeWav('sirene.wav', normalize(fade(lowpass(siren, 5000), 0.01, 0.2), -13));
}

// Sinyal (1.2s): cytokines spreading out: a soft rising shimmer of quick sine blips.
{
  const blips = gen(1.2, (t) =>
    Array.from({length: 9}, (_, k) => {
      const d = t - k * 0.09;
      return d < 0 ? 0 : Math.sin(2 * Math.PI * (700 + k * 140) * d) * Math.exp(-d * 14) * 0.3;
    }).reduce((a, b) => a + b, 0),
  );
  const air = shape(highpass(white(1.2, 611), 4000), (t) => 0.06 * Math.sin(Math.PI * Math.min(1, t / 1.1)));
  writeWav('sinyal.wav', normalize(fade(mix(blips, air), 0.005, 0.3), -12));
}

// Bip (0.4s): a thermostat button: two short square-ish beeps.
{
  const beep = (at, f) =>
    gen(0.4, (t) => {
      const d = t - at;
      if (d < 0 || d > 0.07) return 0;
      const env = Math.min(1, d / 0.003, (0.07 - d) / 0.01);
      return Math.tanh(3 * Math.sin(2 * Math.PI * f * d)) * env * 0.4;
    });
  writeWav('bip.wav', normalize(lowpass(mix(beep(0.01, 1568), beep(0.13, 1568)), 4500), -14));
}
