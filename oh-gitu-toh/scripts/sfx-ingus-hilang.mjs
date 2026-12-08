// Synthesizes the sound effects for the "where does the snot go" (ingus hilang) video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-ingus-hilang.mjs
import {fade, gen, highpass, lowpass, mix, normalize, pink, shape, white, writeWav} from './lib/dsp.mjs';

// Srot (0.7s): a wet sniff: band-limited noise that swells quickly, with a slight bubbly flutter.
{
  const air = shape(lowpass(highpass(white(0.7, 401), 700), 3200), (t) => Math.min(1, t / 0.35) * (t < 0.5 ? 1 : Math.exp(-(t - 0.5) * 25)));
  const flutter = shape(lowpass(pink(0.7, 402), 900), (t) => 0.5 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 28 * t)) * Math.min(1, t / 0.3) * (t < 0.5 ? 1 : 0));
  writeWav('srot.wav', normalize(fade(mix(air, flutter), 0.01, 0.08), -10));
}

// Telan (0.6s): a gulp: a soft throat "click", then a low thump whose pitch drops, then a small gurgle.
{
  const click = gen(0.6, (t) => (t < 0.03 ? Math.sin(2 * Math.PI * 1400 * t) * (1 - t / 0.03) * 0.4 : 0));
  const gulp = gen(0.6, (t) => {
    const d = t - 0.06;
    return d < 0 ? 0 : Math.sin(2 * Math.PI * (220 * Math.exp(-d * 5) + 70) * d) * Math.exp(-d * 9);
  });
  const gurgle = gen(0.6, (t) => {
    const d = t - 0.28;
    return d < 0 ? 0 : Math.sin(2 * Math.PI * (300 + 120 * Math.sin(d * 60)) * d) * Math.exp(-d * 14) * 0.35;
  });
  writeWav('telan.wav', normalize(fade(lowpass(mix(click, gulp, gurgle), 3000), 0.003, 0.05), -9));
}

// Keran (1.0s): a tap being turned: a rubbery squeak that slides down in pitch, and the running water thinning out.
{
  const squeak = gen(1.0, (t) => {
    const f = 900 - 300 * t;
    const env = t < 0.55 ? Math.sin((Math.PI * t) / 0.55) : 0;
    return (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(2 * Math.PI * 2 * f * t)) * env * (0.7 + 0.3 * Math.sin(2 * Math.PI * 22 * t)) * 0.45;
  });
  const water = shape(lowpass(highpass(white(1.0, 411), 400), 2600), (t) => 0.5 * Math.max(0, 1 - t / 0.9));
  writeWav('keran.wav', normalize(fade(mix(squeak, water), 0.01, 0.1), -10));
}
