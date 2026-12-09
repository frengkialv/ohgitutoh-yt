import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Alarm} from './scenes/Alarm';
import {Bukti} from './scenes/Bukti';
import {Kenapa} from './scenes/Kenapa';
import {Menggigil} from './scenes/Menggigil';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Termostat} from './scenes/Termostat';
import {Turun} from './scenes/Turun';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: ArboTTS "omar" (see scripts/narasi/demam.json).
export const SCENE_FRAMES = {
  pembuka: 377,
  alarm: 438,
  termostat: 519,
  menggigil: 502,
  kenapa: 519,
  bukti: 595,
  turun: 588,
  penutup: 496,
} as const;
export const SCENE_BG = {
  pembuka: '#1A1230',
  alarm: '#1C1131',
  termostat: '#1A1230',
  menggigil: '#16163A',
  kenapa: '#1A1230',
  bukti: '#1E1430',
  turun: '#1A1230',
  penutup: '#1A1230',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const Demam = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Alarm sitokin" durationInFrames={SCENE_FRAMES.alarm}>
        <Alarm style={{backgroundColor: SCENE_BG.alarm}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Termostat otak" durationInFrames={SCENE_FRAMES.termostat}>
        <Termostat style={{backgroundColor: SCENE_BG.termostat}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Menggigil" durationInFrames={SCENE_FRAMES.menggigil}>
        <Menggigil style={{backgroundColor: SCENE_BG.menggigil}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Kenapa dipanaskan" durationInFrames={SCENE_FRAMES.kenapa}>
        <Kenapa style={{backgroundColor: SCENE_BG.kenapa}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Bukti iguana" durationInFrames={SCENE_FRAMES.bukti}>
        <Bukti style={{backgroundColor: SCENE_BG.bukti}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Demam turun" durationInFrames={SCENE_FRAMES.turun}>
        <Turun style={{backgroundColor: SCENE_BG.turun}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
