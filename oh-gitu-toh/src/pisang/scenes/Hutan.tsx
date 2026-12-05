import {Audio} from '@remotion/media';
import {Interactive, random, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Banana, BananaPlant, Canopy, VArrow} from '../illustrations';
import {appear, bigText, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Lalu, (→1.11) kenapa harus (→1.79) ke atas? (→2.83) Para ahli (→3.39) menduga, (→4.16) ini (→4.37) warisan
// (→4.72) leluhur pisang (→5.56) dari hutan (→5.84) tropis yang (→6.43) rimbun. (→7.48) Di sana, (→8.29) cahaya (→8.63) matahari
// (→9.00) datang (→9.32) dari (→9.46) atas, (→10.14) jadi (→10.36) tumbuh (→10.71) menengadah (→11.09) membantu tanaman
// (→11.87) meraih (→12.16) cahaya. (13.3)"

// Light comes through the canopy gaps at these x positions and spreads as it falls.
const RAYS = [
  {x: 250, w: 90, spread: 240},
  {x: 500, w: 110, spread: 300},
  {x: 830, w: 90, spread: 260},
] as const;
// Plant: 560px wide (scale 560/760) at (260, 860); its bunch centre is about (628, 1370).
const PLANT = {left: 260, top: 860, width: 560};
const BUNCH_X = PLANT.left + (500 * PLANT.width) / 760;
const BUNCH_Y = PLANT.top + ((470 + 220) * PLANT.width) / 760;

const HutanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const partA = 1 - progress(frame, fps, 3.95, 4.35);
  const jungle = progress(frame, fps, 4.2, 5.2);
  const plant = progress(frame, fps, 4.72, 5.6);
  const rays = progress(frame, fps, 8.29, 9.6, (x) => x);
  const reach = progress(frame, fps, 10.36, 11.2);
  const bend = 72;
  return (
    <>
      {/* Part A: the question. */}
      <Interactive.Div
        name="Pisang menengadah"
        style={{position: 'absolute', left: 140, top: 640, width: 800, height: 520, opacity: partA, scale: pop(frame, fps, 0.2)}}
      >
        <Banana length={600} thick={128} bend={bend} rotate={-bend / 2} box={[800, 520]} />
      </Interactive.Div>
      <Interactive.Div
        name="Tanda tanya"
        style={{position: 'absolute', left: 560, top: 470, opacity: partA, scale: pop(frame, fps, 1.11), rotate: `${8 + Math.sin(t * 3) * 4}deg`}}
      >
        <div style={bigText(260, C.accent)}>?</div>
      </Interactive.Div>
      <Interactive.Div
        name="Chip dugaan"
        style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 2.83, 20), opacity: progress(frame, fps, 2.83, 3.3) * partA}}
      >
        <span style={{...chipStyle, fontSize: 50, backgroundColor: C.panel, border: `4px solid ${C.leafLight}`}}>Dugaan para ahli…</span>
      </Interactive.Div>

      {/* Part B: the tropical forest. */}
      <div style={{position: 'absolute', inset: 0, opacity: jungle}}>
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, #0A2016 0%, #10301F 55%, #163A22 100%)`}} />
        {[60, 190, 900, 1000].map((x, i) => (
          <div
            key={x}
            style={{position: 'absolute', left: x, top: 300, width: 46 + 20 * (i % 2), bottom: 0, backgroundColor: '#0A1D13', borderRadius: 20}}
          />
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, top: 1690, bottom: 0, backgroundColor: '#0D2617'}} />
      </div>
      <Interactive.Div name="Cahaya matahari" style={{position: 'absolute', inset: 0, opacity: rays * jungle}}>
        <svg width={1080} height={1920} style={{display: 'block'}}>
          <defs>
            <linearGradient id="pisang-ray" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.sun} stopOpacity={0.55} />
              <stop offset="100%" stopColor={C.sun} stopOpacity={0} />
            </linearGradient>
          </defs>
          {RAYS.map((r, i) => {
            const len = 1500 * progress(frame, fps, 8.29 + i * 0.15, 9.5 + i * 0.15, (x) => x);
            const flicker = 0.85 + 0.15 * Math.sin(t * 2 + i * 2);
            return (
              <path
                key={r.x}
                d={`M${r.x - r.w / 2} 330 L${r.x + r.w / 2} 330 L${r.x + r.spread / 2 + 40} ${330 + len} L${r.x - r.spread / 2 + 40} ${330 + len} Z`}
                fill="url(#pisang-ray)"
                opacity={flicker}
              />
            );
          })}
        </svg>
      </Interactive.Div>
      <Interactive.Div
        name="Pohon pisang hutan"
        style={{position: 'absolute', left: PLANT.left, top: PLANT.top + 260 * (1 - plant), opacity: plant}}
      >
        <BananaPlant width={PLANT.width} t={t} ripe={0.2} glowHand={-1} />
      </Interactive.Div>
      <Interactive.Div
        name="Sinar di tandan"
        style={{
          position: 'absolute',
          left: BUNCH_X - 260,
          top: BUNCH_Y - 260,
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,200,87,0.5) 0%, rgba(255,200,87,0) 65%)',
          opacity: reach * (0.85 + 0.15 * Math.sin(t * 4)),
        }}
      />
      {[-110, 0, 110].map((dx, i) => (
        <Interactive.Div
          key={dx}
          name={`Panah meraih ${i + 1}`}
          style={{position: 'absolute', left: BUNCH_X + dx - 31, top: BUNCH_Y - 470 - (i === 1 ? 40 : 0), filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.7))'}}
        >
          <VArrow length={200} color={C.grow} grow={progress(frame, fps, 10.71 + i * 0.12, 11.2 + i * 0.12)} up thickness={24} />
        </Interactive.Div>
      ))}
      {Array.from({length: 10}).map((_, i) => {
        const p = progress(frame, fps, 11.87 + random(`sp${i}`) * 0.5, 12.6 + random(`sp${i}`) * 0.5, (x) => x);
        const x = BUNCH_X + (random(`sx${i}`) - 0.5) * 420;
        const y = BUNCH_Y - 120 - random(`sy${i}`) * 420 - 80 * p;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 18,
              height: 18,
              rotate: '45deg',
              backgroundColor: C.sun,
              opacity: Math.sin(Math.PI * p),
              scale: 0.6 + Math.sin(Math.PI * p),
            }}
          />
        );
      })}
      <Interactive.Div name="Kanopi" style={{position: 'absolute', left: 0, top: -460 + 460 * jungle}}>
        <Canopy t={t} height={420} />
      </Interactive.Div>
      <Interactive.Div
        name="Chip rimbun"
        style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 6.43), opacity: 1 - progress(frame, fps, 8.0, 8.3)}}
      >
        <span style={{...chipStyle, fontSize: 50, color: C.bg, backgroundColor: C.leafLight}}>rimbun & teduh</span>
      </Interactive.Div>
      <Interactive.Div
        name="Chip cahaya dari atas"
        style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 8.63, 20), opacity: progress(frame, fps, 8.63, 9.1) * (1 - progress(frame, fps, 11.6, 11.85))}}
      >
        <span style={{...chipStyle, fontSize: 50, color: C.bg, backgroundColor: C.sun}}>cahaya datang dari atas ↓</span>
      </Interactive.Div>
      <Interactive.Div
        name="Chip meraih cahaya"
        style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.87)}}
      >
        <span style={{...chipStyle, fontSize: 54, color: C.bg, backgroundColor: C.grow}}>↑ meraih cahaya!</span>
      </Interactive.Div>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          {t < 4.2 ? 'Lalu…' : 'Dugaan para ahli'}
        </Interactive.Div>
        <div style={{position: 'relative', height: 130}}>
          <Interactive.Div name="Judul tanya" style={{...titleStyle, position: 'absolute', left: 0, top: 0, ...appear(frame, fps, 1.11, 40), opacity: progress(frame, fps, 1.11, 1.6) * partA}}>
            Kenapa Naik?
          </Interactive.Div>
          <Interactive.Div
            name="Judul hutan"
            style={{...titleStyle, position: 'absolute', left: 0, top: 0, ...appear(frame, fps, 5.56, 40)}}
          >
            Hutan Tropis
          </Interactive.Div>
        </div>
      </div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/whoosh.wav')} volume={0.3} />
        <Audio name="SFX tanya" src={staticFile('sfx/whip.wav')} from={1.11 * fps} volume={0.35} />
        <Audio name="SFX dugaan" src={staticFile('sfx/page-turn.wav')} from={2.83 * fps} volume={0.35} />
        <Audio name="Suasana hutan" src={staticFile('sfx/hutan.wav')} from={4.1 * fps} volume={0.55} />
        <Audio name="Daun" src={staticFile('sfx/gemerisik.wav')} from={4.72 * fps} volume={0.45} />
        <Audio name="SFX rimbun" src={staticFile('sfx/mouse-click.wav')} from={6.43 * fps} volume={0.35} />
        <Audio name="Cahaya" src={staticFile('sfx/tumbuh.wav')} from={8.29 * fps} volume={0.3} />
        <Audio name="Meraih" src={staticFile('sfx/whip.wav')} from={10.71 * fps} volume={0.35} />
        <Audio name="Ding cahaya" src={staticFile('sfx/ding.wav')} from={11.87 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pisang/06-hutan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Hutan = Interactive.create({
  Component: HutanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
