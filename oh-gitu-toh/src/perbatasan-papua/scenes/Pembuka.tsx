import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {MAP_FRAME, PapuaMap} from '../illustrations';
import {appear, bigText, bodyStyle, C, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Coba (→0.63) lihat (→0.91) peta (→1.14) Pulau (→1.46) Papua. (→2.61) Perbatasan (→3.16) Indonesia
// (→3.62) dan (→3.76) Papua (→4.04) Nugini (→4.37) kok (→4.57) lurus (→4.79) banget, (→5.35) kayak (→5.65) ditarik
// (→5.97) pakai (→6.2) penggaris? (→7.35) Ternyata, (→8.26) memang (→8.57) begitu (→8.86) ceritanya! (10.1)"
const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const fadeLurus = 1 - progress(frame, fps, 7.0, 7.3);
  const ruler = progress(frame, fps, 5.35, 5.7) * (1 - progress(frame, fps, 7.6, 8.0));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 45%, rgba(255,225,77,0.14), rgba(0,0,0,0) 60%)'}} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Fakta Peta
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Pulau Papua
        </Interactive.Div>
        <Interactive.Div name="Sub judul" style={{...bodyStyle, fontSize: 48, marginTop: 6, ...appear(frame, fps, 2.61)}}>
          Indonesia & Papua Nugini
        </Interactive.Div>
      </div>
      <Interactive.Div name="Peta" style={{...MAP_FRAME, top: 560, scale: 0.85 + 0.15 * pop(frame, fps, 0.91), opacity: progress(frame, fps, 0.91, 1.3)}}>
        <PapuaMap
          width={MAP_FRAME.width}
          height={MAP_FRAME.height}
          view={{cx: 140.9, cy: -5.6, zoom: 0.92 + 0.02 * Math.sin(t * 0.8)}}
          border={progress(frame, fps, 2.61, 3.7, (x) => x)}
          borderGlow={progress(frame, fps, 4.57, 5.0)}
          regions={{
            west: {color: C.indonesia, amount: 0.9 * progress(frame, fps, 3.16, 3.6)},
            east: {color: C.png, amount: 0.9 * progress(frame, fps, 3.76, 4.2)},
          }}
          ruler={{amount: ruler, slide: -1.6 * (1 - progress(frame, fps, 5.4, 6.5))}}
          labels={[
            {text: 'INDONESIA', at: [137.0, -3.3], color: C.text, size: 40, amount: progress(frame, fps, 3.16, 3.6)},
            {text: 'PAPUA NUGINI', at: [144.6, -6.4], color: C.text, size: 40, amount: progress(frame, fps, 3.76, 4.2)},
          ]}
        />
      </Interactive.Div>
      <Interactive.Div
        name="Label lurus"
        style={{position: 'absolute', left: 0, right: 0, top: 1270, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 4.57), opacity: fadeLurus}}
      >
        <div style={{...bigText(120, C.border), rotate: '-3deg'}}>LURUS!</div>
      </Interactive.Div>
      <Interactive.Div
        name="Kayak penggaris"
        style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1430, textAlign: 'center', fontSize: 56, ...appear(frame, fps, 5.35, 20), opacity: progress(frame, fps, 5.35, 5.8) * fadeLurus}}
      >
        kayak pakai <span style={{color: C.ruler}}>penggaris</span> 📏
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1260, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Interactive.Div name="Ternyata" style={{...bodyStyle, fontSize: 56, ...appear(frame, fps, 7.35, 20)}}>
          Ternyata…
        </Interactive.Div>
        <Interactive.Div name="Memang ditarik" style={{...bigText(96, C.text), scale: pop(frame, fps, 8.26)}}>
          MEMANG DITARIK
        </Interactive.Div>
        <Interactive.Div name="Lurus" style={{...bigText(120, C.border), scale: pop(frame, fps, 8.86), rotate: '-3deg'}}>
          LURUS!
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/whoosh.wav')} volume={0.35} />
        <Audio name="Peta muncul" src={staticFile('sfx/page-turn.wav')} from={0.91 * fps} volume={0.45} />
        <Audio name="Garis batas" src={staticFile('sfx/spidol.wav')} from={2.61 * fps} volume={0.5} />
        <Audio name="Indonesia" src={staticFile('sfx/blub.wav')} from={3.16 * fps} volume={0.4} />
        <Audio name="Papua Nugini" src={staticFile('sfx/blub.wav')} from={3.76 * fps} volume={0.4} />
        <Audio name="Stempel lurus" src={staticFile('sfx/stempel.wav')} from={4.57 * fps} volume={0.45} />
        <Audio name="Penggaris" src={staticFile('sfx/penggaris.wav')} from={5.35 * fps} volume={0.5} />
        <Audio name="SFX ternyata" src={staticFile('sfx/whip.wav')} from={8.26 * fps} volume={0.4} />
        <Audio name="Ding lurus" src={staticFile('sfx/ding.wav')} from={8.86 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/perbatasan-papua/01-pembuka.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Pembuka = Interactive.create({
  Component: PembukaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
