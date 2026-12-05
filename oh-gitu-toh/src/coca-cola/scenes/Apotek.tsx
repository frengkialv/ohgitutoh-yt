import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CheckBadge, Coin, SodaGlass} from '../illustrations';
import {appear, C, chipStyle, FONT_BODY, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Sirup itu dicampur air soda, (→2.3) lalu dijual di apotek, (→3.6) lima sen per gelas.
// (→5.3) Ia diiklankan sebagai tonik otak, (→7.2) peredam sakit kepala (→8.2) dan rasa lelah."
const claim = {
  display: 'flex',
  alignItems: 'center',
  gap: 22,
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 50,
  color: C.ink,
} as const;

const ApotekInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const soda = progress(frame, fps, 1.32, 2.4);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          8 Mei 1886 · Atlanta
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Dijual di Apotek
        </Interactive.Div>
      </div>
      <Interactive.Div name="Gelas" style={{position: 'absolute', left: 110, top: 600, ...appear(frame, fps, 0.37, 40)}}>
        <SodaGlass width={290} fill={0.3 + 0.62 * soda} fizz={soda} />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 470,
          top: 640,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 26,
        }}
      >
        <Interactive.Div name="Chip sirup" style={{scale: pop(frame, fps, 0.5)}}>
          <span style={{...chipStyle, backgroundColor: C.cola}}>Sirup gula</span>
        </Interactive.Div>
        <Interactive.Div name="Chip soda" style={{scale: pop(frame, fps, 1.32)}}>
          <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.foam}`}}>+ Air soda</span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Koin"
        style={{position: 'absolute', left: 470, top: 880, scale: pop(frame, fps, 3.61), rotate: '-10deg'}}
      >
        <Coin size={170} />
      </Interactive.Div>
      <Interactive.Div name="Harga" style={{position: 'absolute', left: 660, top: 915, ...appear(frame, fps, 3.87, 20)}}>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 64, color: C.accent, lineHeight: 1}}>5 sen</div>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: C.muted}}>per gelas</div>
      </Interactive.Div>
      <Interactive.Div
        name="Iklan lama"
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1140,
          padding: '34px 48px',
          borderRadius: 24,
          backgroundColor: C.paper,
          border: `8px double ${C.ink}`,
          rotate: '-1.5deg',
          ...appear(frame, fps, 5.32, 60),
        }}
      >
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, letterSpacing: '0.18em', color: C.ink}}>
          DIIKLANKAN SEBAGAI
        </div>
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 104,
            lineHeight: 1.05,
            color: C.red,
            scale: pop(frame, fps, 6.08),
          }}
        >
          TONIK OTAK!
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18}}>
          <div style={{...claim, ...appear(frame, fps, 7.18, 16)}}>
            <CheckBadge size={56} color={C.red} />
            Peredam sakit kepala
          </div>
          <div style={{...claim, ...appear(frame, fps, 8.15, 16)}}>
            <CheckBadge size={56} color={C.red} />
            Pengusir rasa lelah
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 30,
            color: '#8A6A55',
            marginTop: 16,
            ...appear(frame, fps, 8.6, 0),
          }}
        >
          *klaim iklan masa itu
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX sirup" src={staticFile('sfx/mouse-click.wav')} from={0.5 * fps} volume={0.45} />
        <Audio name="Soda dituang" src={staticFile('sfx/soda-tuang.wav')} from={1.2 * fps} volume={0.4} />
        <Audio name="Desis soda" src={staticFile('sfx/desis-soda.wav')} from={2.4 * fps} volume={0.2} />
        <Audio name="Koin" src={staticFile('sfx/koin.wav')} from={3.61 * fps} volume={0.5} />
        <Audio name="SFX iklan" src={staticFile('sfx/page-turn.wav')} from={5.32 * fps} volume={0.45} />
        <Audio name="SFX tonik otak" src={staticFile('sfx/whip.wav')} from={6.08 * fps} volume={0.35} />
        <Audio name="SFX klaim 1" src={staticFile('sfx/mouse-click.wav')} from={7.18 * fps} volume={0.45} />
        <Audio name="SFX klaim 2" src={staticFile('sfx/mouse-click.wav')} from={8.15 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/coca-cola/05-apotek.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Apotek = Interactive.create({
  Component: ApotekInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
