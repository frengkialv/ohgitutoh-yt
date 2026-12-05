import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {AnggurKoka} from './scenes/AnggurKoka';
import {Apotek} from './scenes/Apotek';
import {Apoteker} from './scenes/Apoteker';
import {Larangan} from './scenes/Larangan';
import {Nama} from './scenes/Nama';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Sepi} from './scenes/Sepi';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.7s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!".
export const SCENE_FRAMES = {
  pembuka: 305,
  apoteker: 318,
  anggurKoka: 316,
  larangan: 240,
  apotek: 310,
  nama: 243,
  sepi: 294,
  penutup: 404,
} as const;
export const SCENE_BG = {
  pembuka: '#160E13',
  apoteker: '#14141F',
  anggurKoka: '#1A1016',
  larangan: '#1E0F12',
  apotek: '#191118',
  nama: '#121A14',
  sepi: '#16121A',
  penutup: '#0B1B2B',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const CocaCola = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Apoteker" durationInFrames={SCENE_FRAMES.apoteker}>
        <Apoteker style={{backgroundColor: SCENE_BG.apoteker}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Anggur koka" durationInFrames={SCENE_FRAMES.anggurKoka}>
        <AnggurKoka style={{backgroundColor: SCENE_BG.anggurKoka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Larangan alkohol" durationInFrames={SCENE_FRAMES.larangan}>
        <Larangan style={{backgroundColor: SCENE_BG.larangan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Dijual di apotek" durationInFrames={SCENE_FRAMES.apotek}>
        <Apotek style={{backgroundColor: SCENE_BG.apotek}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Asal nama" durationInFrames={SCENE_FRAMES.nama}>
        <Nama style={{backgroundColor: SCENE_BG.nama}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Sepi pembeli" durationInFrames={SCENE_FRAMES.sepi}>
        <Sepi style={{backgroundColor: SCENE_BG.sepi}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
