import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Engineer, GarageCar} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, chipStyle, clamp, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Tahun (→0.58) delapan puluhan, (→1.52) insinyur (→1.88) asal Bali, (→2.61) Tjokorda (→3.07) Raka
// (→3.36) Sukawati, (→4.05) menemukan (→4.64) jalan keluarnya. (→5.68) Idenya (→6.32) datang (→6.63) saat ia (→6.98)
// mendongkrak (→7.49) mobil (→7.79) Mercedes (→8.21) miliknya. (→8.83) Di (→9.32) lantai (→9.62) garasi (→10.02) yang
// licin (→10.3) berminyak, (→11.11) mobil (→11.36) seberat itu (→11.86) bisa (→12.08) berputar (→12.45) dengan mudah,
// (→13.25) berporos (→13.67) di (→13.75) dongkrak. (14.15)"
const GW = 960;
const GH = 600;
const PIVOT: [number, number] = [480, 420];

const PenemuInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const angle = interpolate(t, [12.08, 13.5], [0, 58], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const oil = progress(frame, fps, 10.3, 10.9);
  const jack = progress(frame, fps, 6.98, 7.3);
  const arrow = progress(frame, fps, 12.08, 12.6);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Penemunya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Sang <span style={{color: C.accent}}>penemu</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Kartu penemu" style={{...cardStyle, top: 470, ...appear(frame, fps, 1.52)}}>
        <Engineer size={200} />
        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 56, lineHeight: 1.05, color: C.text, ...appear(frame, fps, 2.61, 15)}}>
            Tjokorda Raka
            <br />
            Sukawati
          </div>
          <div style={{display: 'flex', gap: 14, ...appear(frame, fps, 1.88, 15)}}>
            <span style={{...chipStyle, fontSize: 34, padding: '8px 22px', color: C.bg, backgroundColor: C.steel}}>insinyur · Bali</span>
            <span style={{...chipStyle, fontSize: 34, padding: '8px 22px', color: C.bg, backgroundColor: C.accent, scale: pop(frame, fps, 0.58)}}>1980-an</span>
          </div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Ide" style={{position: 'absolute', left: 0, right: 0, top: 800, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 5.68)}}>
        <div style={bigText(64, C.text)}>
          Idenya dari… <span style={{color: C.accent}}>dongkrak mobil!</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Garasi" style={{position: 'absolute', left: 60, top: 900, width: GW, height: GH, overflow: 'hidden', borderRadius: 28, ...appear(frame, fps, 6.32, 30)}}>
        <svg width={GW} height={GH} viewBox={`0 0 ${GW} ${GH}`}>
          <rect width={GW} height={GH} fill="#4A5266" />
          {Array.from({length: 8}, (_, i) => (
            <line key={`v${i}`} x1={i * 130 + 20} y1={0} x2={i * 130 + 20} y2={GH} stroke="#3E4558" strokeWidth={4} />
          ))}
          {Array.from({length: 6}, (_, i) => (
            <line key={`h${i}`} x1={0} y1={i * 130 + 50} x2={GW} y2={i * 130 + 50} stroke="#3E4558" strokeWidth={4} />
          ))}
          <g opacity={oil}>
            <path
              d="M200 290 C180 160 330 110 480 130 C650 150 790 200 770 340 C760 470 700 560 520 570 C360 575 220 540 210 440 C205 380 215 340 200 290 Z"
              fill={C.oil}
              opacity={0.45}
            />
            <path d="M300 220 C340 190 420 180 470 190" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.5} />
            <path d="M640 520 C670 500 700 470 710 440" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.4} />
          </g>
          <g transform={`translate(${PIVOT[0]} ${PIVOT[1] - 120})`}>
            <GarageCar angle={angle} />
          </g>
          <g opacity={arrow}>
            <path d={`M${PIVOT[0] - 40} 70 A 360 360 0 0 1 ${PIVOT[0] + 300} 260`} fill="none" stroke={C.accent} strokeWidth={14} strokeLinecap="round" strokeDasharray="1 0" />
            <path d={`M${PIVOT[0] + 318} 300 l-6 -62 l-44 34 Z`} fill={C.accent} />
          </g>
          <g opacity={jack}>
            <circle cx={PIVOT[0]} cy={PIVOT[1]} r={44} fill="none" stroke={C.danger} strokeWidth={8} strokeDasharray="14 10" />
            <rect x={PIVOT[0] - 22} y={PIVOT[1] - 22} width={44} height={44} rx={8} fill={C.danger} />
          </g>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label mobil" style={{position: 'absolute', left: 100, top: 930, scale: pop(frame, fps, 7.79)}}>
        <span style={{...chipStyle, fontSize: 38, color: C.bg, backgroundColor: C.carWhite}}>mobil Mercedes miliknya</span>
      </Interactive.Div>
      <Interactive.Div name="Label oli" style={{position: 'absolute', left: 100, top: 1410, scale: pop(frame, fps, 10.3)}}>
        <span style={{...chipStyle, fontSize: 38, color: C.bg, backgroundColor: C.oil}}>lantai licin berminyak</span>
      </Interactive.Div>
      <Interactive.Div name="Label dongkrak" style={{position: 'absolute', left: 620, top: 1380, scale: pop(frame, fps, 6.98)}}>
        <span style={{...chipStyle, fontSize: 38, backgroundColor: C.danger}}>dongkrak</span>
      </Interactive.Div>
      <Interactive.Div name="Berputar" style={{position: 'absolute', left: 0, right: 0, top: 1530, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 12.45)}}>
        <div style={{...bigText(76, C.accent), rotate: '-2deg'}}>muter dengan mudah!</div>
      </Interactive.Div>
      <Interactive.Div name="Poros" style={{...bodyStyle, fontSize: 44, position: 'absolute', left: 80, right: 80, top: 1630, textAlign: 'center', ...appear(frame, fps, 13.25, 15)}}>
        berporos di dongkrak
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Tahun" src={staticFile('sfx/page-turn.wav')} from={0.3 * fps} volume={0.35} />
        <Audio name="Kartu" src={staticFile('sfx/whoosh.wav')} from={1.52 * fps} volume={0.3} />
        <Audio name="Nama" src={staticFile('sfx/ding.wav')} from={2.61 * fps} volume={0.35} />
        <Audio name="Ide" src={staticFile('sfx/zap.wav')} from={5.68 * fps} volume={0.3} />
        <Audio name="Dongkrak" src={staticFile('sfx/pompa.wav')} from={6.98 * fps} volume={0.35} />
        <Audio name="Oli" src={staticFile('sfx/blub.wav')} from={10.3 * fps} volume={0.4} />
        <Audio name="Putar" src={staticFile('sfx/gemuruh-putar.wav')} from={12.08 * fps} volume={0.4} />
        <Audio name="Ding putar" src={staticFile('sfx/ding.wav')} from={13.5 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-layang/04-penemu.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Penemu = Interactive.create({
  Component: PenemuInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
