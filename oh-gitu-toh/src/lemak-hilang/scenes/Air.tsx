import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Drop, H2O} from '../illustrations';
import {appear, bodyStyle, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Sisanya, satu (0.88) koma enam kilogram, (1.72) menjadi air. (2.85) Air inilah yang keluar lewat urin, (5.22)
// keringat, (5.93) napas, (6.78) air mata, (7.61) dan kotoran. (8.48) Jadi, (9.35) keringat (10.24) cuma bagian kecil (11.07)
// dari cerita. (11.53)"
// Source: Meerman & Brown, BMJ 2014 — the water (16%) leaves in urine, faeces, sweat, breath, tears and other fluids.
const EXITS = [
  {text: 'urin', at: 5.22},
  {text: 'keringat', at: 5.93},
  {text: 'napas', at: 6.78},
  {text: 'air mata', at: 7.61},
  {text: 'kotoran', at: 8.48},
] as const;
const BAR = 920;

const AirInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const small = progress(frame, fps, 10.24, 10.8);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Sisanya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.88, 40)}}>
          <span style={{color: C.water}}>1,6 kg</span> jadi air
        </Interactive.Div>
      </div>
      <Interactive.Div name="Molekul air" style={{position: 'absolute', left: 60, top: 440, width: 960, height: 230, borderRadius: 32, overflow: 'hidden', backgroundColor: C.panel, ...appear(frame, fps, 2.4, 30)}}>
        <svg width={960} height={230} viewBox="0 0 960 230">
          {Array.from({length: 9}, (_, i) => (
            <H2O key={i} x={70 + i * 102} y={95 + Math.sin(t * 2 + i) * 22} s={1.05} rot={Math.sin(t + i * 1.3) * 30} />
          ))}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Keluar lewat" style={{...bodyStyle, position: 'absolute', left: 80, top: 705, color: C.text, fontSize: 44, ...appear(frame, fps, 4.4, 15)}}>
        keluar lewat:
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 780, display: 'flex', flexWrap: 'wrap', gap: 20}}>
        {EXITS.map((e) => {
          const sweat = e.text === 'keringat';
          return (
            <Interactive.Div key={e.text} name={`Jalur ${e.text}`} style={{scale: pop(frame, fps, e.at)}}>
              <span
                style={{
                  ...chipStyle,
                  fontSize: 46,
                  padding: '10px 30px 10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: C.panel,
                  border: `4px solid ${sweat && small > 0 ? C.accent : C.water}`,
                }}
              >
                <Drop size={52} />
                {e.text}
              </span>
            </Interactive.Div>
          );
        })}
      </div>
      <Interactive.Div name="Perbandingan" style={{position: 'absolute', left: 80, right: 80, top: 1130, ...appear(frame, fps, 9.35)}}>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 44, color: C.text, marginBottom: 16}}>dari semua lemak yang dibakar:</div>
        <div style={{display: 'flex', width: BAR, height: 90, borderRadius: 20, overflow: 'hidden'}}>
          <div style={{width: BAR * 0.84, backgroundColor: C.co2, display: 'flex', alignItems: 'center', paddingLeft: 24, boxSizing: 'border-box', fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 40, color: C.bg}}>
            84% napas (CO₂)
          </div>
          <div style={{width: BAR * 0.16, backgroundColor: C.water, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 36, color: C.bg}}>
            16%
          </div>
        </div>
        <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 10}}>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 40, color: C.water, textAlign: 'right'}}>↑ air (termasuk keringat)</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Keringat kecil" style={{position: 'absolute', left: 0, right: 0, top: 1400, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.75)}}>
        <span style={{...chipStyle, fontSize: 50, color: C.bg, backgroundColor: C.accent}}>keringat = bagian kecil!</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Air" src={staticFile('sfx/tetes.wav')} from={2.6 * fps} volume={0.4} />
        {EXITS.map((e) => (
          <Audio key={e.text} name={`Jalur ${e.text}`} src={staticFile('sfx/blub.wav')} from={e.at * fps} volume={0.35} />
        ))}
        <Audio name="Perbandingan" src={staticFile('sfx/page-turn.wav')} from={9.35 * fps} volume={0.3} />
        <Audio name="Keringat kecil" src={staticFile('sfx/ding.wav')} from={10.75 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lemak-hilang/06-air.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Air = Interactive.create({
  Component: AirInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
