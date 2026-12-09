import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brain, Cyto, HYPO, Pge, Tag, Thermostat} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, FONT_BODY, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Di otak, (0.44) ada hipotalamus, (1.46) pengatur (2.63) suhu tubuh. (3.32) Cara (4.01) kerjanya mirip (4.78)
// termostat (5.07) AC. (5.61) Sinyal (6.17) tadi memicu (6.74) otak menghasilkan (7.44) zat (8.14) bernama prostaglandin (8.78)
// E dua. (9.74) Zat (10.34) inilah yang menaikkan (10.97) setelan (11.48) termostat (11.88) itu, misalnya (12.94) dari tiga
// puluh tujuh, (14.23) menjadi (14.99) tiga puluh sembilan (15.81) derajat. (16.20)"
const W = 960;
const H = 640;
const BX = 330;
const BY = 300;
const BS = 1.1;
const hx = BX + HYPO[0] * BS;
const hy = BY + HYPO[1] * BS;

const TermostatInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const hypo = progress(frame, fps, 1.4, 1.8);
  const set = interpolate(frame, [14.99 * fps, 15.9 * fps], [37, 39], {...clamp});
  const cytoIn = progress(frame, fps, 6.17, 7.0);
  const pgeOut = progress(frame, fps, 8.1, 9.2);
  const pgeToDial = progress(frame, fps, 10.34, 11.5);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Langkah 2 · di otak
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 4.78, 40)}}>
          Termostat <span style={{color: C.accent}}>tubuh</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Otak" style={{...panelStyle(430, H), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Brain x={BX} y={BY} s={BS} t={t} hypo={hypo} />
          <line x1={hx} y1={hy + 20} x2={hx - 60} y2={560} stroke={C.accent} strokeWidth={4} opacity={pop(frame, fps, 1.46)} />
          <Tag x={hx - 60} y={575} text="hipotalamus" center size={34} color={C.accent} dark scale={pop(frame, fps, 1.46)} />
          {/* the cytokine signal arrives */}
          {[0, 1, 2].map((i) => {
            const p = Math.max(0, cytoIn - i * 0.15) / (1 - i * 0.15);
            return <Cyto key={i} x={hx + (1 - p) * (-180 + i * 40)} y={hy + (1 - p) * (260 - i * 30)} s={0.7} rot={t * 90} opacity={p > 0 && p < 1 ? 1 : 0} />;
          })}
          {/* PGE2 molecules appear at the hypothalamus, then fly to the thermostat */}
          {[0, 1, 2, 3].map((i) => {
            const a = -0.9 + i * 0.6;
            const r = 70 + 40 * pgeOut;
            const x0 = hx + Math.cos(a) * r;
            const y0 = hy + Math.sin(a) * r * 0.7;
            const tx = 760 + (i - 1.5) * 50;
            const ty = 330;
            const p = Math.max(0, pgeToDial - i * 0.08);
            return <Pge key={i} x={x0 + (tx - x0) * p} y={y0 + (ty - y0) * p} s={0.55 * pop(frame, fps, 8.1 + i * 0.12)} rot={t * 40 + i * 50} opacity={1 - progress(frame, fps, 11.3 + i * 0.08, 11.6 + i * 0.08)} />;
          })}
          <Tag x={hx + 40} y={60} text="prostaglandin E2" center size={34} color={C.pge} dark scale={pop(frame, fps, 8.78)} />
          {/* thermostat */}
          <g transform={`translate(760 330) scale(${pop(frame, fps, 4.9)}) translate(-760 -330)`}>
            <Thermostat x={760} y={330} set={set} s={0.85} glow={progress(frame, fps, 10.97, 11.3) * (1 - progress(frame, fps, 16.4, 16.8))} />
          </g>
          <Tag x={760} y={180} text="❄ AC" center size={30} color={C.cold} scale={pop(frame, fps, 5.61) * (1 - progress(frame, fps, 10.3, 10.5))} />
          <Tag x={760} y={180} text="setelan naik ▲" center size={30} color={C.accent} scale={pop(frame, fps, 11.48)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Pengatur suhu" style={{position: 'absolute', left: 80, right: 80, top: 1110, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 2.63, 30, 0.5)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.accent}`}}>hipotalamus = pengatur suhu</span>
      </Interactive.Div>
      <Interactive.Div name="37 ke 39" style={{...panelStyle(1220, 300), ...appear(frame, fps, 12.94, 30)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, color: C.muted}}>
          Setelan suhu tubuh:
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 100, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40}}>
          <span style={{...bigText(130, C.ok), scale: pop(frame, fps, 14.23)}}>37°</span>
          <span style={{...bigText(90, C.muted), opacity: progress(frame, fps, 14.99, 15.3)}}>→</span>
          <span style={{...bigText(130, C.hot), scale: pop(frame, fps, 15.81)}}>39°</span>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.35} />
        <Audio name="Hipotalamus" src={staticFile('sfx/kedip.wav')} from={1.46 * fps} volume={0.3} />
        <Audio name="Termostat" src={staticFile('sfx/bip.wav')} from={4.9 * fps} volume={0.35} />
        <Audio name="Sinyal" src={staticFile('sfx/sinyal.wav')} from={6.17 * fps} volume={0.3} />
        <Audio name="PGE2" src={staticFile('sfx/gelembung.wav')} from={8.1 * fps} volume={0.3} />
        <Audio name="Setel" src={staticFile('sfx/bip.wav')} from={11.4 * fps} volume={0.35} />
        <Audio name="Naik" src={staticFile('sfx/naik.wav')} from={14.99 * fps} volume={0.3} />
        <Audio name="39" src={staticFile('sfx/ding.wav')} from={15.81 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/demam/03-termostat.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Termostat = Interactive.create({
  Component: TermostatInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
