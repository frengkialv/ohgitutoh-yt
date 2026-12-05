import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Auksin} from './scenes/Auksin';
import {Hutan} from './scenes/Hutan';
import {LebihPanjang} from './scenes/LebihPanjang';
import {MelawanGravitasi} from './scenes/MelawanGravitasi';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Tandan} from './scenes/Tandan';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!".
export const SCENE_FRAMES = {
  pembuka: 282,
  tandan: 294,
  melawanGravitasi: 355,
  auksin: 326,
  lebihPanjang: 324,
  hutan: 417,
  penutup: 388,
} as const;
export const SCENE_BG = {
  pembuka: '#0F241A',
  tandan: '#10261B',
  melawanGravitasi: '#0E2219',
  auksin: '#0F2319',
  lebihPanjang: '#11251A',
  hutan: '#0B2016',
  penutup: '#0F241A',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const Pisang = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Satu tandan" durationInFrames={SCENE_FRAMES.tandan}>
        <Tandan style={{backgroundColor: SCENE_BG.tandan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Melawan gravitasi" durationInFrames={SCENE_FRAMES.melawanGravitasi}>
        <MelawanGravitasi style={{backgroundColor: SCENE_BG.melawanGravitasi}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Hormon auksin" durationInFrames={SCENE_FRAMES.auksin}>
        <Auksin style={{backgroundColor: SCENE_BG.auksin}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Beda panjang" durationInFrames={SCENE_FRAMES.lebihPanjang}>
        <LebihPanjang style={{backgroundColor: SCENE_BG.lebihPanjang}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Hutan tropis" durationInFrames={SCENE_FRAMES.hutan}>
        <Hutan style={{backgroundColor: SCENE_BG.hutan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
