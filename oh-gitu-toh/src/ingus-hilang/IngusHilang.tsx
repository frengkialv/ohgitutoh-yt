import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Banjir} from './scenes/Banjir';
import {Ingat} from './scenes/Ingat';
import {Kemana} from './scenes/Kemana';
import {Lendir} from './scenes/Lendir';
import {Obat} from './scenes/Obat';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Tertelan} from './scenes/Tertelan';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: ElevenLabs (see scripts/narasi/ingus-hilang.json).
export const SCENE_FRAMES = {
  pembuka: 392,
  lendir: 472,
  tertelan: 492,
  banjir: 608,
  obat: 485,
  kemana: 518,
  ingat: 563,
  penutup: 441,
} as const;
export const SCENE_BG = {
  pembuka: '#1D1430',
  lendir: '#1B1530',
  tertelan: '#1D1432',
  banjir: '#21132E',
  obat: '#18162F',
  kemana: '#1D1430',
  ingat: '#1B1430',
  penutup: '#1D1430',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const IngusHilang = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Ingus = lendir" durationInFrames={SCENE_FRAMES.lendir}>
        <Lendir style={{backgroundColor: SCENE_BG.lendir}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Tertelan" durationInFrames={SCENE_FRAMES.tertelan}>
        <Tertelan style={{backgroundColor: SCENE_BG.tertelan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Banjir saat pilek" durationInFrames={SCENE_FRAMES.banjir}>
        <Banjir style={{backgroundColor: SCENE_BG.banjir}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Cara kerja obat" durationInFrames={SCENE_FRAMES.obat}>
        <Obat style={{backgroundColor: SCENE_BG.obat}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Ke mana ingusnya" durationInFrames={SCENE_FRAMES.kemana}>
        <Kemana style={{backgroundColor: SCENE_BG.kemana}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Tapi ingat" durationInFrames={SCENE_FRAMES.ingat}>
        <Ingat style={{backgroundColor: SCENE_BG.ingat}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
