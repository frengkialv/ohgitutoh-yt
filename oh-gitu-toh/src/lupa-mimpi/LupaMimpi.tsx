import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Bukti} from './scenes/Bukti';
import {Dihapus} from './scenes/Dihapus';
import {Hipokampus} from './scenes/Hipokampus';
import {Ingat} from './scenes/Ingat';
import {Kimia} from './scenes/Kimia';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Siklus} from './scenes/Siklus';

// Vertical 1080×1920 Short, 30fps. Each scene = 0.3s lead + its narration + ~0.6s tail;
// the last scene holds ~1.5s longer for the mascot's "Oh, gitu toh!". Narration: ArboTTS "omar" (see scripts/narasi/lupa-mimpi.json).
export const SCENE_FRAMES = {
  pembuka: 423,
  siklus: 493,
  bukti: 502,
  kimia: 496,
  hipokampus: 477,
  dihapus: 570,
  ingat: 617,
  penutup: 459,
} as const;
export const SCENE_BG = {
  pembuka: '#0F1433',
  siklus: '#101536',
  bukti: '#0F1433',
  kimia: '#0E1638',
  hipokampus: '#121433',
  dihapus: '#141236',
  ingat: '#0F1433',
  penutup: '#0F1433',
} as const;
export const FADE_FRAMES = 15;
export const TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) - (Object.keys(SCENE_FRAMES).length - 1) * FADE_FRAMES;

const Fade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FADE_FRAMES})} />;

export const LupaMimpi = () => {
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={SCENE_FRAMES.pembuka}>
        <Pembuka style={{backgroundColor: SCENE_BG.pembuka}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="2 · Siklus tidur" durationInFrames={SCENE_FRAMES.siklus}>
        <Siklus style={{backgroundColor: SCENE_BG.siklus}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="3 · Bukti 1957" durationInFrames={SCENE_FRAMES.bukti}>
        <Bukti style={{backgroundColor: SCENE_BG.bukti}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="4 · Kimia otak" durationInFrames={SCENE_FRAMES.kimia}>
        <Kimia style={{backgroundColor: SCENE_BG.kimia}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="5 · Hipokampus" durationInFrames={SCENE_FRAMES.hipokampus}>
        <Hipokampus style={{backgroundColor: SCENE_BG.hipokampus}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="6 · Sengaja dihapus" durationInFrames={SCENE_FRAMES.dihapus}>
        <Dihapus style={{backgroundColor: SCENE_BG.dihapus}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="7 · Yang sering ingat" durationInFrames={SCENE_FRAMES.ingat}>
        <Ingat style={{backgroundColor: SCENE_BG.ingat}} />
      </TransitionSeries.Sequence>
      {Fade()}
      <TransitionSeries.Sequence name="8 · Penutup" durationInFrames={SCENE_FRAMES.penutup}>
        <Penutup style={{backgroundColor: SCENE_BG.penutup}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
