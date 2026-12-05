import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CellStrip, VArrow} from '../illustrations';
import {appear, bodyStyle, C, cardStyle, chipStyle, FONT_BODY, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Kuncinya ada pada (→1.26) hormon tumbuh (→1.98) bernama (→2.38) auksin. (→3.51) Gravitasi (→4.07) membuat
// (→4.32) auksin (→4.68) berkumpul (→5.20) di sisi (→5.45) bawah buah, (→6.27) sehingga (→6.59) sel-sel di sisi bawah
// (→7.51) memanjang (→7.90) lebih (→8.10) cepat (→8.43) daripada (→8.80) sisi (→9.09) atas. (10.26)"
const AuksinInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const dots = progress(frame, fps, 2.38, 3.3, (x) => x);
  const mig = progress(frame, fps, 4.32, 5.9, (x) => x * x * (3 - 2 * x));
  const g = progress(frame, fps, 7.51, 9.5, (x) => x * x * (3 - 2 * x));
  const glow = progress(frame, fps, 7.3, 7.9);
  const gravityOut = 1 - progress(frame, fps, 7.2, 7.5);
  const card2 = progress(frame, fps, 6.27, 6.7);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Kuncinya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 100, whiteSpace: 'nowrap', ...appear(frame, fps, 0.3, 40)}}>
          Hormon Tumbuh
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Legenda auksin"
        style={{position: 'absolute', left: 80, top: 480, display: 'flex', alignItems: 'center', gap: 22, scale: pop(frame, fps, 2.38)}}
      >
        <div style={{width: 46, height: 46, borderRadius: '50%', backgroundColor: C.auxin, border: '6px solid #E1F6FF'}} />
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 60, color: C.auxin}}>= auksin</div>
      </Interactive.Div>
      <Interactive.Div
        name="Label lambat"
        style={{position: 'absolute', left: 0, right: 0, top: 590, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 9.09, 15)}}
      >
        <span style={{...chipStyle, backgroundColor: C.panel, color: C.muted}}>sisi atas: tumbuh lambat</span>
      </Interactive.Div>
      <Interactive.Div name="Penampang pisang" style={{position: 'absolute', left: 50, top: 640, ...appear(frame, fps, 0.4, 30)}}>
        <CellStrip width={980} g={g} mig={mig} t={t} glow={glow} dots={dots} />
      </Interactive.Div>
      <Interactive.Div
        name="Label penampang"
        style={{...bodyStyle, fontSize: 40, position: 'absolute', left: 80, right: 80, top: 1080, textAlign: 'center', ...appear(frame, fps, 0.9, 10), opacity: progress(frame, fps, 0.9, 1.5) * (1 - progress(frame, fps, 3.2, 3.5))}}
      >
        (isi buah pisang, dilihat dari samping)
      </Interactive.Div>
      <Interactive.Div
        name="Gravitasi"
        style={{position: 'absolute', left: 0, right: 0, top: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, opacity: gravityOut}}
      >
        <VArrow length={190} color={C.gravity} grow={progress(frame, fps, 3.51, 4.0)} />
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 50, color: C.gravity, ...appear(frame, fps, 3.6, 10)}}>gravitasi</div>
      </Interactive.Div>
      <Interactive.Div
        name="Label cepat"
        style={{position: 'absolute', left: 0, right: 0, top: 1110, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.1)}}
      >
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.grow}}>sisi bawah: tumbuh cepat</span>
      </Interactive.Div>
      <Interactive.Div name="Kartu berkumpul" style={{...cardStyle, top: 1330, ...appear(frame, fps, 4.68), opacity: progress(frame, fps, 4.68, 5.2) * (1 - card2)}}>
        <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: '50%', backgroundColor: C.auxin, border: '7px solid #E1F6FF'}} />
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 48, color: C.text, lineHeight: 1.15}}>
          Auksin berkumpul di <span style={{color: C.auxin}}>sisi bawah</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Kartu memanjang" style={{...cardStyle, top: 1330, opacity: card2, translate: `0px ${(1 - card2) * 20}px`}}>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 72, color: C.grow, flexShrink: 0, width: 64, textAlign: 'center'}}>↔</div>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 48, color: C.text, lineHeight: 1.15}}>
          Sel di sisi bawah <span style={{color: C.grow}}>memanjang lebih cepat</span>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/whoosh.wav')} volume={0.3} />
        <Audio name="Ding auksin" src={staticFile('sfx/ding.wav')} from={2.38 * fps} volume={0.3} />
        <Audio name="Blub 1" src={staticFile('sfx/blub.wav')} from={2.5 * fps} volume={0.35} />
        <Audio name="Blub 2" src={staticFile('sfx/blub.wav')} from={2.75 * fps} volume={0.35} />
        <Audio name="Blub 3" src={staticFile('sfx/blub.wav')} from={3.0 * fps} volume={0.35} />
        <Audio name="SFX gravitasi" src={staticFile('sfx/dentum-berat.wav')} from={3.51 * fps} volume={0.3} />
        <Audio name="Blub turun 1" src={staticFile('sfx/blub.wav')} from={4.7 * fps} volume={0.3} />
        <Audio name="Blub turun 2" src={staticFile('sfx/blub.wav')} from={5.1 * fps} volume={0.3} />
        <Audio name="Blub turun 3" src={staticFile('sfx/blub.wav')} from={5.5 * fps} volume={0.3} />
        <Audio name="Sel memanjang" src={staticFile('sfx/tumbuh.wav')} from={7.51 * fps} volume={0.45} />
        <Audio name="SFX cepat" src={staticFile('sfx/mouse-click.wav')} from={8.1 * fps} volume={0.4} />
        <Audio name="SFX lambat" src={staticFile('sfx/mouse-click.wav')} from={9.09 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pisang/04-auksin.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Auksin = Interactive.create({
  Component: AuksinInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
