import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {DreamCloud, DreamScene, Eraser, HIPPO_PTS, MemoryCard, Mouse, Neuron, polyPath, Tag, Zzz} from '../illustrations';
import {appear, C, headerBox, kickerStyle, panelStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Penyebab (0.33) ketiga, (0.76) otak (1.52) ternyata sengaja (2.19) menghapus. (2.62) Tahun (3.51) dua ribu sembilan
// belas, (4.74) peneliti (5.30) dari Jepang (6.05) dan Amerika (6.55) menemukan (7.05) sel (7.61) saraf bernama (8.11) M C H, (8.55)
// yang (9.23) aktif (9.38) saat tidur (10.05) R E M (10.43) pada tikus. (11.10) Sel (11.86) ini membantu (12.26) otak melupakan (13.06)
// informasi (13.66) baru (14.33) yang mungkin tidak penting. (15.46) Bisa (16.24) jadi, termasuk (17.23) mimpi (17.70) kita. (17.99)"
const W = 960;
const H = 660;
const NX = 230;
const NY = 230;
const HX = 690;
const HY = 250;
const CARDS = [
  {x: 600, y: 420, rot: -10},
  {x: 710, y: 440, rot: 6},
  {x: 820, y: 415, rot: -4},
] as const;

const DihapusInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const grow = progress(frame, fps, 7.6, 8.5);
  const firing = progress(frame, fps, 9.38, 9.7);
  // the eraser sweeps the three cards from 12.3s, each card fading as it passes
  const sweep = progress(frame, fps, 12.3, 15.3, (x) => x);
  const ex = 560 + 300 * sweep;
  const ey = 400 + Math.sin(t * 22) * 14 * (sweep > 0 && sweep < 1 ? 1 : 0);
  const eraserOn = progress(frame, fps, 12.1, 12.4) * (1 - progress(frame, fps, 15.4, 15.7));
  // bottom: the eraser wipes a dream too
  const wipe = progress(frame, fps, 17.23, 18.6, (x) => x);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.mch, ...appear(frame, fps, 0.33)}}>
          Penyebab 3
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 2.19, 40)}}>
          Sengaja <span style={{color: C.mch}}>dihapus!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Penelitian MCH" style={{...panelStyle(430, H), ...appear(frame, fps, 0.3, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Tag x={36} y={50} text="2019 · Jepang & Amerika" size={30} color={C.accent} scale={pop(frame, fps, 3.51)} />
          {/* the sleeping mouse */}
          <g opacity={progress(frame, fps, 9.9, 10.3)}>
            <Mouse x={220} y={540} s={0.95} t={t} rem={1} />
            <Zzz x={300} y={470} t={t} s={0.8} />
            <Tag x={110} y={420} text="tidur REM" center size={28} color={C.rem} scale={pop(frame, fps, 10.43)} />
            <Tag x={420} y={620} text="pada tikus" center size={30} color={C.mouse} scale={pop(frame, fps, 11.1)} />
          </g>
          {/* hippocampus (orange curl) with today's new memories */}
          <g transform={`translate(${HX} ${HY}) scale(1.5) translate(-10 -40)`} opacity={progress(frame, fps, 7.3, 7.7)}>
            <path d={polyPath(HIPPO_PTS)} fill="none" stroke={C.hippoDark} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
            <path d={polyPath(HIPPO_PTS)} fill="none" stroke={C.hippo} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <Tag x={HX + 120} y={HY - 110} text="hipokampus" center size={26} color={C.hippo} scale={pop(frame, fps, 7.5)} />
          {CARDS.map((c, i) => {
            const gone = progress(frame, fps, 12.3 + ((c.x - 560) / 300) * 3 - 0.1, 12.3 + ((c.x - 560) / 300) * 3 + 0.4);
            return <MemoryCard key={i} x={c.x} y={c.y} s={0.8} rot={c.rot} color={C.accent} opacity={progress(frame, fps, 7.5 + i * 0.12, 7.8 + i * 0.12) * (1 - gone)} />;
          })}
          {/* MCH neuron, its axon reaching the hippocampus */}
          <g opacity={progress(frame, fps, 7.3, 7.6)}>
            <Neuron x={NX} y={NY} ax={HX - NX - 60} ay={HY - NY + 20} grow={grow} t={t} firing={firing} />
          </g>
          <Tag x={NX} y={NY + 110} text="sel saraf MCH" center size={30} color={C.mch} scale={pop(frame, fps, 8.55)} />
          <g opacity={eraserOn}>
            <Eraser x={ex} y={ey - 30} s={0.9} rot={-25} />
          </g>
          <Tag x={650} y={560} text="info baru, mungkin tak penting" center size={28} color={C.muted} scale={pop(frame, fps, 14.33)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Mimpi kita" style={{...panelStyle(1120, 380), ...appear(frame, fps, 16.24, 30)}}>
        <svg width={W} height={380} viewBox={`0 0 ${W} 380`}>
          <defs>
            <clipPath id="mimpi-wipe">
              <rect x={150 + 660 * wipe} y={0} width={W} height={380} />
            </clipPath>
          </defs>
          <text x={40} y={70} fontFamily="Nunito" fontWeight={800} fontSize={38} fill={C.text}>
            Bisa jadi… <tspan fill={C.dream}>termasuk mimpi kita</tspan>
          </text>
          <g clipPath="url(#mimpi-wipe)">
            <DreamCloud x={480} y={230} w={560} h={240}>
              <DreamScene t={t} s={0.8} />
            </DreamCloud>
          </g>
          {wipe > 0 && wipe < 1 ? <Eraser x={150 + 660 * wipe} y={230 + Math.sin(t * 22) * 30} s={1} rot={-70} /> : null}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1530, ...appear(frame, fps, 11.1, 10)}}>
        Izawa dkk., Science (2019). Penelitian pada tikus; belum dibuktikan pada manusia.
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Penyebab" src={staticFile('sfx/page-turn.wav')} from={0.33 * fps} volume={0.35} />
        <Audio name="Tahun" src={staticFile('sfx/kedip.wav')} from={3.51 * fps} volume={0.3} />
        <Audio name="Sel saraf" src={staticFile('sfx/naik.wav')} from={7.6 * fps} volume={0.25} />
        <Audio name="Aktif" src={staticFile('sfx/zap.wav')} from={9.38 * fps} volume={0.3} />
        <Audio name="Hapus" src={staticFile('sfx/hapus.wav')} from={12.3 * fps} volume={0.4} />
        <Audio name="Mimpi" src={staticFile('sfx/mimpi.wav')} from={16.24 * fps} volume={0.3} />
        <Audio name="Hapus mimpi" src={staticFile('sfx/hapus.wav')} from={17.23 * fps} trimAfter={1.4 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lupa-mimpi/06-dihapus.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Dihapus = Interactive.create({
  Component: DihapusInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
