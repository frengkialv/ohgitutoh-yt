import {Audio} from '@remotion/media';
import {Interactive, interpolate, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CarRear, CarTop, F_LANES, F_ROAD, FrontPier, RoadTop, smin, T_LANES_DOWN, T_LANES_UP, T_W} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Masalahnya, (→1.27) di atas (→1.5) pilar (→1.87) harus ada (→2.18) lengan (→2.44) beton (→2.85)
// yang melintang, (→3.61) namanya (→3.99) pier (→4.28) head. (→4.61) Kalau (→5.12) dicor (→5.5) langsung (→5.75)
// melintang, (→6.38) cetakannya (→6.85) menutup (→7.16) jalan (→7.53) di bawah. (→8.86) Jakarta (→9.15) bisa macet
// (→9.44) total! (9.96)"
const TOP_H = 680;
const FORM = {y1: 290, y2: 390};
const T0 = 4.6;
const TF = 6.4;
const V = 200;
const STOP_DOWN = FORM.y1 - 80;
const STOP_UP = FORM.y2 + 80;
const LANES = [
  {x: T_LANES_DOWN[0], dir: 1, bases: [140, -200, -400, -600], colors: [C.carRed, C.carWhite, C.carYellow, C.carBlue]},
  {x: T_LANES_DOWN[1], dir: 1, bases: [120, -170, -380, -590], colors: [C.carTeal, C.carBlue, C.carRed, C.carWhite]},
  {x: T_LANES_UP[0], dir: -1, bases: [460, 900, 1100, 1300], colors: [C.carYellow, C.carRed, C.carTeal, C.carWhite]},
  {x: T_LANES_UP[1], dir: -1, bases: [540, 860, 1060, 1260], colors: [C.carWhite, C.carTeal, C.carBlue, C.carRed]},
] as const;

const carsAt = (t: number) =>
  LANES.flatMap((lane) => {
    const free = (b: number, tt: number) => b + lane.dir * V * (tt - T0);
    let rank = 0;
    return lane.bases.map((b, i) => {
      const yF = free(b, t);
      const blocked = lane.dir === 1 ? free(b, TF) < STOP_DOWN : free(b, TF) > STOP_UP;
      if (!blocked) return {x: lane.x, y: yF, up: lane.dir === -1, color: lane.colors[i], brake: 0};
      const cap = lane.dir === 1 ? STOP_DOWN - rank * 165 : STOP_UP + rank * 165;
      rank++;
      const y = lane.dir === 1 ? smin(yF, cap) : -smin(-yF, -cap);
      const brake = interpolate(lane.dir * (yF - cap), [-60, 0], [0, 1], clamp);
      return {x: lane.x, y, up: lane.dir === -1, color: lane.colors[i], brake};
    });
  });

const MasalahInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const form = pop(frame, fps, 6.38);
  const brake = progress(frame, fps, 6.85, 7.2);
  const shake = t > 8.86 ? Math.sin(t * 60) * 4 * (1 - progress(frame, fps, 8.86, 9.6)) : 0;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Masalahnya…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 88, ...appear(frame, fps, 0.3, 40)}}>
          Lengan <span style={{color: C.accent}}>melintang</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Tampak depan" style={{position: 'absolute', left: 0, top: 450, width: 1080, height: 480, overflow: 'hidden', ...appear(frame, fps, 0.2, 30)}}>
        <svg width={1080} height={480} viewBox="0 50 1080 480">
          <FrontPier arm={progress(frame, fps, 2.18, 2.6)} scaffold={progress(frame, fps, 5.12, 6.2)} />
          {F_LANES.map((x, i) => (
            <CarRear key={x} x={x} y={F_ROAD + 4} color={[C.carRed, C.carBlue, C.carYellow, C.carTeal][i]} brake={brake} />
          ))}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label pier head" style={{position: 'absolute', left: 0, right: 0, top: 450, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 3.99)}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.accent}}>PIER HEAD</span>
      </Interactive.Div>
      <Interactive.Div name="Label cetakan" style={{position: 'absolute', left: 0, right: 0, top: 880, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 6.38)}}>
        <span style={{...chipStyle, fontSize: 40, backgroundColor: C.steelDark}}>cetakan + penyangga menutup jalan</span>
      </Interactive.Div>
      <Interactive.Div
        name="Tampak atas"
        style={{position: 'absolute', left: 60, top: 970, width: T_W, height: TOP_H, overflow: 'hidden', borderRadius: 28, ...appear(frame, fps, 4.61, 30), translate: `${shake}px 0px`}}
      >
        <svg width={T_W} height={TOP_H} viewBox={`0 0 ${T_W} ${TOP_H}`}>
          <defs>
            <pattern id="hatch-masalah" width={28} height={28} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={28} height={28} fill={C.steel} />
              <rect width={12} height={28} fill={C.steelDark} />
            </pattern>
          </defs>
          <RoadTop h={TOP_H} />
          {carsAt(t).map((c) => (
            <CarTop key={`${c.x}-${c.color}`} cx={c.x} cy={c.y} color={c.color} up={c.up} brake={c.brake} />
          ))}
          <g transform={`translate(480 ${(FORM.y1 + FORM.y2) / 2}) scale(${form})`} opacity={Math.min(1, form * 2)}>
            <rect x={-400} y={-(FORM.y2 - FORM.y1) / 2} width={800} height={FORM.y2 - FORM.y1} rx={10} fill="url(#hatch-masalah)" stroke={C.steelDark} strokeWidth={6} />
            <rect x={-390} y={-30} width={780} height={60} rx={8} fill={C.concrete} opacity={0.9} />
          </g>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Macet" style={{position: 'absolute', left: 0, right: 0, top: 1210, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.86)}}>
        <div style={{...bigText(120, C.text), backgroundColor: C.danger, padding: '10px 40px', borderRadius: 24, rotate: '-6deg', border: '8px solid #FFFFFF'}}>
          MACET TOTAL!
        </div>
      </Interactive.Div>
      <Interactive.Div name="Lalu lintas" style={{position: 'absolute', left: 0, right: 0, top: 1680, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 4.61, 20), opacity: 1 - progress(frame, fps, 6.2, 6.5)}}>
        <span style={{...chipStyle, fontSize: 40, backgroundColor: C.panel}}>tampak dari atas ↑</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Lalu lintas" src={staticFile('sfx/lalu-lintas.wav')} volume={0.18} />
        <Audio name="Lengan" src={staticFile('sfx/whoosh.wav')} from={2.18 * fps} volume={0.35} />
        <Audio name="Pier head" src={staticFile('sfx/ding.wav')} from={3.99 * fps} volume={0.35} />
        <Audio name="Tampak atas" src={staticFile('sfx/page-turn.wav')} from={4.61 * fps} volume={0.35} />
        <Audio name="Cetakan" src={staticFile('sfx/stempel.wav')} from={6.38 * fps} volume={0.4} />
        <Audio name="Rem" src={staticFile('sfx/rem.wav')} from={6.6 * fps} volume={0.35} />
        <Audio name="Klakson 1" src={staticFile('sfx/klakson.wav')} from={7.6 * fps} volume={0.3} />
        <Audio name="Macet" src={staticFile('sfx/duar.wav')} from={8.86 * fps} volume={0.3} />
        <Audio name="Klakson 2" src={staticFile('sfx/klakson.wav')} from={9.1 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-layang/03-masalah.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Masalah = Interactive.create({
  Component: MasalahInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
