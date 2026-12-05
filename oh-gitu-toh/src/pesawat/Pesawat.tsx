import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {EmpatGaya} from './scenes/EmpatGaya';
import {Kecepatan} from './scenes/Kecepatan';
import {Mesin} from './scenes/Mesin';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Sayap} from './scenes/Sayap';
import {SayapRaksasa} from './scenes/SayapRaksasa';
import {Tekanan} from './scenes/Tekanan';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!".
export const SCENE_FRAMES = {
  pembuka: 395,
  empatGaya: 327,
  sayap: 443,
  tekanan: 354,
  kecepatan: 398,
  mesin: 333,
  sayapRaksasa: 436,
  penutup: 417,
} as const;
export const SCENE_BG = {
  pembuka: '#0B1C33',
  empatGaya: '#0C1A2E',
  sayap: '#0B1F33',
  tekanan: '#0D1B30',
  kecepatan: '#101A2C',
  mesin: '#0E1828',
  sayapRaksasa: '#0B1D30',
  penutup: '#0B1B2B',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const Pesawat = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Empat gaya" durationInFrames={SCENE_FRAMES.empatGaya}>
        <EmpatGaya style={{backgroundColor: SCENE_BG.empatGaya}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Bentuk sayap" durationInFrames={SCENE_FRAMES.sayap}>
        <Sayap style={{backgroundColor: SCENE_BG.sayap}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Beda tekanan" durationInFrames={SCENE_FRAMES.tekanan}>
        <Tekanan style={{backgroundColor: SCENE_BG.tekanan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Kecepatan" durationInFrames={SCENE_FRAMES.kecepatan}>
        <Kecepatan style={{backgroundColor: SCENE_BG.kecepatan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Mesin jet" durationInFrames={SCENE_FRAMES.mesin}>
        <Mesin style={{backgroundColor: SCENE_BG.mesin}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Sayap raksasa" durationInFrames={SCENE_FRAMES.sayapRaksasa}>
        <SayapRaksasa style={{backgroundColor: SCENE_BG.sayapRaksasa}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
