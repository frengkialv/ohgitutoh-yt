import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {MAP_FRAME, PapuaMap} from '../illustrations';
import {appear, bigText, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Kenapa (→0.75) batasnya (→1.16) lurus? (→2.23) Waktu itu, (→3.13) pedalaman (→3.56) Papua (→3.89) yang
// (→4.01) penuh (→4.23) gunung (→4.48) tinggi (→4.77) dan (→4.92) hutan (→5.18) lebat (→5.47) belum (→5.65) pernah
// (→5.94) dipetakan. (→7.12) Jadi, (→7.93) garis (→8.22) bujur (→8.52) dipakai (→8.91) sebagai (→9.18) batas (→9.55) yang
// (→9.69) paling (→9.96) gampang. (→11.03) Tahun (→11.35) seribu delapan ratus sembilan puluh lima, (→13.21) Belanda
// (→13.6) dan (→13.75) Inggris (→14.14) resmi (→14.48) menyepakatinya. (15.95)"
const PenggarisInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const phase1 = 1 - progress(frame, fps, 6.8, 7.1); // mountains, forest, "not mapped"
  const phase2 = 1 - progress(frame, fps, 10.7, 11.0); // "easiest"
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Pertanyaannya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Kenapa <span style={{color: C.border, display: 'inline-block', scale: pop(frame, fps, 1.16)}}>lurus?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Peta" style={{...MAP_FRAME, top: 540, ...appear(frame, fps, 0.2, 40)}}>
        <PapuaMap
          width={MAP_FRAME.width}
          height={MAP_FRAME.height}
          view={{cx: 140.9, cy: -5.6, zoom: 0.92 + 0.12 * progress(frame, fps, 2.23, 6.0) - 0.12 * progress(frame, fps, 7.0, 8.0)}}
          terrain={progress(frame, fps, 4.23, 5.4)}
          unknown={progress(frame, fps, 5.47, 6.3) * phase1}
          ruler={{amount: progress(frame, fps, 7.4, 7.8) * (1 - progress(frame, fps, 10.6, 11.0)), slide: -1.6 * (1 - progress(frame, fps, 7.6, 9.0))}}
          border={progress(frame, fps, 7.93, 9.2, (x) => x)}
          borderGlow={progress(frame, fps, 9.69, 10.1) * phase2}
          labels={[{text: '141° BT', at: [141.0, 0.75], color: C.border, size: 40, amount: progress(frame, fps, 8.22, 8.6)}]}
        />
      </Interactive.Div>
      {/* Phase 1: why nobody could follow rivers or ridges */}
      <div style={{position: 'absolute', left: 80, right: 80, top: 1230, display: 'flex', justifyContent: 'center', gap: 28, opacity: phase1}}>
        <Interactive.Div name="Chip gunung" style={{scale: pop(frame, fps, 4.23)}}>
          <span style={{...chipStyle, backgroundColor: C.mountain}}>gunung tinggi</span>
        </Interactive.Div>
        <Interactive.Div name="Chip hutan" style={{scale: pop(frame, fps, 4.92)}}>
          <span style={{...chipStyle, backgroundColor: C.forest}}>hutan lebat</span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Belum dipetakan"
        style={{position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 5.94), opacity: phase1}}
      >
        <div style={{...bigText(92, C.text), rotate: '-2deg'}}>
          Belum <span style={{color: C.danger}}>dipetakan!</span>
        </div>
      </Interactive.Div>
      {/* Phase 2: the meridian is the easy answer */}
      <Interactive.Div name="Pakai garis bujur" style={{position: 'absolute', left: 0, right: 0, top: 1250, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 7.93, 20), opacity: progress(frame, fps, 7.93, 8.3) * phase2}}>
        <span style={{...chipStyle, fontSize: 50, color: C.bg, backgroundColor: C.border}}>pakai garis bujur saja</span>
      </Interactive.Div>
      <Interactive.Div name="Paling gampang" style={{position: 'absolute', left: 0, right: 0, top: 1380, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.69), opacity: phase2}}>
        <div style={{...bigText(84, C.border), rotate: '-3deg'}}>PALING GAMPANG!</div>
      </Interactive.Div>
      {/* Phase 3: the 1895 agreement */}
      <div style={{position: 'absolute', left: 80, right: 80, top: 1230, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
        <Interactive.Div name="Stempel 1895" style={{scale: pop(frame, fps, 11.35), rotate: '-6deg'}}>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 120, lineHeight: 1, color: C.border, border: `10px solid ${C.border}`, borderRadius: 28, padding: '10px 44px'}}>1895</div>
        </Interactive.Div>
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <Interactive.Div name="Chip Belanda" style={{scale: pop(frame, fps, 13.21)}}>
            <span style={{...chipStyle, backgroundColor: C.belanda, color: C.bg}}>Belanda</span>
          </Interactive.Div>
          <Interactive.Div name="Dan" style={{...bigText(56, C.text), ...appear(frame, fps, 13.6, 10)}}>
            +
          </Interactive.Div>
          <Interactive.Div name="Chip Inggris" style={{scale: pop(frame, fps, 13.75)}}>
            <span style={{...chipStyle, backgroundColor: C.inggris, color: C.bg}}>Inggris</span>
          </Interactive.Div>
        </div>
        <Interactive.Div name="Resmi sepakat" style={{...bigText(76, C.ok), scale: pop(frame, fps, 14.48)}}>
          RESMI SEPAKAT
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="SFX kenapa" src={staticFile('sfx/whip.wav')} from={1.16 * fps} volume={0.35} />
        <Audio name="Hutan" src={staticFile('sfx/hutan.wav')} from={3.13 * fps} volume={0.25} />
        <Audio name="Gunung" src={staticFile('sfx/blub.wav')} from={4.23 * fps} volume={0.4} />
        <Audio name="Hutan lebat" src={staticFile('sfx/gemerisik.wav')} from={4.92 * fps} volume={0.4} />
        <Audio name="Belum dipetakan" src={staticFile('sfx/stempel.wav')} from={5.94 * fps} volume={0.4} />
        <Audio name="Penggaris" src={staticFile('sfx/penggaris.wav')} from={7.4 * fps} volume={0.5} />
        <Audio name="Garis bujur" src={staticFile('sfx/spidol.wav')} from={7.93 * fps} volume={0.5} />
        <Audio name="Paling gampang" src={staticFile('sfx/ding.wav')} from={9.69 * fps} volume={0.35} />
        <Audio name="Stempel 1895" src={staticFile('sfx/stempel.wav')} from={11.35 * fps} volume={0.5} />
        <Audio name="Belanda" src={staticFile('sfx/blub.wav')} from={13.21 * fps} volume={0.4} />
        <Audio name="Inggris" src={staticFile('sfx/blub.wav')} from={13.75 * fps} volume={0.4} />
        <Audio name="Sepakat" src={staticFile('sfx/koin.wav')} from={14.48 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/perbatasan-papua/05-penggaris.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Penggaris = Interactive.create({
  Component: PenggarisInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
