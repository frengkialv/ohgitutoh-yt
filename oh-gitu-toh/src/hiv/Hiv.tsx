import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Aids} from './scenes/Aids';
import {Akut} from './scenes/Akut';
import {Diam} from './scenes/Diam';
import {Komandan} from './scenes/Komandan';
import {Menular} from './scenes/Menular';
import {Obat} from './scenes/Obat';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Serang} from './scenes/Serang';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: see scripts/narasi/hiv.json
// (Edge TTS id-ID-ArdiNeural, because the ElevenLabs quota had run out on 2026-12-08).
export const SCENE_FRAMES = {
  pembuka: 327,
  komandan: 334,
  serang: 421,
  akut: 411,
  diam: 416,
  aids: 515,
  obat: 517,
  menular: 513,
  penutup: 416,
} as const;
export const SCENE_BG = {
  pembuka: '#0F1B2D',
  komandan: '#0E1A2E',
  serang: '#140F26',
  akut: '#101A2C',
  diam: '#0F1B2D',
  aids: '#170F22',
  obat: '#0D1C2C',
  menular: '#0F1B2D',
  penutup: '#0F1B2D',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const Hiv = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Sel CD4 komandan" durationInFrames={SCENE_FRAMES.komandan}>
        <Komandan style={{backgroundColor: SCENE_BG.komandan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · HIV menyerang" durationInFrames={SCENE_FRAMES.serang}>
        <Serang style={{backgroundColor: SCENE_BG.serang}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Fase akut" durationInFrames={SCENE_FRAMES.akut}>
        <Akut style={{backgroundColor: SCENE_BG.akut}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Fase diam" durationInFrames={SCENE_FRAMES.diam}>
        <Diam style={{backgroundColor: SCENE_BG.diam}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · AIDS" durationInFrames={SCENE_FRAMES.aids}>
        <Aids style={{backgroundColor: SCENE_BG.aids}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Obat ARV" durationInFrames={SCENE_FRAMES.obat}>
        <Obat style={{backgroundColor: SCENE_BG.obat}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penularan dan tes" durationInFrames={SCENE_FRAMES.menular}>
        <Menular style={{backgroundColor: SCENE_BG.menular}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="9 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
