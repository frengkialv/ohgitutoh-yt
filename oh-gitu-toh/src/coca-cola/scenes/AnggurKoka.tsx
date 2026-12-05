import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CocaLeaf, MedicineBottle, WineBottle} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, FONT_HEAD, headerBox, kickerStyle, pop, titleStyle} from '../theme';

// Narration (0.3s): "Untuk mencari pengganti morfin, (→2.0) ia meracik tonik dari anggur (→3.4) dan ekstrak daun koka.
// (→5.2) Namanya, anggur koka Prancis, (→7.4) dan diklaim bisa menenangkan saraf."
const sign = {...bigText(110, C.muted), position: 'absolute'} as const;

const AnggurKokaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Racikan Pertama
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Anggur Koka
        </Interactive.Div>
        <Interactive.Div name="Tujuan" style={{...bodyStyle, marginTop: 10, ...appear(frame, fps, 0.68)}}>
          Mencari pengganti morfin
        </Interactive.Div>
      </div>
      <Interactive.Div name="Anggur" style={{position: 'absolute', left: 110, top: 640, scale: pop(frame, fps, 2.96)}}>
        <WineBottle height={360} />
      </Interactive.Div>
      <Interactive.Div name="Tanda plus" style={{...sign, left: 268, top: 730, scale: pop(frame, fps, 3.41)}}>
        +
      </Interactive.Div>
      <Interactive.Div
        name="Daun koka"
        style={{position: 'absolute', left: 370, top: 660, rotate: '-12deg', scale: pop(frame, fps, 3.98)}}
      >
        <CocaLeaf size={320} />
      </Interactive.Div>
      <Interactive.Div name="Tanda sama dengan" style={{...sign, left: 600, top: 730, scale: pop(frame, fps, 4.9)}}>
        =
      </Interactive.Div>
      <Interactive.Div name="Tonik" style={{position: 'absolute', left: 720, top: 640, scale: pop(frame, fps, 5.24)}}>
        <MedicineBottle width={230} line1="TONIK" line2="KOKA" />
      </Interactive.Div>
      <Interactive.Div
        name="Nama tonik"
        style={{position: 'absolute', left: 80, right: 80, top: 1100, textAlign: 'center', ...appear(frame, fps, 6.12)}}
      >
        <div style={bigText(88, C.accent)}>French Wine Coca</div>
        <div style={{...bodyStyle, marginTop: 6}}>“Anggur koka Prancis”</div>
      </Interactive.Div>
      <Interactive.Div
        name="Kartu klaim"
        style={{...cardStyle, top: 1380, flexDirection: 'column', alignItems: 'flex-start', gap: 8, ...appear(frame, fps, 7.56)}}
      >
        <div style={{...bodyStyle, fontSize: 40}}>Diklaim bisa…</div>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 64, color: C.text, ...appear(frame, fps, 8.21, 10)}}>
          Menenangkan saraf
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Ulekan" src={staticFile('sfx/ulekan.wav')} from={2.19 * fps} volume={0.3} />
        <Audio name="SFX anggur" src={staticFile('sfx/denting-cangkir.wav')} from={2.96 * fps} volume={0.4} />
        <Audio name="SFX daun" src={staticFile('sfx/whip.wav')} from={3.98 * fps} volume={0.35} />
        <Audio name="SFX tonik" src={staticFile('sfx/switch.wav')} from={5.24 * fps} volume={0.45} />
        <Audio name="SFX nama" src={staticFile('sfx/ding.wav')} from={6.12 * fps} volume={0.3} />
        <Audio name="SFX klaim" src={staticFile('sfx/mouse-click.wav')} from={7.56 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/coca-cola/03-anggur-koka.mp3')} from={0.3 * fps} />
    </>
  );
};

export const AnggurKoka = Interactive.create({
  Component: AnggurKokaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
