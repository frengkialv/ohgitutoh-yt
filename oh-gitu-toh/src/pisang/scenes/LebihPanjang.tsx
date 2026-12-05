import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {arcAt, BananaShape, ptsToPath, VArrow, type Pt} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, clamp, FONT_BODY, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Akibatnya, (→1.28) sisi (→1.58) bawah buah tumbuh (→2.31) lebih panjang (→2.87) daripada (→3.26) sisi
// (→3.55) atasnya. (→4.73) Kalau (→5.01) satu sisi (→5.51) lebih panjang, (→6.44) buahnya (→6.76) pasti (→7.06) melengkung,
// (→7.82) dan (→7.97) ujungnya pun (→8.53) menengadah (→8.96) ke atas. (10.2)"

// The two measured sides sit D px either side of the centre-line. The top side keeps its length while the bottom
// side grows by a fraction `e`, so the centre-line grows by e/2 and the fruit bends by θ = (bottom − top) / 2D.
const THICK = 150;
const D = THICK / 2 + 30;
const BASE = 700;
const SPAN = [0.12, 0.9] as const;
const BAR_SCALE = 0.585; // bar px per banana px of measured side
const CENTER_Y = 1060;

const LebihPanjangInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = interpolate(frame, [1.28 * fps, 3.6 * fps, 4.73 * fps, 7.06 * fps], [0, 0.25, 0.25, 0.45], {
    ...clamp,
    easing: (x) => x * x * (3 - 2 * x),
  });
  const length = BASE + (BASE / 2) * e;
  const bend = (((BASE / 2) * e) / D) * (180 / Math.PI);
  // At the end the fruit turns back to how it hangs on the bunch: stem level, tip pointing up.
  const lift = progress(frame, fps, 7.97, 8.9);
  const rotate = -(bend / 2) * lift;
  const mid = arcAt(length, bend, length / 2);
  const side = (sign: number, reveal: number): Pt[] => {
    const pts: Pt[] = [];
    const n = 40;
    const last = Math.round(n * reveal);
    for (let i = 0; i <= last; i++) {
      const p = arcAt(length, bend, length * (SPAN[0] + ((SPAN[1] - SPAN[0]) * i) / n));
      pts.push([p.x + sign * p.nx * D, p.y + sign * p.ny * D]);
    }
    return pts;
  };
  const measured = (SPAN[1] - SPAN[0]) * BASE;
  const topBar = measured * BAR_SCALE;
  const bottomBar = measured * (1 + e) * BAR_SCALE;
  const barsOut = 1 - progress(frame, fps, 7.6, 7.95);
  const labelsOut = 1 - progress(frame, fps, 7.6, 7.95);
  const bottomSide = side(1, progress(frame, fps, 1.58, 2.3, (x) => x));
  const topSide = side(-1, progress(frame, fps, 3.55, 4.2, (x) => x));
  // Screen position of the tip once the fruit has turned (for the "ke atas" arrow).
  const tipRel = arcAt(length, bend, length);
  const rad = ((rotate + bend / 2) * Math.PI) / 180;
  const tx = (tipRel.x - mid.x) * Math.cos(rad) - (tipRel.y - mid.y) * Math.sin(rad);
  const ty = (tipRel.x - mid.x) * Math.sin(rad) + (tipRel.y - mid.y) * Math.cos(rad);
  const barRow = (name: string, text: string, color: string, len: number, extra: number, at: number) => (
    <Interactive.Div name={name} style={{display: 'flex', alignItems: 'center', height: 76, ...appear(frame, fps, at, 15)}}>
      <div style={{width: 300, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 44, color}}>{text}</div>
      <div style={{height: 40, width: len, borderRadius: 20, backgroundColor: color, opacity: 0.9}} />
      {extra > 1 ? <div style={{height: 40, width: extra, marginLeft: -20, borderRadius: '0 20px 20px 0', backgroundColor: C.accent}} /> : null}
    </Interactive.Div>
  );
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Akibatnya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Beda Panjang
        </Interactive.Div>
      </div>
      <div style={{position: 'absolute', left: 80, top: 470, display: 'flex', flexDirection: 'column', gap: 10, opacity: barsOut}}>
        {barRow('Batang sisi bawah', 'Sisi bawah', C.grow, topBar + 20, bottomBar - topBar, 1.28)}
        {barRow('Batang sisi atas', 'Sisi atas', '#E8F0EA', topBar, 0, 3.26)}
      </div>
      <Interactive.Div name="Pisang" style={{position: 'absolute', left: 0, top: CENTER_Y - 450, ...appear(frame, fps, 0.4, 30)}}>
        <svg width={1080} height={900} viewBox="-540 -450 1080 900" style={{display: 'block', overflow: 'visible'}}>
          <g transform={`rotate(${rotate}) rotate(${bend / 2}) translate(${-mid.x} ${-mid.y})`}>
            <BananaShape length={length} thick={THICK} bend={bend} ripe={1} />
            <g opacity={labelsOut} fill="none" strokeLinecap="round" strokeLinejoin="round">
              {bottomSide.length > 1 ? <path d={ptsToPath(bottomSide)} stroke={C.grow} strokeWidth={12} /> : null}
              {topSide.length > 1 ? <path d={ptsToPath(topSide)} stroke="#E8F0EA" strokeWidth={12} /> : null}
            </g>
          </g>
        </svg>
      </Interactive.Div>
      <Interactive.Div
        name="Label sisi atas"
        style={{position: 'absolute', left: 0, right: 0, top: CENTER_Y - 200, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 3.55, 10), opacity: progress(frame, fps, 3.55, 4.0) * labelsOut}}
      >
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 44, color: '#E8F0EA'}}>sisi atas</div>
      </Interactive.Div>
      <Interactive.Div
        name="Label sisi bawah"
        style={{position: 'absolute', left: 0, right: 0, top: CENTER_Y + 130, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 1.58, 10), opacity: progress(frame, fps, 1.58, 2.0) * labelsOut}}
      >
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 44, color: C.grow}}>sisi bawah · lebih panjang</div>
      </Interactive.Div>
      <Interactive.Div
        name="Panah ke atas"
        style={{position: 'absolute', left: 540 + tx - 39, top: CENTER_Y + ty - 230, opacity: lift}}
      >
        <VArrow length={190} color={C.grow} grow={progress(frame, fps, 8.53, 9.0)} up />
      </Interactive.Div>
      <Interactive.Div
        name="Label ke atas"
        style={{position: 'absolute', left: 540 + tx - 330, top: CENTER_Y + ty - 210, scale: pop(frame, fps, 9.03)}}
      >
        <div style={bigText(64, C.grow)}>ke atas!</div>
      </Interactive.Div>
      <Interactive.Div name="Kartu melengkung" style={{...cardStyle, top: 1400, flexDirection: 'column', alignItems: 'flex-start', gap: 8, ...appear(frame, fps, 4.73)}}>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 52, color: C.text, whiteSpace: 'nowrap'}}>Satu sisi lebih panjang</div>
        <div style={{...bodyStyle, fontSize: 50, color: C.accent, fontWeight: 800, ...appear(frame, fps, 6.76, 10)}}>→ pasti melengkung!</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} volume={0.35} />
        <Audio name="SFX sisi bawah" src={staticFile('sfx/mouse-click.wav')} from={1.28 * fps} volume={0.4} />
        <Audio name="Tumbuh 1" src={staticFile('sfx/tumbuh.wav')} from={1.6 * fps} volume={0.35} />
        <Audio name="SFX sisi atas" src={staticFile('sfx/mouse-click.wav')} from={3.26 * fps} volume={0.4} />
        <Audio name="Tumbuh 2" src={staticFile('sfx/tumbuh.wav')} from={5.3 * fps} volume={0.4} />
        <Audio name="SFX melengkung" src={staticFile('sfx/switch.wav')} from={6.76 * fps} volume={0.4} />
        <Audio name="SFX menengadah" src={staticFile('sfx/whip.wav')} from={8.0 * fps} volume={0.35} />
        <Audio name="Ding ke atas" src={staticFile('sfx/ding.wav')} from={9.03 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pisang/05-lebih-panjang.mp3')} from={0.3 * fps} />
    </>
  );
};

export const LebihPanjang = Interactive.create({
  Component: LebihPanjangInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
