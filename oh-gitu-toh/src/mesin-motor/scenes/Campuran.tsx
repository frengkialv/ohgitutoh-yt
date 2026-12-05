import {Audio} from '@remotion/media';
import {Interactive, random, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {appear, bigText, C, chipStyle, FONT_BODY, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pertama, (→0.94) udara (→1.44) disedot masuk lewat (→2.24) saringan udara. (→3.19) Lalu (→3.87) injektor
// (→4.51) menyemprotkan (→5.01) bensin jadi (→5.67) kabut yang (→6.21) super (→6.56) halus. (→7.13) Takarannya (→7.72) pas banget:
// (→8.53) sekitar (→8.82) lima belas gram (→9.47) udara (→9.89) untuk setiap (→10.50) satu gram (→10.98) bensin! (11.3)"
const PIPE_Y = 280;
const INJ = {x: 780, y: 236};

const Cube: React.FC<{readonly size: number; readonly color: string; readonly scale: number}> = ({size, color, scale}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.18,
      background: `linear-gradient(145deg, ${color} 0%, ${color} 55%, rgba(0,0,0,0.25) 140%)`,
      boxShadow: `inset 0 -${size * 0.12}px 0 rgba(0,0,0,0.2)`,
      scale,
    }}
  />
);

const CampuranInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const airOn = progress(frame, fps, 0.94, 1.6);
  const spray = progress(frame, fps, 4.51, 4.8) * (1 - 0.5 * progress(frame, fps, 7.0, 7.6));
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Tahap awal
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Campuran
        </Interactive.Div>
      </div>
      <Interactive.Div name="Saluran masuk" style={{position: 'absolute', left: 0, top: 470, ...appear(frame, fps, 0.3, 30)}}>
        <svg width={1080} height={520} viewBox="0 0 1080 520" style={{display: 'block', overflow: 'visible'}}>
          <rect x={300} y={PIPE_Y - 62} width={800} height={124} fill={C.steel} />
          <rect x={300} y={PIPE_Y - 46} width={800} height={92} fill={C.bore} />
          <rect x={60} y={110} width={260} height={320} rx={30} fill={C.panel} stroke={C.steel} strokeWidth={8} />
          <polyline
            points={Array.from({length: 13})
              .map((_, i) => `${92 + i * 16},${i % 2 ? 150 : 390}`)
              .join(' ')}
            fill="none"
            stroke="#D8C9A3"
            strokeWidth={8}
            strokeLinejoin="round"
          />
          {/* Air streaming in through the filter and down the pipe */}
          {Array.from({length: 34}).map((_, i) => {
            const s = (random(`as${i}`) + t * 0.22) % 1;
            const x = -60 + s * 1180;
            const lane = (random(`al${i}`) - 0.5) * (x < 320 ? 240 : 70);
            const y = (x < 320 ? 270 : PIPE_Y) + lane;
            const fuel = x > INJ.x + 30 && i % 3 === 0 && spray > 0;
            return <circle key={i} cx={x} cy={y} r={fuel ? 6 : 8} fill={fuel ? C.fuel : C.air} opacity={airOn * (fuel ? spray : 1)} />;
          })}
          {/* Injector */}
          <g transform={`translate(${INJ.x} ${INJ.y}) rotate(25)`}>
            <rect x={-20} y={-120} width={40} height={96} rx={10} fill={C.fuel} />
            <rect x={-14} y={-146} width={28} height={30} rx={6} fill={C.blockDark} />
            <rect x={-9} y={-26} width={18} height={26} fill={C.steelLight} />
          </g>
          {Array.from({length: 26}).map((_, i) => {
            const s = (random(`sp${i}`) + t * 1.8) % 1;
            const a = ((58 + (random(`sa${i}`) - 0.5) * 50) * Math.PI) / 180;
            const d = 8 + s * 95;
            return (
              <circle
                key={i}
                cx={INJ.x + 8 + Math.cos(a) * d}
                cy={INJ.y + 4 + Math.sin(a) * d}
                r={3 + 2 * random(`sr${i}`)}
                fill={C.fuel}
                opacity={spray * (1 - 0.7 * s)}
              />
            );
          })}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label saringan" style={{position: 'absolute', left: 40, top: 920, width: 340, textAlign: 'center', ...appear(frame, fps, 2.24, 15)}}>
        <span style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 42, color: C.air}}>Saringan udara</span>
      </Interactive.Div>
      <Interactive.Div name="Label injektor" style={{position: 'absolute', left: 520, top: 520, scale: pop(frame, fps, 3.87)}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.fuel}}>Injektor</span>
      </Interactive.Div>
      <Interactive.Div name="Label kabut" style={{position: 'absolute', left: 470, top: 840, ...appear(frame, fps, 5.67, 15)}}>
        <span style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 44, color: C.fuel}}>kabut super halus</span>
      </Interactive.Div>
      <Interactive.Div name="Ke mesin" style={{position: 'absolute', left: 860, top: 900, ...appear(frame, fps, 1.76, 15)}}>
        <span style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: C.muted}}>ke mesin →</span>
      </Interactive.Div>
      {/* The ratio: about 15 g of air for every 1 g of petrol */}
      <Interactive.Div
        name="Takaran"
        style={{position: 'absolute', left: 80, right: 80, top: 1020, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 7.13, 20)}}
      >
        <div style={bigText(68, C.text)}>
          Takarannya <span style={{color: C.accent}}>pas banget!</span>
        </div>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 100, top: 1140, display: 'grid', gridTemplateColumns: 'repeat(5, 72px)', gap: 12}}>
        {Array.from({length: 15}).map((_, i) => (
          <Cube key={i} size={72} color={C.air} scale={pop(frame, fps, 8.53 + i * 0.065, 0.4)} />
        ))}
      </div>
      <Interactive.Div name="Label 15 gram" style={{position: 'absolute', left: 60, top: 1410, width: 500, textAlign: 'center', scale: pop(frame, fps, 9.28)}}>
        <div style={bigText(64, C.air)}>15 g udara</div>
      </Interactive.Div>
      <Interactive.Div name="Banding" style={{position: 'absolute', left: 590, top: 1170, scale: pop(frame, fps, 9.89)}}>
        <div style={bigText(130, C.muted)}>:</div>
      </Interactive.Div>
      <Interactive.Div name="Kubus bensin" style={{position: 'absolute', left: 770, top: 1200}}>
        <Cube size={120} color={C.fuel} scale={pop(frame, fps, 10.5)} />
      </Interactive.Div>
      <Interactive.Div name="Label 1 gram" style={{position: 'absolute', left: 640, top: 1410, width: 380, textAlign: 'center', scale: pop(frame, fps, 10.75)}}>
        <div style={bigText(64, C.fuel)}>1 g bensin</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} volume={0.35} />
        <Audio name="Udara masuk" src={staticFile('sfx/angin.wav')} from={0.9 * fps} volume={0.35} />
        <Audio name="SFX saringan" src={staticFile('sfx/mouse-click.wav')} from={2.24 * fps} volume={0.4} />
        <Audio name="SFX injektor" src={staticFile('sfx/switch.wav')} from={3.87 * fps} volume={0.4} />
        <Audio name="Semprot" src={staticFile('sfx/semprot.wav')} from={4.51 * fps} volume={0.6} />
        <Audio name="Semprot 2" src={staticFile('sfx/semprot.wav')} from={5.6 * fps} volume={0.45} />
        <Audio name="SFX takaran" src={staticFile('sfx/whip.wav')} from={7.13 * fps} volume={0.3} />
        <Audio name="Kubus 1" src={staticFile('sfx/blub.wav')} from={8.53 * fps} volume={0.3} />
        <Audio name="Kubus 2" src={staticFile('sfx/blub.wav')} from={8.8 * fps} volume={0.3} />
        <Audio name="Kubus 3" src={staticFile('sfx/blub.wav')} from={9.07 * fps} volume={0.3} />
        <Audio name="Kubus bensin" src={staticFile('sfx/blub.wav')} from={10.5 * fps} volume={0.45} />
        <Audio name="Ding takaran" src={staticFile('sfx/ding.wav')} from={10.98 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/mesin-motor/03-campuran.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Campuran = Interactive.create({
  Component: CampuranInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
