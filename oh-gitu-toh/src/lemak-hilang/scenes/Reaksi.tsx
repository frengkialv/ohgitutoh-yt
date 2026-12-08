import {Audio} from '@remotion/media';
import React from 'react';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CO2, FatDrop, H2O, O2} from '../illustrations';
import {appear, bigText, bodyStyle, C, clamp, easeOut, FONT_HEAD, headerBox, kickerStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Hasilnya cuma dua: (0.78) karbon dioksida (1.93) dan air. (2.12) Contohnya, (2.69) untuk membakar sepuluh
// (4.22) kilogram lemak, (4.83) tubuh butuh dua (5.90) puluh sembilan kilogram oksigen. (6.98) Hasilnya, (7.59) dua (8.65)
// puluh delapan kilogram karbon dioksida, (9.98) dan sebelas (10.86) kilogram air. (11.56)"
// Source: Meerman & Brown, BMJ 2014 — 10 kg fat + 29 kg O2 → 28 kg CO2 + 11 kg H2O.
type Item = {key: string; kg: number; label: string; color: string; at: number; icon: React.ReactNode};
const ICON = 120;
const INPUTS: Item[] = [
  {key: 'lemak', kg: 10, label: 'lemak', color: C.fat, at: 4.22, icon: <FatDrop x={60} y={60} r={44} />},
  {key: 'oksigen', kg: 29, label: 'oksigen', color: C.oxygen, at: 5.9, icon: <O2 x={60} y={60} s={1.25} />},
];
const OUTPUTS: Item[] = [
  {key: 'co2', kg: 28, label: 'karbon dioksida', color: C.co2, at: 8.65, icon: <CO2 x={60} y={60} s={0.9} />},
  {key: 'air', kg: 11, label: 'air', color: C.water, at: 10.86, icon: <H2O x={60} y={48} s={1.1} />},
];

const Card: React.FC<{item: Item; frame: number; fps: number}> = ({item, frame, fps}) => {
  const n = interpolate(frame, [item.at * fps, (item.at + 0.5) * fps], [0, item.kg], {...clamp, easing: easeOut});
  return (
    <div style={{flex: 1, height: 220, borderRadius: 28, backgroundColor: C.panel, border: `5px solid ${item.color}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box', scale: pop(frame, fps, item.at)}}>
      <svg width={ICON} height={ICON} viewBox="0 0 120 120" style={{flexShrink: 0}}>
        {item.icon}
      </svg>
      <div>
        <div style={bigText(76, item.color)}>{Math.round(n)} kg</div>
        <div style={{...bodyStyle, fontSize: 34, color: C.text, lineHeight: 1.1}}>{item.label}</div>
      </div>
    </div>
  );
};

const ReaksiInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Hasil pembakaran
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 84, ...appear(frame, fps, 0.3, 40)}}>
          <span style={{color: C.co2}}>CO₂</span> + <span style={{color: C.water}}>air</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Contoh" style={{position: 'absolute', left: 80, right: 80, top: 450, ...appear(frame, fps, 2.69, 20)}}>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 46, color: C.muted}}>Contoh: membakar 10 kg lemak</div>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 540, display: 'flex', gap: 24, alignItems: 'center'}}>
        <Card item={INPUTS[0]} frame={frame} fps={fps} />
        <div style={{...bigText(70, C.muted), opacity: progress(frame, fps, 5.6, 5.9)}}>+</div>
        <Card item={INPUTS[1]} frame={frame} fps={fps} />
      </div>
      <Interactive.Div name="Panah" style={{position: 'absolute', left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, ...appear(frame, fps, 7.4, 20)}}>
        <div style={bigText(90, C.energy)}>↓</div>
        <div style={{...bodyStyle, color: C.energy, fontSize: 44, fontWeight: 800}}>dibakar, jadi…</div>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 930, display: 'flex', gap: 24, alignItems: 'center'}}>
        <Card item={OUTPUTS[0]} frame={frame} fps={fps} />
        <div style={{...bigText(70, C.muted), opacity: progress(frame, fps, 10.6, 10.86)}}>+</div>
        <Card item={OUTPUTS[1]} frame={frame} fps={fps} />
      </div>
      <Interactive.Div name="Cek massa" style={{position: 'absolute', left: 0, right: 0, top: 1210, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 11.56, 20)}}>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 46, color: C.text, backgroundColor: C.panel, borderRadius: 24, padding: '12px 32px'}}>
          10 + 29 = <span style={{color: C.accent}}>39 kg</span> = 28 + 11 ✓
        </div>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1580, ...appear(frame, fps, 3.0, 10)}}>
        Angka dari Meerman & Brown, BMJ 2014
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="CO2 + air" src={staticFile('sfx/whoosh.wav')} from={0.3 * fps} volume={0.3} />
        <Audio name="Lemak" src={staticFile('sfx/koin.wav')} from={4.22 * fps} volume={0.3} />
        <Audio name="Oksigen" src={staticFile('sfx/koin.wav')} from={5.9 * fps} volume={0.3} />
        <Audio name="Dibakar" src={staticFile('sfx/api.wav')} from={7.4 * fps} volume={0.3} />
        <Audio name="CO2" src={staticFile('sfx/koin.wav')} from={8.65 * fps} volume={0.3} />
        <Audio name="Air" src={staticFile('sfx/koin.wav')} from={10.86 * fps} volume={0.3} />
        <Audio name="Cek" src={staticFile('sfx/ding.wav')} from={11.56 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lemak-hilang/04-reaksi.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Reaksi = Interactive.create({
  Component: ReaksiInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
