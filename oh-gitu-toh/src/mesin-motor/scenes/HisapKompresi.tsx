import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Engine, StrokeSteps} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, FONT_BODY, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Campuran ini (→0.84) masuk ke dalam (→1.33) silinder. (→1.92) Piston (→2.61) turun untuk (→3.03) menghisapnya,
// (→3.78) lalu (→4.01) naik lagi untuk (→4.76) memadatkannya, (→5.76) sampai ruangnya jadi (→6.65) sempit banget. (→7.64) Inilah
// langkah (→8.67) hisap dan (→9.21) kompresi. (9.8)"
const smooth = (x: number) => x * x * (3 - 2 * x);

const HisapKompresiInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Intake: piston down 0→180°, then compression up to 345° (held just before the spark).
  const theta = interpolate(frame, [1.92 * fps, 3.7 * fps, 3.78 * fps, 6.7 * fps], [0, 180, 180, 345], {...clamp, easing: smooth});
  const active = t < 1.92 ? -1 : t < 3.78 ? 0 : 1;
  const glow = t >= 1.06 && t < 1.9 ? 'silinder' : t >= 1.92 && t < 7.4 ? 'piston' : undefined;
  const glowAmt = t < 1.9 ? progress(frame, fps, 1.06, 1.4) : 0.6 + 0.4 * Math.sin(t * 6);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Di dalam silinder
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Hisap & Padat
        </Interactive.Div>
      </div>
      <Interactive.Div name="Mesin" style={{position: 'absolute', left: 240, top: 460, ...appear(frame, fps, 0.2, 30)}}>
        <Engine width={600} theta={theta} t={t} glow={glow} glowAmt={glowAmt} />
      </Interactive.Div>
      <Interactive.Div name="Label klep masuk" style={{position: 'absolute', left: 50, top: 560, ...appear(frame, fps, 0.84, 15)}}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: C.air, lineHeight: 1.1}}>
          campuran
          <br />
          masuk ↘
        </div>
      </Interactive.Div>
      <Interactive.Div name="Label silinder" style={{position: 'absolute', left: 50, top: 900, ...appear(frame, fps, 1.33, 15)}}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 42, color: C.text}}>silinder</div>
      </Interactive.Div>
      <Interactive.Div name="Label piston" style={{position: 'absolute', left: 870, top: 860, ...appear(frame, fps, 1.92, 15)}}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 42, color: C.accent, lineHeight: 1.1}}>
          piston
          <br />
          {t < 3.78 ? 'turun ↓' : 'naik ↑'}
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Chip sempit"
        style={{position: 'absolute', left: 0, right: 0, top: 390, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 6.65)}}
      >
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.fuel}}>dipadatkan, sempit banget!</span>
      </Interactive.Div>
      <Interactive.Div name="Langkah" style={{position: 'absolute', left: 80, top: 1360, ...appear(frame, fps, 1.92, 20)}}>
        <StrokeSteps active={active} />
      </Interactive.Div>
      <Interactive.Div
        name="Langkah 1 dan 2"
        style={{position: 'absolute', left: 80, right: 80, top: 1490, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 7.64, 20)}}
      >
        <div style={bigText(70, C.text)}>
          Langkah <span style={{color: C.air}}>1</span> &{' '}
          <span style={{color: C.fuel}}>2</span>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/whoosh.wav')} volume={0.3} />
        <Audio name="Hisap" src={staticFile('sfx/angin.wav')} from={1.9 * fps} volume={0.3} />
        <Audio name="SFX kompresi" src={staticFile('sfx/tumbuh.wav')} from={3.8 * fps} volume={0.3} />
        <Audio name="SFX sempit" src={staticFile('sfx/mouse-click.wav')} from={6.65 * fps} volume={0.45} />
        <Audio name="SFX hisap" src={staticFile('sfx/switch.wav')} from={8.67 * fps} volume={0.35} />
        <Audio name="SFX langkah 2" src={staticFile('sfx/switch.wav')} from={9.21 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/mesin-motor/04-hisap-kompresi.mp3')} from={0.3 * fps} />
    </>
  );
};

export const HisapKompresi = Interactive.create({
  Component: HisapKompresiInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
