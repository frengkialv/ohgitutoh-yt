import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cross, Patient, Pge, SkinSection, Tablet, Tag, Thermostat} from '../illustrations';
import {appear, C, chipStyle, clamp, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Saat (0.32) kuman sudah terkendali, (1.11) setelan (2.01) termostat kembali (2.85) ke tiga puluh tujuh
// (3.74) derajat. (4.05) Sekarang (4.85) tubuh malah kepanasan. (5.88) Pembuluh (6.81) darah di kulit melebar, (7.78) dan
// keringat (8.67) keluar untuk membuang (9.81) panas. (10.25) Itulah (10.96) tanda demam mulai (11.91) turun. (12.21) Obat (12.92)
// penurun panas seperti parasetamol (14.19) bekerja dengan menghambat (15.57) prostaglandin, (16.06) sehingga (17.21) setelan
// termostat ikut (18.45) turun. (18.67)"
const W = 960;
const H1 = 340;
const H2 = 520;

const TurunInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const set = interpolate(frame, [2.85 * fps, 3.9 * fps], [39, 37], {...clamp});
  const now = interpolate(frame, [9.0 * fps, 12.0 * fps], [39, 37.4], {...clamp});
  const widen = progress(frame, fps, 7.2, 8.0);
  const sweat = progress(frame, fps, 8.6, 9.0);
  const pill = progress(frame, fps, 12.6, 13.0);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Saat membaik
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 10.96, 40)}}>
          Demam <span style={{color: C.ok}}>turun</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Termostat" style={{...panelStyle(430, H1), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H1} viewBox={`0 0 ${W} ${H1}`}>
          <Thermostat x={300} y={170} set={set} now={now} glow={progress(frame, fps, 2.0, 2.3) * (1 - progress(frame, fps, 4.2, 4.6))} />
          <Tag x={720} y={110} text="kuman terkendali ✓" center size={32} color={C.ok} scale={pop(frame, fps, 1.11)} />
          <Tag x={720} y={220} text="39° = kepanasan!" center size={34} color={C.hot} dark scale={pop(frame, fps, 5.88) * (1 - progress(frame, fps, 11.8, 12.0))} />
          <Tag x={720} y={220} text="setelan ikut turun ▼" center size={34} color={C.accent} dark scale={pop(frame, fps, 18.45)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Berkeringat" style={{...panelStyle(800, H2), ...appear(frame, fps, 4.85, 30)}}>
        <svg width={W} height={H2} viewBox={`0 0 ${W} ${H2}`}>
          <Patient x={250} y={300} s={0.8} t={t} flush={1 - 0.6 * progress(frame, fps, 10.5, 12)} sweat={sweat} eyes={t > 10.9 ? 'closed' : 'open'} mood={t > 10.9 ? 'smile' : 'wow'} />
          <g opacity={progress(frame, fps, 6.6, 7.0)}>
            <SkinSection x={520} y={190} w={400} h={280} open={1 + widen} t={t} sweat={sweat} />
            <Tag x={720} y={70} text="pembuluh melebar" center size={30} color={C.rbc} dark scale={pop(frame, fps, 7.78)} />
          </g>
          <Tag x={250} y={60} text="keringat keluar 💦" center size={32} color={C.sweat} scale={pop(frame, fps, 8.67)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Tanda turun" style={{position: 'absolute', left: 80, right: 80, top: 1370, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 10.96, 30, 0.5), opacity: appear(frame, fps, 10.96).opacity * (1 - progress(frame, fps, 12.5, 12.7))}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.ok}`}}>✓ tanda demam mulai turun</span>
      </Interactive.Div>
      <Interactive.Div name="Obat" style={{...panelStyle(1350, 220), opacity: pill}}>
        <svg width={W} height={220} viewBox={`0 0 ${W} 220`}>
          <Tablet x={140} y={100} s={0.9 * pop(frame, fps, 12.92)} rot={-15} />
          <text x={140} y={195} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={28} fill={C.text} opacity={progress(frame, fps, 14.19, 14.5)}>
            parasetamol
          </text>
          <path d="M 250 100 L 360 100" stroke={C.muted} strokeWidth={8} strokeLinecap="round" opacity={progress(frame, fps, 14.85, 15.2)} />
          <path d="M 345 85 L 362 100 L 345 115" stroke={C.muted} strokeWidth={8} fill="none" strokeLinecap="round" opacity={progress(frame, fps, 14.85, 15.2)} />
          <Pge x={470} y={100} s={1.1} rot={0} opacity={progress(frame, fps, 14.9, 15.3) * (1 - 0.5 * progress(frame, fps, 15.6, 16))} />
          <Cross x={490} y={100} s={1.1 * pop(frame, fps, 15.57)} />
          <text x={480} y={195} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={28} fill={C.pge} opacity={progress(frame, fps, 16.06, 16.4)}>
            prostaglandin
          </text>
          <path d="M 610 100 L 700 100" stroke={C.muted} strokeWidth={8} strokeLinecap="round" opacity={progress(frame, fps, 17.21, 17.5)} />
          <path d="M 685 85 L 702 100 L 685 115" stroke={C.muted} strokeWidth={8} fill="none" strokeLinecap="round" opacity={progress(frame, fps, 17.21, 17.5)} />
          <g transform={`translate(830 100) scale(${pop(frame, fps, 17.59)})`}>
            <text x={0} y={30} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={80} fill={C.accent}>
              ▼
            </text>
            <text x={0} y={95} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={28} fill={C.accent}>
              setelan turun
            </text>
          </g>
        </svg>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.35} />
        <Audio name="Terkendali" src={staticFile('sfx/kedip.wav')} from={1.11 * fps} volume={0.3} />
        <Audio name="Setel" src={staticFile('sfx/bip.wav')} from={2.85 * fps} volume={0.35} />
        <Audio name="Turun" src={staticFile('sfx/turun.wav')} from={2.9 * fps} volume={0.25} />
        <Audio name="Kepanasan" src={staticFile('sfx/kedip.wav')} from={5.88 * fps} volume={0.3} />
        <Audio name="Melebar" src={staticFile('sfx/naik.wav')} from={7.2 * fps} volume={0.25} />
        <Audio name="Keringat" src={staticFile('sfx/tetes.wav')} from={8.67 * fps} volume={0.35} />
        <Audio name="Tanda" src={staticFile('sfx/ding.wav')} from={10.96 * fps} volume={0.3} />
        <Audio name="Obat" src={staticFile('sfx/telan.wav')} from={12.92 * fps} volume={0.3} />
        <Audio name="Hambat" src={staticFile('sfx/stempel.wav')} from={15.57 * fps} volume={0.3} />
        <Audio name="Setelan turun" src={staticFile('sfx/bip.wav')} from={17.59 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/demam/07-turun.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Turun = Interactive.create({
  Component: TurunInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
