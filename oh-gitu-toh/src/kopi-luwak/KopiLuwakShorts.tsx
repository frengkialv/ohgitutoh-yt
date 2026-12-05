import {Audio} from '@remotion/media';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {staticFile} from 'remotion';
import {useSceneFps} from './speed';
import {DitemukanShorts} from './shorts/DitemukanShorts';
import {KopiTibaShorts} from './shorts/KopiTibaShorts';
import {LaranganShorts} from './shorts/LaranganShorts';
import {LuwakShorts} from './shorts/LuwakShorts';
import {MencicipiShorts} from './shorts/MencicipiShorts';
import {MenduniaShorts} from './shorts/MenduniaShorts';
import {PembukaShorts} from './shorts/PembukaShorts';
import {PenutupShorts} from './shorts/PenutupShorts';
import {ProsesShorts} from './shorts/ProsesShorts';

// Vertical 1080×1920 version for YouTube Shorts (max 3 minutes).
// Same 9 scenes and narration as the 16:9 version: ~86.7s total at 1.5× (2600 frames at 30fps).
export const KopiLuwakShorts = () => {
  const fps = useSceneFps();
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={14 * fps}>
        <PembukaShorts style={{backgroundColor: '#1E120E'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="2 · Kopi tiba di Jawa" durationInFrames={15 * fps}>
        <KopiTibaShorts style={{backgroundColor: '#0F2A33'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="3 · Larangan" durationInFrames={17 * fps}>
        <LaranganShorts style={{backgroundColor: '#24160F'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="4 · Luwak datang" durationInFrames={14 * fps}>
        <LuwakShorts style={{backgroundColor: '#18211A'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="5 · Biji ditemukan" durationInFrames={18 * fps}>
        <DitemukanShorts style={{backgroundColor: '#F4CF96'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="6 · Pengolahan" durationInFrames={14 * fps}>
        <ProsesShorts style={{backgroundColor: '#2B1A12'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="7 · Mencicipi" durationInFrames={13 * fps}>
        <MencicipiShorts style={{backgroundColor: '#24160F'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="8 · Mendunia" durationInFrames={16 * fps}>
        <MenduniaShorts style={{backgroundColor: '#1E120E'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="9 · Penutup" durationInFrames={13 * fps}>
        <PenutupShorts style={{backgroundColor: '#1A120D'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
