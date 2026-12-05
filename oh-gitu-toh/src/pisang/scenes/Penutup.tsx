import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {Banana, VArrow} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, clamp, FONT_BODY, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (→1.11) pisang (→1.39) melengkung karena ia (→2.20) tumbuh (→2.63) melawan (→2.96) gravitasi.
// (→4.25) Auksin (→4.62) membuat (→5.16) sisi bawahnya (→5.51) tumbuh (→5.85) lebih (→6.02) panjang, (→6.68) sampai
// (→6.98) ujungnya (→7.43) menengadah (→7.93) ke atas. (8.4) (→9.05) Oh, gitu toh!"
const label = (color: string): React.CSSProperties => ({fontFamily: FONT_BODY, fontWeight: 800, fontSize: 46, color, whiteSpace: 'nowrap'});

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Everything steps aside at the end so the mascot's catchphrase sits in the middle of the screen.
  const outro = progress(frame, fps, 8.55, 8.85);
  const keep = {opacity: 1 - outro};
  const wobble = Math.sin((t - 8.95) * 9) * 4 * (1 - progress(frame, fps, 8.95, 9.95));
  const bend = interpolate(frame, [1.11 * fps, 1.9 * fps], [10, 80], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const tilt = -12 * progress(frame, fps, 6.98, 7.9);
  return (
    <>
      <div style={{...headerBox, ...keep}}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Jadi…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Kesimpulannya
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Gravitasi"
        style={{position: 'absolute', left: 60, top: 500, width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, ...keep}}
      >
        <div style={{...label(C.gravity), ...appear(frame, fps, 2.96, 10)}}>gravitasi</div>
        <VArrow length={250} color={C.gravity} grow={progress(frame, fps, 2.96, 3.5)} />
      </Interactive.Div>
      <Interactive.Div name="Pisang" style={{position: 'absolute', left: 300, top: 490, width: 480, height: 420, scale: pop(frame, fps, 1.11), ...keep}}>
        <Banana length={400} thick={100} bend={bend} rotate={-bend / 2 + tilt} box={[480, 420]} />
      </Interactive.Div>
      <Interactive.Div
        name="Tumbuh"
        style={{position: 'absolute', left: 800, top: 500, width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, ...keep}}
      >
        <div style={{...label(C.grow), ...appear(frame, fps, 2.2, 10)}}>tumbuh</div>
        <VArrow length={250} color={C.grow} grow={progress(frame, fps, 2.2, 2.7)} up />
      </Interactive.Div>
      <Interactive.Div
        name="Kartu auksin"
        style={{...cardStyle, top: 960, ...appear(frame, fps, 4.25), opacity: progress(frame, fps, 4.25, 4.8) * (1 - outro)}}
      >
        <div style={{width: 80, height: 80, flexShrink: 0, borderRadius: '50%', backgroundColor: C.auxin, border: '8px solid #E1F6FF'}} />
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 54, color: C.auxin}}>Auksin</div>
          <div style={{...bodyStyle, fontSize: 42, color: C.text, ...appear(frame, fps, 4.89, 10)}}>bikin sisi bawah lebih panjang</div>
        </div>
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1240,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 34,
          ...keep,
        }}
      >
        <Interactive.Div name="Bawah" style={{...bigText(100, C.grow), scale: pop(frame, fps, 5.16)}}>
          BAWAH
        </Interactive.Div>
        <Interactive.Div name="Lebih panjang" style={{...bigText(120, C.accent), scale: pop(frame, fps, 5.85)}}>
          {'>'}
        </Interactive.Div>
        <Interactive.Div name="Atas" style={{...bigText(100, C.muted), scale: pop(frame, fps, 6.02)}}>
          ATAS
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Ujung menengadah"
        style={{position: 'absolute', left: 80, right: 80, top: 1430, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 7.43, 20), opacity: progress(frame, fps, 7.43, 7.9) * (1 - outro)}}
      >
        <div style={bigText(64, C.text)}>
          Ujungnya <span style={{color: C.accent}}>menengadah!</span>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Maskot"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 640,
          display: 'flex',
          justifyContent: 'center',
          scale: pop(frame, fps, 8.95),
          rotate: `${wobble}deg`,
        }}
      >
        <Maskot height={460} />
      </Interactive.Div>
      <Interactive.Div
        name="Oh gitu toh"
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1150,
          display: 'flex',
          justifyContent: 'center',
          scale: pop(frame, fps, 9.05),
        }}
      >
        <span
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 110,
            color: C.bg,
            backgroundColor: C.accent,
            borderRadius: 40,
            padding: '6px 48px',
            rotate: '-3deg',
          }}
        >
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Ajakan"
        style={{
          ...bodyStyle,
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1380,
          textAlign: 'center',
          ...appear(frame, fps, 9.9),
        }}
      >
        Follow untuk fakta unik lainnya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Pisang melengkung" src={staticFile('sfx/tumbuh.wav')} from={1.11 * fps} volume={0.4} />
        <Audio name="SFX tumbuh" src={staticFile('sfx/whip.wav')} from={2.2 * fps} volume={0.35} />
        <Audio name="SFX gravitasi" src={staticFile('sfx/dentum-berat.wav')} from={2.96 * fps} volume={0.3} />
        <Audio name="SFX auksin" src={staticFile('sfx/blub.wav')} from={4.25 * fps} volume={0.45} />
        <Audio name="SFX bawah" src={staticFile('sfx/mouse-click.wav')} from={5.16 * fps} volume={0.4} />
        <Audio name="SFX lebih" src={staticFile('sfx/switch.wav')} from={5.85 * fps} volume={0.4} />
        <Audio name="SFX atas" src={staticFile('sfx/mouse-click.wav')} from={6.02 * fps} volume={0.4} />
        <Audio name="SFX menengadah" src={staticFile('sfx/tumbuh.wav')} from={7.0 * fps} volume={0.3} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={8.85 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={9.05 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pisang/07-penutup.mp3')} from={0.3 * fps} />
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
