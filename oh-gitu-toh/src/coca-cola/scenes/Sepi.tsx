import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Megaphone, Paper, SodaGlass} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, titleStyle} from '../theme';

// Narration (0.3s): "Tapi di tahun pertama, (→1.7) rata-rata hanya sembilan gelas terjual per hari.
// (→4.5) Lalu pengusaha Asa Candler membeli resepnya, (→6.9) dan memasarkannya besar-besaran."
const GLASS_AT = Array.from({length: 9}, (_, i) => 1.74 + i * 0.14);

const SepiInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Tahun Pertama
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Sepi Pembeli
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Sembilan gelas"
        style={{position: 'absolute', left: 110, top: 520, width: 470, display: 'flex', flexWrap: 'wrap', gap: '14px 30px'}}
      >
        {GLASS_AT.map((at, i) => (
          <div key={i} style={{scale: pop(frame, fps, at)}}>
            <SodaGlass width={120} fill={0.85} fizz={1} />
          </div>
        ))}
      </Interactive.Div>
      <Interactive.Div name="Angka sembilan" style={{position: 'absolute', left: 640, top: 640, ...appear(frame, fps, 2.48, 30)}}>
        <div style={bigText(260, C.accent)}>9</div>
        <div style={{...bigText(54, C.text), marginTop: -10}}>gelas</div>
        <div style={{...bodyStyle, fontSize: 44, ...appear(frame, fps, 3.54, 10)}}>per hari</div>
      </Interactive.Div>
      <Interactive.Div name="Kartu Candler" style={{...cardStyle, top: 1150, ...appear(frame, fps, 4.84)}}>
        <div style={{scale: pop(frame, fps, 5.83)}}>
          <Paper size={130} title="RESEP" />
        </div>
        <div>
          <div style={{...bodyStyle, fontSize: 40}}>Pengusaha</div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 64, color: C.text}}>Asa Candler</div>
          <div style={{...bodyStyle, fontSize: 42, color: C.accent, ...appear(frame, fps, 5.83, 10)}}>Membeli resepnya</div>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Megafon"
        style={{position: 'absolute', left: 90, top: 1440, scale: pop(frame, fps, 6.87), rotate: '-8deg'}}
      >
        <Megaphone size={250} />
      </Interactive.Div>
      <Interactive.Div name="Iklan besar" style={{position: 'absolute', left: 400, top: 1490, scale: pop(frame, fps, 7.63)}}>
        <span style={{...chipStyle, fontSize: 48, backgroundColor: C.red}}>Iklan besar-besaran!</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX tahun pertama" src={staticFile('sfx/page-turn.wav')} from={0.37 * fps} volume={0.4} />
        {GLASS_AT.map((at, i) => (
          <Audio
            key={i}
            name={`Gelas ${i + 1}`}
            src={staticFile('sfx/mouse-click.wav')}
            from={Math.round(at * fps)}
            volume={0.35}
          />
        ))}
        <Audio name="SFX sembilan" src={staticFile('sfx/switch.wav')} from={2.48 * fps} volume={0.4} />
        <Audio name="SFX Candler" src={staticFile('sfx/whoosh.wav')} from={4.84 * fps} volume={0.3} />
        <Audio name="Koin beli" src={staticFile('sfx/koin.wav')} from={5.83 * fps} volume={0.45} />
        <Audio name="SFX megafon" src={staticFile('sfx/whip.wav')} from={6.87 * fps} volume={0.4} />
        <Audio name="SFX iklan" src={staticFile('sfx/ding.wav')} from={7.63 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/coca-cola/07-sepi.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Sepi = Interactive.create({
  Component: SepiInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
