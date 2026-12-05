// Synthesizes the aviation sound effects for the airplane video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-pesawat.mjs
import {brown, fade, gen, highpass, lowpass, mix, normalize, pink, shape, SR, white, writeWav} from './lib/dsp.mjs';

// One-pole low-pass whose cutoff follows `f(t)` (applied twice, 12 dB/oct), for sweeping roars.
const sweepLowpass = (x, f) => {
  const run = (input) => {
    let y = 0;
    return input.map((v, i) => {
      const a = 1 - Math.exp((-2 * Math.PI * f(i / SR)) / SR);
      y += a * (v - y);
      return y;
    });
  };
  return run(run(x));
};
// A tone whose frequency follows `f(t)`, with a few harmonics (a turbine whine).
const whine = (seconds, f, harmonics = [1, 0.35, 0.15]) => {
  let phase = 0;
  return gen(seconds, (t) => {
    phase += (2 * Math.PI * f(t)) / SR;
    return harmonics.reduce((s, a, k) => s + a * Math.sin(phase * (k + 1)), 0);
  });
};
const pan = (x, p) => [x.map((v, i) => v * Math.cos((p(i / SR) * Math.PI) / 2)), x.map((v, i) => v * Math.sin((p(i / SR) * Math.PI) / 2))];

// Pesawat lewat (4.5s): a jet passing overhead, left to right. The roar peaks at 2s and its whine drops (Doppler).
{
  const env = (t) => Math.exp(-(((t - 2) / 0.95) ** 2));
  const roar = shape(sweepLowpass(mix(pink(4.5, 201), brown(4.5, 202)), (t) => 500 + 2600 * env(t)), env);
  const tone = shape(whine(4.5, (t) => 1500 - 380 / (1 + Math.exp(-(t - 2) * 3))), (t) => 0.05 * env(t));
  const x = fade(mix(roar, tone), 0.3, 0.6);
  const [l, r] = pan(normalize(x, -3), (t) => 0.15 + 0.7 * Math.min(1, Math.max(0, (t - 0.8) / 2.4)));
  writeWav('pesawat-lewat.wav', l, r);
}

// Mesin jet (5s): an engine spooling up, rising whine over a growing roar, then holding.
{
  const make = (seed) => {
    const spool = (t) => Math.min(1, t / 3) ** 0.8;
    const roar = shape(sweepLowpass(pink(5, seed), (t) => 250 + 2800 * spool(t)), (t) => 0.25 + 0.75 * spool(t));
    const tone = shape(whine(5, (t) => 300 + 2100 * spool(t)), (t) => 0.06 + 0.06 * spool(t));
    const rumble = shape(lowpass(brown(5, seed + 1), 120), (t) => 0.6 * spool(t));
    return fade(mix(roar, tone, rumble), 0.4, 0.8);
  };
  writeWav('mesin-jet.wav', normalize(make(211), -4), normalize(make(221), -4));
}

// Angin (12s): steady air streaming past, with slow gusts. Used under the wing scenes.
{
  const make = (seed) =>
    fade(
      shape(sweepLowpass(highpass(pink(12, seed), 150), (t) => 700 + 450 * Math.sin(2 * Math.PI * 0.23 * t + seed)), (t) =>
        0.7 + 0.3 * Math.sin(2 * Math.PI * 0.31 * t + seed * 2),
      ),
      0.8,
      1.2,
    );
  writeWav('angin.wav', normalize(make(231), -9), normalize(make(241), -9));
}

// Lepas landas (5s): wheels rumbling on the runway, faster and faster, under a building roar.
{
  const make = (seed) => {
    const speed = (t) => Math.min(1, t / 4.2);
    let phase = 0;
    const bumps = gen(5, (t) => {
      phase += (2 + 10 * speed(t)) / SR;
      const p = phase % 1;
      return p < 0.04 ? Math.sin((Math.PI * p) / 0.04) : 0;
    });
    const thud = lowpass(mix(bumps, lowpass(brown(5, seed), 90).map((v) => v * 0.5)), 160);
    const roar = shape(sweepLowpass(pink(5, seed + 1), (t) => 400 + 2400 * speed(t)), (t) => 0.4 + 0.6 * speed(t));
    return fade(mix(thud.map((v) => v * 2.2), roar), 0.3, 0.7);
  };
  writeWav('lepas-landas.wav', normalize(make(251), -4), normalize(make(261), -4));
}

// Chime kabin (1.8s): two soft bell tones, high then low.
{
  const bell = (f, at) => gen(1.8, (t) => {
    const u = t - at;
    if (u < 0) return 0;
    const env = Math.min(1, u / 0.006) * Math.exp(-u / 0.55);
    return env * (Math.sin(2 * Math.PI * f * u) + 0.3 * Math.sin(2 * Math.PI * f * 2 * u) + 0.12 * Math.sin(2 * Math.PI * f * 3.01 * u));
  });
  const x = fade(mix(bell(1046.5, 0), bell(784, 0.42)), 0.001, 0.3);
  writeWav('chime-kabin.wav', normalize(x, -6));
}

// Dentum berat (1.6s): a heavy weight landing, a deep thump with a falling pitch and a dusty tail.
{
  const make = (seed) => {
    let phase = 0;
    const thump = gen(1.6, (t) => {
      phase += (2 * Math.PI * (38 + 70 * Math.exp(-t / 0.05))) / SR;
      return Math.sin(phase) * Math.exp(-t / 0.28);
    });
    const hit = shape(lowpass(white(1.6, seed), 1800), (t) => Math.exp(-t / 0.02));
    const dust = shape(highpass(lowpass(pink(1.6, seed + 1), 3000), 300), (t) => 0.15 * Math.exp(-t / 0.4));
    return fade(mix(thump, hit.map((v) => v * 0.6), dust), 0.001, 0.4);
  };
  writeWav('dentum-berat.wav', normalize(make(271), -2), normalize(make(281), -2));
}

// Motor flap (1.8s): the hydraulic whir of the flaps extending.
{
  const make = (seed) => {
    const on = (t) => Math.min(1, t / 0.12) * Math.min(1, Math.max(0, (1.5 - t) / 0.15));
    const tone = shape(whine(1.8, (t) => 210 + 70 * Math.min(1, t / 1.4), [1, 0.5, 0.3, 0.15]), (t) => 0.5 * on(t));
    const hiss = shape(highpass(lowpass(white(1.8, seed), 4000), 900), (t) => 0.25 * on(t));
    const clunk = shape(lowpass(white(1.8, seed + 1), 700), (t) => (t > 1.5 ? 1.4 * Math.exp(-(t - 1.5) / 0.03) : 0));
    return fade(mix(tone, hiss, clunk), 0.01, 0.15);
  };
  writeWav('motor-flap.wav', normalize(make(291), -6), normalize(make(301), -6));
}
