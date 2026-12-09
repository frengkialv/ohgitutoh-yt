import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {along, BloodBg, BodyOutline, Cyto, Germ, ROUTE, Tag, Virus, Wbc} from '../illustrations';
import {appear, C, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Semuanya (0.32) dimulai saat kuman, (1.43) seperti bakteri (2.53) atau virus, (3.20) masuk (3.87) ke tubuh.
// (4.23) Sel (4.90) darah putih yang menemukannya (5.81) langsung membunyikan (6.89) alarm, (7.50) dengan melepaskan (8.58) zat
// pemberi sinyal bernama (9.95) sitokin. (10.34) Sinyal (11.10) ini ikut aliran (11.96) darah, sampai (13.16) ke otak. (13.62)"
const W = 960;
const H1 = 560;
const H2 = 470;
const WX = 560;
const WY = 300;

const AlarmInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const enter = (at: number) => progress(frame, fps, at, at + 1.0);
  const alarm = progress(frame, fps, 6.9, 7.2);
  const burst = progress(frame, fps, 8.55, 9.6);
  const travel = progress(frame, fps, 11.1, 13.6);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Langkah 1
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 6.89, 40)}}>
          Bunyikan <span style={{color: C.cyto}}>alarm!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Pembuluh darah" style={{...panelStyle(430, H1), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H1} viewBox={`0 0 ${W} ${H1}`}>
          <BloodBg w={W} h={H1} t={t} />
          <Germ x={-80 + 300 * enter(1.4)} y={150} s={1.1} t={t} />
          <Germ x={-80 + 230 * enter(2.5)} y={420} kind="rod" t={t} />
          <Virus x={-80 + 380 * enter(3.2)} y={300} r={34} rot={t * 30} />
          <Tag x={200} y={60} text="kuman masuk" center size={32} color={C.germ} scale={pop(frame, fps, 1.43) * (1 - progress(frame, fps, 6.6, 6.8))} />
          <Wbc x={WX + 400 * (1 - pop(frame, fps, 4.9, 0.9))} y={WY} r={78} t={t} alarm={alarm} />
          <Tag x={WX} y={WY + 140} text="sel darah putih" center size={30} color={C.wbc} scale={pop(frame, fps, 5.1)} />
          {Array.from({length: 12}, (_, i) => {
            const a = (i / 12) * Math.PI * 2 + 0.3;
            const d = 90 + 260 * burst + (i % 3) * 30 * burst;
            return <Cyto key={i} x={WX + Math.cos(a) * d} y={WY + Math.sin(a) * d * 0.7} s={0.6 + 0.6 * burst} rot={t * 90 + i * 20} opacity={burst > 0 ? 1 : 0} />;
          })}
          <Tag x={820} y={60} text="sitokin" center size={38} color={C.cyto} dark scale={pop(frame, fps, 10.34)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Ke otak" style={{...panelStyle(1020, H2), ...appear(frame, fps, 10.9, 30)}}>
        <svg width={W} height={H2} viewBox={`0 0 ${W} ${H2}`}>
          <BodyOutline x={300} y={245} s={0.9} t={t} headGlow={progress(frame, fps, 13.4, 13.7)} />
          {Array.from({length: 5}, (_, i) => {
            const p = travel - i * 0.08;
            if (p <= 0) return null;
            const pt = along(ROUTE, Math.min(1, p));
            return <Cyto key={i} x={300 + pt.x * 0.9} y={245 + pt.y * 0.9} s={0.7} rot={t * 120} opacity={p >= 1 ? 1 - progress(frame, fps, 13.9 + i * 0.1, 14.2 + i * 0.1) : 1} />;
          })}
          <Tag x={690} y={140} text="ikut aliran darah" center size={34} color={C.cyto} scale={pop(frame, fps, 11.96)} />
          <Tag x={690} y={260} text="→ sampai ke otak" center size={34} color={C.accent} scale={pop(frame, fps, 13.62)} />
        </svg>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.35} />
        <Audio name="Kuman 1" src={staticFile('sfx/blub.wav')} from={1.43 * fps} volume={0.3} />
        <Audio name="Kuman 2" src={staticFile('sfx/blub.wav')} from={2.53 * fps} volume={0.3} />
        <Audio name="Virus" src={staticFile('sfx/blub.wav')} from={3.2 * fps} volume={0.3} />
        <Audio name="Sel datang" src={staticFile('sfx/whoosh.wav')} from={4.9 * fps} volume={0.3} />
        <Audio name="Alarm" src={staticFile('sfx/sirene.wav')} from={6.9 * fps} volume={0.3} />
        <Audio name="Sitokin" src={staticFile('sfx/sinyal.wav')} from={8.55 * fps} volume={0.35} />
        <Audio name="Jalan" src={staticFile('sfx/whoosh.wav')} from={11.1 * fps} volume={0.25} />
        <Audio name="Otak" src={staticFile('sfx/ding.wav')} from={13.5 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/demam/02-alarm.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Alarm = Interactive.create({
  Component: AlarmInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
