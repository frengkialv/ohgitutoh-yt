import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Belanda} from './scenes/Belanda';
import {GarisBujur} from './scenes/GarisBujur';
import {Pembuka} from './scenes/Pembuka';
import {Penggaris} from './scenes/Penggaris';
import {Penutup} from './scenes/Penutup';
import {SungaiFly} from './scenes/SungaiFly';
import {TigaNegara} from './scenes/TigaNegara';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!".
export const SCENE_FRAMES = {
  pembuka: 322,
  garisBujur: 346,
  belanda: 317,
  tigaNegara: 348,
  penggaris: 497,
  sungaiFly: 380,
  penutup: 531,
} as const;
export const SCENE_BG = {
  pembuka: '#0A1C30',
  garisBujur: '#0B1D33',
  belanda: '#0C1C2E',
  tigaNegara: '#0B1B31',
  penggaris: '#0A1D2F',
  sungaiFly: '#091C32',
  penutup: '#0A1C30',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const PerbatasanPapua = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Garis bujur 141°" durationInFrames={SCENE_FRAMES.garisBujur}>
        <GarisBujur style={{backgroundColor: SCENE_BG.garisBujur}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Klaim Belanda 1828" durationInFrames={SCENE_FRAMES.belanda}>
        <Belanda style={{backgroundColor: SCENE_BG.belanda}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Terbagi tiga 1884" durationInFrames={SCENE_FRAMES.tigaNegara}>
        <TigaNegara style={{backgroundColor: SCENE_BG.tigaNegara}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Kenapa lurus" durationInFrames={SCENE_FRAMES.penggaris}>
        <Penggaris style={{backgroundColor: SCENE_BG.penggaris}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Sungai Fly" durationInFrames={SCENE_FRAMES.sungaiFly}>
        <SungaiFly style={{backgroundColor: SCENE_BG.sungaiFly}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
