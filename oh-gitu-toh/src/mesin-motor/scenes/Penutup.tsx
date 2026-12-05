import {Audio} from '@remotion/media';
import React from 'react';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {AirIcon, FuelDrop, Motorbike, SparkIcon} from '../illustrations';
import {appear, bigText, bodyStyle, C, clamp, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (→0.66) motor bisa jalan (→1.57) karena (→1.84) bensin (→2.19) dicampur (→2.58) udara, (→3.16)
// dipadatkan, (→3.96) lalu (→4.22) dibakar (→4.66) percikan listrik dari (→5.58) busi. (→6.08) Ledakan kecil yang terjadi
// (→7.65) terus-menerus inilah yang (→8.72) memutar (→9.14) roda. (9.6) (→10.71) [excited] Oh, gitu toh!"
const ROWS = [
  {at: 1.84, text: 'Bensin + udara dicampur', color: C.fuel},
  {at: 3.16, text: 'Dipadatkan piston', color: C.accent},
  {at: 4.22, text: 'Dibakar percikan busi', color: C.spark},
  {at: 6.08, text: 'Ledakan memutar roda', color: C.fire},
] as const;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const outro = progress(frame, fps, 10.15, 10.45);
  const keep = {opacity: 1 - outro};
  const wobble = Math.sin((t - 10.6) * 9) * 4 * (1 - progress(frame, fps, 10.6, 11.6));
  const ride = interpolate(frame, [8.4 * fps, 10.2 * fps], [-760, 1180], clamp);
  const icon = (i: number): React.ReactNode => {
    if (i === 0)
      return (
        <div style={{display: 'flex', alignItems: 'center', gap: 4}}>
          <FuelDrop size={44} />
          <AirIcon size={62} t={t} />
        </div>
      );
    if (i === 1) return <div style={bigText(70, C.accent)}>⇕</div>;
    if (i === 2) return <SparkIcon size={60} />;
    return (
      <svg width={100} height={100} viewBox="-50 -50 100 100">
        <path
          d={`M${Array.from({length: 16})
            .map((_, k) => {
              const r = k % 2 ? 20 : 46;
              const a = (k * Math.PI) / 8;
              return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
            })
            .join(' L')} Z`}
          fill={C.fire}
        />
        <circle r={14} fill={C.fireLight} />
      </svg>
    );
  };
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
      <div style={{position: 'absolute', left: 80, right: 80, top: 470, display: 'flex', flexDirection: 'column', gap: 26, ...keep}}>
        {ROWS.map((r, i) => (
          <Interactive.Div
            key={r.text}
            name={`Ringkasan ${i + 1}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              padding: '18px 28px',
              borderRadius: 28,
              backgroundColor: C.panel,
              borderLeft: `10px solid ${r.color}`,
              ...appear(frame, fps, r.at, 30),
            }}
          >
            <div style={{width: 130, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{icon(i)}</div>
            <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 50, color: C.text, whiteSpace: 'nowrap'}}>
              <span style={{color: r.color}}>{i + 1}.</span> {r.text}
            </div>
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div name="Motor melaju" style={{position: 'absolute', left: ride, top: 1260, ...keep}}>
        <Motorbike width={640} wheel={t * 1100} engineGlow={0.4 + 0.3 * Math.sin(t * 30)} />
      </Interactive.Div>
      <Interactive.Div
        name="Maskot"
        style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.55), rotate: `${wobble}deg`}}
      >
        <Maskot height={460} />
      </Interactive.Div>
      <Interactive.Div
        name="Oh gitu toh"
        style={{position: 'absolute', left: 80, right: 80, top: 1150, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.71)}}
      >
        <span
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 110,
            color: C.bg,
            backgroundColor: C.accent,
            borderRadius: 40,
            padding: '6px 48px',
            rotate: '-3deg',
          }}
        >
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Ajakan"
        style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1380, textAlign: 'center', ...appear(frame, fps, 11.6)}}
      >
        Follow untuk fakta unik lainnya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Baris 1" src={staticFile('sfx/mouse-click.wav')} from={1.84 * fps} volume={0.4} />
        <Audio name="Baris 2" src={staticFile('sfx/mouse-click.wav')} from={3.16 * fps} volume={0.4} />
        <Audio name="Baris 3" src={staticFile('sfx/zap.wav')} from={4.22 * fps} volume={0.3} />
        <Audio name="Baris 4" src={staticFile('sfx/duar.wav')} from={6.08 * fps} volume={0.3} />
        <Audio name="Motor lewat" src={staticFile('sfx/motor-lewat.wav')} from={8.2 * fps} volume={0.45} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={10.45 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={10.71 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/mesin-motor/08-penutup.mp3')} from={0.3 * fps} />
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
