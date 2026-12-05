import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Engine, ENGINE, Tachometer} from '../illustrations';
import {appear, bigText, C, clamp, FONT_BODY, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Dorongan piston (→1.08) memutar (→1.47) kruk as, (→2.23) yang mengubah gerak (→2.80) naik-turun jadi
// (→3.61) putaran. (→4.22) Putaran ini (→5.13) diteruskan ke (→5.63) roda belakang. (→6.39) Di (→6.66) enam ribu (→7.22) rpm,
// (→7.49) langkah usaha ini (→8.35) terjadi (→8.73) lima puluh kali (→9.55) setiap (→9.93) detik! (10.3)"
const E = {left: 40, top: 430, width: 480};
const S = E.width / ENGINE.w;
const CRANK = {x: E.left + ENGINE.crank[0] * S, y: E.top + ENGINE.crank[1] * S};
const WHEEL = {x: 830, y: CRANK.y, r: 170};
const SPROCKET = {small: 40, big: 74};

// Crank speed in degrees per second: slow to show the motion, then revving up for "6.000 rpm".
const speedAt = (t: number) => {
  if (t < 4) return 150;
  if (t < 6.39) return interpolate(t, [4, 4.6], [150, 420], clamp);
  return interpolate(t, [6.39, 7.3], [420, 2160], clamp);
};

const KrukAsInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  let theta = 0;
  for (let f = 0; f < frame; f++) theta += speedAt(f / fps) / fps;
  const wheelAngle = (theta * SPROCKET.small) / SPROCKET.big;
  const chainShift = ((theta * Math.PI) / 180) * SPROCKET.small;
  const drive = progress(frame, fps, 5.13, 5.7);
  const rpm = interpolate(frame, [6.39 * fps, 7.22 * fps], [1500, 6000], {...clamp, easing: (x) => 1 - (1 - x) ** 3}) + Math.sin(t * 40) * 60;
  const glowAmt = progress(frame, fps, 1.47, 1.8) * (1 - progress(frame, fps, 3.9, 4.3));
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Jadi tenaga
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.47, 40)}}>
          Kruk As
        </Interactive.Div>
      </div>
      <Interactive.Div name="Rantai dan roda" style={{position: 'absolute', inset: 0, opacity: drive}}>
        <svg width={1080} height={1920} style={{display: 'block'}}>
          {[
            [CRANK.y - SPROCKET.small, WHEEL.y - SPROCKET.big, -1],
            [CRANK.y + SPROCKET.small, WHEEL.y + SPROCKET.big, 1],
          ].map(([y0, y1, dir]) => (
            <g key={dir}>
              <line x1={CRANK.x} y1={y0} x2={WHEEL.x} y2={y1} stroke="#2B303B" strokeWidth={16} />
              <line
                x1={CRANK.x}
                y1={y0}
                x2={WHEEL.x}
                y2={y1}
                stroke={C.steel}
                strokeWidth={10}
                strokeDasharray="10 8"
                strokeDashoffset={dir * chainShift}
              />
            </g>
          ))}
          <circle cx={WHEEL.x} cy={WHEEL.y} r={WHEEL.r} fill="none" stroke={C.tire} strokeWidth={46} />
          <circle cx={WHEEL.x} cy={WHEEL.y} r={WHEEL.r - 36} fill="none" stroke={C.steel} strokeWidth={8} />
          <g transform={`rotate(${wheelAngle} ${WHEEL.x} ${WHEEL.y})`}>
            {Array.from({length: 6}).map((_, i) => (
              <line
                key={i}
                x1={WHEEL.x}
                y1={WHEEL.y}
                x2={WHEEL.x + (WHEEL.r - 38) * Math.cos((i * Math.PI) / 3)}
                y2={WHEEL.y + (WHEEL.r - 38) * Math.sin((i * Math.PI) / 3)}
                stroke={C.steelLight}
                strokeWidth={9}
                strokeLinecap="round"
              />
            ))}
            <circle cx={WHEEL.x} cy={WHEEL.y} r={SPROCKET.big} fill="none" stroke={C.fireLight} strokeWidth={10} strokeDasharray="12 8" />
          </g>
          <circle cx={WHEEL.x} cy={WHEEL.y} r={22} fill={C.steelLight} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Mesin" style={{position: 'absolute', left: E.left, top: E.top, ...appear(frame, fps, 0.2, 30)}}>
        <Engine width={E.width} theta={theta} t={t} glow="kruk" glowAmt={glowAmt} />
      </Interactive.Div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: drive}}>
        <circle cx={CRANK.x} cy={CRANK.y} r={SPROCKET.small} fill="none" stroke={C.fireLight} strokeWidth={9} strokeDasharray="10 7" transform={`rotate(${theta} ${CRANK.x} ${CRANK.y})`} />
      </svg>
      <Interactive.Div
        name="Label naik turun"
        style={{position: 'absolute', left: 540, top: 640, ...appear(frame, fps, 2.56, 15), opacity: progress(frame, fps, 2.56, 2.9) * (1 - progress(frame, fps, 5.8, 6.2))}}
      >
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 44, color: C.accent}}>naik-turun ↕</div>
      </Interactive.Div>
      <Interactive.Div name="Label putaran" style={{position: 'absolute', left: 90, top: 1130, ...appear(frame, fps, 3.61, 15)}}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 44, color: C.fireLight}}>↻ jadi putaran</div>
      </Interactive.Div>
      <Interactive.Div name="Label roda" style={{position: 'absolute', left: 690, top: 1170, ...appear(frame, fps, 5.63, 15)}}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 44, color: C.text}}>roda belakang</div>
      </Interactive.Div>
      <Interactive.Div name="Takometer" style={{position: 'absolute', left: 690, top: 380, scale: pop(frame, fps, 6.39)}}>
        <Tachometer width={330} rpm={rpm} />
      </Interactive.Div>
      <Interactive.Div
        name="Enam ribu rpm"
        style={{position: 'absolute', left: 80, right: 80, top: 1260, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 6.66, 20)}}
      >
        <div style={bigText(80, C.text)}>
          Di <span style={{color: C.accent}}>6.000 rpm</span>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Lima puluh kali"
        style={{position: 'absolute', left: 60, right: 60, top: 1360, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 26}}
      >
        <div style={{...bigText(190, C.fire), scale: pop(frame, fps, 8.73), textShadow: '0 0 40px rgba(255,107,44,0.6)'}}>50×</div>
        <div style={{...bigText(56, C.text), ...appear(frame, fps, 8.35, 15), lineHeight: 1.1}}>
          langkah
          <br />
          usaha
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Setiap detik"
        style={{position: 'absolute', left: 80, right: 80, top: 1600, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.55)}}
      >
        <div style={bigText(80, C.accent)}>setiap detik!</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Mesin langsam" src={staticFile('sfx/mesin-langsam.wav')} volume={0.25} />
        <Audio name="SFX kruk as" src={staticFile('sfx/switch.wav')} from={1.47 * fps} volume={0.4} />
        <Audio name="SFX roda" src={staticFile('sfx/whoosh.wav')} from={5.13 * fps} volume={0.3} />
        <Audio name="Mesin digas" src={staticFile('sfx/mesin-gas.wav')} from={6.2 * fps} volume={0.5} />
        <Audio name="Ding 50" src={staticFile('sfx/ding.wav')} from={8.73 * fps} volume={0.4} />
        <Audio name="SFX detik" src={staticFile('sfx/whip.wav')} from={9.55 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/mesin-motor/07-kruk-as.mp3')} from={0.3 * fps} />
    </>
  );
};

export const KrukAs = Interactive.create({
  Component: KrukAsInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
