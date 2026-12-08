import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Aman} from './scenes/Aman';
import {ClimbingFrame} from './scenes/ClimbingFrame';
import {Fondasi} from './scenes/Fondasi';
import {Langkah} from './scenes/Langkah';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Rakit} from './scenes/Rakit';
import {Turun} from './scenes/Turun';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: ElevenLabs (see scripts/narasi/crane-memanjat.json).
export const SCENE_FRAMES = {
  pembuka: 380,
  fondasi: 341,
  rakit: 491,
  climbingFrame: 407,
  langkah: 605,
  aman: 354,
  turun: 478,
  penutup: 369,
} as const;
export const SCENE_BG = {
  pembuka: '#152033',
  fondasi: '#162134',
  rakit: '#141F33',
  climbingFrame: '#172235',
  langkah: '#152033',
  aman: '#142134',
  turun: '#131E31',
  penutup: '#152033',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const CraneMemanjat = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Fondasi" durationInFrames={SCENE_FRAMES.fondasi}>
        <Fondasi style={{backgroundColor: SCENE_BG.fondasi}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Perakitan" durationInFrames={SCENE_FRAMES.rakit}>
        <Rakit style={{backgroundColor: SCENE_BG.rakit}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Climbing frame" durationInFrames={SCENE_FRAMES.climbingFrame}>
        <ClimbingFrame style={{backgroundColor: SCENE_BG.climbingFrame}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Langkah memanjat" durationInFrames={SCENE_FRAMES.langkah}>
        <Langkah style={{backgroundColor: SCENE_BG.langkah}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Aturan" durationInFrames={SCENE_FRAMES.aman}>
        <Aman style={{backgroundColor: SCENE_BG.aman}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Menurunkan" durationInFrames={SCENE_FRAMES.turun}>
        <Turun style={{backgroundColor: SCENE_BG.turun}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
