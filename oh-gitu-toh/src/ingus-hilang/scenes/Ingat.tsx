import {Audio} from '@remotion/media';
import type {CSSProperties} from 'react';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Pill, Tag, Virus, WBC} from '../illustrations';
import {appear, C, FONT_BODY, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Tapi ingat, (0.52) obat (1.02) pilek tidak membunuh (2.18) virusnya, (2.57) hanya meredakan (3.72) gejala. (4.09)
// Yang menyembuhkan (5.25) adalah sistem kekebalan (6.43) tubuh, (6.87) biasanya dalam tujuh (8.22) sampai sepuluh hari. (9.16)
// Obat ini (10.38) juga bisa bikin ngantuk (11.09) dan mulut kering. (11.90) Jadi, (12.68) baca aturan pakainya, (14.07) dan kalau
// pilek tak kunjung sembuh (15.75) atau demam tinggi, (16.72) periksa ke dokter. (17.82)"
const W = 960;
const H = 600;
const VIRUSES = [
  {x: 560, y: 200, r: 40},
  {x: 720, y: 330, r: 34},
  {x: 600, y: 450, r: 30},
  {x: 820, y: 170, r: 28},
] as const;

const box = (left: number, top: number, width: number, height: number, border: string): CSSProperties => ({
  position: 'absolute',
  left,
  top,
  width,
  height,
  borderRadius: 28,
  backgroundColor: C.panel,
  border: `4px solid ${border}`,
  display: 'flex',
  alignItems: 'center',
  gap: 22,
  padding: '0 30px',
  boxSizing: 'border-box',
  fontFamily: FONT_BODY,
  fontWeight: 800,
  fontSize: 40,
  lineHeight: 1.2,
  color: C.text,
});

const IngatInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // The pill flies at a virus and bounces off.
  const fly = progress(frame, fps, 1.0, 1.85);
  const back = progress(frame, fps, 1.85, 2.6);
  const pillX = 160 + (500 - 160) * fly - 260 * back;
  const pillY = 300 - 100 * fly + 160 * back - Math.sin(back * Math.PI) * 120;
  // White blood cells sweep in from the left and clean the viruses up.
  const sweep = progress(frame, fps, 5.2, 8.6, (x) => x);
  const wbcX = -120 + sweep * 1000;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.accent, ...appear(frame, fps, 0.2)}}>
          Tapi ingat
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 84, ...appear(frame, fps, 1.0, 40)}}>
          Obat ≠ <span style={{color: C.virus}}>bunuh virus</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Pertarungan" style={{...panelStyle(440, H), ...appear(frame, fps, 0.3, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {VIRUSES.map((v, i) => {
            const at = 5.2 + ((v.x + 60) / 1000) * 3.4;
            const eaten = progress(frame, fps, at, at + 0.3);
            return <Virus key={i} x={v.x + Math.sin(t * 2 + i) * 8} y={v.y + Math.cos(t * 1.7 + i) * 8} r={v.r * (1 - eaten)} rot={t * 30 + i * 40} opacity={1 - eaten} />;
          })}
          {t < 3.0 ? <Pill x={pillX} y={pillY} s={0.8} rot={fly * 30 - back * 200} /> : null}
          <g opacity={progress(frame, fps, 1.85, 2.0) * (1 - progress(frame, fps, 4.8, 5.1))}>
            <path d="M 470 150 L 530 210 M 530 150 L 470 210" stroke={C.danger} strokeWidth={14} strokeLinecap="round" />
          </g>
          <Tag x={480} y={560} text="tidak membunuh virus" center size={34} color={C.danger} scale={pop(frame, fps, 2.18) * (1 - progress(frame, fps, 4.8, 5.1))} />
          <Tag x={480} y={560} text="sistem kekebalan tubuh yang menang!" center size={34} color={C.ok} scale={pop(frame, fps, 6.13)} />
          <Tag x={180} y={80} text="cuma meredakan gejala" center size={30} color={C.pill} scale={pop(frame, fps, 3.72) * (1 - progress(frame, fps, 5.0, 5.3))} />
          {[0, 1].map((i) => (
            <WBC key={i} x={wbcX - i * 170} y={230 + i * 150} r={70 - i * 10} t={t + i} />
          ))}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="7-10 hari" style={{...box(60, 1080, 440, 200, C.ok), ...appear(frame, fps, 8.22, 30, 0.5)}}>
        <svg width={110} height={120} viewBox="0 0 110 120">
          <rect x={5} y={18} width={100} height={96} rx={14} fill="#FFFFFF" />
          <rect x={5} y={18} width={100} height={30} rx={14} fill={C.danger} />
          <rect x={5} y={36} width={100} height={12} fill={C.danger} />
          <rect x={25} y={6} width={12} height={26} rx={6} fill={C.muted} />
          <rect x={73} y={6} width={12} height={26} rx={6} fill={C.muted} />
          <text x={55} y={98} fontFamily={FONT_HEAD} fontWeight={800} fontSize={40} fill={C.bg} textAnchor="middle">
            7-10
          </text>
        </svg>
        <span>
          sembuh dalam
          <br />
          <span style={{color: C.ok, fontSize: 52}}>7–10 hari</span>
        </span>
      </Interactive.Div>
      <Interactive.Div name="Efek samping" style={{...box(520, 1080, 500, 200, C.histamine), ...appear(frame, fps, 10.38, 30, 0.5)}}>
        <span style={{fontFamily: FONT_HEAD, fontSize: 64, color: C.histamine}}>Zz</span>
        <span>
          efek samping:
          <br />
          <span style={{color: C.histamine, opacity: progress(frame, fps, 11.0, 11.3)}}>ngantuk</span>
          <span style={{opacity: progress(frame, fps, 11.6, 11.9)}}>
            , <span style={{color: C.histamine}}>mulut kering</span>
          </span>
        </span>
      </Interactive.Div>
      <Interactive.Div name="Aturan pakai" style={{...box(60, 1310, 960, 110, C.pill), ...appear(frame, fps, 13.42, 30, 0.5)}}>
        <span style={{color: C.pill, fontSize: 50}}>✓</span>
        <span>baca aturan pakai, terutama untuk anak</span>
      </Interactive.Div>
      <Interactive.Div name="Ke dokter" style={{...box(60, 1440, 960, 130, C.danger), ...appear(frame, fps, 14.92, 30, 0.5)}}>
        <svg width={70} height={70} viewBox="0 0 70 70" style={{flexShrink: 0}}>
          <rect x={24} y={4} width={22} height={62} rx={6} fill={C.danger} />
          <rect x={4} y={24} width={62} height={22} rx={6} fill={C.danger} />
        </svg>
        <span>
          tak kunjung sembuh / demam tinggi?{' '}
          <span style={{color: C.accent, opacity: progress(frame, fps, 17.4, 17.7)}}>periksa ke dokter</span>
        </span>
      </Interactive.Div>
      <Interactive.Div name="Catatan" style={{...sourceStyle, top: 1600, ...appear(frame, fps, 15.0, 10)}}>
        Video edukasi, bukan pengganti saran dokter. Sumber: CDC (pilek), MedlinePlus (klorfeniramin)
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Lempar" src={staticFile('sfx/whoosh.wav')} from={1.0 * fps} volume={0.3} />
        <Audio name="Mantul" src={staticFile('sfx/kedip.wav')} from={1.85 * fps} volume={0.35} />
        <Audio name="Imun" src={staticFile('sfx/zap.wav')} from={5.3 * fps} volume={0.25} />
        <Audio name="Hancur 1" src={staticFile('sfx/blub.wav')} from={6.9 * fps} volume={0.3} />
        <Audio name="Hancur 2" src={staticFile('sfx/blub.wav')} from={7.8 * fps} volume={0.3} />
        <Audio name="Kalender" src={staticFile('sfx/page-turn.wav')} from={8.15 * fps} volume={0.35} />
        <Audio name="Ngantuk" src={staticFile('sfx/kedip.wav')} from={11.0 * fps} volume={0.25} />
        <Audio name="Aturan" src={staticFile('sfx/spidol.wav')} from={13.4 * fps} volume={0.3} />
        <Audio name="Dokter" src={staticFile('sfx/ding.wav')} from={17.5 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/ingus-hilang/07-ingat.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Ingat = Interactive.create({
  Component: IngatInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
