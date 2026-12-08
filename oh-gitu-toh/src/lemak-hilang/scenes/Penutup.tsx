import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {CO2, Drop} from '../illustrations';
import {appear, bodyStyle, C, cardStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, lemak (0.73) yang dibakar sebagian besar keluar lewat (2.25) napas sebagai karbon dioksida, dan
// sisanya (4.41) jadi air. (5.12) Kata para peneliti, (6.36) paru-paru (7.10) adalah organ utama (8.32) untuk membuang
// lemak! (9.51) Oh, (10.49) gitu toh! (11.12)"
const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const outro = progress(frame, fps, 9.9, 10.2);
  const keep = {opacity: 1 - outro};
  const wobble = Math.sin((t - 10.3) * 9) * 4 * (1 - progress(frame, fps, 10.3, 11.3));
  return (
    <>
      <div style={{...headerBox, ...keep}}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Jadi…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 84, ...appear(frame, fps, 0.73, 40)}}>
          Lemak keluar lewat:
        </Interactive.Div>
      </div>
      <Interactive.Div name="Napas" style={{...cardStyle, top: 460, border: `5px solid ${C.co2}`, ...appear(frame, fps, 2.25), ...keep}}>
        <svg width={150} height={110} viewBox="-75 -55 150 110" style={{flexShrink: 0}}>
          <CO2 x={0} y={0} s={1.2} />
        </svg>
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 80, lineHeight: 1, color: C.co2}}>84%</div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 44, color: C.text}}>napas (karbon dioksida)</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Air" style={{...cardStyle, top: 690, border: `5px solid ${C.water}`, ...appear(frame, fps, 4.41), ...keep}}>
        <div style={{width: 150, display: 'flex', justifyContent: 'center', flexShrink: 0}}>
          <Drop size={100} />
        </div>
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 80, lineHeight: 1, color: C.water}}>16%</div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 44, color: C.text}}>air (urin, keringat, dll.)</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Paru-paru" style={{position: 'absolute', left: 80, right: 80, top: 960, textAlign: 'center', scale: pop(frame, fps, 7.1), ...keep}}>
        <div style={{display: 'inline-block', fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 56, lineHeight: 1.15, color: C.bg, backgroundColor: C.accent, borderRadius: 28, padding: '14px 36px', rotate: '-2deg'}}>
          paru-paru =
          <br />
          organ utama
          <br />
          pembuang lemak!
        </div>
      </Interactive.Div>
      <Interactive.Div name="Catatan" style={{...bodyStyle, fontSize: 32, position: 'absolute', left: 80, right: 80, top: 1240, textAlign: 'center', ...appear(frame, fps, 8.3, 10), ...keep}}>
        Meerman & Brown, BMJ 2014
      </Interactive.Div>
      <Interactive.Div
        name="Maskot"
        style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.25), rotate: `${wobble}deg`}}
      >
        <Maskot height={460} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1150, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.49)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 110, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Interactive.Div name="Ajakan" style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1380, textAlign: 'center', ...appear(frame, fps, 11.5)}}>
        Follow untuk fakta unik lainnya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Napas" src={staticFile('sfx/hembus-napas.wav')} from={2.25 * fps} volume={0.35} />
        <Audio name="Air" src={staticFile('sfx/tetes.wav')} from={4.41 * fps} volume={0.4} />
        <Audio name="Paru-paru" src={staticFile('sfx/whip.wav')} from={7.1 * fps} volume={0.35} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={10.15 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={10.49 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lemak-hilang/08-penutup.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Penutup = Interactive.create({
  Component: PenutupInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
