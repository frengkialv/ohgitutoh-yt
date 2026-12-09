import {Audio} from '@remotion/media';
import type {CSSProperties} from 'react';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {DreamCloud, MemoryCard, Moon, Notebook, Phone, Sleeper, Tag} from '../illustrations';
import {appear, C, FONT_BODY, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Lalu, (0.33) kenapa (1.03) ada orang yang sering (1.92) ingat (2.21) mimpi? (2.45) Penelitian (3.13) di Prancis
// (3.78) tahun dua ribu empat belas (5.14) menemukan, (5.41) mereka (6.42) lebih (6.81) sering (7.14) terbangun (7.46) sebentar (7.98)
// di malam (8.50) hari. Saat (9.45) terbangun (9.71) itulah, (10.24) mimpi (11.08) sempat (11.35) disimpan. (11.67) Jadi (12.46) kalau
// mau ingat mimpi, (13.49) begitu (14.21) bangun, (14.60) jangan (15.35) langsung pegang (16.11) ponsel. (16.42) Diam (17.18)
// sebentar, ingat-ingat, (18.38) lalu (19.28) catat. (19.49)"
const W = 960;
const H = 500;
const BAR_X0 = 250;
const BAR_X1 = 900;
const SPIKES = [0.2, 0.43, 0.66, 0.88];

const tipBox = (left: number): CSSProperties => ({
  position: 'absolute',
  left,
  top: 1050,
  width: 300,
  height: 430,
  borderRadius: 28,
  backgroundColor: C.panel,
  overflow: 'hidden',
});
const tipText: CSSProperties = {
  position: 'absolute',
  left: 16,
  right: 16,
  top: 290,
  textAlign: 'center',
  fontFamily: FONT_BODY,
  fontWeight: 800,
  fontSize: 34,
  lineHeight: 1.2,
  color: C.text,
};

const IngatInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.33)}}>
          Lalu, kenapa ada yang…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 80, ...appear(frame, fps, 1.92, 40)}}>
          Sering <span style={{color: C.accent}}>ingat mimpi?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Dua malam" style={{...panelStyle(430, H), ...appear(frame, fps, 3.0, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Tag x={36} y={50} text="Prancis, 2014" size={30} color={C.accent} scale={pop(frame, fps, 3.78)} />
          {[
            {y: 210, label: 'Jarang ingat', color: C.muted, spikes: false},
            {y: 410, label: 'Sering ingat', color: C.accent, spikes: true},
          ].map((row) => (
            <g key={row.label}>
              <text x={40} y={row.y + 12} fontFamily="Nunito" fontWeight={800} fontSize={32} fill={row.color}>
                {row.label}
              </text>
              <rect x={BAR_X0} y={row.y - 14} width={BAR_X1 - BAR_X0} height={28} rx={14} fill={C.blanketDark} />
              <Moon x={BAR_X0 + 10} y={row.y} r={22} />
              {row.spikes
                ? SPIKES.map((f, i) => {
                    const x = BAR_X0 + 40 + (BAR_X1 - BAR_X0 - 60) * f;
                    const up = pop(frame, fps, 7.46 + i * 0.15);
                    const saved = pop(frame, fps, 9.71 + i * 0.35);
                    return (
                      <g key={f}>
                        <rect x={x - 10} y={row.y - 14 - 70 * up} width={20} height={70 * up + 14} rx={10} fill={C.accent} />
                        <MemoryCard x={x} y={row.y - 140} s={0.6 * saved} rot={-6 + i * 4} color={C.dream} />
                      </g>
                    );
                  })
                : null}
            </g>
          ))}
          <Tag x={575} y={468} text="terbangun sebentar" center size={28} color={C.accent} scale={pop(frame, fps, 7.98) * (1 - progress(frame, fps, 9.5, 9.7))} />
          <Tag x={575} y={468} text="saat itulah mimpi tersimpan" center size={28} color={C.dream} scale={pop(frame, fps, 11.35)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Tips judul" style={{position: 'absolute', left: 80, right: 80, top: 975, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: C.accent, ...appear(frame, fps, 12.46, 20, 0.5)}}>
        Mau lebih ingat mimpi? Begitu bangun:
      </Interactive.Div>
      <Interactive.Div name="Tip 1 ponsel" style={{...tipBox(60), ...appear(frame, fps, 15.35, 30, 0.5)}}>
        <svg width={300} height={290} viewBox="0 0 300 290">
          <Phone x={150} y={150} s={0.95} t={t} cross={progress(frame, fps, 16.11, 16.4)} />
        </svg>
        <div style={tipText}>jangan langsung pegang ponsel</div>
      </Interactive.Div>
      <Interactive.Div name="Tip 2 diam" style={{...tipBox(390), ...appear(frame, fps, 17.18, 30, 0.5)}}>
        <svg width={300} height={290} viewBox="0 0 300 290">
          <DreamCloud x={150} y={70} w={170} h={90} tx={-20} ty={70} scale={pop(frame, fps, 17.6)} />
          <Sleeper x={150} y={200} s={0.42} t={t} mood="smile" />
        </svg>
        <div style={tipText}>diam sebentar, ingat-ingat</div>
      </Interactive.Div>
      <Interactive.Div name="Tip 3 catat" style={{...tipBox(720), ...appear(frame, fps, 19.28, 30, 0.4)}}>
        <svg width={300} height={290} viewBox="0 0 300 290">
          <Notebook x={150} y={150} s={1.1} write={progress(frame, fps, 19.5, 20.4, (x) => x)} />
        </svg>
        <div style={tipText}>lalu catat</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.33 * fps} volume={0.35} />
        <Audio name="Prancis" src={staticFile('sfx/kedip.wav')} from={3.78 * fps} volume={0.3} />
        {SPIKES.map((f, i) => (
          <Audio key={f} name={`Bangun ${i + 1}`} src={staticFile('sfx/whip.wav')} from={Math.round((7.46 + i * 0.15) * fps)} volume={0.2} />
        ))}
        {SPIKES.map((f, i) => (
          <Audio key={`s${f}`} name={`Simpan ${i + 1}`} src={staticFile('sfx/koin.wav')} from={Math.round((9.71 + i * 0.35) * fps)} volume={0.18} />
        ))}
        <Audio name="Tips" src={staticFile('sfx/ding.wav')} from={12.46 * fps} volume={0.3} />
        <Audio name="Tip 1" src={staticFile('sfx/page-turn.wav')} from={15.35 * fps} volume={0.3} />
        <Audio name="Coret" src={staticFile('sfx/stempel.wav')} from={16.11 * fps} volume={0.25} />
        <Audio name="Tip 2" src={staticFile('sfx/page-turn.wav')} from={17.18 * fps} volume={0.3} />
        <Audio name="Tip 3" src={staticFile('sfx/page-turn.wav')} from={19.28 * fps} volume={0.3} />
        <Audio name="Tulis" src={staticFile('sfx/spidol.wav')} from={19.5 * fps} volume={0.25} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lupa-mimpi/07-ingat.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Ingat = Interactive.create({
  Component: IngatInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
