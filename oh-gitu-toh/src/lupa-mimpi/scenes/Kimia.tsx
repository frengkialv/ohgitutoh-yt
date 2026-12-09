import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brain, DreamCloud, DreamScene, MemoryCard, Molecule, Recorder, Tag} from '../illustrations';
import {appear, C, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Kenapa (0.33) tidak tersimpan? (0.86) Penyebab (1.68) pertama, (2.05) kimia (2.85) otak. (3.24) Saat (3.96) fase R E M,
// (4.57) kadar (5.49) noradrenalin, (5.77) zat (6.77) yang membantu (7.11) otak menyimpan (7.92) ingatan, (8.46) turun (9.39) sangat
// (9.68) rendah. (9.97) Para (10.71) ilmuwan menduga, (11.41) otak (12.33) jadi seperti merekam (13.17) video, (13.53) tapi (14.13)
// lupa (14.38) menekan (14.62) tombol (15.05) simpan. (15.41)"
const W = 960;
const H = 580;
const MOLS = Array.from({length: 12}, (_, i) => ({a: (i / 12) * Math.PI * 2, r: 230 + (i % 3) * 30, sp: 0.25 + (i % 4) * 0.06, keep: i % 6 === 0}));
const METER = {x: 800, top: 130, h: 340} as const;

const KimiaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const molIn = progress(frame, fps, 5.5, 6.2);
  const drop = progress(frame, fps, 9.39, 10.3);
  const level = 0.1 + 0.8 * molIn * (1 - drop) + 0.02 * molIn;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.nora, ...appear(frame, fps, 1.68)}}>
          Penyebab 1
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 2.85, 40)}}>
          Kimia <span style={{color: C.accent}}>otak</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Otak dan noradrenalin" style={{...panelStyle(430, H), ...appear(frame, fps, 0.3, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Brain x={360} y={290} s={0.95} />
          <Tag x={360} y={60} text="saat fase REM" center size={32} color={C.rem} scale={pop(frame, fps, 3.96)} />
          {MOLS.map((m, i) => {
            const a = m.a + t * m.sp;
            const gone = m.keep ? 0 : progress(frame, fps, 9.39 + (i % 6) * 0.08, 9.9 + (i % 6) * 0.08);
            const r = m.r + gone * 160;
            return (
              <Molecule
                key={i}
                x={360 + Math.cos(a) * r}
                y={290 + Math.sin(a) * r * 0.62}
                s={0.95 * molIn}
                rot={t * 40 + i * 30}
                opacity={molIn * (1 - gone)}
              />
            );
          })}
          <Tag x={360} y={530} text="noradrenalin: bantu simpan ingatan" center size={30} color={C.nora} scale={pop(frame, fps, 7.11) * (1 - progress(frame, fps, 9.3, 9.5))} />
          {/* level meter */}
          <g opacity={progress(frame, fps, 5.5, 5.9)}>
            <text x={METER.x} y={METER.top - 40} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={28} fill={C.nora}>
              kadar
            </text>
            <rect x={METER.x - 42} y={METER.top} width={84} height={METER.h} rx={42} fill={C.night} stroke={C.noraDark} strokeWidth={6} />
            <rect x={METER.x - 30} y={METER.top + METER.h - 12 - (METER.h - 24) * level} width={60} height={(METER.h - 24) * level} rx={30} fill={drop > 0.5 ? C.danger : C.nora} />
          </g>
          <Tag x={800} y={530} text="sangat rendah!" center size={30} color={C.danger} scale={pop(frame, fps, 9.97)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Perekam" style={{...panelStyle(1050, 440), ...appear(frame, fps, 10.71, 30)}}>
        <svg width={W} height={440} viewBox={`0 0 ${W} 440`}>
          <Tag x={40} y={50} text="dugaan ilmuwan" size={28} color={C.muted} />
          <DreamCloud x={760} y={230} w={300} h={190} opacity={progress(frame, fps, 12.3, 12.7)}>
            <DreamScene t={t} s={0.55} />
          </DreamCloud>
          {/* frames streaming from the dream into the lens */}
          {t > 13.17
            ? [0, 1, 2].map((i) => {
                const p = ((t - 13.17) * 0.8 + i / 3) % 1;
                return <MemoryCard key={i} x={610 - p * 280} y={230 + Math.sin(p * Math.PI) * -20} s={0.55 * (1 - p * 0.5)} rot={-10 + p * 20} opacity={Math.sin(p * Math.PI)} />;
              })
            : null}
          <Recorder x={260} y={250} s={1.1} t={t} rec={t > 13.17} />
          {/* the save button nobody presses */}
          <g opacity={progress(frame, fps, 14.38, 14.7)}>
            <path d="M 340 40 L 320 90" stroke={C.accent} strokeWidth={8} strokeLinecap="round" />
            <path d="M 306 78 L 320 96 L 336 82" fill="none" stroke={C.accent} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            <text x={350} y={44} fontFamily="Nunito" fontWeight={800} fontSize={34} fill={C.accent}>
              tombol simpan
            </text>
          </g>
          <g transform={`translate(${260 + 1.1 * 68} ${250 - 1.1 * 95}) scale(${pop(frame, fps, 15.41)})`}>
            <circle r={36} fill={C.danger} />
            <path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
          </g>
        </svg>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Penyebab" src={staticFile('sfx/page-turn.wav')} from={1.68 * fps} volume={0.35} />
        <Audio name="Molekul" src={staticFile('sfx/naik.wav')} from={5.5 * fps} volume={0.25} />
        <Audio name="Turun" src={staticFile('sfx/turun.wav')} from={9.39 * fps} volume={0.35} />
        <Audio name="Perekam" src={staticFile('sfx/switch.wav')} from={12.3 * fps} volume={0.35} />
        <Audio name="REC" src={staticFile('sfx/rec.wav')} from={13.17 * fps} volume={0.3} />
        <Audio name="Gagal simpan" src={staticFile('sfx/stempel.wav')} from={15.41 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lupa-mimpi/04-kimia.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Kimia = Interactive.create({
  Component: KimiaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
