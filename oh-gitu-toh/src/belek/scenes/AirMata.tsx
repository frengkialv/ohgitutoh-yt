import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Eye} from '../illustrations';
import {appear, bodyStyle, C, chipStyle, FONT_BODY, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Mata (→0.56) kita (→0.88) selalu (→1.13) dilapisi (→1.56) air mata (→1.92) yang sangat (→2.39) tipis.
// (→3.09) Isinya (→3.75) air, (→4.28) minyak, (→4.82) dan (→4.95) lendir, (→5.48) supaya (→6.05) permukaan mata (→6.61)
// tetap (→6.82) basah, (→7.32) licin, (→7.84) dan (→7.97) bersih. (8.4)"
const LAYERS = [
  {name: 'Minyak', note: 'lapisan luar, menahan penguapan', color: C.oil, h: 64, at: 4.28},
  {name: 'Air', note: 'lapisan tengah, paling tebal', color: C.tear, h: 120, at: 3.75},
  {name: 'Lendir', note: 'menempel di permukaan mata', color: C.mucus, h: 72, at: 4.95},
] as const;
const PERKS = [
  {text: 'basah', at: 6.82},
  {text: 'licin', at: 7.32},
  {text: 'bersih', at: 7.97},
] as const;

const AirMataInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Pelindung mata
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Lapisan <span style={{color: C.tear}}>air mata</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Mata" style={{position: 'absolute', left: 190, top: 470, ...appear(frame, fps, 0.2, 30)}}>
        <Eye width={700} open={1} film={progress(frame, fps, 1.13, 2.0) * (0.75 + 0.25 * Math.sin(t * 4))} />
      </Interactive.Div>
      <Interactive.Div name="Diagram lapisan" style={{position: 'absolute', left: 80, right: 80, top: 960, ...appear(frame, fps, 3.09)}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 6, padding: 28, borderRadius: 32, backgroundColor: C.panel}}>
          {LAYERS.map((l) => {
            const p = progress(frame, fps, l.at, l.at + 0.5);
            return (
              <div key={l.name} style={{position: 'relative', height: l.h, borderRadius: 16, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.05)'}}>
                <div style={{position: 'absolute', inset: 0, backgroundColor: l.color, opacity: 0.85, transformOrigin: 'left', scale: `${p} 1`}} />
                <div style={{position: 'absolute', left: 28, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 20, opacity: p}}>
                  <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 44, color: C.bg}}>{l.name}</span>
                  <span style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, color: C.bg, opacity: 0.8}}>{l.note}</span>
                </div>
              </div>
            );
          })}
          <div style={{height: 56, borderRadius: 16, backgroundColor: '#F4F2EE', display: 'flex', alignItems: 'center', paddingLeft: 28}}>
            <span style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 32, color: C.bg}}>permukaan mata</span>
          </div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Supaya" style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1460, textAlign: 'center', ...appear(frame, fps, 5.48, 15)}}>
        supaya mata tetap…
      </Interactive.Div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1560, display: 'flex', justifyContent: 'center', gap: 24}}>
        {PERKS.map((p) => (
          <Interactive.Div key={p.text} name={`Chip ${p.text}`} style={{scale: pop(frame, fps, p.at)}}>
            <span style={{...chipStyle, fontSize: 50, color: C.bg, backgroundColor: C.tear}}>✓ {p.text}</span>
          </Interactive.Div>
        ))}
      </div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Lapisan" src={staticFile('sfx/tetes.wav')} from={1.13 * fps} volume={0.45} />
        <Audio name="Air" src={staticFile('sfx/tetes.wav')} from={3.75 * fps} volume={0.45} />
        <Audio name="Minyak" src={staticFile('sfx/blub.wav')} from={4.28 * fps} volume={0.4} />
        <Audio name="Lendir" src={staticFile('sfx/blub.wav')} from={4.95 * fps} volume={0.4} />
        <Audio name="Basah" src={staticFile('sfx/mouse-click.wav')} from={6.82 * fps} volume={0.4} />
        <Audio name="Licin" src={staticFile('sfx/mouse-click.wav')} from={7.32 * fps} volume={0.4} />
        <Audio name="Bersih" src={staticFile('sfx/ding.wav')} from={7.97 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/belek/02-air-mata.mp3')} from={0.3 * fps} />
    </>
  );
};

export const AirMata = Interactive.create({
  Component: AirMataInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
