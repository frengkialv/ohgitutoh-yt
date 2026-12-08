import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CRUST_AT, Eye} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, clamp, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pernah (→0.57) nggak, (→0.78) bangun (→1.1) tidur (→1.39) ada (→1.56) kotoran (→1.9) kering (→2.24)
// di pojok (→2.5) mata? (→3.49) Orang (→3.61) bilang (→3.86) itu (→4.06) belek. (→4.84) Tapi (→5.31) sebenarnya (→5.83)
// itu (→6.04) apa, (→6.36) sih? (→6.92) Dan (→7.24) kenapa (→7.67) selalu (→8.02) ngumpul (→8.43) di pojok? (→9.71) Yuk,
// (→10.0) cari (→10.18) tahu! (10.4)"
/** Eyelid openness over time: waking up at "bangun", then two natural blinks. */
const openAt = (t: number) => {
  const wake = interpolate(t, [0.78, 1.0, 1.15, 1.45], [0.04, 0.45, 0.3, 1], clamp);
  const blink = (at: number) => 1 - interpolate(t, [at, at + 0.08, at + 0.2], [0, 1, 0], clamp);
  return wake * blink(3.2) * blink(6.7);
};

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const ring = progress(frame, fps, 2.24, 2.6) * (1 - progress(frame, fps, 9.4, 9.8));
  const ringPulse = 1 + 0.08 * Math.sin((t - 2.24) * 7);
  const belekOut = 1 - progress(frame, fps, 4.9, 5.2);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, rgba(94,200,255,0.14), rgba(0,0,0,0) 60%)'}} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Fakta Tubuh
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Bangun tidur…
        </Interactive.Div>
      </div>
      <Interactive.Div name="Mata" style={{position: 'absolute', left: 60, top: 470, scale: 0.9 + 0.1 * pop(frame, fps, 0.2), opacity: progress(frame, fps, 0.2, 0.5)}}>
        <Eye
          width={960}
          open={openAt(t)}
          look={interpolate(t, [1.5, 2.3, 6.0, 6.6], [0, -40, -40, 0], clamp)}
          crust={interpolate(t, [1.56, 1.9], [0.85, 1.15], clamp)}
          overlay={
            ring > 0 ? (
              <circle cx={CRUST_AT[0] + 4} cy={CRUST_AT[1]} r={52 * ringPulse} fill="none" stroke={C.accent} strokeWidth={7} strokeDasharray="14 10" opacity={ring} />
            ) : null
          }
        />
      </Interactive.Div>
      <Interactive.Div name="Label pojok" style={{position: 'absolute', left: 110, top: 920, ...appear(frame, fps, 2.24, 15), opacity: ring}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.accent}}>di pojok mata!</span>
      </Interactive.Div>
      <Interactive.Div name="Belek" style={{position: 'absolute', left: 0, right: 0, top: 1120, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 4.06), opacity: belekOut}}>
        <div style={{...bigText(150, C.crust), rotate: '-3deg'}}>BELEK!</div>
      </Interactive.Div>
      <Interactive.Div name="Itu apa" style={{position: 'absolute', left: 0, right: 0, top: 1120, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 5.31)}}>
        <div style={bigText(88, C.text)}>
          Sebenarnya <span style={{color: C.crust}}>apa?</span>
        </div>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1250, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Interactive.Div name="Kenapa" style={{...bodyStyle, fontSize: 56, ...appear(frame, fps, 7.24, 20)}}>
          Kenapa selalu di…
        </Interactive.Div>
        <Interactive.Div name="Pojok" style={{...bigText(130, C.accent), scale: pop(frame, fps, 8.43), rotate: '-3deg'}}>
          POJOK?!
        </Interactive.Div>
      </div>
      <Interactive.Div name="Yuk" style={{position: 'absolute', left: 0, right: 0, top: 1520, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.71)}}>
        <span style={{...chipStyle, fontSize: 50, backgroundColor: C.panel, border: `4px solid ${C.tear}`}}>Yuk, cari tahu!</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Alarm" src={staticFile('sfx/alarm.wav')} volume={0.4} />
        <Audio name="Bangun kedip" src={staticFile('sfx/kedip.wav')} from={0.78 * fps} volume={0.5} />
        <Audio name="Kotoran" src={staticFile('sfx/blub.wav')} from={1.56 * fps} volume={0.35} />
        <Audio name="Lingkar pojok" src={staticFile('sfx/mouse-click.wav')} from={2.24 * fps} volume={0.4} />
        <Audio name="Kedip 1" src={staticFile('sfx/kedip.wav')} from={3.2 * fps} volume={0.35} />
        <Audio name="Stempel belek" src={staticFile('sfx/stempel.wav')} from={4.06 * fps} volume={0.45} />
        <Audio name="Itu apa" src={staticFile('sfx/whip.wav')} from={5.31 * fps} volume={0.35} />
        <Audio name="Kedip 2" src={staticFile('sfx/kedip.wav')} from={6.7 * fps} volume={0.35} />
        <Audio name="Ding pojok" src={staticFile('sfx/ding.wav')} from={8.43 * fps} volume={0.35} />
        <Audio name="Yuk" src={staticFile('sfx/whoosh.wav')} from={9.71 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/belek/01-pembuka.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Pembuka = Interactive.create({
  Component: PembukaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
