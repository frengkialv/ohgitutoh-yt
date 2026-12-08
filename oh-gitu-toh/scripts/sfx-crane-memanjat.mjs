// Synthesizes the sound effects for the "how a tower crane climbs" (crane memanjat) video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-crane-memanjat.mjs
import {brown, fade, gen, highpass, lowpass, mix, normalize, pink, shape, white, writeWav} from './lib/dsp.mjs';

// Hidrolik (2.4s): a hydraulic jack pushing: a pump motor hum with a rising pitch under load, an oily hiss,
// and a heavy "clunk" when the stroke ends.
{
  const hum = gen(2.4, (t) => {
    const f = 62 + 10 * Math.min(1, t / 2);
    return 0.6 * Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * 2 * f * t) + 0.15 * Math.sin(2 * Math.PI * 3 * f * t);
  });
  const hiss = shape(lowpass(highpass(pink(2.4, 301), 900), 4000), (t) => 0.22 * Math.min(1, t / 0.3) * (t < 2.1 ? 1 : Math.exp(-(t - 2.1) * 20)));
  const creak = gen(2.4, (t) => 0.12 * Math.sin(2 * Math.PI * (340 + 40 * Math.sin(t * 3)) * t) * Math.max(0, Math.sin(Math.PI * t / 2.1)));
  const clunk = gen(2.4, (t) => {
    const d = t - 2.1;
    return d < 0 ? 0 : Math.sin(2 * Math.PI * (55 + 60 * Math.exp(-d * 30)) * d) * Math.exp(-d * 9) * 1.4;
  });
  writeWav('hidrolik.wav', normalize(fade(mix(shape(hum, (t) => (t < 2.1 ? Math.min(1, t / 0.2) : Math.exp(-(t - 2.1) * 12))), hiss, creak, clunk), 0.02, 0.2), -8));
}

// Baut (0.9s): an impact wrench tightening a bolt: a fast metallic rattle with a sharp start and a final tick.
{
  const rattle = gen(0.9, (t) => {
    const k = (t * 38) % 1;
    return t < 0.7 ? Math.sin(2 * Math.PI * 1900 * t) * Math.exp(-k * 18) * 0.7 + Math.sin(2 * Math.PI * 160 * t) * 0.3 : 0;
  });
  const air = shape(highpass(white(0.9, 311), 3000), (t) => (t < 0.7 ? 0.15 : 0));
  const tick = gen(0.9, (t) => {
    const d = t - 0.72;
    return d < 0 ? 0 : Math.sin(2 * Math.PI * 2600 * d) * Math.exp(-d * 60);
  });
  writeWav('baut.wav', normalize(fade(mix(lowpass(rattle, 6000), air, tick), 0.005, 0.08), -9));
}

// Proyek (16s): a construction site in the distance: wind, low traffic rumble and the odd faraway metal clank.
{
  const make = (seed) => {
    const wind = shape(lowpass(pink(16, seed), 500), (t) => 0.5 + 0.3 * Math.sin(t * 0.7 + seed));
    const rumble = shape(lowpass(brown(16, seed + 1), 160), () => 0.5);
    const clanks = [1.3, 4.6, 6.1, 9.8, 12.4, 14.7].map((at, i) =>
      gen(16, (t) => {
        const d = t - at - (seed % 3) * 0.2;
        return d < 0 ? 0 : (Math.sin(2 * Math.PI * (820 + i * 130) * d) + 0.6 * Math.sin(2 * Math.PI * (1370 + i * 90) * d)) * Math.exp(-d * 14) * 0.18;
      }),
    );
    return fade(mix(wind, rumble, ...clanks), 0.8, 1);
  };
  writeWav('proyek.wav', normalize(make(321), -18), normalize(make(331), -18));
}
