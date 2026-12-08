import {Audio} from '@remotion/media';
import {interpolateColors, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Face, Lining, LINING_H, Tag, Virus, WBC} from '../illustrations';
import {appear, C, chipStyle, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Saat pilek, (0.58) virus (1.22) menyerang lapisan hidung. (2.32) Tubuh (3.18) membunyikan alarm, (3.94) dan
// melepaskan (4.81) zat seperti histamin. (5.94) Pembuluh darah (7.43) di hidung merembeskan (7.95) cairan, (8.36) dan kelenjar
// lendir (9.63) kerja lembur. (10.23) Silia (10.78) kewalahan, (11.53) akhirnya (12.42) ingus (12.98) meluber (13.33) keluar lewat
// lubang hidung. (14.87) Kalau (15.42) warnanya kehijauan, (16.59) itu tanda (17.75) sel darah putih (18.52) sedang bertempur. (19.17)"
const W = 960;
const SWITCH = 12.4;

const BanjirInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const a = 1 - progress(frame, fps, SWITCH, SWITCH + 0.4);
  const b = progress(frame, fps, SWITCH + 0.2, SWITCH + 0.6);
  const green = progress(frame, fps, 16.2, 16.9);
  const snotColor = interpolateColors(green, [0, 1], [C.mucus, C.snot]);
  const snot = progress(frame, fps, 12.9, 14.9) * 1.7 * (1 + 0.03 * Math.sin(t * 5));
  const bubble = pop(frame, fps, 17.9);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.2)}}>
          Saat pilek
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.4, 40)}}>
          Kok <span style={{color: C.snot}}>banjir?</span>
        </Interactive.Div>
      </div>
      {a > 0 ? (
        <Interactive.Div name="Lapisan hidung" style={{...panelStyle(430, LINING_H), opacity: a * Number(appear(frame, fps, 0.3, 30).opacity)}}>
          <svg width={W} height={LINING_H} viewBox={`0 0 ${W} ${LINING_H}`}>
            <Lining
              t={t}
              virus={progress(frame, fps, 1.0, 2.6)}
              alarm={progress(frame, fps, 3.2, 3.6)}
              histamine={progress(frame, fps, 4.8, 5.4)}
              leak={progress(frame, fps, 7.6, 8.4)}
              wide={progress(frame, fps, 6.5, 7.5)}
              gland={0.2 + 1.3 * progress(frame, fps, 9.3, 10.2)}
              mucus={progress(frame, fps, 8.0, 12.0)}
              ciliaFreq={t > 10.7 ? 4.5 : 2}
            />
            <Tag x={480} y={50} text="virus" center size={36} color={C.virus} scale={pop(frame, fps, 1.22) * (1 - progress(frame, fps, 3.0, 3.3))} />
            <Tag x={480} y={50} text="alarm!" center size={36} color={C.danger} scale={pop(frame, fps, 3.94) * (1 - progress(frame, fps, 10.5, 10.8))} />
            <Tag x={480} y={50} text="silia kewalahan!" center size={36} color={C.cilia} scale={pop(frame, fps, 10.78)} />
            <Tag x={40} y={470} text="histamin" size={32} color={C.histamine} scale={pop(frame, fps, 5.94)} />
            <Tag x={40} y={540} text="cairan merembes" size={32} color={C.plasma} scale={pop(frame, fps, 7.95)} />
            <Tag x={760} y={440} text="kelenjar lendir" center size={30} color={C.mucus} scale={pop(frame, fps, 9.32)} />
            <Tag x={300} y={720} text="pembuluh darah" center size={30} color={C.blood} scale={pop(frame, fps, 6.55)} />
          </svg>
        </Interactive.Div>
      ) : null}
      {b > 0 ? (
        <Interactive.Div name="Ingus meluber" style={{...panelStyle(430, LINING_H), opacity: b}}>
          <svg width={W} height={LINING_H} viewBox={`0 0 ${W} ${LINING_H}`}>
            <Face x={400} y={300} s={1.15} sick={1} snot={snot} snotColor={snotColor} />
            {/* zoom bubble: white blood cells fighting the virus */}
            <g transform={`translate(780 520) scale(${bubble})`} opacity={bubble > 0.01 ? 1 : 0}>
              <circle r={150} fill={C.night} stroke={C.snot} strokeWidth={8} />
              <WBC x={-50} y={-20} r={55} t={t} />
              <WBC x={60} y={50} r={45} t={t + 1} />
              <Virus x={55} y={-60} r={24} rot={t * 60} />
              <Virus x={-60} y={80} r={20} rot={-t * 50} />
            </g>
            <line x1={420} y1={500} x2={640} y2={520} stroke={C.snot} strokeWidth={5} strokeDasharray="12 10" opacity={bubble > 0.5 ? 1 : 0} />
            <Tag x={780} y={712} text="sel darah putih" center size={30} color={C.wbc} scale={pop(frame, fps, 18.13)} />
          </svg>
        </Interactive.Div>
      ) : null}
      {[
        {at: 1.22, color: C.virus, text: '1 · virus menyerang'},
        {at: 4.81, color: C.histamine, text: '2 · tubuh lepaskan histamin'},
        {at: 7.95, color: C.mucus, text: '3 · cairan + lendir membanjir'},
      ].map((s, i) => (
        <Interactive.Div key={s.text} name={`Langkah ${i + 1}`} style={{position: 'absolute', left: 80, top: 1240 + i * 110, ...appear(frame, fps, s.at, 30, 0.5), opacity: Number(appear(frame, fps, s.at, 30, 0.5).opacity) * a}}>
          <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${s.color}`}}>{s.text}</span>
        </Interactive.Div>
      ))}
      <Interactive.Div name="Meluber" style={{position: 'absolute', left: 80, top: 1240, ...appear(frame, fps, 12.98, 30, 0.5)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.mucus}`}}>ingus meluber keluar lewat hidung</span>
      </Interactive.Div>
      <Interactive.Div name="Hijau" style={{position: 'absolute', left: 80, top: 1350, ...appear(frame, fps, 16.2, 30, 0.5)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.snot}`}}>
          <span style={{color: C.snot}}>kehijauan</span> = sel darah putih bertempur
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Belum tentu bakteri"
        style={{position: 'absolute', left: 80, top: 1460, fontFamily: 'Nunito', fontWeight: 700, fontSize: 38, color: C.muted, ...appear(frame, fps, 18.6, 20)}}
      >
        (warna hijau belum tentu karena bakteri)
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Virus" src={staticFile('sfx/zap.wav')} from={1.2 * fps} volume={0.3} />
        <Audio name="Alarm" src={staticFile('sfx/alarm.wav')} from={3.2 * fps} volume={0.25} />
        <Audio name="Histamin" src={staticFile('sfx/kedip.wav')} from={4.8 * fps} volume={0.3} />
        <Audio name="Rembes" src={staticFile('sfx/tetes.wav')} from={7.9 * fps} volume={0.4} />
        <Audio name="Kelenjar" src={staticFile('sfx/pompa.wav')} from={9.3 * fps} volume={0.25} />
        <Audio name="Meluber" src={staticFile('sfx/blub.wav')} from={12.95 * fps} volume={0.45} />
        <Audio name="Srot" src={staticFile('sfx/srot.wav')} from={14.9 * fps} volume={0.4} />
        <Audio name="Zoom" src={staticFile('sfx/whoosh.wav')} from={17.85 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/ingus-hilang/04-banjir.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Banjir = Interactive.create({
  Component: BanjirInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
