// Synthesizes the sound effects for the "why toll roads curve" (tol berkelok) video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-tol-berkelok.mjs
import {brown, fade, gen, highpass, lowpass, mix, normalize, pink, shape, SR, writeWav} from './lib/dsp.mjs';

// Mesin mobil (16s): inside a car at highway speed: a low engine drone, tyre roar and a soft wind hiss.
{
  const make = (seed) => {
    const engine = gen(16, (t) => (Math.sin(2 * Math.PI * 62 * t) * 0.5 + Math.sin(2 * Math.PI * 124 * t) * 0.25) * (0.85 + 0.15 * Math.sin(2 * Math.PI * 0.4 * t)));
    const tyres = shape(lowpass(brown(16, seed), 260), () => 1.2);
    const wind = shape(lowpass(highpass(pink(16, seed + 1), 500), 2400), (t) => 0.2 + 0.05 * Math.sin(2 * Math.PI * 0.23 * t));
    return fade(mix(shape(engine, () => 0.35), tyres, wind), 0.8, 0.8);
  };
  writeWav('mesin-mobil.wav', normalize(make(101), -15), normalize(make(111), -15));
}

// Detak (4.2s): a clock ticking for four seconds, a short woody "tick-tock" every half second.
{
  const x = gen(4.2, (t) => {
    const k = Math.floor(t / 0.5);
    const d = t - k * 0.5;
    const f = k % 2 ? 1500 : 1900;
    return Math.sin(2 * Math.PI * f * d) * Math.exp(-d * 90) + Math.sin(2 * Math.PI * 700 * d) * 0.4 * Math.exp(-d * 60);
  });
  writeWav('detak.wav', normalize(fade(x, 0.001, 0.1), -8));
}

// Hipnosis (2.6s): a dreamy, drowsy swell: two slightly detuned tones that slowly bend down, with a soft shimmer.
{
  const env = (t) => Math.sin(Math.PI * Math.min(1, t / 2.6)) ** 1.5;
  let p1 = 0;
  let p2 = 0;
  let p3 = 0;
  const x = gen(2.6, (t) => {
    const bend = 1 - 0.18 * (t / 2.6);
    p1 += (2 * Math.PI * 440 * bend) / SR;
    p2 += (2 * Math.PI * 446 * bend) / SR;
    p3 += (2 * Math.PI * 660 * bend * (1 + 0.004 * Math.sin(2 * Math.PI * 5 * t))) / SR;
    return (Math.sin(p1) + Math.sin(p2) + 0.4 * Math.sin(p3)) * env(t);
  });
  writeWav('hipnosis.wav', normalize(fade(lowpass(x, 3000), 0.05, 0.3), -10));
}
