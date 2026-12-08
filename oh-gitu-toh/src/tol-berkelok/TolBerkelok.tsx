import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Aturan} from './scenes/Aturan';
import {Cipali} from './scenes/Cipali';
import {Data} from './scenes/Data';
import {Hipnosis} from './scenes/Hipnosis';
import {Microsleep} from './scenes/Microsleep';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Tikungan} from './scenes/Tikungan';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: ElevenLabs (see scripts/narasi/tol-berkelok.json).
export const SCENE_FRAMES = {
  pembuka: 347,
  hipnosis: 406,
  microsleep: 367,
  data: 470,
  cipali: 349,
  aturan: 415,
  tikungan: 469,
  penutup: 523,
} as const;
export const SCENE_BG = {
  pembuka: '#10222E',
  hipnosis: '#121F30',
  microsleep: '#141D30',
  data: '#10222E',
  cipali: '#112430',
  aturan: '#10222E',
  tikungan: '#0F2430',
  penutup: '#10222E',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const TolBerkelok = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Hipnosis jalan raya" durationInFrames={SCENE_FRAMES.hipnosis}>
        <Hipnosis style={{backgroundColor: SCENE_BG.hipnosis}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Microsleep" durationInFrames={SCENE_FRAMES.microsleep}>
        <Microsleep style={{backgroundColor: SCENE_BG.microsleep}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Data kecelakaan" durationInFrames={SCENE_FRAMES.data}>
        <Data style={{backgroundColor: SCENE_BG.data}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Tol Cipali" durationInFrames={SCENE_FRAMES.cipali}>
        <Cipali style={{backgroundColor: SCENE_BG.cipali}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Aturan Bina Marga" durationInFrames={SCENE_FRAMES.aturan}>
        <Aturan style={{backgroundColor: SCENE_BG.aturan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Tikungan landai" durationInFrames={SCENE_FRAMES.tikungan}>
        <Tikungan style={{backgroundColor: SCENE_BG.tikungan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
