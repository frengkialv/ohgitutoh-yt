import {Audio} from '@remotion/media';
import {interpolate, interpolateColors, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {AirStream, IndoorUnit, Particles, Thermometer} from '../illustrations';
import {appear, bodyStyle, C, chipStyle, clamp, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Di unit dalam, freon menguap di evaporator (→3.0) dan menyerap panas dari
// udara ruangan. (→5.0) Kipas lalu meniupkan udara yang sudah sejuk."
const EvaporatorInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cool = progress(frame, fps, 5.2, 7.6);
  const thermoColor = interpolateColors(cool, [0, 1], [C.hot, C.cold]);
  const warmAir = interpolate(frame, [2.8 * fps, 3.4 * fps, 5.0 * fps, 5.6 * fps], [0, 1, 1, 0], clamp);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Langkah 1 · Evaporator
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Menyerap Panas
        </Interactive.Div>
        <Interactive.Div name="Keterangan" style={{...bodyStyle, marginTop: 24, ...appear(frame, fps, 1.2)}}>
          Freon cair menguap jadi gas
        </Interactive.Div>
      </div>
      <Interactive.Div name="Udara panas ruangan" style={{position: 'absolute', left: 80, top: 980, opacity: warmAir}}>
        <Particles width={720} height={680} count={26} color={C.hot} seed="evap" speed={5} />
      </Interactive.Div>
      <Interactive.Div
        name="Hembusan sejuk"
        style={{position: 'absolute', left: 150, top: 930, opacity: progress(frame, fps, 5, 5.8)}}
      >
        <AirStream width={640} height={560} color={C.coldLight} count={6} speed={5} />
      </Interactive.Div>
      <Interactive.Div
        name="Unit AC (evaporator)"
        style={{position: 'absolute', left: 110, top: 620, scale: pop(frame, fps, 0.2)}}
      >
        <IndoorUnit width={860} on={1} temp="24°" coil={progress(frame, fps, 0.8, 1.6)} />
      </Interactive.Div>
      <Interactive.Div name="Termometer" style={{position: 'absolute', left: 860, top: 1160, ...appear(frame, fps, 2.8)}}>
        <Thermometer height={400} level={0.85 - 0.5 * cool} color={thermoColor} />
      </Interactive.Div>
      <Interactive.Div
        name="Suhu"
        style={{
          position: 'absolute',
          left: 800,
          width: 220,
          top: 1590,
          textAlign: 'center',
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 64,
          color: thermoColor,
          ...appear(frame, fps, 2.8),
        }}
      >
        {Math.round(32 - 8 * cool)}°C
      </Interactive.Div>
      <Interactive.Div name="Label udara panas" style={{position: 'absolute', left: 80, top: 1680, opacity: warmAir}}>
        <span style={{...chipStyle, backgroundColor: C.hot, color: C.bg}}>Panas ruangan diserap</span>
      </Interactive.Div>
      <Interactive.Div name="Label udara sejuk" style={{position: 'absolute', left: 80, top: 1680, ...appear(frame, fps, 5.4)}}>
        <span style={{...chipStyle, backgroundColor: C.cold, color: C.bg}}>Udara sejuk keluar</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Freon menguap" src={staticFile('sfx/aliran-freon.wav')} from={0.3 * fps} volume={0.22} />
        <Audio name="SFX keterangan" src={staticFile('sfx/switch.wav')} from={1.2 * fps} volume={0.4} />
        <Audio name="SFX panas diserap" src={staticFile('sfx/whoosh.wav')} from={3 * fps} volume={0.25} />
        <Audio name="Hembusan kipas" src={staticFile('sfx/kipas-indoor.wav')} from={5 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/cara-kerja-ac/03-evaporator.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Evaporator = Interactive.create({
  Component: EvaporatorInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
