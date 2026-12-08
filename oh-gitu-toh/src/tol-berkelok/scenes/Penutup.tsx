import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {CarTop} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, clamp, easeOut, FONT_HEAD, headerBox, kickerStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Sebagai pembanding, (0.59) jalan lurus terpanjang (1.76) di dunia ada di Arab (3.06) Saudi: dua (4.10)
// ratus empat puluh kilometer (5.15) tanpa belokan! (6.19) Jadi, (7.10) tol berkelok (8.02) itu bukan salah (8.77) desain,
// tapi (9.60) supaya kamu tetap melek. (10.84) Kalau (11.30) ngantuk, istirahat (12.28) di rest area, ya. (13.33)
// Oh, (14.42) gitu toh! (15.19)"
// Record: Guinness World Records, longest straight road: Highway 10, Saudi Arabia, 240 km.
const RW = 840;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const km = Math.round(interpolate(frame, [4.1 * fps, 5.6 * fps], [0, 240], {...clamp, easing: easeOut}));
  const road = progress(frame, fps, 4.1, 5.6);
  const strike = progress(frame, fps, 9.4, 9.8);
  const outro = progress(frame, fps, 13.7, 14.0);
  const keep = {opacity: 1 - outro};
  const wobble = Math.sin((t - 14.3) * 9) * 4 * (1 - progress(frame, fps, 14.3, 15.3));
  return (
    <>
      <div style={{...headerBox, ...keep}}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Sebagai pembanding
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 80, ...appear(frame, fps, 1.28, 40)}}>
          Lurus <span style={{color: C.accent}}>terpanjang</span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Rekor"
        style={{position: 'absolute', left: 80, right: 80, top: 440, height: 400, borderRadius: 32, backgroundColor: C.panel, padding: '26px 40px', boxSizing: 'border-box', ...appear(frame, fps, 2.36), ...keep}}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 46, color: C.text}}>Highway 10, Arab Saudi</div>
        </div>
        <svg width={RW} height={150} viewBox={`0 0 ${RW} 150`} style={{marginTop: 20}}>
          <rect x={0} y={30} width={RW} height={90} rx={10} fill={C.grass} />
          <rect x={0} y={45} width={RW * road} height={60} fill={C.asphalt} />
          <line x1={0} y1={75} x2={RW * road} y2={75} stroke={C.laneLine} strokeWidth={4} strokeDasharray="22 18" />
          <CarTop x={Math.max(30, RW * road - 30)} y={75} angle={90} color={C.carRed} scale={0.7} />
        </svg>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 4}}>
          <div style={{...bigText(110, C.accent), opacity: progress(frame, fps, 4.0, 4.2)}}>{km} km</div>
          <Interactive.Div name="Tanpa belokan" style={{scale: pop(frame, fps, 6.19)}}>
            <span style={{...chipStyle, backgroundColor: C.danger}}>tanpa belokan!</span>
          </Interactive.Div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 852, ...appear(frame, fps, 3.2, 10), ...keep}}>
        Rekor jalan lurus terpanjang: Guinness World Records
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 940, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, ...keep}}>
        <Interactive.Div name="Tol berkelok" style={{...bigText(76, C.text), scale: pop(frame, fps, 7.81)}}>
          Tol berkelok itu…
        </Interactive.Div>
        <Interactive.Div name="Bukan salah desain" style={{position: 'relative', scale: pop(frame, fps, 8.53)}}>
          <span style={{...bigText(66, C.muted)}}>bukan salah desain</span>
          <div style={{position: 'absolute', left: -10, top: '52%', height: 10, width: `${strike * 104}%`, backgroundColor: C.danger, borderRadius: 5}} />
        </Interactive.Div>
        <Interactive.Div name="Tetap melek" style={{scale: pop(frame, fps, 9.98)}}>
          <span style={{...bigText(60, C.bg), backgroundColor: C.accent, borderRadius: 24, padding: '8px 36px', display: 'inline-block'}}>supaya kamu tetap melek!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Rest area" style={{position: 'absolute', left: 0, right: 0, top: 1290, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.71), ...keep}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.ok}}>Ngantuk? Istirahat di rest area</span>
      </Interactive.Div>
      <Interactive.Div
        name="Maskot"
        style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 14.2), rotate: `${wobble}deg`}}
      >
        <Maskot height={460} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1150, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 14.42)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 110, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Interactive.Div name="Ajakan" style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1380, textAlign: 'center', ...appear(frame, fps, 15.4)}}>
        Follow untuk fakta unik lainnya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Pembanding" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.35} />
        <Audio name="Jalan panjang" src={staticFile('sfx/motor-lewat.wav')} from={4.1 * fps} volume={0.3} />
        <Audio name="240 km" src={staticFile('sfx/ding.wav')} from={5.6 * fps} volume={0.35} />
        <Audio name="Tanpa belokan" src={staticFile('sfx/stempel.wav')} from={6.19 * fps} volume={0.35} />
        <Audio name="Coret" src={staticFile('sfx/spidol.wav')} from={9.4 * fps} volume={0.35} />
        <Audio name="Melek" src={staticFile('sfx/whip.wav')} from={9.98 * fps} volume={0.35} />
        <Audio name="Rest area" src={staticFile('sfx/blub.wav')} from={11.71 * fps} volume={0.35} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={14.1 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={14.42 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-berkelok/08-penutup.mp3')} from={0.3 * fps} />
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
