import {Audio} from '@remotion/media';
import type {CSSProperties} from 'react';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Upil, along, polyPath, spline, type Pt} from '../illustrations';
import {appear, C, FONT_BODY, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (0.42) ingusnya ke mana? (1.56) Ingus (2.18) yang sudah ada, (3.41) tetap disapu (4.04) silia ke
// tenggorokan, (4.88) lalu tertelan (5.76) seperti biasa. (6.45) Ingus (7.07) baru, (7.83) sebagian besar tidak jadi (9.44)
// dibuat, (9.62) cairannya (10.30) tetap di dalam pembuluh darah. (11.65) Dan (12.18) sisa (12.79) yang tertinggal di hidung, (13.70)
// mengering, (14.13) lalu jadi (15.56) upil! (16.05)"
const CARD_H = 350;
const TOPS = [450, 830, 1210] as const;
const IW = 340;

const cardStyle = (top: number): CSSProperties => ({
  position: 'absolute',
  left: 60,
  top,
  width: 960,
  height: CARD_H,
  borderRadius: 32,
  backgroundColor: C.panel,
  overflow: 'hidden',
});
const numStyle = (color: string): CSSProperties => ({
  position: 'absolute',
  left: IW + 30,
  top: 40,
  width: 64,
  height: 64,
  borderRadius: 32,
  backgroundColor: color,
  color: C.bg,
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 40,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});
const headStyle = (color: string): CSSProperties => ({
  position: 'absolute',
  left: IW + 112,
  top: 34,
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 54,
  color,
  whiteSpace: 'nowrap',
});
const subStyle: CSSProperties = {
  position: 'absolute',
  left: IW + 30,
  right: 30,
  top: 130,
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 40,
  lineHeight: 1.25,
  color: C.muted,
};

// Card 1: a short throat → stomach path with blobs going down.
const THROAT: Pt[] = spline(
  [
    [250, 40],
    [180, 70],
    [150, 140],
    [160, 220],
    [170, 270],
  ],
  12,
);

const KemanaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const dry = progress(frame, fps, 14.0, 15.4);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.2)}}>
          Jawabannya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.42, 40)}}>
          Ingusnya <span style={{color: C.accent}}>ke mana?</span>
        </Interactive.Div>
      </div>

      <Interactive.Div name="1 Tertelan" style={{...cardStyle(TOPS[0]), ...appear(frame, fps, 2.18, 40, 0.5)}}>
        <svg width={IW} height={CARD_H} viewBox={`0 0 ${IW} ${CARD_H}`}>
          <path d={polyPath(THROAT)} fill="none" stroke={C.tissueDark} strokeWidth={46} strokeLinecap="round" />
          <path d={polyPath(THROAT)} fill="none" stroke={C.tissue} strokeWidth={32} strokeLinecap="round" />
          <path d="M 120 270 C 170 250 270 260 280 300 C 290 345 200 360 150 345 C 100 330 90 290 120 270 Z" fill={C.stomach} stroke={C.tissueDeep} strokeWidth={6} />
          <path d="M 110 320 Q 180 305 285 318 L 270 345 Q 190 365 120 340 Z" fill={C.acid} opacity={0.75} />
          {[0, 1, 2].map((i) => {
            const p = ((t - 2.6) * 0.5 + i / 3) % 1;
            if (t < 2.6) return null;
            const q = along(THROAT, p);
            return <ellipse key={i} cx={q.x} cy={q.y} rx={14} ry={12} fill={C.snot} stroke={C.snotDark} strokeWidth={3} opacity={p < 0.92 ? 1 : 0} />;
          })}
        </svg>
        <div style={numStyle(C.snot)}>1</div>
        <div style={headStyle(C.snot)}>Yang sudah ada</div>
        <div style={subStyle}>
          disapu silia ke tenggorokan, lalu <span style={{color: C.text}}>tertelan</span> seperti biasa
        </div>
      </Interactive.Div>

      <Interactive.Div name="2 Tidak dibuat" style={{...cardStyle(TOPS[1]), ...appear(frame, fps, 7.07, 40, 0.5)}}>
        <svg width={IW} height={CARD_H} viewBox={`0 0 ${IW} ${CARD_H}`}>
          {/* gland with a cap on it */}
          <rect x={150} y={30} width={40} height={90} fill={C.tissueDark} />
          <ellipse cx={170} cy={130} rx={90} ry={50} fill={C.tissueDark} stroke={C.tissueDeep} strokeWidth={5} />
          <rect x={136} y={14} width={68} height={28} rx={8} fill={C.pill} opacity={progress(frame, fps, 8.3, 8.8)} />
          <g stroke={C.danger} strokeWidth={10} strokeLinecap="round" opacity={progress(frame, fps, 9.1, 9.5)}>
            <path d="M 130 100 L 210 160 M 210 100 L 130 160" />
          </g>
          {/* vessel keeping its fluid */}
          <rect x={10} y={222} width={320} height={84} rx={22} fill={C.bloodDark} />
          <rect x={10} y={232} width={320} height={64} rx={16} fill="#C23A44" />
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 30 + ((i * 66 + t * 60) % 290);
            const bob = Math.abs(Math.sin(t * 3 + i)) * 14;
            return <ellipse key={i} cx={x} cy={262 - bob} rx={10} ry={12} fill={C.plasma} opacity={progress(frame, fps, 10.2, 10.6)} />;
          })}
        </svg>
        <div style={numStyle(C.pill)}>2</div>
        <div style={headStyle(C.pill)}>Yang baru</div>
        <div style={subStyle}>
          sebagian besar <span style={{color: C.text}}>tidak jadi dibuat</span>; cairannya tetap di dalam pembuluh darah
        </div>
      </Interactive.Div>

      <Interactive.Div name="3 Upil" style={{...cardStyle(TOPS[2]), ...appear(frame, fps, 12.18, 40, 0.5)}}>
        <svg width={IW} height={CARD_H} viewBox={`0 0 ${IW} ${CARD_H}`}>
          {/* a nose in profile with a nostril */}
          <path d="M 40 20 C 70 110 150 190 210 230 C 240 250 230 290 190 292 L 80 292" fill={C.skin} stroke={C.skinShade} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={150} cy={276} rx={44} ry={14} fill="#7A3B3B" />
          <Upil x={150} y={250 + (1 - dry) * 14} s={0.75 + 0.15 * pop(frame, fps, 15.9)} dry={dry} />
          {dry > 0 && dry < 1
            ? [0, 1, 2].map((i) => {
                const p = (t * 0.8 + i / 3) % 1;
                return (
                  <path key={i} d={`M ${250 + i * 26} ${220 - p * 80} q 10 -12 0 -24 q -10 -12 0 -24`} fill="none" stroke={C.muted} strokeWidth={4} strokeLinecap="round" opacity={(1 - p) * 0.8} />
                );
              })
            : null}
        </svg>
        <div style={numStyle(C.booger)}>3</div>
        <div style={headStyle(C.booger)}>Sisanya</div>
        <div style={subStyle}>
          yang tertinggal di hidung <span style={{color: C.text}}>mengering…</span>
        </div>
        <div
          style={{
            position: 'absolute',
            left: IW + 30,
            top: 236,
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 72,
            color: C.accent,
            scale: pop(frame, fps, 15.95),
            transformOrigin: 'left center',
          }}
        >
          jadi upil!
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Kartu 1" src={staticFile('sfx/page-turn.wav')} from={2.1 * fps} volume={0.35} />
        <Audio name="Telan" src={staticFile('sfx/telan.wav')} from={5.7 * fps} volume={0.6} />
        <Audio name="Kartu 2" src={staticFile('sfx/page-turn.wav')} from={7.0 * fps} volume={0.35} />
        <Audio name="Tutup" src={staticFile('sfx/stempel.wav')} from={8.3 * fps} volume={0.3} />
        <Audio name="Kartu 3" src={staticFile('sfx/page-turn.wav')} from={12.1 * fps} volume={0.35} />
        <Audio name="Kering" src={staticFile('sfx/uap.wav')} from={14.0 * fps} trimAfter={1.6 * fps} volume={(f) => 0.25 * Math.min(1, (1.6 * fps - f) / (0.5 * fps))} />
        <Audio name="Upil" src={staticFile('sfx/whip.wav')} from={15.9 * fps} volume={0.35} />
        <Audio name="Ding" src={staticFile('sfx/ding.wav')} from={16.05 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/ingus-hilang/06-kemana.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Kemana = Interactive.create({
  Component: KemanaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
