import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Medal, MedicineBottle, Pharmacist} from '../illustrations';
import {appear, bodyStyle, C, cardStyle, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, titleStyle} from '../theme';

// Narration (0.3s): "Penciptanya adalah John Pemberton, (→2.4) seorang apoteker di Atlanta, Amerika Serikat.
// (→5.4) Ia veteran perang yang terluka, (→7.0) lalu kecanduan morfin, (→8.3) obat pereda nyeri."
const cardTitle = {fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: C.text} as const;

const ApotekerInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const chip = (at: number) => ({...appear(frame, fps, at, 0), translate: undefined, scale: pop(frame, fps, at)});
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Sang Penemu
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 100, ...appear(frame, fps, 1.33, 40)}}>
          John Pemberton
        </Interactive.Div>
      </div>
      <Interactive.Div name="Apoteker" style={{position: 'absolute', left: 50, top: 540, ...appear(frame, fps, 0.3, 60)}}>
        <Pharmacist height={640} grind={Math.max(0, frame / fps - 0.6) * 1.1} />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 470,
          top: 640,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 26,
        }}
      >
        <Interactive.Div name="Chip apoteker" style={chip(2.69)}>
          <span style={{...chipStyle, backgroundColor: C.red}}>Apoteker</span>
        </Interactive.Div>
        <Interactive.Div name="Chip Atlanta" style={chip(3.28)}>
          <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.redLight}`}}>Atlanta</span>
        </Interactive.Div>
        <Interactive.Div name="Chip Amerika" style={chip(4.04)}>
          <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.redLight}`}}>Amerika Serikat</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Kartu veteran" style={{...cardStyle, top: 1250, ...appear(frame, fps, 5.43)}}>
        <Medal size={120} />
        <div>
          <div style={cardTitle}>Veteran perang</div>
          <div style={{...bodyStyle, fontSize: 42, marginTop: 6, ...appear(frame, fps, 6.26, 10)}}>Terluka saat bertempur</div>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Kartu morfin"
        style={{
          ...cardStyle,
          top: 1480,
          backgroundColor: 'rgba(255,82,82,0.14)',
          border: `4px solid ${C.danger}`,
          ...appear(frame, fps, 7.29),
        }}
      >
        <div style={{width: 120, display: 'flex', justifyContent: 'center'}}>
          <MedicineBottle width={86} line1="M" />
        </div>
        <div>
          <div style={{...cardTitle, color: C.danger}}>Kecanduan morfin</div>
          <div style={{...bodyStyle, fontSize: 42, marginTop: 6, ...appear(frame, fps, 8.3, 10)}}>Obat pereda nyeri</div>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Ulekan" src={staticFile('sfx/ulekan.wav')} from={0.6 * fps} volume={0.35} />
        <Audio name="SFX nama" src={staticFile('sfx/page-turn.wav')} from={1.33 * fps} volume={0.4} />
        <Audio name="SFX apoteker" src={staticFile('sfx/switch.wav')} from={2.69 * fps} volume={0.4} />
        <Audio name="SFX Atlanta" src={staticFile('sfx/mouse-click.wav')} from={3.28 * fps} volume={0.45} />
        <Audio name="SFX Amerika" src={staticFile('sfx/mouse-click.wav')} from={4.04 * fps} volume={0.45} />
        <Audio name="SFX veteran" src={staticFile('sfx/whoosh.wav')} from={5.43 * fps} volume={0.3} />
        <Audio name="SFX morfin" src={staticFile('sfx/stempel.wav')} from={7.29 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/coca-cola/02-apoteker.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Apoteker = Interactive.create({
  Component: ApotekerInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
