import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CarTop, DriverFace, GrassTop, makeTrack, RoadTop, Zzz} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, FONT_HEAD, headerBox, kickerStyle, pop, titleStyle} from '../theme';

// Narration (0.3s): "Dari situ, gampang muncul microsleep: (1.53) tertidur (2.37) sepersekian (2.74) detik sampai sepuluh
// (3.81) detik, tanpa (4.53) sadar. (4.78) Di kecepatan (5.88) seratus (6.26) kilometer per jam, tertidur (7.79) empat
// (8.18) detik saja, mobil (9.29) melaju lebih (9.93) dari seratus meter (10.63) tanpa kendali! (11.17)"
// 100 km/h = 27.8 m/s, so four seconds of sleep ≈ 111 m. The car below crosses that in real time.
const W = 960;
const H = 250;
const ROAD_Y = 125;
const TR = makeTrack((s) => ({x: -120 + s * (W + 240), y: ROAD_Y}), 10);
const X0 = 110;
const X1 = 870;
const SLEEP_AT = 7.79;
const SLEEP_FOR = 4;
const METERS = (100 / 3.6) * SLEEP_FOR;

const MicrosleepInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Eyelids: a quick nod-off, a longer one, then four seconds shut.
  const lid = Math.max(
    interpolate(t, [2.3, 2.45, 2.75, 2.9], [0, 1, 1, 0], clamp),
    interpolate(t, [3.75, 3.95, 4.9, 5.1], [0, 1, 1, 0], clamp),
    interpolate(t, [7.6, 7.85], [0, 1], clamp),
  );
  const slept = Math.max(0, Math.min(SLEEP_FOR, t - SLEEP_AT));
  const f = slept / SLEEP_FOR;
  const carX = X0 + (X1 - X0) * f;
  const drift = 70 * f ** 2;
  const meters = METERS * f;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Masalah #2
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.53, 40)}}>
          <span style={{color: C.sleep}}>Microsleep</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Wajah sopir" style={{position: 'absolute', left: 60, top: 430, ...appear(frame, fps, 0.3, 30)}}>
        <DriverFace size={400} lid={lid} nod={lid * (t > SLEEP_AT ? 1 : 0.5)} />
      </Interactive.Div>
      <Interactive.Div name="Zzz" style={{position: 'absolute', left: 370, top: 400, opacity: lid > 0.9 ? 1 : 0}}>
        <Zzz t={t} size={60} />
      </Interactive.Div>
      <div style={{position: 'absolute', left: 520, right: 60, top: 500, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 26}}>
        <Interactive.Div name="Sepersekian" style={{scale: pop(frame, fps, 2.74)}}>
          <span style={{...chipStyle, backgroundColor: C.panel}}>sepersekian detik</span>
        </Interactive.Div>
        <Interactive.Div name="Sampai 10" style={{scale: pop(frame, fps, 3.81)}}>
          <span style={{...chipStyle, backgroundColor: C.panel}}>
            sampai <span style={{color: C.accent}}>10 detik</span>
          </span>
        </Interactive.Div>
        <Interactive.Div name="Tanpa sadar" style={{scale: pop(frame, fps, 4.53)}}>
          <span style={{...chipStyle, color: C.bg, backgroundColor: C.sleep}}>tanpa sadar!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Jalan" style={{position: 'absolute', left: 60, top: 880, width: W, height: H, borderRadius: 28, overflow: 'hidden', ...appear(frame, fps, 5.82, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <GrassTop w={W} h={H} tracks={[TR]} clear={100} seed={23} trees={8} />
          <RoadTop tr={TR} />
          <CarTop x={carX} y={ROAD_Y + 36 + drift} angle={90 + 14 * f} color={C.carRed} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Kecepatan" style={{position: 'absolute', left: 90, top: 900, scale: pop(frame, fps, 6.26)}}>
        <span style={{...chipStyle, fontSize: 38, padding: '8px 24px', color: C.bg, backgroundColor: C.accent}}>100 km/jam</span>
      </Interactive.Div>
      <Interactive.Div name="Penggaris" style={{position: 'absolute', left: 60, top: 1150, width: W, height: 90, ...appear(frame, fps, SLEEP_AT, 0, 0.3)}}>
        <svg width={W} height={90} viewBox={`0 0 ${W} 90`}>
          <line x1={X0} y1={30} x2={X1} y2={30} stroke="rgba(255,255,255,0.25)" strokeWidth={8} strokeLinecap="round" />
          <line x1={X0} y1={30} x2={carX} y2={30} stroke={C.danger} strokeWidth={10} strokeLinecap="round" />
          <line x1={X0} y1={12} x2={X0} y2={48} stroke={C.text} strokeWidth={6} />
          <line x1={carX} y1={12} x2={carX} y2={48} stroke={C.danger} strokeWidth={6} />
          <text x={X0} y={84} fill={C.muted} fontFamily={FONT_HEAD} fontWeight={800} fontSize={30} textAnchor="middle">
            0 m
          </text>
          <text x={Math.max(X0 + 90, carX)} y={84} fill={C.danger} fontFamily={FONT_HEAD} fontWeight={800} fontSize={34} textAnchor="middle">
            {Math.round(meters)} m
          </text>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Mata terpejam" style={{position: 'absolute', left: 0, right: 0, top: 1270, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, SLEEP_AT)}}>
        <span style={{...chipStyle, backgroundColor: C.sleepDark}}>
          mata terpejam: <span style={{color: C.accent}}>{slept.toFixed(1).replace('.', ',')} detik</span>
        </span>
      </Interactive.Div>
      <Interactive.Div name="Lebih dari 100 m" style={{position: 'absolute', left: 0, right: 0, top: 1385, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.93)}}>
        <div style={bigText(80, C.text)}>
          lebih dari <span style={{color: C.accent}}>100 meter!</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Tanpa kendali" style={{position: 'absolute', left: 0, right: 0, top: 1505, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.17)}}>
        <div style={{...bigText(70, C.text), backgroundColor: C.danger, padding: '8px 36px', borderRadius: 24, rotate: '-3deg', border: '6px solid #FFFFFF'}}>
          TANPA KENDALI
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Mesin mobil" src={staticFile('sfx/mesin-mobil.wav')} volume={0.22} />
        <Audio name="Microsleep" src={staticFile('sfx/hipnosis.wav')} from={1.4 * fps} volume={0.3} />
        <Audio name="Sepersekian" src={staticFile('sfx/blub.wav')} from={2.74 * fps} volume={0.3} />
        <Audio name="10 detik" src={staticFile('sfx/blub.wav')} from={3.81 * fps} volume={0.3} />
        <Audio name="Kecepatan" src={staticFile('sfx/whoosh.wav')} from={5.9 * fps} volume={0.3} />
        <Audio name="Detak" src={staticFile('sfx/detak.wav')} from={SLEEP_AT * fps} volume={0.45} />
        <Audio name="Kendali" src={staticFile('sfx/rem.wav')} from={11.0 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-berkelok/03-microsleep.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Microsleep = Interactive.create({
  Component: MicrosleepInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
