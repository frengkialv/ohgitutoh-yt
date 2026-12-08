import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {appear, bigText, bodyStyle, C, chipStyle, clamp, easeOut, FONT_HEAD, headerBox, kickerStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Dan ini bukan cuma teori. (1.08) Menurut (1.59) Badan Pengatur Jalan Tol, (3.02) delapan (3.59) puluh tujuh
// persen (4.32) kecelakaan di jalan tol disebabkan faktor (6.17) pengemudi. (6.66) Karena (7.41) jalannya, kurang (8.48)
// dari satu persen. (9.26) Tahun (9.96) dua ribu dua puluh satu, empat (11.58) puluh empat persen (12.10) kecelakaan di
// tol Jasa (13.22) Marga adalah kecelakaan (14.19) tunggal. (14.68)"
// Sources: BPJT (Mahbullah Nurdin) and Jasa Marga (Subakti Syukur), detikFinance 25 Nov 2021.
const BAR = [
  {key: 'pengemudi', label: 'pengemudi', value: 87, text: '87%', color: C.accent},
  {key: 'kendaraan', label: 'kendaraan', value: 12.5, text: '12,5%', color: C.blue},
  {key: 'jalan', label: 'jalan', value: 0.5, text: '<1%', color: C.danger},
] as const;
const BAR_W = 840;
const GRID = 25;
const SINGLE = 11; // 11 of 25 = 44%

const MiniCar: React.FC<{color: string; tilt: number}> = ({color, tilt}) => (
  <svg width={52} height={70} viewBox="-26 -35 52 70">
    <g transform={`rotate(${tilt})`}>
      <rect x={-17} y={-30} width={34} height={60} rx={10} fill={color} />
      <rect x={-13} y={-19} width={26} height={13} rx={4} fill={C.glass} />
      <rect x={-12} y={10} width={24} height={10} rx={3} fill={C.glass} />
    </g>
  </svg>
);

const DataInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n87 = Math.round(interpolate(frame, [3.59 * fps, 4.4 * fps], [0, 87], {...clamp, easing: easeOut}));
  const n44 = Math.round(interpolate(frame, [11.58 * fps, 12.2 * fps], [0, 44], {...clamp, easing: easeOut}));
  const grow = progress(frame, fps, 4.32, 5.6);
  const roadFocus = progress(frame, fps, 7.41, 7.8);
  const single = progress(frame, fps, 12.1, 13.0);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Data nyata
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.65, 40)}}>
          Bukan cuma <span style={{color: C.accent}}>teori</span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Kartu BPJT"
        style={{position: 'absolute', left: 80, right: 80, top: 440, height: 560, borderRadius: 32, backgroundColor: C.panel, padding: '30px 40px', boxSizing: 'border-box', ...appear(frame, fps, 1.59)}}
      >
        <div style={{...bodyStyle, fontSize: 40, color: C.text}}>Penyebab kecelakaan di jalan tol</div>
        <div style={{...bodyStyle, fontSize: 32, ...appear(frame, fps, 2.18, 10)}}>menurut Badan Pengatur Jalan Tol (BPJT)</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 28, marginTop: 10}}>
          <div style={{...bigText(170, C.accent), opacity: progress(frame, fps, 3.5, 3.7)}}>{n87}%</div>
          <div style={{...bigText(54, C.text), ...appear(frame, fps, 6.17, 20)}}>
            faktor
            <br />
            pengemudi
          </div>
        </div>
        <div style={{display: 'flex', width: BAR_W, height: 70, borderRadius: 18, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.08)', marginTop: 16}}>
          {BAR.map((b) => (
            <div
              key={b.key}
              style={{
                width: Math.max(b.key === 'jalan' ? 12 : 0, (BAR_W * b.value * grow) / 100),
                height: '100%',
                backgroundColor: b.color,
                opacity: grow > 0 ? (b.key === 'jalan' ? 1 : 1 - 0.55 * roadFocus) : 0,
              }}
            />
          ))}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, opacity: progress(frame, fps, 5.0, 5.5)}}>
          {BAR.map((b) => (
            <div key={b.key} style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 34, color: b.color, opacity: b.key === 'jalan' ? 1 : 1 - 0.5 * roadFocus}}>
              {b.label} {b.text}
            </div>
          ))}
        </div>
      </Interactive.Div>
      <Interactive.Div name="Jalannya" style={{position: 'absolute', left: 0, right: 0, top: 955, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.48)}}>
        <span style={{...chipStyle, backgroundColor: C.danger, border: '4px solid #FFFFFF'}}>karena jalannya: kurang dari 1%</span>
      </Interactive.Div>
      <Interactive.Div
        name="Kartu Jasa Marga"
        style={{position: 'absolute', left: 80, right: 80, top: 1090, height: 440, borderRadius: 32, backgroundColor: C.panel, padding: '28px 40px', boxSizing: 'border-box', display: 'flex', gap: 34, ...appear(frame, fps, 9.96)}}
      >
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 60px)', gap: '4px 6px', alignContent: 'center'}}>
          {Array.from({length: GRID}, (_, i) => {
            const on = i < SINGLE;
            const p = on ? single : 0;
            return <MiniCar key={i} color={on && p > 0 ? C.danger : C.muted} tilt={on ? p * (i % 2 ? 28 : -28) : 0} />;
          })}
        </div>
        <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{...bodyStyle, fontSize: 36, color: C.text}}>2021 · tol Jasa Marga</div>
          <div style={{...bigText(150, C.danger), opacity: progress(frame, fps, 11.5, 11.7)}}>{n44}%</div>
          <div style={{...bigText(50, C.text), ...appear(frame, fps, 14.19, 20)}}>
            kecelakaan
            <br />
            <span style={{color: C.accent}}>tunggal</span>
          </div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1560, ...appear(frame, fps, 2.0, 10)}}>
        Sumber: BPJT & Jasa Marga, dikutip detikFinance (25 Nov 2021)
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Kartu" src={staticFile('sfx/page-turn.wav')} from={1.59 * fps} volume={0.35} />
        <Audio name="87%" src={staticFile('sfx/koin.wav')} from={4.32 * fps} volume={0.3} />
        <Audio name="Pengemudi" src={staticFile('sfx/ding.wav')} from={6.17 * fps} volume={0.3} />
        <Audio name="Jalan <1%" src={staticFile('sfx/stempel.wav')} from={8.48 * fps} volume={0.35} />
        <Audio name="Kartu 2" src={staticFile('sfx/page-turn.wav')} from={9.96 * fps} volume={0.35} />
        <Audio name="44%" src={staticFile('sfx/koin.wav')} from={12.1 * fps} volume={0.3} />
        <Audio name="Tunggal" src={staticFile('sfx/rem.wav')} from={12.3 * fps} volume={0.25} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-berkelok/04-data.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Data = Interactive.create({
  Component: DataInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
