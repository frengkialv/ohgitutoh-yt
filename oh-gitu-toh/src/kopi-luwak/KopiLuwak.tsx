import {Audio} from '@remotion/media';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {staticFile} from 'remotion';
import {useSceneFps} from './speed';
import {Ditemukan} from './scenes/Ditemukan';
import {KopiTiba} from './scenes/KopiTiba';
import {Larangan} from './scenes/Larangan';
import {Mencicipi} from './scenes/Mencicipi';
import {Mendunia} from './scenes/Mendunia';
import {Opening} from './scenes/Opening';
import {Penemuan} from './scenes/Penemuan';
import {Penutup} from './scenes/Penutup';
import {Proses} from './scenes/Proses';

// 9 scenes (134 scene-seconds) with 8 fades of 0.5s each → 130 scene-seconds,
// played at SPEED (1.5×) → ~86.7s total (2600 frames at 30fps).
// Each scene plays its own narration; a page-turn sound marks every scene change.
export const KopiLuwak = () => {
  const fps = useSceneFps();
  return (
    <TransitionSeries name="Adegan">
      <TransitionSeries.Sequence name="1 · Pembuka" durationInFrames={14 * fps}>
        <Opening style={{backgroundColor: '#1E120E'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="2 · Kopi tiba di Jawa" durationInFrames={15 * fps}>
        <KopiTiba style={{backgroundColor: '#0F2A33'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="3 · Larangan" durationInFrames={17 * fps}>
        <Larangan style={{backgroundColor: '#24160F'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="4 · Luwak datang" durationInFrames={14 * fps}>
        <Penemuan style={{backgroundColor: '#18211A'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="5 · Biji ditemukan" durationInFrames={18 * fps}>
        <Ditemukan style={{backgroundColor: '#F4CF96'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="6 · Pengolahan" durationInFrames={14 * fps}>
        <Proses style={{backgroundColor: '#2B1A12'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="7 · Mencicipi" durationInFrames={13 * fps}>
        <Mencicipi style={{backgroundColor: '#24160F'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="8 · Mendunia" durationInFrames={16 * fps}>
        <Mendunia style={{backgroundColor: '#1E120E'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 0.5 * fps})} />
      <TransitionSeries.Sequence name="9 · Penutup" durationInFrames={13 * fps}>
        <Penutup style={{backgroundColor: '#1A120D'}} />
        <Audio name="SFX ganti adegan" src={staticFile('sfx/page-turn.wav')} volume={0.5} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
