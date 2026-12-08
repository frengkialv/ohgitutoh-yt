import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Antibody, Dust, Gelas, Germ, Musin, polyPath, Salt, spline, Tag, Waterdrop, type Pt} from '../illustrations';
import {appear, bigText, bodyStyle, C, headerBox, kickerStyle, panelStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Ingus (0.30) sebenarnya adalah lendir: (1.40) campuran (2.37) air, (2.78) protein lengket (3.66) bernama musin, (4.30)
// garam, (4.95) dan antibodi. (5.71) Hidung (6.70) kita membuatnya setiap hari, (8.10) bahkan saat sehat, (9.08) setidaknya
// seratus (10.19) mililiter sehari. (10.95) Tugasnya, (11.65) menangkap (12.48) debu (13.15) dan kuman (13.53) sebelum masuk
// ke paru-paru. (14.67)"
const W = 960;
const H = 720;
const BX = 480;
const BY = 340;

const INGREDIENTS = [
  {at: 2.78, label: 'air', tx: 150, ty: 110},
  {at: 4.3, label: 'musin (lengket)', tx: 700, ty: 90},
  {at: 4.95, label: 'garam', tx: 150, ty: 590},
  {at: 5.71, label: 'antibodi', tx: 800, ty: 590},
] as const;

// Dust and germs that fly into the mucus and get stuck.
const CATCH = [
  {kind: 'dust', from: [-60, 120], to: [330, 250], at: 12.5},
  {kind: 'germ', from: [-80, 420], to: [360, 430], at: 12.9},
  {kind: 'dust', from: [1020, 80], to: [620, 230], at: 13.2},
  {kind: 'germ', from: [1040, 500], to: [610, 450], at: 13.55},
  {kind: 'dust', from: [480, -60], to: [470, 170], at: 13.8},
] as const;

const LendirInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const blob: Pt[] = Array.from({length: 18}, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const r = 1 + 0.06 * Math.sin(a * 3 + t * 2) + 0.04 * Math.sin(a * 5 - t * 3);
    return [BX + Math.cos(a) * 290 * r, BY + Math.sin(a) * 215 * r];
  });
  const p = (at: number) => pop(frame, fps, at);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.2)}}>
          Apa itu ingus?
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.3, 40)}}>
          Ingus = <span style={{color: C.snot}}>lendir</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Isi lendir" style={{...panelStyle(450, H), ...appear(frame, fps, 0.3, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <path d={polyPath(spline([...blob, blob[0]], 6)) + 'Z'} fill={C.mucus} opacity={0.85} stroke={C.mucusDark} strokeWidth={8} />
          <ellipse cx={BX - 150} cy={BY - 110} rx={60} ry={26} fill="#FFFFFF" opacity={0.45} transform={`rotate(-25 ${BX - 150} ${BY - 110})`} />
          {/* water */}
          <g opacity={progress(frame, fps, 2.78, 3.1)}>
            {[
              [330, 220],
              [560, 300],
              [420, 470],
              [640, 440],
            ].map(([x, y], i) => (
              <Waterdrop key={i} x={x} y={y + Math.sin(t * 2 + i) * 6} s={p(2.78 + i * 0.08)} />
            ))}
          </g>
          {/* mucin strands */}
          <g>
            <Musin x={470} y={250} s={1.2 * p(4.3)} t={t} />
            <Musin x={360} y={380} s={1.0 * p(4.4)} t={t + 1} />
            <Musin x={580} y={380} s={1.0 * p(4.5)} t={t + 2} />
          </g>
          <Salt x={280} y={330} s={p(4.95)} rot={15} />
          <Salt x={700} y={260} s={p(5.05)} rot={-10} />
          <Antibody x={520} y={480} s={p(5.71)} rot={-15} />
          <Antibody x={750} y={360} s={p(5.8)} rot={20} />
          {INGREDIENTS.map((g) => (
            <Tag key={g.label} x={g.tx} y={g.ty} text={g.label} center size={32} color={C.mucus} scale={p(g.at)} />
          ))}
          {/* the trap */}
          {CATCH.map((c, i) => {
            const k = progress(frame, fps, c.at, c.at + 0.5);
            const x = c.from[0] + (c.to[0] - c.from[0]) * k;
            const y = c.from[1] + (c.to[1] - c.from[1]) * k;
            const jiggle = k >= 1 ? Math.sin(t * 8 + i) * 3 : 0;
            return c.kind === 'dust' ? <Dust key={i} x={x + jiggle} y={y} s={1.2} /> : <Germ key={i} x={x + jiggle} y={y} s={0.8} rot={i * 40} />;
          })}
          <Tag x={BX} y={665} text="debu & kuman terperangkap!" center size={36} color={C.accent} scale={pop(frame, fps, 13.5)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Takaran" style={{position: 'absolute', left: 80, top: 1215, width: 260, height: 260, ...appear(frame, fps, 6.7, 30)}}>
        <svg width={260} height={260} viewBox="-130 -230 260 260">
          <Gelas x={0} y={10} fill={progress(frame, fps, 10.1, 11.0) * 0.55 + progress(frame, fps, 7.5, 9.0) * 0.1} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Setiap hari" style={{position: 'absolute', left: 360, top: 1230, ...bodyStyle, color: C.text, ...appear(frame, fps, 7.88, 25)}}>
        dibuat <span style={{color: C.accent}}>setiap hari</span>,
      </Interactive.Div>
      <Interactive.Div name="Saat sehat" style={{position: 'absolute', left: 360, top: 1298, ...bodyStyle, ...appear(frame, fps, 8.89, 25)}}>
        bahkan saat sehat
      </Interactive.Div>
      <Interactive.Div name="Seratus mL" style={{position: 'absolute', left: 360, top: 1375, ...bigText(76, C.snot), ...appear(frame, fps, 10.19, 30)}}>
        min. 100 mL<span style={{fontSize: 48, color: C.muted}}> /hari</span>
      </Interactive.Div>
      <Interactive.Div name="Paru-paru" style={{position: 'absolute', left: 80, right: 80, top: 1520, textAlign: 'center', ...bodyStyle, color: C.text, ...appear(frame, fps, 14.1, 25)}}>
        supaya tidak masuk ke <span style={{color: C.tissue}}>paru-paru</span>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1610, ...appear(frame, fps, 10.5, 10)}}>
        Angka perkiraan. Sumber: The Conversation, “Health Check: mucus and phlegm”
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Blub" src={staticFile('sfx/blub.wav')} from={0.3 * fps} volume={0.4} />
        <Audio name="Air" src={staticFile('sfx/tetes.wav')} from={2.75 * fps} volume={0.35} />
        <Audio name="Musin" src={staticFile('sfx/whip.wav')} from={4.25 * fps} volume={0.25} />
        <Audio name="Antibodi" src={staticFile('sfx/kedip.wav')} from={5.65 * fps} volume={0.3} />
        <Audio name="Gelas" src={staticFile('sfx/blub.wav')} from={10.15 * fps} volume={0.35} />
        <Audio name="Tangkap 1" src={staticFile('sfx/whoosh.wav')} from={12.45 * fps} volume={0.25} />
        <Audio name="Tangkap 2" src={staticFile('sfx/whoosh.wav')} from={13.15 * fps} volume={0.25} />
        <Audio name="Terperangkap" src={staticFile('sfx/ding.wav')} from={13.5 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/ingus-hilang/02-lendir.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Lendir = Interactive.create({
  Component: LendirInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
