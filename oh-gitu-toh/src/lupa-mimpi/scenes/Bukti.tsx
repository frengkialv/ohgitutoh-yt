import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {DreamCloud, Person, Sleeper, Tag} from '../illustrations';
import {appear, bigText, C, chipStyle, FONT_BODY, headerBox, kickerStyle, panelStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Buktinya? (0.33) Tahun (1.23) seribu sembilan ratus lima puluh tujuh, (3.17) peneliti (3.90) Dement (4.41) dan
// Kleitman (4.91) membangunkan (5.41) orang (6.10) yang sedang tidur. (6.79) Kalau (7.50) dibangunkan (7.79) saat (8.44) fase R E M,
// (8.91) sekitar (9.54) delapan (9.93) dari (10.33) sepuluh (10.55) kali, (10.95) mereka (11.60) bisa menceritakan (12.08) mimpinya.
// (12.74) Jadi (13.43) mimpinya (13.73) ada, (14.15) hanya (14.74) saja tidak (15.23) tersimpan. (15.50)"
const W = 960;
const H = 540;

const BuktiInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const awake = progress(frame, fps, 9.5, 9.6);
  const rem = progress(frame, fps, 7.8, 8.2) * (1 - awake);
  const bell = pop(frame, fps, 5.41) * (1 - progress(frame, fps, 7.3, 7.5));
  const shake = Math.sin(t * 40) * 10 * (t > 5.4 && t < 6.6 ? 1 : 0);
  // the EEG trace: calm slow waves, then fast REM-like jitter once the REM label lights up
  const remOn = progress(frame, fps, 8.6, 9.0);
  const wave = Array.from({length: 61}, (_, i) => {
    const x = i * 4.5;
    const slow = Math.sin(i * 0.35 + t * 4) * 34;
    const fast = Math.sin(i * 1.7 + t * 25) * 18 + Math.sin(i * 2.9 + t * 17) * 10;
    return `${i ? 'L' : 'M'} ${x} ${slow * (1 - remOn) + fast * remOn}`;
  }).join(' ');
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Buktinya?
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.23, 40)}}>
          Lab tidur, <span style={{color: C.accent}}>1957</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Lab" style={{...panelStyle(430, H), ...appear(frame, fps, 0.4, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Sleeper x={290} y={330} s={0.78} awake={awake} rem={rem} t={t} mood={t > 12.0 ? 'happy' : t > 9.5 ? 'smile' : 'sleep'} />
          {/* electrode wire to the monitor */}
          <path d="M 300 230 C 380 120 470 260 560 200" fill="none" stroke={C.muted} strokeWidth={5} opacity={0.6} />
          {/* EEG monitor */}
          <g transform="translate(560 70)">
            <rect x={0} y={0} width={340} height={250} rx={20} fill="#2A3263" />
            <rect x={20} y={20} width={300} height={170} rx={10} fill={C.night} />
            <path d={wave} transform="translate(30 105)" fill="none" stroke={remOn > 0.5 ? C.rem : C.dream} strokeWidth={5} strokeLinejoin="round" />
            <rect x={20} y={200} width={130} height={36} rx={18} fill={remOn > 0.5 ? C.rem : '#3A4378'} />
            <text x={85} y={227} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={26} fill={remOn > 0.5 ? C.night : C.muted}>
              REM
            </text>
          </g>
          {/* the researchers' bell */}
          <g transform={`translate(110 110) rotate(${shake}) scale(${bell})`}>
            <path d="M -40 30 C -40 -30 -25 -50 0 -50 C 25 -50 40 -30 40 30 L 50 40 L -50 40 Z" fill={C.accent} />
            <circle cx={0} cy={50} r={10} fill={C.hippoDark} />
            <rect x={-6} y={-70} width={12} height={22} rx={6} fill={C.hippoDark} />
          </g>
          <Tag x={250} y={60} text="Bangun!" center size={32} color={C.accent} scale={bell} />
          <Tag x={730} y={380} text="Dement & Kleitman" center size={32} color={C.dream} scale={pop(frame, fps, 4.41)} />
          {/* "I dreamt…!" */}
          <g transform={`translate(600 470) scale(${pop(frame, fps, 12.08)})`}>
            <path d="M -170 -40 L 170 -40 Q 190 -40 190 -20 L 190 20 Q 190 40 170 40 L -120 40 L -160 70 L -150 40 L -170 40 Q -190 40 -190 20 L -190 -20 Q -190 -40 -170 -40 Z" fill={C.paper} />
            <text x={0} y={14} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={38} fill={C.night}>
              “Aku mimpi…!”
            </text>
          </g>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="8 dari 10" style={{...panelStyle(1000, 320), ...appear(frame, fps, 7.79, 30)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, color: C.muted}}>
          Dibangunkan saat <span style={{color: C.rem}}>REM</span>:
        </div>
        <svg width={W} height={320} viewBox={`0 0 ${W} 320`} style={{position: 'absolute', left: 0, top: 0}}>
          {Array.from({length: 10}, (_, i) => {
            const x = 480 + (i - 4.5) * 88;
            const lit = i < 8 ? progress(frame, fps, 9.93 + i * 0.1, 10.1 + i * 0.1) : 0;
            return (
              <g key={i}>
                <Person x={x} y={170} s={0.85} color={lit > 0.5 ? C.dream : '#4A527F'} />
                {i < 8 ? (
                  <DreamCloud x={x} y={92} w={60} h={34} scale={lit} />
                ) : (
                  <text x={x} y={104} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={40} fill={C.muted} opacity={progress(frame, fps, 10.95, 11.2)}>
                    …
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', scale: pop(frame, fps, 9.93)}}>
          <span style={bigText(58, C.accent)}>± 8 dari 10 kali</span>
          <span style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, color: C.text}}> ingat mimpinya</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Ada" style={{position: 'absolute', left: 80, right: 80, top: 1350, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 14.15, 30, 0.5)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.ok}`}}>✓ mimpinya ada</span>
      </Interactive.Div>
      <Interactive.Div name="Tidak tersimpan" style={{position: 'absolute', left: 80, right: 80, top: 1450, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 15.23, 30, 0.5)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.danger}`}}>✗ tapi tidak tersimpan</span>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1560, ...appear(frame, fps, 4.41, 10)}}>
        Dement &amp; Kleitman (1957): 152 dari 191 kali dibangunkan saat REM
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.3 * fps} volume={0.35} />
        <Audio name="Lonceng" src={staticFile('sfx/alarm.wav')} from={5.41 * fps} trimAfter={1.1 * fps} volume={(f) => 0.22 * Math.min(1, (1.1 * fps - f) / (0.3 * fps))} />
        <Audio name="REM" src={staticFile('sfx/kedip.wav')} from={8.6 * fps} volume={0.3} />
        {Array.from({length: 8}, (_, i) => (
          <Audio key={i} name={`Ingat ${i + 1}`} src={staticFile('sfx/kedip.wav')} from={Math.round((9.93 + i * 0.1) * fps)} volume={0.18} />
        ))}
        <Audio name="Cerita" src={staticFile('sfx/mimpi.wav')} from={12.0 * fps} volume={0.3} />
        <Audio name="Ada" src={staticFile('sfx/ding.wav')} from={14.15 * fps} volume={0.3} />
        <Audio name="Tidak" src={staticFile('sfx/stempel.wav')} from={15.23 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lupa-mimpi/03-bukti.mp3')} from={0.3 * fps} />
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
