import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CiliaBed, HeadSide, ROUTE_AT, Tag} from '../illustrations';
import {appear, C, chipStyle, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Lalu, (0.30) ke mana lendir itu biasanya pergi? (1.99) Di dalam (3.16) hidung (3.36) ada rambut-rambut (3.96)
// super halus (4.72) bernama silia. (5.41) Rambut ini (6.12) terus mengayun, (7.11) menyapu (7.72) lendir ke belakang
// tenggorokan. (8.83) Lalu, (9.59) tanpa sadar, (10.70) kita menelannya! (11.53) Di lambung, (13.09) asam (13.69) yang kuat
// menghancurkan (14.29) kuman (14.85) yang terperangkap. (15.28)"
const W = 960;
const H = 1000;
const BLOBS = 5;
const SWALLOW = 10.9;

const TertelanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Blobs slide from the nose to the back of the throat, wait there, then go down in one gulp.
  const blobs = Array.from({length: BLOBS}, (_, i) => {
    const a = Math.min(ROUTE_AT.throat - i * 0.025, Math.max(0, (t - 7.6 - i * 0.3) * 0.22));
    const b = progress(frame, fps, SWALLOW + i * 0.12, SWALLOW + 1.4 + i * 0.12);
    return t < 7.6 + i * 0.3 ? -1 : a + (1 - a) * b;
  }).filter((p) => p >= 0 && (t < 14.3 || p < 0.99));
  const coat = Math.max(progress(frame, fps, 7.6, 8.9) * ROUTE_AT.throat, progress(frame, fps, SWALLOW, SWALLOW + 1.4));
  const glow = t >= 13.0 ? 'stomach' : t >= 8.5 && t < SWALLOW ? 'throat' : t >= 2.6 && t < 7.4 ? 'nose' : null;
  const inset = appear(frame, fps, 3.75, 20, 0.5);
  const insetGone = 1 - progress(frame, fps, 9.4, 9.8);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.2)}}>
          Setiap hari
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Ke mana <span style={{color: C.accent}}>biasanya?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Kepala" style={{...panelStyle(430, H), ...appear(frame, fps, 0.4, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <HeadSide
            t={t}
            blobs={blobs}
            coat={coat}
            acid={progress(frame, fps, 13.6, 14.2)}
            germsGone={progress(frame, fps, 14.3, 15.3)}
            glow={glow}
          />
          <Tag x={725} y={262} text="hidung" size={32} color={C.tissue} scale={pop(frame, fps, 3.36)} />
          <Tag x={140} y={430} text="tenggorokan" center size={32} color={C.tissue} scale={pop(frame, fps, 8.83)} />
          <Tag x={800} y={880} text="lambung" center size={34} color={C.acid} scale={pop(frame, fps, 13.09)} />
          <Tag x={800} y={960} text="asam kuat!" center size={30} color={C.acid} scale={pop(frame, fps, 13.69)} />
          {/* zoom into the cilia */}
          <g opacity={Number(inset.opacity) * insetGone}>
            <line x1={600} y1={290} x2={700} y2={430} stroke={C.accent} strokeWidth={5} strokeDasharray="12 10" />
            <g transform="translate(690 430)">
              <CiliaBed w={250} h={260} t={t} speed={t > 7.1 ? 80 : 25} mucus={0.6} freq={2.4} />
              <rect width={250} height={260} rx={28} fill="none" stroke={C.accent} strokeWidth={6} />
            </g>
            <Tag x={815} y={730} text="silia" center size={34} color={C.cilia} scale={pop(frame, fps, 5.41)} />
            <g opacity={progress(frame, fps, 7.7, 8.0)}>
              <path d="M 720 790 H 900" stroke={C.mucus} strokeWidth={10} strokeLinecap="round" />
              <path d="M 880 772 L 905 790 L 880 808" fill="none" stroke={C.mucus} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Ditelan" style={{position: 'absolute', left: 80, top: 1462, ...appear(frame, fps, 10.25, 30, 0.5)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.snot}`}}>ditelan tanpa sadar!</span>
      </Interactive.Div>
      <Interactive.Div name="Asam" style={{position: 'absolute', left: 80, top: 1562, ...appear(frame, fps, 14.29, 30, 0.5)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.acid}`}}>asam lambung hancurkan kumannya</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Zoom" src={staticFile('sfx/whoosh.wav')} from={3.7 * fps} volume={0.3} />
        <Audio name="Silia" src={staticFile('sfx/gemerisik.wav')} from={5.4 * fps} volume={0.25} />
        <Audio name="Sapu" src={staticFile('sfx/whip.wav')} from={7.7 * fps} volume={0.25} />
        <Audio name="Telan" src={staticFile('sfx/telan.wav')} from={11.4 * fps} volume={0.7} />
        <Audio name="Asam" src={staticFile('sfx/desis-soda.wav')} from={13.6 * fps} trimAfter={1.8 * fps} volume={(f) => 0.3 * Math.min(1, (1.8 * fps - f) / (0.6 * fps))} />
        <Audio name="Hancur" src={staticFile('sfx/blub.wav')} from={14.3 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/ingus-hilang/03-tertelan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Tertelan = Interactive.create({
  Component: TertelanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
