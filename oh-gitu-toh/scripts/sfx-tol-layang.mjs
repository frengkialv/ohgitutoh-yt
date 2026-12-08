// Synthesizes the sound effects for the elevated toll road ("tol layang") video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-tol-layang.mjs
import {brown, echo, fade, gen, highpass, lowpass, mix, normalize, pink, shape, SR, white, writeWav} from './lib/dsp.mjs';

// Lalu lintas (16s): distant city traffic: a low road rumble with a few soft car pass-bys.
{
  const make = (seed) => {
    const rumble = lowpass(brown(16, seed), 300);
    const hiss = shape(lowpass(highpass(pink(16, seed + 1), 400), 1800), () => 0.25);
    const passes = [1.5, 5.2, 8.8, 12.4].map((at, i) => {
      const n = lowpass(highpass(pink(16, seed + 10 + i), 150), 1200);
      return shape(n, (t) => 1.6 * Math.exp(-(((t - at) / 0.9) ** 2)));
    });
    return fade(mix(rumble, hiss, ...passes), 0.6, 0.8);
  };
  writeWav('lalu-lintas.wav', normalize(make(31), -14), normalize(make(41), -14));
}

// Pancang (0.5s): a pile-driver hit: a heavy low thump plus a short metallic clank.
{
  const thump = gen(0.5, (t) => Math.sin(2 * Math.PI * (55 + 60 * Math.exp(-t * 30)) * t) * Math.exp(-t * 9));
  const clankTone = gen(0.5, (t) => (Math.sin(2 * Math.PI * 820 * t) * 0.6 + Math.sin(2 * Math.PI * 1370 * t) * 0.4) * Math.exp(-t * 26));
  const crack = shape(highpass(white(0.5, 51), 1500), (t) => Math.exp(-t * 80));
  writeWav('pancang.wav', normalize(fade(mix(thump, shape(clankTone, () => 0.35), shape(crack, () => 0.4)), 0.001, 0.05), -4));
}

// Klakson (0.7s): a car horn: two detuned square-ish tones (a "beep-beep").
{
  const x = gen(0.7, (t) => {
    const on = t < 0.22 || (t > 0.3 && t < 0.62) ? 1 : 0;
    const a = Math.sign(Math.sin(2 * Math.PI * 415 * t)) * 0.5 + Math.sin(2 * Math.PI * 415 * t) * 0.5;
    const b = Math.sign(Math.sin(2 * Math.PI * 494 * t)) * 0.5 + Math.sin(2 * Math.PI * 494 * t) * 0.5;
    return (a + b) * on;
  });
  writeWav('klakson.wav', normalize(fade(lowpass(x, 3200), 0.005, 0.05), -9));
}

// Rem (0.9s): tyres braking: a band-passed squeal-ish noise that falls in pitch.
{
  let phase = 0;
  const squeal = gen(0.9, (t) => {
    phase += (2 * Math.PI * (1900 - 500 * t)) / SR;
    return Math.sin(phase) * 0.25 * Math.sin(Math.PI * Math.min(1, t / 0.85));
  });
  const scrub = shape(lowpass(highpass(white(0.9, 61), 800), 4000), (t) => 0.5 * Math.sin(Math.PI * Math.min(1, t / 0.85)));
  writeWav('rem.wav', normalize(fade(mix(squeal, scrub), 0.02, 0.1), -12));
}

// Pompa (1.2s): a hydraulic hand pump: three strokes, each a low "chunk" with a short oily hiss.
{
  const strokes = [0, 0.4, 0.8].map((at) =>
    gen(1.2, (t) => {
      const d = t - at;
      if (d < 0) return 0;
      return Math.sin(2 * Math.PI * (120 - 40 * Math.min(1, d * 6)) * d) * Math.exp(-d * 14);
    }),
  );
  const hiss = shape(lowpass(highpass(white(1.2, 71), 1200), 5000), (t) => 0.18 * Math.max(0, Math.sin(Math.PI * ((t % 0.4) / 0.4))) ** 3);
  writeWav('pompa.wav', normalize(fade(mix(...strokes, hiss), 0.003, 0.1), -6));
}

// Gemuruh putar (2.2s): a heavy concrete block turning slowly: a deep grinding rumble that swells and settles.
{
  const env = (t) => Math.sin(Math.PI * Math.min(1, t / 2.1)) ** 0.7;
  const make = (seed) => {
    const rumble = shape(lowpass(brown(2.2, seed), 180), env);
    const grind = shape(lowpass(highpass(white(2.2, seed + 3), 200), 900), (t) => 0.22 * env(t) * (0.7 + 0.3 * Math.sin(2 * Math.PI * 7 * t)));
    const hum = gen(2.2, (t) => Math.sin(2 * Math.PI * 48 * t) * 0.4 * env(t));
    return fade(mix(rumble, grind, hum), 0.05, 0.3);
  };
  writeWav('gemuruh-putar.wav', normalize(make(81), -5), normalize(make(91), -5));
}

// Crane (3s): a diesel crane winch: a low engine drone with a rising whine and a soft reversing beep.
{
  let phase = 0;
  const x = gen(3, (t) => {
    const engine = Math.sin(2 * Math.PI * 38 * t) * 0.5 + Math.sign(Math.sin(2 * Math.PI * 76 * t)) * 0.12;
    phase += (2 * Math.PI * (300 + 140 * Math.min(1, t / 2))) / SR;
    const whine = Math.sin(phase) * 0.12;
    const beepOn = t % 0.8 < 0.25 && t < 2.6 ? 1 : 0;
    const beep = Math.sin(2 * Math.PI * 1150 * t) * 0.1 * beepOn;
    return engine + whine + beep;
  });
  const rattle = shape(lowpass(highpass(white(3, 101), 300), 1500), (t) => 0.2 * (0.6 + 0.4 * Math.sin(2 * Math.PI * 11 * t)));
  writeWav('crane.wav', normalize(fade(lowpass(mix(x, rattle), 4000), 0.2, 0.5), -9));
}

// Tuang cor (1.6s): wet concrete pouring from a chute: a thick, low gurgling slosh.
{
  const make = (seed) => {
    const body = lowpass(highpass(pink(1.6, seed), 80), 700);
    const glug = gen(1.6, (t) => 0.6 + 0.4 * Math.sin(2 * Math.PI * (5 + 2 * Math.sin(2 * Math.PI * 0.7 * t)) * t));
    return fade(
      body.map((v, i) => v * glug[i]),
      0.08,
      0.4,
    );
  };
  writeWav('tuang-cor.wav', normalize(echo(make(111), [[0.06, 0.2]]), -7), normalize(echo(make(121), [[0.07, 0.2]]), -7));
}
