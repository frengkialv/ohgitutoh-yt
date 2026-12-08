import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CO2, Runner} from '../illustrations';
import {appear, bigText, bodyStyle, C, clamp, easeOut, FONT_HEAD, headerBox, kickerStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Lalu kenapa olahraga (0.96) membantu? (1.33) Saat jogging, (2.57) laju metabolisme (3.35) bisa naik sampai
// tujuh (4.73) kali lipat, (5.15) jadi napas kita membuang lebih banyak karbon. (7.53) Satu (8.31) jam jogging membuang
// sekitar empat (10.04) puluh gram karbon (10.76) tambahan. (11.11) Tapi (12.45) jangan sengaja napas (13.15) cepat-cepat,
// ya. Itu nggak membakar (14.55) lemak, malah (15.42) bikin pusing! (15.93)"
// Source: Meerman & Brown, BMJ 2014 — an hour of exercise at ~7× resting metabolic rate (e.g. jogging) removes
// about 40 g of extra carbon; breathing more than the body needs is hyperventilation (dizziness), not fat loss.
const W = 960;
const H = 500;
const MOUTH = {x: 445, y: 150};
const BAR = 600;

const OlahragaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const jog = progress(frame, fps, 2.3, 3.0);
  const rate = interpolate(frame, [4.6 * fps, 5.3 * fps], [1, 7], {...clamp, easing: easeOut});
  const grams = interpolate(frame, [10.04 * fps, 10.8 * fps], [0, 40], {...clamp, easing: easeOut});
  const puffs = Math.round(3 + 7 * progress(frame, fps, 4.6, 5.4));
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Kenapa olahraga?
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 84, ...appear(frame, fps, 0.96, 40)}}>
          Napas <span style={{color: C.accent}}>lebih banyak</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Jogging" style={{position: 'absolute', left: 60, top: 440, width: W, height: H, borderRadius: 32, overflow: 'hidden', backgroundColor: C.panel, ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <rect y={460} width={W} height={40} fill={C.panelLight} />
          {Array.from({length: 12}, (_, i) => {
            const x = (((i * 110 - t * 380 * jog) % (W + 110)) + W + 110) % (W + 110) - 60;
            return <rect key={i} x={x} y={470} width={50} height={8} rx={4} fill="rgba(255,255,255,0.18)" />;
          })}
          <Runner x={390} y={310} phase={t * (3 + 6 * jog)} scale={1.0} />
          {Array.from({length: puffs}, (_, i) => {
            const l = (t * (0.35 + 0.35 * jog) + i / puffs) % 1;
            return (
              <CO2
                key={i}
                x={MOUTH.x + 40 + l * 480}
                y={MOUTH.y - l * 90 + Math.sin(l * 8 + i) * 18}
                s={0.6 + l * 0.2}
                rot={l * 140 + i * 40}
                opacity={progress(frame, fps, 0.6, 1.2) * Math.sin(Math.PI * l)}
              />
            );
          })}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Metabolisme" style={{position: 'absolute', left: 80, right: 80, top: 975, display: 'flex', alignItems: 'center', gap: 30, ...appear(frame, fps, 3.07, 20)}}>
        <div>
          <div style={{...bodyStyle, fontSize: 38, color: C.text}}>laju metabolisme</div>
          <div style={{width: BAR, height: 46, borderRadius: 23, backgroundColor: C.panel, overflow: 'hidden', marginTop: 8}}>
            <div style={{width: (BAR * rate) / 7, height: '100%', borderRadius: 23, backgroundColor: C.energy}} />
          </div>
        </div>
        <div style={{...bigText(110, C.energy), scale: pop(frame, fps, 4.73)}}>×{Math.round(rate)}</div>
      </Interactive.Div>
      <Interactive.Div
        name="40 gram"
        style={{position: 'absolute', left: 80, right: 80, top: 1140, borderRadius: 32, backgroundColor: C.panel, padding: '22px 40px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, ...appear(frame, fps, 8.31)}}
      >
        <div style={{...bigText(110, C.co2), opacity: progress(frame, fps, 9.9, 10.1)}}>+{Math.round(grams)} g</div>
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 44, color: C.text}}>karbon ekstra</div>
          <div style={{...bodyStyle, fontSize: 34}}>per 1 jam jogging</div>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Jangan"
        style={{position: 'absolute', left: 80, right: 80, top: 1350, borderRadius: 32, backgroundColor: 'rgba(255,82,82,0.14)', border: `5px solid ${C.danger}`, padding: '22px 36px', boxSizing: 'border-box', ...appear(frame, fps, 12.45)}}
      >
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 48, color: C.text}}>
          <span style={{color: C.danger}}>✗</span> sengaja napas cepat-cepat
        </div>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 42, color: C.danger, marginTop: 6, ...appear(frame, fps, 15.42, 12)}}>→ bukan bakar lemak, malah pusing!</div>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1600, ...appear(frame, fps, 3.0, 10)}}>
        Meerman & Brown, BMJ 2014
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Langkah lari" src={staticFile('sfx/langkah-lari.wav')} volume={0.3} />
        <Audio name="Hembus" src={staticFile('sfx/hembus-napas.wav')} from={2.6 * fps} volume={0.3} />
        <Audio name="Naik" src={staticFile('sfx/whoosh.wav')} from={4.6 * fps} volume={0.35} />
        <Audio name="x7" src={staticFile('sfx/ding.wav')} from={5.15 * fps} volume={0.3} />
        <Audio name="Hembus 2" src={staticFile('sfx/hembus-napas.wav')} from={6.4 * fps} volume={0.3} />
        <Audio name="40 g" src={staticFile('sfx/koin.wav')} from={10.6 * fps} volume={0.3} />
        <Audio name="Jangan" src={staticFile('sfx/stempel.wav')} from={12.45 * fps} volume={0.4} />
        <Audio name="Pusing" src={staticFile('sfx/hipnosis.wav')} from={15.3 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lemak-hilang/07-olahraga.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Olahraga = Interactive.create({
  Component: OlahragaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
