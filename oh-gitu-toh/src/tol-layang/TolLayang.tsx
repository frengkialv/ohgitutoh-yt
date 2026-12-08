import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Girder} from './scenes/Girder';
import {Masalah} from './scenes/Masalah';
import {Pembuka} from './scenes/Pembuka';
import {Penemu} from './scenes/Penemu';
import {Penutup} from './scenes/Penutup';
import {Pilar} from './scenes/Pilar';
import {Putar} from './scenes/Putar';
import {Sosrobahu} from './scenes/Sosrobahu';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: ElevenLabs (see scripts/narasi/tol-layang.json).
export const SCENE_FRAMES = {
  pembuka: 372,
  pilar: 304,
  masalah: 319,
  penemu: 443,
  putar: 460,
  sosrobahu: 398,
  girder: 374,
  penutup: 382,
} as const;
export const SCENE_BG = {
  pembuka: '#14203A',
  pilar: '#15223D',
  masalah: '#16203A',
  penemu: '#172138',
  putar: '#132039',
  sosrobahu: '#161E36',
  girder: '#14203A',
  penutup: '#14203A',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const TolLayang = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Pondasi & pilar" durationInFrames={SCENE_FRAMES.pilar}>
        <Pilar style={{backgroundColor: SCENE_BG.pilar}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Masalahnya" durationInFrames={SCENE_FRAMES.masalah}>
        <Masalah style={{backgroundColor: SCENE_BG.masalah}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Penemu" durationInFrames={SCENE_FRAMES.penemu}>
        <Penemu style={{backgroundColor: SCENE_BG.penemu}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Cor dulu, putar" durationInFrames={SCENE_FRAMES.putar}>
        <Putar style={{backgroundColor: SCENE_BG.putar}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Sosrobahu" durationInFrames={SCENE_FRAMES.sosrobahu}>
        <Sosrobahu style={{backgroundColor: SCENE_BG.sosrobahu}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Girder & aspal" durationInFrames={SCENE_FRAMES.girder}>
        <Girder style={{backgroundColor: SCENE_BG.girder}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
