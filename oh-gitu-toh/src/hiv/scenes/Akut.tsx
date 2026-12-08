import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Person, Tag, Thermo} from '../illustrations';
import {appear, C, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Dua (0.38) sampai empat minggu setelah tertular, (1.26) banyak (1.88) orang merasa seperti kena flu: (2.82) demam, (3.29)
// sakit tenggorokan, (3.87) ruam (4.75) di kulit, kelenjar bengkak, (5.45) dan badan pegal. (6.53) Saat (7.50) itu, jumlah (8.23) virus di
// darah sangat tinggi. (9.08) Tapi (10.03) gejalanya hilang (10.57) sendiri, jadi sering dikira (11.71) flu biasa."
const W = 960;
const H = 800;

const SYMPTOMS = [
  {at: 3.29, text: 'demam'},
  {at: 3.87, text: 'sakit tenggorokan'},
  {at: 4.75, text: 'ruam di kulit'},
  {at: 5.45, text: 'kelenjar bengkak'},
  {at: 6.53, text: 'badan pegal'},
] as const;

// Viral load curve (chart 840×200): a steep peak in the first weeks, then down to a lower "set point".
const CW = 840;
const CH = 190;
const curve = (u: number) => {
  // u 0..1 along the time axis
  const peak = Math.exp(-Math.pow((u - 0.3) / 0.11, 2));
  const rise = u < 0.3 ? 1 : 0;
  const base = 0.32 * Math.min(1, Math.max(0, (u - 0.22) / 0.2));
  return rise ? peak : Math.max(base, peak);
};

const AkutInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const sick = progress(frame, fps, 3.29, 3.9) * (1 - progress(frame, fps, 10.57, 11.3));
  const rash = progress(frame, fps, 4.75, 5.2) * (1 - progress(frame, fps, 10.57, 11.3));
  const mood = sick > 0.3 ? 'sick' : 'ok';
  const draw = 0.42 * progress(frame, fps, 8.23, 9.2) + 0.58 * progress(frame, fps, 10.3, 11.4);
  const pts = Array.from({length: 61}, (_, k) => k / 60).filter((u) => u <= draw + 0.0001);
  const path = pts.map((u, k) => `${k ? 'L' : 'M'} ${(u * CW).toFixed(1)} ${(CH - curve(u) * (CH - 20)).toFixed(1)}`).join(' ');
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Fase 1 · awal (akut)
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 2.82, 40)}}>
          Seperti kena <span style={{color: C.fever}}>flu</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Gejala" style={{...panelStyle(470, H), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Tag x={40} y={60} text="2–4 minggu setelah tertular" color={C.accent} size={34} scale={pop(frame, fps, 0.38)} />
          <Person x={260} y={450} s={1.12} mood={mood} flush={sick} rash={rash} t={t} />
          <g opacity={sick}>
            <Thermo x={470} y={330} level={0.3 + 0.6 * progress(frame, fps, 3.29, 4.2)} s={0.9} />
          </g>
          {SYMPTOMS.map((s, i) => (
            <g key={s.text} opacity={1 - 0.6 * progress(frame, fps, 10.57, 11.1)}>
              <Tag x={570} y={180 + i * 104} text={s.text} color={C.fever} size={34} scale={pop(frame, fps, s.at)} />
            </g>
          ))}
          <Tag x={260} y={755} text="“cuma flu biasa?”" center color={C.muted} size={36} scale={pop(frame, fps, 11.71)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Grafik virus" style={{...panelStyle(1300, 280), ...appear(frame, fps, 7.5, 30)}}>
        <svg width={960} height={280} viewBox="0 0 960 280">
          <text x={60} y={50} fill={C.muted} fontFamily="Nunito" fontWeight={800} fontSize={32}>
            jumlah virus di darah
          </text>
          <g transform="translate(60 66)">
            <line x1={0} y1={CH} x2={CW} y2={CH} stroke={C.muted} strokeWidth={4} opacity={0.5} />
            <path d={path} stroke={C.hiv} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Tag x={CW * 0.3 + 40} y={20} text="sangat tinggi!" color={C.hiv} size={32} scale={pop(frame, fps, 9.08)} />
          </g>
        </svg>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Halaman" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.4} />
        {SYMPTOMS.map((s, i) => (
          <Audio key={s.text} name={`Gejala ${i + 1}`} src={staticFile('sfx/kedip.wav')} from={s.at * fps} volume={0.32} />
        ))}
        <Audio name="Virus naik" src={staticFile('sfx/naik.wav')} from={8.2 * fps} volume={0.35} />
        <Audio name="Gejala hilang" src={staticFile('sfx/whoosh.wav')} from={10.55 * fps} volume={0.35} />
        <Audio name="Flu biasa" src={staticFile('sfx/kedip.wav')} from={11.65 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/hiv/04-akut.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Akut = Interactive.create({
  Component: AkutInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
