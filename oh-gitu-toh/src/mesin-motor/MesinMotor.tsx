import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Campuran} from './scenes/Campuran';
import {HisapKompresi} from './scenes/HisapKompresi';
import {Kelistrikan} from './scenes/Kelistrikan';
import {KrukAs} from './scenes/KrukAs';
import {Ledakan} from './scenes/Ledakan';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {TigaBahan} from './scenes/TigaBahan';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: ElevenLabs (see scripts/narasi/mesin-motor.json).
export const SCENE_FRAMES = {
  pembuka: 315,
  tigaBahan: 277,
  campuran: 362,
  hisapKompresi: 312,
  kelistrikan: 346,
  ledakan: 355,
  krukAs: 328,
  penutup: 425,
} as const;
export const SCENE_BG = {
  pembuka: '#12151C',
  tigaBahan: '#13161E',
  campuran: '#11151D',
  hisapKompresi: '#12161F',
  kelistrikan: '#14131F',
  ledakan: '#17131A',
  krukAs: '#12151C',
  penutup: '#12151C',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const MesinMotor = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Tiga bahan" durationInFrames={SCENE_FRAMES.tigaBahan}>
        <TigaBahan style={{backgroundColor: SCENE_BG.tigaBahan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Campuran" durationInFrames={SCENE_FRAMES.campuran}>
        <Campuran style={{backgroundColor: SCENE_BG.campuran}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Hisap & kompresi" durationInFrames={SCENE_FRAMES.hisapKompresi}>
        <HisapKompresi style={{backgroundColor: SCENE_BG.hisapKompresi}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Kelistrikan" durationInFrames={SCENE_FRAMES.kelistrikan}>
        <Kelistrikan style={{backgroundColor: SCENE_BG.kelistrikan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Ledakan" durationInFrames={SCENE_FRAMES.ledakan}>
        <Ledakan style={{backgroundColor: SCENE_BG.ledakan}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Kruk as" durationInFrames={SCENE_FRAMES.krukAs}>
        <KrukAs style={{backgroundColor: SCENE_BG.krukAs}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
