import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {IndoorUnit, OutdoorUnit, Pipe} from '../illustrations';
import {appear, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "AC punya unit dalam dan unit luar, (→2.6) yang terhubung pipa berisi
// refrigeran, (→4.8) atau biasa disebut freon."
const DuaUnitInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const reveal = progress(frame, fps, 2.6, 3.6);
  const flow = progress(frame, fps, 3.3, 3.8);
  const sideLabel = {...kickerStyle, position: 'absolute', top: 730, fontSize: 36, color: C.muted} as const;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Bagian AC
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Dua Unit, Satu Pipa
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Label freon"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 540,
          display: 'flex',
          justifyContent: 'center',
          scale: pop(frame, fps, 4.8),
        }}
      >
        <span style={{...chipStyle, fontSize: 48, backgroundColor: C.cold, color: C.bg}}>Isi pipa: refrigeran (freon)</span>
      </Interactive.Div>
      <Interactive.Div
        name="Ruangan"
        style={{position: 'absolute', left: 0, top: 700, width: 560, height: 1220, backgroundColor: '#152C40'}}
      />
      <Interactive.Div
        name="Luar rumah"
        style={{
          position: 'absolute',
          left: 600,
          right: 0,
          top: 700,
          height: 1220,
          background: 'linear-gradient(180deg, #1E4057 0%, #1B3A33 100%)',
        }}
      />
      <Interactive.Div
        name="Dinding"
        style={{position: 'absolute', left: 560, top: 700, width: 40, height: 1220, backgroundColor: '#5C6F80'}}
      />
      <div style={{...sideLabel, left: 80}}>Dalam</div>
      <div style={{...sideLabel, left: 640}}>Luar</div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        <Pipe d="M 840 1260 L 840 880 L 490 880" color={C.cold} speed={3} flow={flow} reveal={reveal} width={18} />
        <Pipe d="M 490 920 L 790 920 L 790 1260" color={C.hotLight} speed={3} flow={flow} reveal={reveal} width={18} />
      </svg>
      <Interactive.Div name="Unit dalam" style={{position: 'absolute', left: 60, top: 820, scale: pop(frame, fps, 0.4)}}>
        <IndoorUnit width={440} on={1} temp="24°" />
      </Interactive.Div>
      <Interactive.Div name="Label unit dalam" style={{position: 'absolute', left: 80, top: 1010, ...appear(frame, fps, 0.6)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.cold}`}}>Unit dalam</span>
      </Interactive.Div>
      <Interactive.Div name="Unit luar" style={{position: 'absolute', left: 650, top: 1250, scale: pop(frame, fps, 1.4)}}>
        <OutdoorUnit width={340} fanAngle={frame * 12} />
      </Interactive.Div>
      <Interactive.Div name="Label unit luar" style={{position: 'absolute', left: 660, top: 1540, ...appear(frame, fps, 1.6)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.hot}`}}>Unit luar</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX unit dalam" src={staticFile('sfx/switch.wav')} from={0.6 * fps} volume={0.45} />
        <Audio name="SFX unit luar" src={staticFile('sfx/switch.wav')} from={1.6 * fps} volume={0.45} />
        <Audio name="Aliran freon" src={staticFile('sfx/aliran-freon.wav')} from={2.6 * fps} volume={0.3} />
        <Audio name="SFX freon" src={staticFile('sfx/ding.wav')} from={4.8 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/cara-kerja-ac/02-dua-unit.mp3')} from={0.3 * fps} />
    </>
  );
};

export const DuaUnit = Interactive.create({
  Component: DuaUnitInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
