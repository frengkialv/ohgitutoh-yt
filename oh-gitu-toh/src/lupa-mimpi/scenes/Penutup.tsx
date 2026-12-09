import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {DreamCloud, DreamScene, Moon, Sleeper, Stars, Tag} from '../illustrations';
import {appear, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (0.32) kita lupa (1.33) mimpi bukan (1.89) karena pikun. (2.57) Zat (3.29) penyimpan ingatan sedang rendah,
// (4.61) hipokampus (5.27) telat (5.93) bangun, dan (6.87) otak (7.00) memang sengaja (7.56) bersih-bersih. (8.00) Mimpinya (9.21)
// ada, (9.69) cuma (10.35) tidak sempat disimpan! (11.12) Oh, (11.89) gitu (12.42) toh! (12.75)"
const W = 960;
const H = 560;

const RECAP = [
  {at: 3.29, color: C.nora, text: '1 · noradrenalin rendah'},
  {at: 5.27, color: C.hippo, text: '2 · hipokampus telat bangun'},
  {at: 7.0, color: C.mch, text: '3 · otak bersih-bersih'},
] as const;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const fadeDream = progress(frame, fps, 10.4, 11.4);
  const wobble = Math.sin(t * 6) * 4 * progress(frame, fps, 11.89, 12.1);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Kesimpulan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.89, 40)}}>
          Bukan <span style={{color: C.accent}}>pikun!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Tidur" style={{...panelStyle(430, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Stars w={W} h={300} t={t} seed={3} />
          <Moon x={860} y={90} r={44} />
          <g opacity={1 - 0.75 * fadeDream}>
            <DreamCloud x={480} y={170} w={540} h={250} tx={-30} ty={190}>
              <DreamScene t={t} s={0.8} />
            </DreamCloud>
          </g>
          <Sleeper x={480} y={430} s={0.9} t={t} rem={t < 9 ? 1 : 0} mood="smile" />
          <Tag x={160} y={170} text="✓ ada" center size={34} color={C.ok} scale={pop(frame, fps, 9.69)} />
          <Tag x={760} y={330} text="tak sempat disimpan" center size={30} color={C.muted} scale={pop(frame, fps, 10.6)} />
        </svg>
      </Interactive.Div>
      {RECAP.map((r, i) => (
        <Interactive.Div key={r.text} name={`Rangkuman ${i + 1}`} style={{position: 'absolute', left: 80, top: 1030 + i * 100, ...appear(frame, fps, r.at, 30, 0.5)}}>
          <span style={{...chipStyle, fontSize: 40, backgroundColor: C.panel, border: `4px solid ${r.color}`}}>{r.text}</span>
        </Interactive.Div>
      ))}
      <Interactive.Div name="Maskot" style={{position: 'absolute', right: 40, top: 1200, scale: pop(frame, fps, 11.6), rotate: `${wobble}deg`}}>
        <Maskot height={280} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1490, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.89)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 104, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        {RECAP.map((r, i) => (
          <Audio key={r.text} name={`Rangkuman ${i + 1}`} src={staticFile('sfx/kedip.wav')} from={Math.round(r.at * fps)} volume={0.3} />
        ))}
        <Audio name="Ada" src={staticFile('sfx/mimpi.wav')} from={9.4 * fps} volume={0.3} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={11.55 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={11.89 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lupa-mimpi/08-penutup.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Penutup = Interactive.create({
  Component: PenutupInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
