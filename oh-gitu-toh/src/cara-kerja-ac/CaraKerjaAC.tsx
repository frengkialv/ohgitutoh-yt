import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {DuaUnit} from './scenes/DuaUnit';
import {Evaporator} from './scenes/Evaporator';
import {Kompresor} from './scenes/Kompresor';
import {Kondensor} from './scenes/Kondensor';
import {MitosFreon} from './scenes/MitosFreon';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Siklus} from './scenes/Siklus';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail.
// 8 scenes (1980 frames) with 7 fades of 15 frames → 1875 frames ≈ 62.5s.
export const SCENE_FRAMES = {
  pembuka: 270,
  duaUnit: 204,
  evaporator: 252,
  kompresor: 225,
  kondensor: 228,
  siklus: 225,
  mitosFreon: 291,
  penutup: 285,
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

export const CaraKerjaAC = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: '#0B1B2B'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />
      <TransitionSeries.Sequence name="2 · Dua unit" durationInFrames={SCENE_FRAMES.duaUnit}>
        <DuaUnit style={{backgroundColor: '#0D2133'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />
      <TransitionSeries.Sequence name="3 · Evaporator" durationInFrames={SCENE_FRAMES.evaporator}>
        <Evaporator style={{backgroundColor: '#0B1F30'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />
      <TransitionSeries.Sequence name="4 · Kompresor" durationInFrames={SCENE_FRAMES.kompresor}>
        <Kompresor style={{backgroundColor: '#1C1A24'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />
      <TransitionSeries.Sequence name="5 · Kondensor" durationInFrames={SCENE_FRAMES.kondensor}>
        <Kondensor style={{backgroundColor: '#211B22'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />
      <TransitionSeries.Sequence name="6 · Siklus" durationInFrames={SCENE_FRAMES.siklus}>
        <Siklus style={{backgroundColor: '#0D2133'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />
      <TransitionSeries.Sequence name="7 · Fakta freon" durationInFrames={SCENE_FRAMES.mitosFreon}>
        <MitosFreon style={{backgroundColor: '#0E1E2E'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: '#0B1B2B'}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
