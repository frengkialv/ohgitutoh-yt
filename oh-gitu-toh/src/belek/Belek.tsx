import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {AirMata} from './scenes/AirMata';
import {Kedip} from './scenes/Kedip';
import {Mengering} from './scenes/Mengering';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Pojok} from './scenes/Pojok';
import {Tidur} from './scenes/Tidur';
import {Waspada} from './scenes/Waspada';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: ElevenLabs (see scripts/narasi/belek.json).
export const SCENE_FRAMES = {
  pembuka: 332,
  airMata: 269,
  kedip: 342,
  tidur: 295,
  pojok: 308,
  mengering: 272,
  waspada: 271,
  penutup: 414,
} as const;
export const SCENE_BG = {
  pembuka: '#161A30',
  airMata: '#171B32',
  kedip: '#15192F',
  tidur: '#13172C',
  pojok: '#0E1124',
  mengering: '#121630',
  waspada: '#181A30',
  penutup: '#161A30',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const Belek = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Lapisan air mata" durationInFrames={SCENE_FRAMES.airMata}>
        <AirMata style={{backgroundColor: SCENE_BG.airMata}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Kedip menyapu" durationInFrames={SCENE_FRAMES.kedip}>
        <Kedip style={{backgroundColor: SCENE_BG.kedip}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Saat tidur" durationInFrames={SCENE_FRAMES.tidur}>
        <Tidur style={{backgroundColor: SCENE_BG.tidur}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Ngumpul di pojok" durationInFrames={SCENE_FRAMES.pojok}>
        <Pojok style={{backgroundColor: SCENE_BG.pojok}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Mengering" durationInFrames={SCENE_FRAMES.mengering}>
        <Mengering style={{backgroundColor: SCENE_BG.mengering}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Kapan waspada" durationInFrames={SCENE_FRAMES.waspada}>
        <Waspada style={{backgroundColor: SCENE_BG.waspada}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
