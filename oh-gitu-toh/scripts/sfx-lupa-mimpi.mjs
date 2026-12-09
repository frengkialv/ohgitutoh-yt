// Synthesizes the sound effects for the "why we forget dreams" (lupa mimpi) video in public/sfx/.
// Pure Node (no dependencies), so the sounds are original and free to use.
// Usage (from the oh-gitu-toh folder):  node scripts/sfx-lupa-mimpi.mjs
import {echo, fade, gen, highpass, lowpass, mix, normalize, shape, white, writeWav} from './lib/dsp.mjs';

// Mimpi (1.8s): a dreamy shimmer: a rising arpeggio of soft bell tones (major 9th chord) with a gentle echo.
{
  const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
  const bells = notes.map((f, i) =>
    gen(1.8, (t) => {
      const d = t - i * 0.09;
      if (d < 0) return 0;
      const env = Math.min(1, d / 0.01) * Math.exp(-d * 3.2);
      return (Math.sin(2 * Math.PI * f * d) + 0.3 * Math.sin(2 * Math.PI * f * 2.01 * d) + 0.12 * Math.sin(2 * Math.PI * f * 3.02 * d)) * env * 0.5;
    }),
  );
  const air = shape(highpass(white(1.8, 501), 5000), (t) => 0.05 * Math.sin(Math.PI * Math.min(1, t / 1.6)));
  writeWav('mimpi.wav', normalize(fade(echo(mix(...bells, air), [[0.18, 0.35], [0.36, 0.18]]), 0.005, 0.3), -11));
}

// Poof (0.9s): a dream dissolving: a soft breathy whoosh that falls in pitch, with a few sparkles fading out.
{
  const whoosh = gen(0.9, (t) => 0);
  const noise = white(0.9, 511);
  let lp = 0;
  for (let i = 0; i < whoosh.length; i++) {
    const t = i / 44100;
    const cutoff = 2600 * Math.exp(-t * 3) + 300;
    const a = 1 - Math.exp((-2 * Math.PI * cutoff) / 44100);
    lp += a * (noise[i] - lp);
    whoosh[i] = lp * Math.min(1, t / 0.05) * Math.exp(-t * 3.5);
  }
  const sparkle = gen(0.9, (t) =>
    [0.05, 0.16, 0.3].reduce((acc, at, k) => {
      const d = t - at;
      return d < 0 ? acc : acc + Math.sin(2 * Math.PI * (2200 - k * 400) * d) * Math.exp(-d * 18) * 0.25;
    }, 0),
  );
  writeWav('poof.wav', normalize(fade(mix(whoosh, sparkle), 0.005, 0.15), -10));
}

// Hapus (3.0s): an eraser rubbing on paper: band-passed noise in quick strokes (about 7 per second).
{
  const rub = shape(lowpass(highpass(white(3.0, 521), 900), 4200), (t) => {
    const stroke = Math.abs(Math.sin(Math.PI * 7 * t));
    return Math.pow(stroke, 1.6) * (t < 2.7 ? 1 : Math.max(0, (3.0 - t) / 0.3));
  });
  const squeak = gen(3.0, (t) => Math.sin(2 * Math.PI * (1300 + 200 * Math.sin(2 * Math.PI * 7 * t)) * t) * 0.04 * Math.abs(Math.sin(Math.PI * 7 * t)));
  writeWav('hapus.wav', normalize(fade(mix(rub, squeak), 0.01, 0.1), -12));
}

// Rec (0.6s): a camcorder starting to record: two short electronic beeps.
{
  const beep = (at, f) => gen(0.6, (t) => {
    const d = t - at;
    return d < 0 || d > 0.09 ? 0 : Math.sin(2 * Math.PI * f * d) * Math.min(1, d / 0.004, (0.09 - d) / 0.01) * 0.5;
  });
  writeWav('rec.wav', normalize(lowpass(mix(beep(0.02, 1760), beep(0.2, 2093)), 6000), -12));
}
