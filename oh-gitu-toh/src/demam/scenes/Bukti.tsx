import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Iguana, Snow, Sun, Tag} from '../illustrations';
import {appear, C, FONT_BODY, headerBox, kickerStyle, panelStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Buktinya? (0.34) Tahun (1.20) seribu sembilan ratus tujuh puluh lima, (3.14) peneliti (3.76) Metyu (4.24)
// Kluger (4.55) meneliti (4.91) iguana (5.39) gurun. (5.81) Iguana (6.48) berdarah (6.88) dingin, (7.34) jadi saat (8.24) sakit,
// (8.45) mereka demam (9.56) dengan mencari (10.12) tempat yang lebih panas. (11.31) Iguana (11.99) terinfeksi (12.40) yang
// ditaruh di suhu hangat, (13.80) lebih banyak yang selamat. (15.32) Yang (16.18) dipaksa tetap (16.73) dingin, (17.04) jauh
// lebih banyak yang mati. (18.87)"
const W = 960;
const H1 = 520;
const H2 = 470;

// illustrative outcome per group (5 lizards each): alive = true
const WARM = [true, true, true, true, false];
const COLD = [true, false, false, false, false];

const BuktiInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const walk = progress(frame, fps, 10.1, 11.4);
  const sick = progress(frame, fps, 8.4, 8.8);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Buktinya?
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.2, 40)}}>
          Iguana, <span style={{color: C.accent}}>1975</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Gurun" style={{...panelStyle(430, H1), ...appear(frame, fps, 0.4, 30)}}>
        <svg width={W} height={H1} viewBox={`0 0 ${W} ${H1}`}>
          <path d={`M 0 380 Q 240 340 480 370 T 960 360 L 960 ${H1} L 0 ${H1} Z`} fill={C.sand} />
          <path d={`M 0 430 Q 300 400 560 430 T 960 420 L 960 ${H1} L 0 ${H1} Z`} fill={C.sandDark} opacity={0.6} />
          <Sun x={800} y={120} r={56} t={t} opacity={progress(frame, fps, 9.9, 10.4)} />
          {/* the warm spot */}
          <ellipse cx={720} cy={420} rx={170} ry={36} fill={C.heat} opacity={0.35 * progress(frame, fps, 10.1, 10.6)} />
          <Iguana x={230 + 470 * walk} y={390} s={1.05} t={t} walk={walk > 0 && walk < 1 ? 1 : 0} />
          {/* a cold-blooded lizard can't heat itself */}
          <Snow x={230} y={250} s={0.8 * pop(frame, fps, 6.88) * (1 - progress(frame, fps, 9.9, 10.1))} rot={t * 30} />
          <Tag x={250} y={170} text="berdarah dingin" center size={32} color={C.cold} scale={pop(frame, fps, 6.88) * (1 - progress(frame, fps, 9.9, 10.1))} />
          <Tag x={250} y={80} text="sakit 🤒" center size={32} color={C.germ} scale={pop(frame, fps, 8.45) * sick * (1 - progress(frame, fps, 9.9, 10.1))} />
          <Tag x={430} y={80} text="cari tempat panas = demam!" center size={34} color={C.heat} dark scale={pop(frame, fps, 10.58)} />
          <Tag x={480} y={480} text="Matthew Kluger · iguana gurun" center size={28} color={C.accent} scale={pop(frame, fps, 4.55)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Hasil" style={{...panelStyle(980, H2), ...appear(frame, fps, 11.99, 30)}}>
        {[
          {x: 0, label: 'ditaruh hangat', color: C.heat, at: 13.8, group: WARM, res: 15.32, resText: 'lebih banyak selamat', resColor: C.ok},
          {x: 480, label: 'dipaksa dingin', color: C.cold, at: 16.73, group: COLD, res: 18.4, resText: 'lebih banyak mati', resColor: C.danger},
        ].map((g) => (
          <div key={g.label} style={{position: 'absolute', left: g.x, top: 0, width: 480, height: H2, opacity: progress(frame, fps, g.at - 0.6, g.at - 0.1)}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 28, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: g.color}}>
              {g.label === 'ditaruh hangat' ? '☀ ' : '❄ '}
              {g.label}
            </div>
            <svg width={480} height={H2} viewBox={`0 0 480 ${H2}`} style={{position: 'absolute', left: 0, top: 0}}>
              {g.group.map((alive, i) => {
                const col = i % 2;
                const row = Math.floor(i / 2);
                const x = i === 4 ? 240 : 130 + col * 220;
                const y = 150 + row * 105;
                const shown = progress(frame, fps, g.res + i * 0.08, g.res + 0.3 + i * 0.08);
                return (
                  <g key={i}>
                    <Iguana x={x} y={y} s={0.42} t={t} dead={alive ? 0 : shown} />
                    <text x={x + 90} y={y - 14} fontFamily="Poppins" fontWeight={800} fontSize={40} fill={alive ? C.ok : C.danger} opacity={shown}>
                      {alive ? '✓' : '✗'}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', scale: pop(frame, fps, g.res)}}>
              <span style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, color: C.night, backgroundColor: g.resColor, borderRadius: 999, padding: '8px 26px'}}>{g.resText}</span>
            </div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 478, top: 30, width: 4, height: H2 - 60, background: C.panelLight}} />
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1480, ...appear(frame, fps, 4.55, 10)}}>
        Kluger dkk., Science (1975) · jumlah pada gambar hanya ilustrasi
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.3 * fps} volume={0.35} />
        <Audio name="Dingin" src={staticFile('sfx/kedip.wav')} from={6.88 * fps} volume={0.3} />
        <Audio name="Matahari" src={staticFile('sfx/naik.wav')} from={9.9 * fps} volume={0.25} />
        <Audio name="Jalan" src={staticFile('sfx/langkah-lari.wav')} from={10.1 * fps} trimAfter={1.3 * fps} volume={0.2} />
        <Audio name="Hangat" src={staticFile('sfx/whoosh.wav')} from={13.3 * fps} volume={0.25} />
        <Audio name="Selamat" src={staticFile('sfx/ding.wav')} from={15.32 * fps} volume={0.35} />
        <Audio name="Dingin 2" src={staticFile('sfx/whoosh.wav')} from={16.2 * fps} volume={0.25} />
        <Audio name="Mati" src={staticFile('sfx/stempel.wav')} from={18.4 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/demam/06-bukti.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Bukti = Interactive.create({
  Component: BuktiInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
