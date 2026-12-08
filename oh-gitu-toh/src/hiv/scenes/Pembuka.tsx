import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {BloodBg, Cd4, Hiv, Lens, Person, Tag} from '../illustrations';
import {appear, bigText, C, chipStyle, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "HIV (0.37) sering disebut virus yang menakutkan. (1.54) Tapi (2.66) sebenarnya, apa yang terjadi (3.79) di dalam
// tubuh (4.30) orang yang terkena HIV? (4.95) Apa (6.01) yang dia rasakan, (6.39) dan kenapa berbahaya? (7.40) Yuk, (8.51) kita cari tahu!"
const W = 960;
const H = 900;
const LR = 210;

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const big = pop(frame, fps, 0.37);
  const dive = progress(frame, fps, 3.9, 4.5);
  const hivX = 720 + (300 - 720) * dive;
  const hivY = 240 + (520 - 240) * dive - Math.sin(dive * Math.PI) * 120;
  const lens = pop(frame, fps, 4.3, 0.7);
  const mood = t >= 6.39 ? 'worried' : 'ok';
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          HIV di dalam tubuh
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 3.79, 40)}}>
          Apa yang <span style={{color: C.hiv}}>terjadi?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Orang dan lensa" style={{...panelStyle(470, H), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Person x={280} y={520} s={1.25} mood={mood} t={t} />
          {/* the big "scary" virus, then it dives into the body */}
          {dive < 1 ? <Hiv x={hivX} y={hivY} r={90 * big * (1 - 0.8 * dive)} rot={t * 20} angry /> : null}
          <Tag x={720} y={410} text="menakutkan?" center color={C.hiv} size={38} scale={pop(frame, fps, 1.54) * (1 - progress(frame, fps, 3.7, 3.95))} />
          {/* link from the chest to the lens */}
          <line x1={330} y1={500} x2={560} y2={520} stroke={C.accent} strokeWidth={6} strokeDasharray="14 10" opacity={lens} />
          <circle cx={300} cy={500} r={46} fill="none" stroke={C.accent} strokeWidth={6} opacity={lens} />
          <Lens id="lensa-pembuka" x={700} y={500} r={LR} scale={lens} handle={false}>
            <BloodBg w={LR * 2} h={LR * 2} t={t} n={8} />
            <Cd4 x={LR} y={LR + 20} r={78} t={t} mood={t > 5 ? 'worried' : 'ok'} />
            {[0, 1, 2, 3].map((i) => {
              const a = (i / 4) * Math.PI * 2 + t * 0.8;
              const d = 170 - 50 * progress(frame, fps, 4.6, 6.5);
              return <Hiv key={i} x={LR + Math.cos(a) * d} y={LR + 20 + Math.sin(a) * d} r={22} rot={t * 40 + i * 30} />;
            })}
          </Lens>
          {/* "?" around the head */}
          {[
            {x: 110, y: 150, s: 1, at: 6.39},
            {x: 470, y: 120, s: 1.2, at: 6.55},
          ].map((q) => (
            <text
              key={q.x}
              x={q.x}
              y={q.y}
              fontFamily="Poppins"
              fontWeight={800}
              fontSize={110 * q.s}
              fill={C.accent}
              textAnchor="middle"
              transform={`rotate(${Math.sin(t * 3 + q.x) * 8} ${q.x} ${q.y})`}
              opacity={progress(frame, fps, q.at, q.at + 0.3)}
            >
              ?
            </text>
          ))}
          <Tag x={700} y={790} text="kenapa berbahaya?" center color={C.danger} size={40} scale={pop(frame, fps, 7.4)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Yuk" style={{position: 'absolute', left: 80, right: 80, top: 1440, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.51)}}>
        <span style={{...chipStyle, ...bigText(64, C.bg), backgroundColor: C.accent, padding: '18px 48px'}}>Yuk, kita cari tahu!</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Virus muncul" src={staticFile('sfx/zap.wav')} from={0.35 * fps} volume={0.3} />
        <Audio name="Masuk tubuh" src={staticFile('sfx/whoosh.wav')} from={3.9 * fps} volume={0.4} />
        <Audio name="Lensa" src={staticFile('sfx/blub.wav')} from={4.3 * fps} volume={0.45} />
        <Audio name="Tanya" src={staticFile('sfx/kedip.wav')} from={6.35 * fps} volume={0.35} />
        <Audio name="Bahaya" src={staticFile('sfx/kedip.wav')} from={7.35 * fps} volume={0.35} />
        <Audio name="Yuk" src={staticFile('sfx/ding.wav')} from={8.45 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/hiv/01-pembuka.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Pembuka = Interactive.create({
  Component: PembukaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
