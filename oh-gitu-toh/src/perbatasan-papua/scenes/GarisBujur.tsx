import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {MAP_FRAME, PapuaMap, VArrow} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress} from '../theme';

// Narration (0.3s): "Perbatasan (→0.87) ini (→1.12) mengikuti (→1.5) garis (→1.81) bujur (→2.1) seratus empat puluh satu
// (→3.24) derajat (→3.64) Bujur Timur. (→4.98) Garis (→5.29) khayal (→5.58) di peta (→5.92) yang (→6.02) membentang
// (→6.34) lurus (→6.65) dari (→6.79) utara (→7.08) ke (→7.16) selatan, (→7.88) sepanjang (→8.3) sekitar (→8.6) delapan
// ratus dua puluh (→9.67) kilometer. (10.9)"
const GarisBujurInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pulse = 0.5 + 0.5 * Math.sin((t - 4.98) * 6);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Garis bujur
        </Interactive.Div>
        <Interactive.Div name="Angka bujur" style={{...bigText(150, C.border), marginTop: 10, scale: pop(frame, fps, 2.1), transformOrigin: 'left center'}}>
          141° BT
        </Interactive.Div>
        <Interactive.Div name="Bujur timur" style={{...bodyStyle, fontSize: 46, ...appear(frame, fps, 3.64)}}>
          (Bujur Timur)
        </Interactive.Div>
      </div>
      <Interactive.Div name="Peta" style={{...MAP_FRAME, top: 600, ...appear(frame, fps, 0.2, 40)}}>
        <PapuaMap
          width={MAP_FRAME.width}
          height={MAP_FRAME.height}
          view={{cx: 140.9, cy: -5.6, zoom: 0.92}}
          grid={progress(frame, fps, 1.5, 2.2)}
          meridian={progress(frame, fps, 2.1, 3.3, (x) => x)}
          border={1}
          borderGlow={progress(frame, fps, 4.98, 5.4) * (0.5 + 0.5 * pulse) * (1 - progress(frame, fps, 7.0, 7.4)) + progress(frame, fps, 7.88, 8.3)}
          labels={[{text: '141°', at: [141.0, 0.75], color: C.border, size: 40, amount: progress(frame, fps, 2.1, 2.5)}]}
        />
      </Interactive.Div>
      <Interactive.Div name="Garis khayal" style={{position: 'absolute', left: 0, right: 0, top: 1280, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 4.98, 20)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px dashed ${C.border}`}}>garis khayal di peta</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1400, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 70}}>
        <Interactive.Div name="Utara" style={{display: 'flex', alignItems: 'center', gap: 18, ...appear(frame, fps, 6.79, 15)}}>
          <VArrow length={96} color={C.border} grow={progress(frame, fps, 6.79, 7.1)} up thickness={18} />
          <span style={bigText(56, C.text)}>utara</span>
        </Interactive.Div>
        <Interactive.Div name="Selatan" style={{display: 'flex', alignItems: 'center', gap: 18, ...appear(frame, fps, 7.16, 15)}}>
          <VArrow length={96} color={C.border} grow={progress(frame, fps, 7.16, 7.5)} thickness={18} />
          <span style={bigText(56, C.text)}>selatan</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Panjang" style={{...cardStyle, top: 1560, justifyContent: 'center', ...appear(frame, fps, 7.88)}}>
        <div style={{...bodyStyle, fontSize: 46, color: C.text}}>panjangnya</div>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 84, color: C.border, whiteSpace: 'nowrap', scale: pop(frame, fps, 8.6)}}>± 820 km</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Grid bujur" src={staticFile('sfx/whoosh.wav')} from={1.5 * fps} volume={0.3} />
        <Audio name="141" src={staticFile('sfx/stempel.wav')} from={2.1 * fps} volume={0.4} />
        <Audio name="Garis khayal" src={staticFile('sfx/blub.wav')} from={4.98 * fps} volume={0.4} />
        <Audio name="Utara" src={staticFile('sfx/mouse-click.wav')} from={6.79 * fps} volume={0.4} />
        <Audio name="Selatan" src={staticFile('sfx/mouse-click.wav')} from={7.16 * fps} volume={0.4} />
        <Audio name="Panjang" src={staticFile('sfx/ding.wav')} from={8.6 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/perbatasan-papua/02-garis-bujur.mp3')} from={0.3 * fps} />
    </>
  );
};

export const GarisBujur = Interactive.create({
  Component: GarisBujurInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
