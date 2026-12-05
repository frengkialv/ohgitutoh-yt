import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Airliner, SkyClouds, Speedometer} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, clamp, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Kuncinya adalah kecepatan. (1.26) (→2.5) Jika kecepatannya dua kali lipat, (3.71) (→4.33) gaya angkatnya
// menjadi empat kali lipat! (5.84) (→6.73) Karena itu, pesawat jumbo harus melaju (→8.85) hampir 300 kilometer per jam
// (→10.56) di landasan (→11.03) sebelum bisa terangkat. (11.61)"
const UNIT = 170;

const Bar: React.FC<{readonly units: number; readonly color: string}> = ({units, color}) => (
  <div style={{position: 'relative', height: 72, width: Math.max(UNIT, UNIT * units)}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: UNIT, height: 72, borderRadius: 20, border: `4px dashed ${C.muted}`, opacity: 0.5}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: UNIT * units, height: 72, borderRadius: 20, backgroundColor: color}} />
  </div>
);

const KecepatanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const phaseA = 1 - progress(frame, fps, 6.5, 6.85);
  const speedUnits = 1 + progress(frame, fps, 3.29, 3.9);
  const liftUnits = progress(frame, fps, 4.33, 4.8) * (1 + 3 * progress(frame, fps, 5.31, 6.0));
  const kmh = 290 * interpolate(frame, [8.2 * fps, 10.3 * fps], [0, 1], {...clamp, easing: (x) => x * (2 - x)});
  // Distance rolled, for the runway stripes (integral of the speed, in arbitrary pixels).
  const rolled = (() => {
    let d = 0;
    for (let f = 8.2 * fps; f < frame; f++) d += 290 * interpolate(f, [8.2 * fps, 10.3 * fps], [0, 1], {...clamp, easing: (x) => x * (2 - x)});
    return d * 0.12;
  })();
  const liftOff = progress(frame, fps, 11.61, 12.6);
  return (
    <>
      <SkyClouds t={t} speed={40} opacity={0.06} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Kuncinya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, color: C.accent, ...appear(frame, fps, 0.3, 40), scale: String(0.9 + 0.1 * pop(frame, fps, 1.26))}}>
          Kecepatan!
        </Interactive.Div>
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 600, opacity: phaseA}}>
        <Interactive.Div name="Baris kecepatan" style={appear(frame, fps, 2.5)}>
          <div style={{...bodyStyle, color: C.text, marginBottom: 14}}>Kecepatan</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
            <Bar units={speedUnits} color={C.sky} />
            <div style={{...bigText(80, C.sky), scale: pop(frame, fps, 3.52)}}>2×</div>
          </div>
        </Interactive.Div>
        <Interactive.Div name="Baris gaya angkat" style={{marginTop: 50, ...appear(frame, fps, 4.33)}}>
          <div style={{...bodyStyle, color: C.text, marginBottom: 14}}>Gaya angkat</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
            <Bar units={liftUnits} color={C.lift} />
            <div style={{...bigText(96, C.lift), scale: pop(frame, fps, 5.62)}}>4×!</div>
          </div>
        </Interactive.Div>
        <Interactive.Div
          name="Rumus"
          style={{marginTop: 56, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 5.84, 20)}}
        >
          <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.accent}`}}>
            gaya angkat ∝ kecepatan<sup style={{fontSize: 30}}>2</sup>
          </span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Speedometer"
        style={{position: 'absolute', left: 250, top: 590, scale: pop(frame, fps, 6.73), opacity: progress(frame, fps, 6.6, 7.0)}}
      >
        <Speedometer width={580} kmh={kmh} />
      </Interactive.Div>
      <Interactive.Div
        name="Angka kecepatan"
        style={{position: 'absolute', left: 80, right: 80, top: 970, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 16, ...appear(frame, fps, 7.0, 20)}}
      >
        <span style={{...bodyStyle, color: C.muted, opacity: progress(frame, fps, 8.85, 9.2)}}>hampir</span>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 104, color: C.accent, minWidth: 210, textAlign: 'right'}}>
          {frame >= 10.3 * fps ? 300 : Math.round(kmh)}
        </span>
        <span style={{...bigText(56, C.text)}}>km/jam</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1320, height: 300, backgroundColor: C.ground, opacity: progress(frame, fps, 6.73, 7.2)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 40, height: 130, backgroundColor: C.runway}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 100, height: 12, overflow: 'hidden'}}>
          {Array.from({length: 10}).map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                top: 0,
                left: ((i * 160 - rolled) % 1600 + 1600) % 1600 - 200,
                width: 90,
                height: 12,
                borderRadius: 6,
                backgroundColor: '#FFFFFF',
                opacity: 0.8,
              }}
            />
          ))}
        </div>
      </div>
      {Array.from({length: 6}).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: ((i * 290 - rolled * 1.6) % 1300 + 1300) % 1300 - 200,
            top: 1150 + i * 26,
            width: 180,
            height: 6,
            borderRadius: 3,
            backgroundColor: '#FFFFFF',
            opacity: 0.35 * (kmh / 290),
          }}
        />
      ))}
      <Interactive.Div
        name="Pesawat di landasan"
        style={{
          position: 'absolute',
          left: 220,
          top: 1180 - 90 * liftOff,
          transformOrigin: '43% 85%',
          rotate: `${-9 * liftOff}deg`,
          ...appear(frame, fps, 6.9, 40),
        }}
      >
        <Airliner width={640} gear />
      </Interactive.Div>
      <Interactive.Div
        name="Chip terangkat"
        style={{position: 'absolute', right: 80, top: 1505, scale: pop(frame, fps, 11.61)}}
      >
        <span style={{...chipStyle, backgroundColor: C.lift, color: C.bg}}>Terangkat! ↗</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX kecepatan" src={staticFile('sfx/whoosh.wav')} from={1.1 * fps} volume={0.35} />
        <Audio name="SFX baris 1" src={staticFile('sfx/switch.wav')} from={2.5 * fps} volume={0.4} />
        <Audio name="SFX 2x" src={staticFile('sfx/whip.wav')} from={3.29 * fps} volume={0.35} />
        <Audio name="SFX baris 2" src={staticFile('sfx/switch.wav')} from={4.33 * fps} volume={0.4} />
        <Audio name="SFX 4x" src={staticFile('sfx/whip.wav')} from={5.31 * fps} volume={0.4} />
        <Audio name="Ding 4x" src={staticFile('sfx/ding.wav')} from={5.62 * fps} volume={0.35} />
        <Audio name="SFX speedometer" src={staticFile('sfx/whoosh.wav')} from={6.73 * fps} volume={0.3} />
        <Audio name="Lepas landas" src={staticFile('sfx/lepas-landas.wav')} from={7.9 * fps} volume={0.5} />
        <Audio name="SFX terangkat" src={staticFile('sfx/pesawat-lewat.wav')} from={10.6 * fps} volume={0.35} />
        <Audio name="Ding terangkat" src={staticFile('sfx/ding.wav')} from={11.61 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pesawat/05-kecepatan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Kecepatan = Interactive.create({
  Component: KecepatanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
