import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {LegendDot, MAP_FRAME, PapuaMap} from '../illustrations';
import {appear, bodyStyle, C, cardStyle, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (→1.09) perbatasan (→1.63) Papua (→1.87) lurus (→2.2) karena (→2.44) dulu (→2.71) ditarik
// (→3.1) di atas (→3.36) peta (→3.62) oleh (→3.84) bangsa (→4.13) penjajah, (→4.88) mengikuti (→5.24) garis (→5.52) bujur
// (→5.8) seratus empat puluh satu derajat. (→7.84) Setelah (→8.21) Papua (→8.46) Nugini (→8.76) merdeka (→9.07) tahun
// (→9.33) seribu sembilan ratus tujuh puluh lima, (→11.18) garis itu (→11.68) tetap (→11.96) dipakai (→12.35) sampai
// (→12.68) sekarang. (→13.79) Oh, gitu toh!"
const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Everything steps aside at the end so the mascot's catchphrase sits in the middle of the screen.
  const outro = progress(frame, fps, 13.3, 13.6);
  const keep = {opacity: 1 - outro};
  const wobble = Math.sin((t - 13.65) * 9) * 4 * (1 - progress(frame, fps, 13.65, 14.65));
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
      <Interactive.Div name="Peta" style={{...MAP_FRAME, top: 520, ...appear(frame, fps, 0.4, 40), ...keep}}>
        <PapuaMap
          width={MAP_FRAME.width}
          height={MAP_FRAME.height}
          view={{cx: 140.9, cy: -5.6, zoom: 0.92}}
          border={progress(frame, fps, 1.09, 2.0, (x) => x)}
          borderGlow={progress(frame, fps, 1.87, 2.2)}
          ruler={{amount: progress(frame, fps, 2.71, 3.0) * (1 - progress(frame, fps, 4.6, 4.9)), slide: -1.2 * (1 - progress(frame, fps, 2.71, 3.6))}}
          meridian={progress(frame, fps, 4.88, 5.7, (x) => x)}
          regions={{
            west: {color: C.indonesia, amount: 0.9 * progress(frame, fps, 7.84, 8.3)},
            east: {color: C.png, amount: 0.9 * progress(frame, fps, 8.21, 8.7)},
          }}
          labels={[
            {text: '141° BT', at: [141.0, 0.75], color: C.border, size: 40, amount: progress(frame, fps, 5.8, 6.2)},
            {text: 'INDONESIA', at: [137.0, -3.3], color: C.text, size: 40, amount: progress(frame, fps, 7.84, 8.3)},
            {text: 'PAPUA NUGINI', at: [144.6, -6.4], color: C.text, size: 40, amount: progress(frame, fps, 8.21, 8.7)},
          ]}
        />
      </Interactive.Div>
      <Interactive.Div name="Kartu ditarik" style={{...cardStyle, top: 1210, ...appear(frame, fps, 2.71), opacity: progress(frame, fps, 2.71, 3.2) * (1 - outro)}}>
        <div style={{width: 24, alignSelf: 'stretch', flexShrink: 0, borderRadius: 8, backgroundColor: C.ruler}} />
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 54, color: C.text, whiteSpace: 'nowrap'}}>Ditarik di atas peta</div>
          <div style={{...bodyStyle, fontSize: 42, ...appear(frame, fps, 3.84, 10)}}>oleh bangsa penjajah, ikut 141° BT</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Kartu merdeka" style={{...cardStyle, top: 1420, ...appear(frame, fps, 7.84), opacity: progress(frame, fps, 7.84, 8.3) * (1 - outro)}}>
        <LegendDot color={C.png} size={72} />
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 54, color: C.png, whiteSpace: 'nowrap'}}>
            Merdeka <span style={{display: 'inline-block', scale: pop(frame, fps, 9.33)}}>1975</span>
          </div>
          <div style={{...bodyStyle, fontSize: 42, color: C.text, ...appear(frame, fps, 8.21, 10)}}>Papua Nugini</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Tetap dipakai" style={{position: 'absolute', left: 0, right: 0, top: 1640, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.68), ...keep}}>
        <span style={{...chipStyle, fontSize: 48, color: C.bg, backgroundColor: C.border}}>garisnya tetap dipakai sampai sekarang</span>
      </Interactive.Div>
      <Interactive.Div
        name="Maskot"
        style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 13.65), rotate: `${wobble}deg`}}
      >
        <Maskot height={460} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1150, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 13.79)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 110, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Interactive.Div name="Ajakan" style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1380, textAlign: 'center', ...appear(frame, fps, 14.7)}}>
        Follow untuk fakta unik lainnya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Garis batas" src={staticFile('sfx/spidol.wav')} from={1.09 * fps} volume={0.45} />
        <Audio name="Penggaris" src={staticFile('sfx/penggaris.wav')} from={2.71 * fps} volume={0.45} />
        <Audio name="Garis bujur" src={staticFile('sfx/whoosh.wav')} from={4.88 * fps} volume={0.3} />
        <Audio name="141" src={staticFile('sfx/mouse-click.wav')} from={5.8 * fps} volume={0.4} />
        <Audio name="Merdeka" src={staticFile('sfx/blub.wav')} from={8.21 * fps} volume={0.4} />
        <Audio name="1975" src={staticFile('sfx/stempel.wav')} from={9.33 * fps} volume={0.45} />
        <Audio name="Tetap dipakai" src={staticFile('sfx/switch.wav')} from={11.68 * fps} volume={0.4} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={13.5 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={13.79 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/perbatasan-papua/07-penutup.mp3')} from={0.3 * fps} />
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
