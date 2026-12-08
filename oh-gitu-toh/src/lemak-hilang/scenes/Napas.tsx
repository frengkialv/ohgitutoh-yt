import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Body, CO2} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, clamp, easeOut, FONT_HEAD, headerBox, kickerStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Dan inilah jawabannya: (1.02) dari sepuluh kilogram lemak itu, (3.39) delapan (3.82) koma empat kilogram
// (4.53) keluar sebagai karbon (5.78) dioksida, lewat (6.78) napas! (7.25) Artinya, (8.18) delapan (8.78) puluh empat
// persen (9.52) lemak kita dihembuskan (10.49) lewat paru-paru. (11.78)"
// Source: Meerman & Brown, BMJ 2014 — 8.4 of 10 kg (84%) leaves as CO2 through the lungs.
const BODY = 400;
const MOUTH = {x: 40 + (250 * BODY) / 500, y: 450 + (192 * BODY) / 500};
const PUFFS = Array.from({length: 9}, (_, i) => i);
const R = 120;

const NapasInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cycle = (Math.sin(t * 2.6) + 1) / 2;
  const flow = progress(frame, fps, 5.0, 5.6);
  const kg = interpolate(frame, [3.82 * fps, 4.6 * fps], [0, 8.4], {...clamp, easing: easeOut});
  const pct = interpolate(frame, [8.78 * fps, 9.6 * fps], [0, 84], {...clamp, easing: easeOut});
  const circ = 2 * Math.PI * R;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Inilah jawabannya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 6.78, 40)}}>
          Lewat <span style={{color: C.accent}}>napas!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Tubuh" style={{position: 'absolute', left: 40, top: 450, ...appear(frame, fps, 0.3, 30)}}>
        <Body size={BODY} breath={cycle} exhale={flow * (1 - cycle)} />
      </Interactive.Div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {PUFFS.map((i) => {
          const l = ((t * 0.45 + i / PUFFS.length) % 1);
          const x = MOUTH.x + 30 + l * 720;
          const y = MOUTH.y - 20 - l * 170 + Math.sin(l * 9 + i) * 22;
          return <CO2 key={i} x={x} y={y} s={0.75 + l * 0.2} rot={l * 120 + i * 30} opacity={flow * Math.sin(Math.PI * l)} />;
        })}
      </svg>
      <Interactive.Div name="Dari 10 kg" style={{...bodyStyle, position: 'absolute', left: 500, top: 690, fontSize: 40, color: C.text, ...appear(frame, fps, 2.01, 20)}}>
        dari 10 kg lemak:
      </Interactive.Div>
      <Interactive.Div name="8,4 kg" style={{position: 'absolute', left: 500, top: 740, opacity: progress(frame, fps, 3.7, 3.9)}}>
        <div style={bigText(140, C.accent)}>{kg.toFixed(1).replace('.', ',')} kg</div>
      </Interactive.Div>
      <Interactive.Div name="Sebagai CO2" style={{position: 'absolute', left: 500, top: 900, scale: pop(frame, fps, 5.39), transformOrigin: 'left center'}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.co2}}>jadi karbon dioksida</span>
      </Interactive.Div>
      <Interactive.Div name="Lewat napas" style={{position: 'absolute', left: 500, top: 990, scale: pop(frame, fps, 7.25), transformOrigin: 'left center'}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.accent}}>keluar lewat napas!</span>
      </Interactive.Div>
      <Interactive.Div
        name="Persen"
        style={{position: 'absolute', left: 80, right: 80, top: 1130, height: 330, borderRadius: 32, backgroundColor: C.panel, display: 'flex', alignItems: 'center', gap: 40, padding: '0 40px', boxSizing: 'border-box', ...appear(frame, fps, 8.18)}}
      >
        <svg width={280} height={280} viewBox="-140 -140 280 280" style={{flexShrink: 0}}>
          <circle r={R} fill="none" stroke={C.water} strokeWidth={42} />
          <circle r={R} fill="none" stroke={C.co2} strokeWidth={42} strokeDasharray={`${(circ * pct) / 100} ${circ}`} transform="rotate(-90)" />
          <text y={22} fill={C.text} fontFamily={FONT_HEAD} fontWeight={800} fontSize={64} textAnchor="middle">
            {Math.round(pct)}%
          </text>
        </svg>
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 52, lineHeight: 1.15, color: C.text}}>
            lemak <span style={{color: C.co2}}>dihembuskan</span>
          </div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 52, lineHeight: 1.15, color: C.accent, ...appear(frame, fps, 11.36, 12)}}>lewat paru-paru</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1580, ...appear(frame, fps, 3.0, 10)}}>
        Meerman & Brown, BMJ 2014
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Jawaban" src={staticFile('sfx/ding.wav')} from={0.5 * fps} volume={0.35} />
        <Audio name="8,4 kg" src={staticFile('sfx/koin.wav')} from={4.4 * fps} volume={0.3} />
        <Audio name="Hembus 1" src={staticFile('sfx/hembus-napas.wav')} from={5.0 * fps} volume={0.45} />
        <Audio name="Lewat napas" src={staticFile('sfx/whip.wav')} from={7.25 * fps} volume={0.35} />
        <Audio name="Hembus 2" src={staticFile('sfx/hembus-napas.wav')} from={8.3 * fps} volume={0.35} />
        <Audio name="84%" src={staticFile('sfx/ding.wav')} from={9.6 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lemak-hilang/05-napas.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Napas = Interactive.create({
  Component: NapasInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
