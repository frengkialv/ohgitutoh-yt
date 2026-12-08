import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {LegendDot, MAP_FRAME, PapuaMap} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress} from '../theme';

// Narration (0.3s): "Ceritanya (→0.88) dimulai (→1.2) tahun (→1.53) seribu delapan ratus dua puluh delapan. (→3.96) Saat
// itu, (→4.92) Belanda (→5.24) mengklaim (→5.56) Pulau Papua (→6.12) bagian (→6.46) barat, (→6.98) sampai (→7.3) garis
// (→7.57) bujur (→7.85) seratus empat puluh satu (→8.92) derajat. (9.95)"
const BelandaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Awal ceritanya
        </Interactive.Div>
        <Interactive.Div name="Tahun" style={{...bigText(180, C.text), marginTop: 6, scale: pop(frame, fps, 1.53), transformOrigin: 'left center'}}>
          1828
        </Interactive.Div>
      </div>
      <Interactive.Div name="Peta" style={{...MAP_FRAME, top: 600, ...appear(frame, fps, 0.2, 40)}}>
        <PapuaMap
          width={MAP_FRAME.width}
          height={MAP_FRAME.height}
          view={{cx: 140.9, cy: -5.6, zoom: 0.92}}
          regions={{west: {color: C.belanda, amount: progress(frame, fps, 4.92, 5.8)}}}
          meridian={progress(frame, fps, 7.3, 8.3, (x) => x)}
          border={progress(frame, fps, 7.57, 8.5, (x) => x)}
          labels={[
            {text: 'BELANDA', at: [136.8, -3.5], color: C.text, size: 44, amount: progress(frame, fps, 4.92, 5.4)},
            {text: '141° BT', at: [141.0, -10.2], color: C.border, size: 40, amount: progress(frame, fps, 7.85, 8.3)},
          ]}
        />
      </Interactive.Div>
      <Interactive.Div name="Kartu Belanda" style={{...cardStyle, top: 1290, ...appear(frame, fps, 4.92)}}>
        <LegendDot color={C.belanda} size={72} />
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 58, color: C.belanda}}>Belanda</div>
          <div style={{...bodyStyle, fontSize: 44, color: C.text, ...appear(frame, fps, 5.24, 10)}}>mengklaim Papua bagian barat</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Sampai 141" style={{position: 'absolute', left: 0, right: 0, top: 1530, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 6.98, 20)}}>
        <span style={{...chipStyle, fontSize: 50, color: C.bg, backgroundColor: C.border}}>sampai garis 141° BT</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Tahun" src={staticFile('sfx/stempel.wav')} from={1.53 * fps} volume={0.45} />
        <Audio name="Klaim Belanda" src={staticFile('sfx/whoosh.wav')} from={4.92 * fps} volume={0.35} />
        <Audio name="Garis 141" src={staticFile('sfx/spidol.wav')} from={7.3 * fps} volume={0.5} />
        <Audio name="Ding" src={staticFile('sfx/ding.wav')} from={7.85 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/perbatasan-papua/03-belanda.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Belanda = Interactive.create({
  Component: BelandaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
