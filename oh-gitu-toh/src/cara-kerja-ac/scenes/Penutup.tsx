import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Filter, IndoorUnit, Wrench} from '../illustrations';
import {appear, bodyStyle, C, cardStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Kalau AC kurang dingin, bersihkan filternya dulu. (→3.6) Kalau freon berkurang,
// tambal kebocorannya, (→6.0) jangan cuma diisi ulang." Ends ~8.0s, then a short hold.
const cardTitle = {fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: C.text} as const;
const cardBody = {...bodyStyle, fontSize: 42, marginTop: 8} as const;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Tips
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          AC Kurang Dingin?
        </Interactive.Div>
      </div>
      <Interactive.Div name="Tips filter" style={{...cardStyle, top: 600, ...appear(frame, fps, 0.6)}}>
        <Filter size={150} dust={1 - progress(frame, fps, 2.2, 3.4)} />
        <div>
          <div style={cardTitle}>1 · Bersihkan filter</div>
          <div style={cardBody}>Filter kotor bikin AC kurang dingin</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Tips bocor" style={{...cardStyle, top: 880, ...appear(frame, fps, 3.6)}}>
        <Wrench size={140} color={C.accent} />
        <div>
          <div style={cardTitle}>2 · Freon berkurang?</div>
          <div style={{...cardBody, color: C.accent}}>Cari & tambal kebocorannya</div>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Peringatan isi ulang"
        style={{
          ...cardStyle,
          top: 1150,
          justifyContent: 'center',
          backgroundColor: 'rgba(255,82,82,0.15)',
          border: `4px solid ${C.danger}`,
          ...appear(frame, fps, 6),
        }}
      >
        <span style={{...cardTitle, color: C.danger}}>Jangan cuma diisi ulang!</span>
      </Interactive.Div>
      <Interactive.Div name="AC sejuk" style={{position: 'absolute', left: 330, top: 1400, scale: pop(frame, fps, 7.9)}}>
        <IndoorUnit width={420} on={1} temp="24°" />
      </Interactive.Div>
      <Interactive.Div
        name="Pesan akhir"
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1600,
          textAlign: 'center',
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 68,
          color: C.coldLight,
          ...appear(frame, fps, 8.1),
        }}
      >
        Sejuk, hemat, awet.
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX tips filter" src={staticFile('sfx/switch.wav')} from={0.6 * fps} volume={0.45} />
        <Audio name="Filter dibersihkan" src={staticFile('sfx/whoosh.wav')} from={2.2 * fps} volume={0.25} />
        <Audio name="SFX tips bocor" src={staticFile('sfx/switch.wav')} from={3.6 * fps} volume={0.45} />
        <Audio name="SFX peringatan" src={staticFile('sfx/stempel.wav')} from={6 * fps} volume={0.45} />
        <Audio name="Bip AC" src={staticFile('sfx/ac-bip.wav')} from={7.9 * fps} volume={0.5} />
        <Audio name="SFX akhir" src={staticFile('sfx/ding.wav')} from={8.1 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/cara-kerja-ac/08-penutup.mp3')} from={0.3 * fps} />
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
