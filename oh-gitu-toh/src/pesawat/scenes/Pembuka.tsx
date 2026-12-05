import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Airliner, Car, SkyClouds, Weight} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, clamp, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pesawat penumpang terbesar di dunia, (→2.23) Airbus A380, (→3.83) beratnya bisa mencapai
// (→4.77) 575 ton (→6.15) saat lepas landas. (→7.84) Itu setara sekitar (→8.85) 400 mobil! (→10.41) Lalu,
// (→11.16) kok bisa terbang? (11.49)"
const CAR_COLORS = ['#FF7043', '#4FC3F7', '#FFD54F', '#66BB6A', '#B79CFF', '#FF5D5D', '#A6E4FF', '#FFA24C'];

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const flyIn = interpolate(frame, [0.2 * fps, 1.9 * fps], [-1000, 80], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const sink = 34 * progress(frame, fps, 4.77, 5.4) - 70 * progress(frame, fps, 11.49, 12.4);
  const bob = Math.sin(t * 2.2) * 8;
  const fadeOut = 1 - progress(frame, fps, 10.2, 10.5);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 40%, rgba(79,195,247,0.28), rgba(0,0,0,0) 62%)',
        }}
      />
      <SkyClouds t={t} speed={70} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Fakta Penerbangan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 104, ...appear(frame, fps, 0.3, 40)}}>
          Pesawat Jumbo
        </Interactive.Div>
        <Interactive.Div name="Sub judul" style={{...bodyStyle, fontSize: 46, marginTop: 10, ...appear(frame, fps, 2.23)}}>
          Airbus A380 · penumpang terbesar
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Pesawat"
        style={{position: 'absolute', left: flyIn, top: 640 + bob + sink, rotate: `${-4 * progress(frame, fps, 11.49, 12.4)}deg`}}
      >
        <Airliner width={920} />
      </Interactive.Div>
      <Interactive.Div
        name="Beban 575 ton"
        style={{position: 'absolute', left: 370, top: 960, scale: pop(frame, fps, 4.77), opacity: fadeOut}}
      >
        <Weight width={340} line1="575" line2="TON" />
      </Interactive.Div>
      <Interactive.Div
        name="Chip lepas landas"
        style={{position: 'absolute', left: 0, right: 0, top: 1290, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 6.42, 20), opacity: progress(frame, fps, 6.42, 7.1) * fadeOut}}
      >
        <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.sky}`}}>saat lepas landas</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1400, display: 'flex', justifyContent: 'space-between', opacity: fadeOut}}>
        {CAR_COLORS.map((color, i) => (
          <Interactive.Div key={color} name={`Mobil ${i + 1}`} style={{scale: pop(frame, fps, 8.15 + i * 0.09)}}>
            <Car width={104} color={color} />
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div
        name="Setara 400 mobil"
        style={{position: 'absolute', left: 80, right: 80, top: 1480, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 8.85, 20), opacity: progress(frame, fps, 8.85, 9.5) * fadeOut}}
      >
        <div style={bigText(72, C.text)}>
          ≈ <span style={{color: C.accent, fontSize: 92}}>400</span> mobil!
        </div>
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1050,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Interactive.Div name="Lalu" style={{...bodyStyle, ...appear(frame, fps, 10.41, 20)}}>
          Lalu…
        </Interactive.Div>
        <Interactive.Div name="Kok bisa" style={{...bigText(110, C.text), scale: pop(frame, fps, 11.16)}}>
          KOK BISA
        </Interactive.Div>
        <Interactive.Div name="Terbang" style={{...bigText(150, C.accent), scale: pop(frame, fps, 11.49), rotate: '-3deg'}}>
          TERBANG?!
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="Chime kabin" src={staticFile('sfx/chime-kabin.wav')} volume={0.3} />
        <Audio name="Pesawat lewat" src={staticFile('sfx/pesawat-lewat.wav')} from={0.1 * fps} volume={0.45} />
        <Audio name="SFX A380" src={staticFile('sfx/switch.wav')} from={2.23 * fps} volume={0.4} />
        <Audio name="Dentum 575 ton" src={staticFile('sfx/dentum-berat.wav')} from={4.77 * fps} volume={0.6} />
        <Audio name="SFX lepas landas" src={staticFile('sfx/mouse-click.wav')} from={6.42 * fps} volume={0.45} />
        <Audio name="Mobil 1" src={staticFile('sfx/mouse-click.wav')} from={8.15 * fps} volume={0.4} />
        <Audio name="Mobil 2" src={staticFile('sfx/mouse-click.wav')} from={8.33 * fps} volume={0.4} />
        <Audio name="Mobil 3" src={staticFile('sfx/mouse-click.wav')} from={8.51 * fps} volume={0.4} />
        <Audio name="Mobil 4" src={staticFile('sfx/mouse-click.wav')} from={8.69 * fps} volume={0.4} />
        <Audio name="Ding 400 mobil" src={staticFile('sfx/ding.wav')} from={8.85 * fps} volume={0.3} />
        <Audio name="SFX kok bisa" src={staticFile('sfx/whip.wav')} from={11.16 * fps} volume={0.4} />
        <Audio name="Ding terbang" src={staticFile('sfx/ding.wav')} from={11.49 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pesawat/01-pembuka.mp3')} from={0.3 * fps} />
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
