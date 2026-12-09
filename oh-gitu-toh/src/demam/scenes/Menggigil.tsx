import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Patient, SkinSection, Snow, Tag, Thermostat} from '../illustrations';
import {appear, C, chipStyle, clamp, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Akibatnya, (0.32) suhu (1.29) tiga puluh tujuh (2.08) derajat kini (2.92) terasa terlalu (3.53) dingin (3.95)
// bagi otak. (4.49) Maka (5.12) tubuh mulai memanaskan (5.93) diri. (6.51) Otot (7.17) bergetar (7.40) cepat untuk menghasilkan
// (8.50) panas, (9.13) itulah (9.71) menggigil. (10.04) Pembuluh (10.86) darah di kulit menyempit, (11.75) supaya (12.48) panas
// tidak bocor, (13.43) makanya (14.13) tangan (14.53) dan kaki (15.00) terasa dingin. (15.67)"
const W = 960;
const H1 = 360;
const H2 = 600;

const MenggigilInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const now = interpolate(frame, [5.9 * fps, 9.6 * fps], [37, 38.4], {...clamp});
  const shiver = progress(frame, fps, 7.1, 7.4);
  const narrow = progress(frame, fps, 11.6, 12.4);
  const coldHands = progress(frame, fps, 14.5, 15.1);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Langkah 3
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 5.12, 40)}}>
          Mode <span style={{color: C.heat}}>pemanas</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Termostat" style={{...panelStyle(430, H1), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H1} viewBox={`0 0 ${W} ${H1}`}>
          <Thermostat x={300} y={180} set={39} now={now} />
          <Tag x={720} y={130} text="37° = terlalu dingin!" center size={34} color={C.cold} dark scale={pop(frame, fps, 3.95)} />
          <Tag x={720} y={230} text="ayo panaskan!" center size={34} color={C.heat} scale={pop(frame, fps, 5.93)} />
          <Snow x={560} y={60} s={0.8 * pop(frame, fps, 4.0)} rot={t * 30} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Menggigil" style={{...panelStyle(830, H2), ...appear(frame, fps, 6.5, 30)}}>
        <svg width={W} height={H2} viewBox={`0 0 ${W} ${H2}`}>
          <g transform={`translate(${-230 * progress(frame, fps, 10.6, 11.2)} 0)`}>
            <Patient x={480} y={330} s={0.95} t={t} shiver={shiver} chill={0.5} eyes="squint" />
            {/* heat made by the shivering muscles */}
            {shiver > 0
              ? [0, 1, 2, 3].map((i) => {
                  const p = (t * 0.8 + i * 0.25) % 1;
                  return (
                    <path key={i} d={`M ${300 + i * 120} ${470 - p * 120} q 12 -16 0 -32 q -12 -16 0 -32`} stroke={C.heat} strokeWidth={8} fill="none" strokeLinecap="round" opacity={(1 - p) * progress(frame, fps, 8.5, 9.1) * (1 - narrow * 0.5)} />
                  );
                })
              : null}
            <Tag x={480} y={60} text="otot bergetar → panas" center size={34} color={C.heat} scale={pop(frame, fps, 7.4)} />
          </g>
          <g opacity={progress(frame, fps, 10.86, 11.3)}>
            <SkinSection x={520} y={200} w={400} h={300} open={1 - 0.8 * narrow} t={t} />
            <Tag x={720} y={140} text="pembuluh menyempit" center size={30} color={C.rbc} dark scale={pop(frame, fps, 11.75)} />
            <Tag x={720} y={550} text="panas tidak bocor" center size={30} color={C.heat} scale={pop(frame, fps, 12.84)} />
          </g>
          {/* cold hands and feet */}
          <g opacity={coldHands}>
            {[
              [130, 140],
              [370, 140],
            ].map(([x, y]) => (
              <Snow key={x} x={x} y={y} s={0.9} rot={t * 40} />
            ))}
          </g>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Itulah menggigil" style={{position: 'absolute', left: 80, right: 80, top: 1480, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 9.71, 30, 0.5), opacity: appear(frame, fps, 9.71).opacity * (1 - progress(frame, fps, 13.9, 14.1))}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.heat}`}}>itulah menggigil 🥶</span>
      </Interactive.Div>
      <Interactive.Div name="Tangan kaki dingin" style={{position: 'absolute', left: 80, right: 80, top: 1480, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 14.13, 30, 0.5)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.cold}`}}>makanya tangan &amp; kaki dingin</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.35} />
        <Audio name="Dingin" src={staticFile('sfx/angin.wav')} from={3.9 * fps} trimAfter={1.4 * fps} volume={(f) => 0.3 * Math.min(1, (1.4 * fps - f) / (0.3 * fps))} />
        <Audio name="Panaskan" src={staticFile('sfx/bip.wav')} from={5.9 * fps} volume={0.3} />
        <Audio name="Menggigil" src={staticFile('sfx/brrr.wav')} from={7.17 * fps} volume={0.4} />
        <Audio name="Menyempit" src={staticFile('sfx/turun.wav')} from={11.6 * fps} volume={0.3} />
        <Audio name="Dingin 2" src={staticFile('sfx/kedip.wav')} from={14.53 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/demam/04-menggigil.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Menggigil = Interactive.create({
  Component: MenggigilInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
