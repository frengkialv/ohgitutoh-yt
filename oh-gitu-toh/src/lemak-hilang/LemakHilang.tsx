import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Air} from './scenes/Air';
import {Atom} from './scenes/Atom';
import {Napas} from './scenes/Napas';
import {Olahraga} from './scenes/Olahraga';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Reaksi} from './scenes/Reaksi';
import {SalahKaprah} from './scenes/SalahKaprah';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: ElevenLabs (see scripts/narasi/lemak-hilang.json).
export const SCENE_FRAMES = {
  pembuka: 362,
  salahKaprah: 443,
  atom: 396,
  reaksi: 372,
  napas: 383,
  air: 376,
  olahraga: 515,
  penutup: 404,
} as const;
export const SCENE_BG = {
  pembuka: '#141A33',
  salahKaprah: '#171A33',
  atom: '#131B35',
  reaksi: '#141A33',
  napas: '#121C36',
  air: '#121D38',
  olahraga: '#151A33',
  penutup: '#141A33',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const LemakHilang = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Salah kaprah" durationInFrames={SCENE_FRAMES.salahKaprah}>
        <SalahKaprah style={{backgroundColor: SCENE_BG.salahKaprah}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Atom lemak" durationInFrames={SCENE_FRAMES.atom}>
        <Atom style={{backgroundColor: SCENE_BG.atom}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Reaksi" durationInFrames={SCENE_FRAMES.reaksi}>
        <Reaksi style={{backgroundColor: SCENE_BG.reaksi}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Lewat napas" durationInFrames={SCENE_FRAMES.napas}>
        <Napas style={{backgroundColor: SCENE_BG.napas}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Jadi air" durationInFrames={SCENE_FRAMES.air}>
        <Air style={{backgroundColor: SCENE_BG.air}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Olahraga" durationInFrames={SCENE_FRAMES.olahraga}>
        <Olahraga style={{backgroundColor: SCENE_BG.olahraga}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
