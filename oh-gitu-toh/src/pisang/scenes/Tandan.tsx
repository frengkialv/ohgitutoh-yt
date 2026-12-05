import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {BananaBunch, BananaPlant, HAND_Y} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, clamp, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pisang (→0.69) tumbuh (→0.97) bergerombol (→1.69) dalam satu (→1.93) tandan (→2.37) yang menggantung
// (→3.06) dari pohonnya. (→4.22) Satu tandan (→5.13) bisa berisi (→5.40) lebih dari (→5.90) seratus (→6.25) buah,
// (→6.80) tersusun (→7.20) rapi (→7.76) dalam beberapa (→8.09) sisir. (8.6)"

// The plant sits in a 760×1150 box at (60, 560); its bunch hangs at (335, 470) in that box, 330px wide.
const PLANT = {left: 60, top: 560};
const BUNCH = {left: 335, top: 470, width: 330, scale: 0.55};
// Zoom about the bunch's centre (in box coordinates) and move it to the middle of the screen.
const ORIGIN = {x: BUNCH.left + 165, y: BUNCH.top + 225};
const ZOOM = 1.8;
const SHIFT = {x: 540 - (PLANT.left + ORIGIN.x), y: 1000 - (PLANT.top + ORIGIN.y)};

const TandanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const rise = progress(frame, fps, 0.15, 1.0);
  const zoom = progress(frame, fps, 3.9, 4.8);
  const s = 1 + (ZOOM - 1) * zoom;
  // Each hand lights up in turn on "tersusun rapi", then the second one stays lit for the "sisir" label.
  const handStep = Math.floor((t - 6.8) / 0.3);
  const glowHand = t < 6.8 ? -1 : t < 8.0 ? Math.min(3, handStep) : 1;
  const glow = t < 6.8 ? 0 : t < 8.0 ? 1 - ((t - 6.8) % 0.3) / 0.6 : progress(frame, fps, 8.0, 8.3);
  const count = Math.round(interpolate(frame, [5.4 * fps, 6.1 * fps], [0, 100], clamp));
  // Screen y of the lit hand once zoomed, for the "sisir" label.
  const handY = PLANT.top + ORIGIN.y + (BUNCH.top + HAND_Y[1] * BUNCH.scale - ORIGIN.y) * ZOOM + SHIFT.y;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1690, bottom: 0, backgroundColor: '#163322', opacity: 1 - zoom}} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Cara tumbuhnya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Satu Tandan
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Pohon pisang"
        style={{
          position: 'absolute',
          left: PLANT.left,
          top: PLANT.top,
          width: 760,
          height: 1150,
          transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px`,
          transform: `translate(${SHIFT.x * zoom}px, ${SHIFT.y * zoom + 220 * (1 - rise)}px) scale(${s})`,
          opacity: rise,
        }}
      >
        <div style={{opacity: 1 - 0.8 * zoom}}>
          <BananaPlant width={760} t={t} bunch={false} />
        </div>
        <div style={{position: 'absolute', left: BUNCH.left, top: BUNCH.top}}>
          <BananaBunch width={BUNCH.width} curl={1} ripe={0.4} glowHand={glowHand} glow={glow} />
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Chip tandan"
        style={{position: 'absolute', left: 700, top: 1180, scale: pop(frame, fps, 1.93), opacity: 1 - progress(frame, fps, 3.7, 3.95)}}
      >
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.accent}`}}>← 1 tandan</span>
      </Interactive.Div>
      <Interactive.Div
        name="Chip menggantung"
        style={{position: 'absolute', left: 700, top: 1290, ...appear(frame, fps, 2.37, 20), opacity: progress(frame, fps, 2.37, 2.9) * (1 - progress(frame, fps, 3.7, 3.95))}}
      >
        <span style={{...bodyStyle, fontSize: 42}}>menggantung</span>
      </Interactive.Div>
      <Interactive.Div
        name="Jumlah buah"
        style={{position: 'absolute', left: 80, right: 80, top: 1440, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 24, ...appear(frame, fps, 5.13, 30)}}
      >
        <div style={{...bigText(150, C.accent), scale: 1 + 0.12 * (pop(frame, fps, 5.9, 0.4) - progress(frame, fps, 6.1, 6.5))}}>
          {count}
          {count >= 100 ? '+' : ''}
        </div>
        <div style={bigText(72, C.text)}>buah</div>
      </Interactive.Div>
      <Interactive.Div
        name="Label sisir"
        style={{position: 'absolute', left: 770, top: handY - 40, scale: pop(frame, fps, 8.09)}}
      >
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.accent}}>← 1 sisir</span>
      </Interactive.Div>
      <Interactive.Div
        name="Tersusun rapi"
        style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1630, textAlign: 'center', ...appear(frame, fps, 6.8, 20)}}
      >
        tersusun rapi dalam beberapa sisir
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Daun" src={staticFile('sfx/gemerisik.wav')} from={0.1 * fps} volume={0.5} />
        <Audio name="SFX tandan" src={staticFile('sfx/mouse-click.wav')} from={1.93 * fps} volume={0.45} />
        <Audio name="Zoom" src={staticFile('sfx/whoosh.wav')} from={3.85 * fps} volume={0.4} />
        <Audio name="Hitung 1" src={staticFile('sfx/mouse-click.wav')} from={5.4 * fps} volume={0.3} />
        <Audio name="Hitung 2" src={staticFile('sfx/mouse-click.wav')} from={5.6 * fps} volume={0.3} />
        <Audio name="Hitung 3" src={staticFile('sfx/mouse-click.wav')} from={5.8 * fps} volume={0.3} />
        <Audio name="Ding seratus" src={staticFile('sfx/ding.wav')} from={5.95 * fps} volume={0.35} />
        <Audio name="Sisir 1" src={staticFile('sfx/blub.wav')} from={6.8 * fps} volume={0.35} />
        <Audio name="Sisir 2" src={staticFile('sfx/blub.wav')} from={7.1 * fps} volume={0.35} />
        <Audio name="Sisir 3" src={staticFile('sfx/blub.wav')} from={7.4 * fps} volume={0.35} />
        <Audio name="Sisir 4" src={staticFile('sfx/blub.wav')} from={7.7 * fps} volume={0.35} />
        <Audio name="SFX sisir" src={staticFile('sfx/switch.wav')} from={8.09 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pisang/02-tandan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Tandan = Interactive.create({
  Component: TandanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
