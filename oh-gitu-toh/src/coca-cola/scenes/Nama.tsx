import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CocaLeaf, KolaNut, Paper} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, FONT_HEAD, headerBox, kickerStyle, pop, titleStyle} from '../theme';

// Narration (0.3s): "Namanya diberikan oleh Frank Robinson, (→2.4) akuntan Pemberton, (→3.5) dari dua bahan utamanya:
// (→4.95) daun koka, (→5.85) dan biji kola."
const label = {fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 50, color: C.text, textAlign: 'center', marginTop: 12} as const;

const NamaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Fakta Unik
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Asal Nama
        </Interactive.Div>
      </div>
      <Interactive.Div name="Kartu Robinson" style={{...cardStyle, top: 500, ...appear(frame, fps, 1.37)}}>
        <Paper size={130} title="BUKU" />
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 60, color: C.text}}>Frank Robinson</div>
          <div style={{...bodyStyle, fontSize: 42, ...appear(frame, fps, 2.35, 10)}}>Akuntan Pemberton</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Daun koka" style={{position: 'absolute', left: 150, top: 790, scale: pop(frame, fps, 4.95)}}>
        <div style={{display: 'flex', justifyContent: 'center', rotate: '-10deg'}}>
          <CocaLeaf size={300} />
        </div>
        <div style={{...label, color: C.leaf}}>Daun koka</div>
      </Interactive.Div>
      <Interactive.Div name="Biji kola" style={{position: 'absolute', left: 590, top: 840, scale: pop(frame, fps, 6.04)}}>
        <div style={{display: 'flex', justifyContent: 'center', height: 250, alignItems: 'center'}}>
          <KolaNut size={220} />
        </div>
        <div style={{...label, color: C.caramel}}>Biji kola</div>
      </Interactive.Div>
      <Interactive.Div
        name="Nama jadi"
        style={{position: 'absolute', left: 80, right: 80, top: 1300, display: 'flex', justifyContent: 'center'}}
      >
        <span style={{...bigText(150, C.leaf), scale: pop(frame, fps, 5.25)}}>Coca</span>
        <span style={{...bigText(150, C.text), opacity: pop(frame, fps, 6.34)}}>-</span>
        <span style={{...bigText(150, C.caramel), scale: pop(frame, fps, 6.34)}}>Cola</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX Robinson" src={staticFile('sfx/page-turn.wav')} from={1.37 * fps} volume={0.45} />
        <Audio name="SFX akuntan" src={staticFile('sfx/mouse-click.wav')} from={2.35 * fps} volume={0.45} />
        <Audio name="SFX daun" src={staticFile('sfx/whip.wav')} from={4.95 * fps} volume={0.35} />
        <Audio name="SFX Coca" src={staticFile('sfx/switch.wav')} from={5.25 * fps} volume={0.4} />
        <Audio name="SFX kola" src={staticFile('sfx/whip.wav')} from={6.04 * fps} volume={0.35} />
        <Audio name="SFX nama jadi" src={staticFile('sfx/ding.wav')} from={6.34 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/coca-cola/06-nama.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Nama = Interactive.create({
  Component: NamaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
