import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Engine, FuelDrop, Motorbike} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, pop, progress} from '../theme';

// Narration (0.3s lead, Liam via ElevenLabs): "[curious] Bensin itu (→0.95) cuma cairan, (→1.41) kan? (→1.59) [excited] Tapi kok
// bisa bikin (→2.36) motor (→2.55) ngebut? (→3.77) [mischievously] Ternyata, (→4.34) di dalam mesinnya (→5.45) ada (→5.65) ledakan
// (→6.19) kecil... (→6.92) puluhan kali (→7.53) setiap (→7.78) detik! (→8.89) [excited] Yuk, (→9.10) kita (→9.27) bedah! (9.9)"

// Engine angle: the spark lands on "ledakan" (5.65s), then the engine speeds up for "puluhan kali setiap detik".
const thetaAt = (t: number) => {
  if (t < 6.9) return 358 + (t - 5.65) * 140;
  const base = 358 + (6.9 - 5.65) * 140;
  const dt = t - 6.9;
  return base + 140 * dt + 0.5 * 2400 * Math.min(dt, 0.8) ** 2 + Math.max(0, dt - 0.8) * 1920;
};

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const partA = 1 - progress(frame, fps, 3.5, 3.8);
  const partB = progress(frame, fps, 3.7, 4.2) * (1 - 0.65 * progress(frame, fps, 8.6, 8.9));
  const drive = interpolate(frame, [2.1 * fps, 2.7 * fps], [-900, 200], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const boom = t > 5.65 && t < 6.3 ? Math.sin((t - 5.65) * 60) * 14 * (1 - (t - 5.65) / 0.65) : 0;
  return (
    <>
      <div
        style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, rgba(255,107,44,0.18), rgba(0,0,0,0) 60%)'}}
      />
      {/* Part A: petrol is just a liquid… so how does the bike fly? */}
      <div style={{position: 'absolute', inset: 0, opacity: partA}}>
        <Interactive.Div
          name="Bensin cuma cairan"
          style={{position: 'absolute', left: 80, right: 80, top: 230, display: 'flex', flexDirection: 'column', alignItems: 'center'}}
        >
          <div style={{...bigText(80, C.text), ...appear(frame, fps, 0.45, 30)}}>Bensin itu</div>
          <div style={{...bigText(80, C.fuel), ...appear(frame, fps, 0.9, 30)}}>cuma cairan…</div>
        </Interactive.Div>
        <Interactive.Div
          name="Tetes bensin"
          style={{position: 'absolute', left: 450, top: 470, scale: pop(frame, fps, 0.45), rotate: `${Math.sin(t * 4) * 6}deg`}}
        >
          <FuelDrop size={180} />
        </Interactive.Div>
        <Interactive.Div
          name="Kok bisa"
          style={{position: 'absolute', left: 80, right: 80, top: 790, display: 'flex', flexDirection: 'column', alignItems: 'center'}}
        >
          <div style={{...bigText(62, C.text), ...appear(frame, fps, 1.59, 20)}}>Tapi kok bisa bikin motor</div>
          <div style={{...bigText(160, C.accent), scale: pop(frame, fps, 2.55), rotate: '-4deg'}}>NGEBUT?!</div>
        </Interactive.Div>
        <Interactive.Div name="Motor melaju" style={{position: 'absolute', left: drive, top: 1150}}>
          <Motorbike width={680} wheel={t * 900} />
        </Interactive.Div>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: drive - 260 - i * 30,
              top: 1250 + i * 60,
              width: 220,
              height: 10,
              borderRadius: 5,
              backgroundColor: C.muted,
              opacity: 0.5 * progress(frame, fps, 2.2, 2.4) * (1 - progress(frame, fps, 2.9, 3.4)),
            }}
          />
        ))}
      </div>
      {/* Part B: inside the engine, small explosions, tens of times a second */}
      <Interactive.Div
        name="Ternyata"
        style={{position: 'absolute', left: 80, right: 80, top: 230, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 3.77, 30), opacity: partB}}
      >
        <div style={bigText(60, C.text)}>
          Ternyata, di dalam <span style={{color: C.fire}}>mesinnya…</span>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Mesin"
        style={{position: 'absolute', left: 260, top: 360, opacity: partB, scale: 0.9 + 0.1 * progress(frame, fps, 3.7, 4.4), translate: `${boom}px 0px`}}
      >
        <Engine width={560} theta={thetaAt(t)} t={t} />
      </Interactive.Div>
      <Interactive.Div
        name="Chip ledakan"
        style={{position: 'absolute', left: 700, top: 560, scale: pop(frame, fps, 5.65), rotate: '8deg', opacity: partB}}
      >
        <span style={{...chipStyle, fontSize: 54, color: C.bg, backgroundColor: C.fire}}>DUAR!</span>
      </Interactive.Div>
      <Interactive.Div
        name="Puluhan kali"
        style={{position: 'absolute', left: 80, right: 80, top: 1200, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: partB}}
      >
        <div style={{...bigText(110, C.fire), scale: pop(frame, fps, 6.92)}}>puluhan kali</div>
        <div style={{...bigText(76, C.text), scale: pop(frame, fps, 7.53)}}>setiap detik!</div>
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: C.fireLight,
          opacity: 0.3 * interpolate(frame, [5.62 * fps, 5.68 * fps, 6.1 * fps], [0, 1, 0], clamp),
        }}
      />
      {/* Part C: let's dissect it */}
      <Interactive.Div
        name="Yuk bedah"
        style={{position: 'absolute', left: 60, right: 60, top: 760, display: 'flex', flexDirection: 'column', alignItems: 'center', rotate: '-4deg'}}
      >
        <div style={{...bigText(130, C.text), scale: pop(frame, fps, 8.89), textShadow: '0 10px 0 rgba(0,0,0,0.45)'}}>YUK,</div>
        <div
          style={{
            ...bigText(140, C.bg),
            backgroundColor: C.accent,
            borderRadius: 30,
            padding: '0 40px',
            scale: pop(frame, fps, 9.2),
          }}
        >
          KITA BEDAH!
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Tetes" src={staticFile('sfx/blub.wav')} from={0.45 * fps} volume={0.45} />
        <Audio name="Motor lewat" src={staticFile('sfx/motor-lewat.wav')} from={1.9 * fps} volume={0.5} />
        <Audio name="SFX ngebut" src={staticFile('sfx/whip.wav')} from={2.55 * fps} volume={0.35} />
        <Audio name="Masuk mesin" src={staticFile('sfx/whoosh.wav')} from={3.6 * fps} volume={0.35} />
        <Audio name="Mesin langsam" src={staticFile('sfx/mesin-langsam.wav')} from={3.9 * fps} volume={0.3} />
        <Audio name="Duar" src={staticFile('sfx/duar.wav')} from={5.62 * fps} volume={0.45} />
        <Audio name="Mesin digas" src={staticFile('sfx/mesin-gas.wav')} from={6.8 * fps} volume={0.35} />
        <Audio name="SFX yuk" src={staticFile('sfx/whip.wav')} from={8.85 * fps} volume={0.4} />
        <Audio name="Ding bedah" src={staticFile('sfx/ding.wav')} from={9.2 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/mesin-motor/01-pembuka.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Pembuka = Interactive.create({
  Component: PembukaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
