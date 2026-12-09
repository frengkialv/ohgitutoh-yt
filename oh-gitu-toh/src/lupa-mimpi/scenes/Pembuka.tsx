import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {AlarmClock, DreamCloud, DreamScene, Moon, Question, Sleeper, Stars, Tag} from '../illustrations';
import {appear, bigText, C, chipStyle, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pernah nggak, (0.33) bangun (1.22) tidur masih ingat (2.22) mimpi yang seru (2.95) banget, tapi (3.97) lima
// (4.19) menit kemudian, hilang (5.54) begitu saja? Padahal (6.87) tadi rasanya jelas (7.91) sekali. Kenapa (9.04) sih, mimpi
// (10.12) gampang banget dilupakan? (11.01) Yuk, (11.93) kita cari tahu!"
const W = 960;
const H = 960;
const SX = 480;
const SY = 700;

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const ring = progress(frame, fps, 0.5, 0.6) * (1 - progress(frame, fps, 1.25, 1.4));
  const awake = progress(frame, fps, 1.2, 1.3);
  const cloudIn = pop(frame, fps, 0.15, 0.7);
  const vanish = progress(frame, fps, 5.5, 6.3);
  const ghost = progress(frame, fps, 6.9, 7.4) * (1 - progress(frame, fps, 8.9, 9.3));
  const minutes = 5 * progress(frame, fps, 4.2, 5.2);
  const mood = t < 1.25 ? 'smile' : t < 5.6 ? 'happy' : 'confused';
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Bangun tidur…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 84, ...appear(frame, fps, 9.04, 40)}}>
          Mimpi <span style={{color: C.accent}}>kok hilang?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Kamar" style={{...panelStyle(470, H), ...appear(frame, fps, 0.05, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Stars w={W} h={500} t={t} />
          <Moon x={850} y={110} r={52} />
          {/* the dream, then its ghost */}
          <g opacity={1 - vanish}>
            <DreamCloud x={480} y={290} w={640} h={360} tx={-40} ty={250} scale={cloudIn * (1 - 0.25 * vanish)}>
              <DreamScene t={t} s={1.15} />
            </DreamCloud>
          </g>
          {vanish > 0 && vanish < 1
            ? Array.from({length: 14}, (_, i) => {
                const a = (i / 14) * Math.PI * 2;
                const d = 160 + 220 * vanish;
                return <circle key={i} cx={480 + Math.cos(a) * d * 1.4} cy={290 + Math.sin(a) * d * 0.7} r={26 * (1 - vanish)} fill={C.dream} opacity={0.8 * (1 - vanish)} />;
              })
            : null}
          <g opacity={ghost}>
            <ellipse cx={480} cy={290} rx={300} ry={160} fill="none" stroke={C.dream} strokeWidth={6} strokeDasharray="22 18" opacity={0.6} />
            <Question x={480} y={330} s={1.1} t={t} color={C.dream} />
          </g>
          <Sleeper x={SX} y={SY} s={1.05} awake={awake} t={t} mood={mood} />
          <AlarmClock x={130} y={610} s={0.75} t={t} ring={ring} minutes={minutes} />
          <Tag x={130} y={480} text="+5 menit" center size={30} color={C.accent} scale={pop(frame, fps, 4.3) * (1 - progress(frame, fps, 8.8, 9.1))} />
          <Tag x={780} y={530} text="hilang!" center size={36} color={C.danger} scale={pop(frame, fps, 5.6) * (1 - progress(frame, fps, 6.8, 7.0))} />
          {[
            {x: 150, y: 260, s: 1, at: 9.04},
            {x: 820, y: 300, s: 1.3, at: 9.25},
            {x: 790, y: 560, s: 0.9, at: 9.45},
          ].map((q) => (
            <Question key={q.x} x={q.x} y={q.y} s={q.s} t={t} opacity={progress(frame, fps, q.at, q.at + 0.3)} />
          ))}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Yuk" style={{position: 'absolute', left: 80, right: 80, top: 1490, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.93)}}>
        <span style={{...chipStyle, ...bigText(64, C.bg), backgroundColor: C.accent, padding: '18px 48px'}}>Yuk, kita cari tahu!</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Mimpi" src={staticFile('sfx/mimpi.wav')} from={0.1 * fps} volume={0.35} />
        <Audio name="Alarm" src={staticFile('sfx/alarm.wav')} from={0.5 * fps} trimAfter={0.8 * fps} volume={(f) => 0.3 * Math.min(1, (0.8 * fps - f) / (0.2 * fps))} />
        <Audio name="Detak" src={staticFile('sfx/detak.wav')} from={4.2 * fps} trimAfter={1.0 * fps} volume={0.35} />
        <Audio name="Hilang" src={staticFile('sfx/poof.wav')} from={5.5 * fps} volume={0.45} />
        <Audio name="Bingung" src={staticFile('sfx/kedip.wav')} from={6.9 * fps} volume={0.3} />
        <Audio name="Tanya" src={staticFile('sfx/kedip.wav')} from={9.04 * fps} volume={0.3} />
        <Audio name="Yuk" src={staticFile('sfx/ding.wav')} from={11.9 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lupa-mimpi/01-pembuka.mp3')} from={0.3 * fps} />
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
