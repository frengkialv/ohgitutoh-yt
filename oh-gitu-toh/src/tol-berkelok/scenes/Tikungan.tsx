import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {along, CarTop, GrassTop, IconAlert, IconEye, IconWheel, makeTrack, RoadTop} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Tikungannya dibuat landai, (1.03) dengan jari-jari (2.02) yang besar, (2.63) jadi tetap aman (3.95)
// dilewati dengan kencang. (4.95) Tapi (5.88) cukup untuk bikin mata (7.13) dan tangan (7.59) terus bekerja, (8.16)
// sehingga otak (9.37) tetap waspada. (10.07) Dan (10.78) tikungan tajam (12.01) nggak boleh (12.38) muncul mendadak
// setelah jalan lurus yang panjang. (14.62)"
const W = 960;
const H = 560;
const CX = 1060;
const CY = 720;
const R = 810;
const deg = (a: number) => (a * Math.PI) / 180;
const TR = makeTrack((s) => {
  const a = deg(182 - s * 66);
  return {x: CX + R * Math.cos(a), y: CY - R * Math.sin(a)};
});
const MID = {x: CX + R * Math.cos(deg(152)), y: CY - R * Math.sin(deg(152))};
const CARS = [
  {base: 0, off: 36, color: C.carRed},
  {base: 330, off: -36, color: C.carBlue},
  {base: 640, off: 36, color: C.carYellow},
];
const ICONS = [
  {key: 'mata', label: 'mata', at: 7.13},
  {key: 'tangan', label: 'tangan', at: 7.59},
  {key: 'otak', label: 'otak waspada', at: 9.37},
] as const;
// The "don't" example: a long straight that ends in a hairpin.
const BAD = 'M30 110 L 520 110 Q 600 110 600 60 Q 600 20 560 20';

const TikunganInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const radius = progress(frame, fps, 2.02, 2.6);
  const speed = 250 + 200 * progress(frame, fps, 3.3, 4.2);
  const travelled = t * 250 + Math.max(0, t - 3.3) * 200 * progress(frame, fps, 3.3, 4.2);
  const bad = progress(frame, fps, 11.61, 12.3);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Solusinya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.03, 40)}}>
          Tikungan <span style={{color: C.accent}}>landai</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Tikungan dari atas" style={{position: 'absolute', left: 60, top: 440, width: W, height: H, borderRadius: 32, overflow: 'hidden', ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <GrassTop w={W} h={H} tracks={[TR]} clear={110} seed={19} trees={16} />
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.accent} strokeWidth={5} strokeDasharray="18 16" opacity={0.6 * radius} />
          <RoadTop tr={TR} dashOffset={0} />
          <line x1={CX} y1={CY} x2={CX + (MID.x - CX) * radius} y2={CY + (MID.y - CY) * radius} stroke={C.accent} strokeWidth={10} strokeLinecap="round" />
          <circle cx={MID.x} cy={MID.y} r={14} fill={C.accent} opacity={radius >= 1 ? 1 : 0} />
          {CARS.map((c) => {
            const p = along(TR, (c.base + travelled) % TR.len, c.off);
            return (
              <g key={c.base}>
                {speed > 300 ? (
                  <g transform={`translate(${p.x} ${p.y}) rotate(${p.angle})`} opacity={progress(frame, fps, 3.5, 4.2) * 0.7}>
                    <line x1={-12} y1={58} x2={-12} y2={110} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
                    <line x1={12} y1={58} x2={12} y2={95} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
                  </g>
                ) : null}
                <CarTop x={p.x} y={p.y} angle={p.angle} color={c.color} />
              </g>
            );
          })}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="R besar" style={{position: 'absolute', left: 640, top: 790, scale: pop(frame, fps, 2.02)}}>
        <span style={{...chipStyle, fontSize: 40, color: C.bg, backgroundColor: C.accent}}>jari-jari besar</span>
      </Interactive.Div>
      <Interactive.Div name="Aman kencang" style={{position: 'absolute', left: 0, right: 0, top: 1030, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 3.95)}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.ok}}>aman dilewati kencang ✓</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1140, display: 'flex', justifyContent: 'space-between'}}>
        {ICONS.map((ic) => (
          <Interactive.Div
            key={ic.key}
            name={`Ikon ${ic.label}`}
            style={{width: 290, height: 200, borderRadius: 28, backgroundColor: C.panel, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, scale: pop(frame, fps, ic.at)}}
          >
            {ic.key === 'mata' ? <IconEye size={96} /> : ic.key === 'tangan' ? <IconWheel size={96} rot={Math.sin(t * 2.4) * 25} /> : <IconAlert size={96} />}
            <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 38, color: ic.key === 'otak' ? C.ok : C.text, whiteSpace: 'nowrap'}}>{ic.label}</span>
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div
        name="Jangan"
        style={{position: 'absolute', left: 80, right: 80, top: 1380, height: 210, borderRadius: 28, backgroundColor: 'rgba(255,82,82,0.14)', border: `4px solid ${C.danger}`, boxSizing: 'border-box', padding: '20px 30px', ...appear(frame, fps, 10.78)}}
      >
        <div style={{...bodyStyle, fontSize: 36, color: C.text}}>
          <span style={{color: C.danger, fontWeight: 800}}>Jangan:</span> lurus panjang → tikungan tajam
        </div>
        <svg width={640} height={130} viewBox="0 0 640 130" style={{position: 'absolute', left: 30, top: 68}}>
          <path d={BAD} fill="none" stroke={C.asphalt} strokeWidth={30} strokeLinecap="round" strokeDasharray={`${900 * bad} 900`} />
          <path d={BAD} fill="none" stroke={C.laneLine} strokeWidth={3} strokeDasharray="12 12" opacity={bad} />
        </svg>
        <div style={{position: 'absolute', right: 40, top: 50, ...bigText(130, C.danger), scale: pop(frame, fps, 12.38)}}>✗</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Lalu lintas" src={staticFile('sfx/lalu-lintas.wav')} volume={0.2} />
        <Audio name="Jari-jari" src={staticFile('sfx/penggaris.wav')} from={2.02 * fps} volume={0.35} />
        <Audio name="Kencang" src={staticFile('sfx/motor-lewat.wav')} from={3.4 * fps} volume={0.3} />
        <Audio name="Aman" src={staticFile('sfx/ding.wav')} from={3.95 * fps} volume={0.3} />
        {ICONS.map((ic) => (
          <Audio key={ic.key} name={`Ikon ${ic.label}`} src={staticFile('sfx/blub.wav')} from={ic.at * fps} volume={0.35} />
        ))}
        <Audio name="Jangan" src={staticFile('sfx/page-turn.wav')} from={10.78 * fps} volume={0.3} />
        <Audio name="Rem" src={staticFile('sfx/rem.wav')} from={12.0 * fps} volume={0.3} />
        <Audio name="Silang" src={staticFile('sfx/stempel.wav')} from={12.38 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-berkelok/07-tikungan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Tikungan = Interactive.create({
  Component: TikunganInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
