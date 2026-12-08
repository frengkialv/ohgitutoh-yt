import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {MAP_FRAME, PapuaMap} from '../illustrations';
import {appear, bigText, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Tapi, (→1.14) ada (→1.32) satu (→1.57) bagian (→1.94) yang (→2.03) berbelok! (→3.04) Di (→3.18) selatan,
// (→3.89) Sungai (→4.23) Fly (→4.46) memotong (→4.83) garis (→5.15) bujur (→5.46) itu. (→6.43) Jadi (→6.72) di (→6.8) situ,
// (→7.43) perbatasannya (→8.05) ikut (→8.34) berkelok (→8.7) mengikuti (→9.03) sungai, (→9.76) lalu (→10.01) kembali
// (→10.31) lurus (→10.68) sampai (→11.02) ke (→11.11) laut. (12.1)"
const FULL = {cx: 140.9, cy: -5.6, zoom: 0.92};
const CLOSE = {cx: 141.05, cy: -6.65, zoom: 4.2};

const SungaiFlyInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Zoom in on the Fly River bulge, then back out to show the line runs on to the sea.
  const z = progress(frame, fps, 3.04, 4.2) * (1 - progress(frame, fps, 9.76, 10.9));
  // Interpolate the zoom geometrically so the move feels even at every scale.
  const zoom = FULL.zoom * (CLOSE.zoom / FULL.zoom) ** z;
  const k = (zoom - FULL.zoom) / (CLOSE.zoom - FULL.zoom);
  const view = {cx: interpolate(k, [0, 1], [FULL.cx, CLOSE.cx]), cy: interpolate(k, [0, 1], [FULL.cy, CLOSE.cy]), zoom};
  const bulge = progress(frame, fps, 7.43, 7.9) * (0.6 + 0.4 * Math.sin((t - 7.43) * 7)) * (1 - progress(frame, fps, 9.6, 10.0));
  const closeLabels = progress(frame, fps, 3.6, 4.2) * (1 - progress(frame, fps, 9.6, 9.9));
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Tapi…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 86, ...appear(frame, fps, 1.14, 40)}}>
          Ada yang <span style={{color: C.border, display: 'inline-block', scale: pop(frame, fps, 2.03)}}>berbelok!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Peta" style={{...MAP_FRAME, top: 560, ...appear(frame, fps, 0.2, 40)}}>
        <PapuaMap
          width={MAP_FRAME.width}
          height={MAP_FRAME.height}
          view={view}
          regions={{west: {color: C.indonesia, amount: 0.75}, east: {color: C.png, amount: 0.75}}}
          meridian={progress(frame, fps, 4.46, 5.3, (x) => x)}
          river={progress(frame, fps, 3.89, 5.2, (x) => x)}
          border={1}
          bulgeGlow={bulge}
          borderGlow={progress(frame, fps, 10.31, 10.7) * (1 - progress(frame, fps, 11.6, 12.0))}
          labels={[
            {text: 'Sungai Fly', at: [142.35, -7.45], color: C.river, size: 40, amount: progress(frame, fps, 4.23, 4.7) * closeLabels},
            {text: '141° BT', at: [141.0, -5.35], color: C.border, size: 36, amount: progress(frame, fps, 4.83, 5.3) * closeLabels},
            {text: 'INDONESIA', at: [139.7, -6.25], color: C.text, size: 34, amount: closeLabels},
            {text: 'PAPUA NUGINI', at: [142.55, -6.2], color: C.text, size: 34, amount: closeLabels},
            {text: 'laut', at: [141.0, -9.75], color: C.river, size: 38, amount: progress(frame, fps, 11.11, 11.5)},
          ]}
        />
      </Interactive.Div>
      <Interactive.Div name="Di selatan" style={{position: 'absolute', left: 0, right: 0, top: 1260, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 3.04, 20), opacity: progress(frame, fps, 3.04, 3.4) * (1 - progress(frame, fps, 7.1, 7.4))}}>
        <span style={{...chipStyle, fontSize: 50, backgroundColor: C.panel, border: `4px solid ${C.river}`}}>Sungai Fly memotong garis 141°</span>
      </Interactive.Div>
      <Interactive.Div name="Ikut berkelok" style={{position: 'absolute', left: 0, right: 0, top: 1260, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.05), opacity: 1 - progress(frame, fps, 9.6, 9.9)}}>
        <div style={{...bigText(88, C.border), rotate: '-2deg'}}>ikut berkelok!</div>
      </Interactive.Div>
      <Interactive.Div name="Lurus lagi" style={{position: 'absolute', left: 0, right: 0, top: 1260, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.31)}}>
        <div style={bigText(88, C.text)}>
          lalu <span style={{color: C.border}}>lurus lagi</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Sampai laut" style={{position: 'absolute', left: 0, right: 0, top: 1400, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 10.68, 20)}}>
        <span style={{...chipStyle, fontSize: 50, color: C.bg, backgroundColor: C.river}}>sampai ke laut</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX tapi" src={staticFile('sfx/whip.wav')} from={0.3 * fps} volume={0.35} />
        <Audio name="Berbelok" src={staticFile('sfx/ding.wav')} from={2.03 * fps} volume={0.3} />
        <Audio name="Zoom masuk" src={staticFile('sfx/whoosh.wav')} from={3.04 * fps} volume={0.4} />
        <Audio name="Sungai" src={staticFile('sfx/sungai.wav')} from={3.89 * fps} volume={0.45} />
        <Audio name="Garis bujur" src={staticFile('sfx/spidol.wav')} from={4.46 * fps} volume={0.4} />
        <Audio name="Berkelok" src={staticFile('sfx/blub.wav')} from={8.05 * fps} volume={0.45} />
        <Audio name="Zoom keluar" src={staticFile('sfx/whoosh.wav')} from={9.76 * fps} volume={0.4} />
        <Audio name="Lurus lagi" src={staticFile('sfx/mouse-click.wav')} from={10.31 * fps} volume={0.4} />
        <Audio name="Laut" src={staticFile('sfx/ombak.wav')} from={10.9 * fps} volume={0.25} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/perbatasan-papua/06-sungai-fly.mp3')} from={0.3 * fps} />
    </>
  );
};

export const SungaiFly = Interactive.create({
  Component: SungaiFlyInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
