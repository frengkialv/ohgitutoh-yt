import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CRUST_AT, Eye, INGREDIENTS, lowerAt, Speck} from '../illustrations';
import {appear, bigText, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Saat (→0.6) mata (→0.84) terpejam, (→1.75) sisa (→2.07) air mata (→2.55) pelan-pelan (→2.91) mengalir
// (→3.23) ke (→3.36) pojok (→3.6) dalam (→3.87) mata, (→4.71) menuju (→4.95) lubang (→5.2) kecil (→5.5) saluran (→5.82) air
// mata. (→6.76) Kotorannya (→7.52) ikut (→7.65) terbawa, (→8.45) lalu (→8.77) terkumpul (→9.18) di situ. (9.6)"
const START = [0.85, 0.7, 0.55, 0.42, 0.62, 0.48, 0.78, 0.35];

const PojokInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const flow = progress(frame, fps, 2.91, 3.6);
  // Dashes along the lid line, moving towards the inner corner (to the left).
  const lid = Array.from({length: 40}, (_, i) => lowerAt(0, 0.04 + (i / 39) * 0.94));
  const lidPath = lid.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y - 3).toFixed(1)}`).join(' ');
  const ride = progress(frame, fps, 6.76, 8.6, (x) => 1 - (1 - x) ** 2);
  const gather = progress(frame, fps, 8.45, 9.3);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, backgroundColor: C.night}} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Saat mata terpejam
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 90, ...appear(frame, fps, 0.3, 40)}}>
          Ngumpul di <span style={{color: C.accent}}>pojok</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Mata" style={{position: 'absolute', left: 60, top: 470, ...appear(frame, fps, 0.2, 30)}}>
        <Eye
          width={960}
          open={0}
          punctum={progress(frame, fps, 4.71, 5.1) * (0.75 + 0.25 * Math.sin((t - 4.71) * 6))}
          crust={0.9 * gather}
          crustWet={1}
          overlay={
            <>
              <path
                d={lidPath}
                fill="none"
                stroke={C.tear}
                strokeWidth={12}
                strokeLinecap="round"
                strokeDasharray="26 20"
                strokeDashoffset={-((t * 90) % 46)}
                opacity={0.9 * flow}
              />
              {START.map((u, i) => {
                const kind = INGREDIENTS[i % 4];
                const along = interpolate(ride, [0, 1], [u, 0.1 + (i % 3) * 0.02]);
                const [x, y] = lowerAt(0, along);
                const end: [number, number] = [CRUST_AT[0] + (i % 3) * 8 - 6, CRUST_AT[1] + ((i % 2) * 2 - 1) * 6];
                return (
                  <Speck
                    key={u}
                    at={[interpolate(gather, [0, 1], [x, end[0]]), interpolate(gather, [0, 1], [y - 6, end[1]])]}
                    color={kind.color}
                    r={10 * (1 - 0.5 * gather)}
                    opacity={progress(frame, fps, 6.76 + i * 0.05, 7.0 + i * 0.05) * (1 - progress(frame, fps, 9.0, 9.3))}
                  />
                );
              })}
            </>
          }
        />
      </Interactive.Div>
      <Interactive.Div name="Air mata mengalir" style={{position: 'absolute', left: 0, right: 0, top: 1120, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 2.91, 20)}}>
        <span style={{...chipStyle, fontSize: 50, color: C.bg, backgroundColor: C.tear}}>air mata mengalir ←</span>
      </Interactive.Div>
      <Interactive.Div name="Lubang saluran" style={{position: 'absolute', left: 80, right: 80, top: 1250, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 4.95)}}>
        <div style={{...bigText(64, C.text), textAlign: 'center'}}>
          menuju <span style={{color: C.tear}}>lubang saluran</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Ikut terbawa" style={{position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 7.52, 20)}}>
        <div style={bigText(64, C.muted)}>kotorannya ikut terbawa</div>
      </Interactive.Div>
      <Interactive.Div name="Terkumpul" style={{position: 'absolute', left: 0, right: 0, top: 1480, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.77)}}>
        <div style={{...bigText(120, C.accent), rotate: '-3deg'}}>TERKUMPUL!</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Jangkrik" src={staticFile('sfx/jangkrik.wav')} volume={0.2} />
        <Audio name="Mengalir" src={staticFile('sfx/tetes.wav')} from={2.91 * fps} volume={0.45} />
        <Audio name="Mengalir 2" src={staticFile('sfx/tetes.wav')} from={3.5 * fps} volume={0.35} />
        <Audio name="Lubang" src={staticFile('sfx/mouse-click.wav')} from={4.95 * fps} volume={0.4} />
        <Audio name="Terbawa" src={staticFile('sfx/whoosh.wav')} from={7.52 * fps} volume={0.3} />
        <Audio name="Terkumpul" src={staticFile('sfx/blub.wav')} from={8.77 * fps} volume={0.45} />
        <Audio name="Ding" src={staticFile('sfx/ding.wav')} from={8.9 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/belek/05-pojok.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Pojok = Interactive.create({
  Component: PojokInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
