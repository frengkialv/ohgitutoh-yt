import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Eye} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Belek (→0.58) itu (→0.71) normal, (→1.09) kok. (→1.44) Tapi (→1.67) kalau (→1.8) warnanya (→2.07) kuning
// (→2.36) atau (→2.52) hijau, (→3.05) jumlahnya (→3.48) banyak, (→3.9) dan (→4.04) matanya (→4.35) merah (→4.64) atau
// (→4.85) gatal, (→5.57) bisa jadi itu (→6.18) tanda (→6.36) infeksi. (→7.05) Sebaiknya (→7.56) periksa (→7.91) ke (→8.02)
// dokter. (8.4)"
const badge = (bg: string, mark: string, at: number, frame: number, fps: number) => (
  <div
    style={{
      position: 'absolute',
      right: 24,
      top: 24,
      width: 84,
      height: 84,
      borderRadius: '50%',
      backgroundColor: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: FONT_HEAD,
      fontWeight: 800,
      fontSize: 52,
      color: '#FFFFFF',
      scale: pop(frame, fps, at),
    }}
  >
    {mark}
  </div>
);

const WaspadaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Perlu tahu
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 90, ...appear(frame, fps, 0.3, 40)}}>
          Kapan waspada?
        </Interactive.Div>
      </div>
      <Interactive.Div name="Kartu normal" style={{...cardStyle, top: 470, alignItems: 'center', ...appear(frame, fps, 0.3)}}>
        <Eye width={300} open={1} crust={0.9} />
        <div>
          <div style={bigText(64, C.ok)}>Normal</div>
          <div style={{...bodyStyle, fontSize: 40, color: C.text}}>sedikit, tiap bangun tidur</div>
        </div>
        {badge(C.ok, '✓', 0.71, frame, fps)}
      </Interactive.Div>
      <Interactive.Div name="Kartu waspada" style={{...cardStyle, top: 790, flexDirection: 'column', alignItems: 'stretch', gap: 22, border: `5px solid ${C.danger}`, ...appear(frame, fps, 1.44)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <Eye width={300} open={0.9} crust={1.5} crustTint="#C9D35A" red={progress(frame, fps, 4.35, 4.8)} />
          <div style={bigText(64, C.danger)}>Waspada</div>
        </div>
        {badge(C.danger, '!', 1.44, frame, fps)}
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 16}}>
          <span style={{...chipStyle, color: C.bg, backgroundColor: '#F2D04B', scale: pop(frame, fps, 2.07)}}>kuning</span>
          <span style={{...chipStyle, color: C.bg, backgroundColor: '#9CCB52', scale: pop(frame, fps, 2.52)}}>/ hijau</span>
          <span style={{...chipStyle, backgroundColor: C.bg, scale: pop(frame, fps, 3.48)}}>banyak</span>
          <span style={{...chipStyle, backgroundColor: C.red, scale: pop(frame, fps, 4.35)}}>mata merah</span>
          <span style={{...chipStyle, backgroundColor: C.bg, scale: pop(frame, fps, 4.85)}}>gatal</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Tanda infeksi" style={{position: 'absolute', left: 0, right: 0, top: 1420, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 6.18)}}>
        <div style={bigText(80, C.text)}>
          bisa tanda <span style={{color: C.danger}}>infeksi</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Ke dokter" style={{position: 'absolute', left: 0, right: 0, top: 1560, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 7.56)}}>
        <span style={{...chipStyle, fontSize: 54, color: C.bg, backgroundColor: C.accent}}>periksa ke dokter</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.35} />
        <Audio name="Normal" src={staticFile('sfx/ding.wav')} from={0.71 * fps} volume={0.35} />
        <Audio name="Waspada" src={staticFile('sfx/stempel.wav')} from={1.44 * fps} volume={0.4} />
        <Audio name="Kuning" src={staticFile('sfx/blub.wav')} from={2.07 * fps} volume={0.35} />
        <Audio name="Hijau" src={staticFile('sfx/blub.wav')} from={2.52 * fps} volume={0.35} />
        <Audio name="Banyak" src={staticFile('sfx/blub.wav')} from={3.48 * fps} volume={0.35} />
        <Audio name="Merah" src={staticFile('sfx/blub.wav')} from={4.35 * fps} volume={0.35} />
        <Audio name="Gatal" src={staticFile('sfx/blub.wav')} from={4.85 * fps} volume={0.35} />
        <Audio name="Infeksi" src={staticFile('sfx/whip.wav')} from={6.18 * fps} volume={0.35} />
        <Audio name="Dokter" src={staticFile('sfx/switch.wav')} from={7.56 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/belek/07-waspada.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Waspada = Interactive.create({
  Component: WaspadaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
