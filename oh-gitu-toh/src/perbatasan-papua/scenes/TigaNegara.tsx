import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {LegendDot, MAP_FRAME, PapuaMap} from '../illustrations';
import {appear, bigText, C, chipStyle, headerBox, kickerStyle, pop, progress} from '../theme';

// Narration (0.3s): "Lalu (→0.65) tahun (→0.92) seribu delapan ratus delapan puluh empat, (→2.77) Inggris (→3.13) dan
// (→3.26) Jerman (→3.52) ikut (→3.86) mengambil (→4.21) bagian (→4.55) timur (→4.83) pulau. (→5.86) Jerman (→6.25) di
// (→6.31) utara, (→7.02) Inggris (→7.42) di (→7.53) selatan. (→8.64) Pulau (→8.91) Papua (→9.23) pun (→9.46) terbagi
// (→9.87) tiga. (11.0)"
const OWNERS = [
  {name: 'Belanda', color: C.belanda},
  {name: 'Jerman', color: C.jerman},
  {name: 'Inggris', color: C.inggris},
] as const;

const TigaNegaraInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // While "taking the east" is said, the eastern half blinks a little to show it is up for grabs.
  const blink = progress(frame, fps, 3.86, 4.1) * (1 - progress(frame, fps, 5.6, 5.86)) * (0.5 + 0.5 * Math.sin((t - 3.86) * 9));
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Lalu…
        </Interactive.Div>
        <Interactive.Div name="Tahun" style={{...bigText(180, C.text), marginTop: 6, scale: pop(frame, fps, 0.92), transformOrigin: 'left center'}}>
          1884
        </Interactive.Div>
      </div>
      <div style={{position: 'absolute', right: 80, top: 260, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 18}}>
        <Interactive.Div name="Chip Inggris" style={{scale: pop(frame, fps, 2.77)}}>
          <span style={{...chipStyle, backgroundColor: C.inggris, color: C.bg}}>Inggris</span>
        </Interactive.Div>
        <Interactive.Div name="Chip Jerman" style={{scale: pop(frame, fps, 3.26)}}>
          <span style={{...chipStyle, backgroundColor: C.jerman, color: C.bg}}>Jerman</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Peta" style={{...MAP_FRAME, top: 600, ...appear(frame, fps, 0.2, 40)}}>
        <PapuaMap
          width={MAP_FRAME.width}
          height={MAP_FRAME.height}
          view={{cx: 140.9, cy: -5.6, zoom: 0.92}}
          border={1}
          regions={{
            west: {color: C.belanda, amount: 1},
            east: {color: '#FFFFFF', amount: 0.35 * blink},
            north: {color: C.jerman, amount: progress(frame, fps, 5.86, 6.5)},
            south: {color: C.inggris, amount: progress(frame, fps, 7.02, 7.6)},
          }}
          labels={[
            {text: 'BELANDA', at: [136.8, -3.5], color: C.text, size: 44, amount: 1},
            {text: 'JERMAN', at: [144.0, -4.7], color: C.text, size: 44, amount: progress(frame, fps, 5.86, 6.3)},
            {text: 'INGGRIS', at: [144.4, -7.15], color: C.text, size: 44, amount: progress(frame, fps, 7.02, 7.5)},
          ]}
        />
      </Interactive.Div>
      <Interactive.Div name="Terbagi tiga" style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.46)}}>
        <div style={{...bigText(110, C.border), rotate: '-3deg'}}>TERBAGI TIGA!</div>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1500, display: 'flex', justifyContent: 'center', gap: 40}}>
        {OWNERS.map((o, i) => (
          <Interactive.Div key={o.name} name={`Legenda ${o.name}`} style={{display: 'flex', alignItems: 'center', gap: 16, ...appear(frame, fps, 9.87 + i * 0.12, 15)}}>
            <LegendDot color={o.color} />
            <span style={bigText(46, C.text)}>{o.name}</span>
          </Interactive.Div>
        ))}
      </div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Tahun" src={staticFile('sfx/stempel.wav')} from={0.92 * fps} volume={0.45} />
        <Audio name="Chip Inggris" src={staticFile('sfx/blub.wav')} from={2.77 * fps} volume={0.4} />
        <Audio name="Chip Jerman" src={staticFile('sfx/blub.wav')} from={3.26 * fps} volume={0.4} />
        <Audio name="Jerman utara" src={staticFile('sfx/whoosh.wav')} from={5.86 * fps} volume={0.35} />
        <Audio name="Inggris selatan" src={staticFile('sfx/whoosh.wav')} from={7.02 * fps} volume={0.35} />
        <Audio name="Terbagi tiga" src={staticFile('sfx/whip.wav')} from={9.46 * fps} volume={0.4} />
        <Audio name="Ding" src={staticFile('sfx/ding.wav')} from={9.87 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/perbatasan-papua/04-tiga-negara.mp3')} from={0.3 * fps} />
    </>
  );
};

export const TigaNegara = Interactive.create({
  Component: TigaNegaraInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
