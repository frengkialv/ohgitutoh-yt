import {Easing, interpolate} from 'remotion';

// Animation helpers shared by the explainer videos. All times are in seconds.

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

/** 0→1 between two times in seconds. */
export const progress = (frame: number, fps: number, from: number, to: number, easing = easeOut) =>
  interpolate(frame, [from * fps, to * fps], [0, 1], {...clamp, easing});

/** Fade in while sliding up, starting at `at` seconds. */
export const appear = (frame: number, fps: number, at: number, dy = 30, dur = 0.7) => {
  const p = progress(frame, fps, at, at + dur);
  return {opacity: p, translate: `0px ${(1 - p) * dy}px`};
};

/** Springy pop-in (scale 0→1) starting at `at` seconds. */
export const pop = (frame: number, fps: number, at: number, dur = 0.6) =>
  interpolate(frame, [at * fps, (at + dur) * fps], [0, 1], {...clamp, easing: Easing.spring({damping: 12})});
