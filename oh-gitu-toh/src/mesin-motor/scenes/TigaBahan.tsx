import {Audio} from '@remotion/media';
import React from 'react';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {AirIcon, FuelDrop, SparkIcon} from '../illustrations';
import {appear, bigText, C, FONT_BODY, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Supaya mesin bisa (→1.08) hidup, (→1.65) butuh (→1.99) tiga (→2.18) bahan: (→2.98) bensin, (→3.60) udara,
// (→4.47) dan (→5.03) percikan (→5.42) api. (→6.15) Kurang (→6.58) satu (→6.88) aja, (→7.50) mesinnya (→7.89) nggak bakal (→8.22) nyala! (8.6)"
const NODES = [
  {name: 'Bensin', x: 540, y: 660, color: C.fuel, at: 2.98},
  {name: 'Udara', x: 260, y: 1150, color: C.air, at: 3.6},
  {name: 'Api', x: 820, y: 1150, color: C.spark, at: 5.03},
] as const;

const TigaBahanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const lost = progress(frame, fps, 6.58, 7.0);
  const dead = progress(frame, fps, 7.89, 8.2);
  const alive = progress(frame, fps, 5.42, 5.9) * (1 - dead);
  const icon = (i: number): React.ReactNode =>
    i === 0 ? <FuelDrop size={110} /> : i === 1 ? <AirIcon size={150} t={t} /> : <SparkIcon size={110} />;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Syarat mesin hidup
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.65, 40)}}>
          3 Bahan Wajib
        </Interactive.Div>
      </div>
      <Interactive.Div name="Segitiga" style={{position: 'absolute', inset: 0, opacity: progress(frame, fps, 2.18, 2.8)}}>
        <svg width={1080} height={1920} style={{display: 'block'}}>
          {NODES.map((a, i) => {
            const b = NODES[(i + 1) % 3];
            const broken = (i === 1 || i === 2) && lost > 0;
            return (
              <line
                key={a.name}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={broken ? C.danger : C.steel}
                strokeWidth={10}
                strokeDasharray="22 18"
                strokeDashoffset={-t * 60}
                opacity={broken ? 1 - 0.7 * lost : 0.8}
              />
            );
          })}
        </svg>
      </Interactive.Div>
      {NODES.map((n, i) => {
        const gone = i === 2 ? lost : 0;
        return (
          <Interactive.Div
            key={n.name}
            name={`Bahan ${n.name}`}
            style={{
              position: 'absolute',
              left: n.x - 140,
              top: n.y - 140,
              width: 280,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              scale: pop(frame, fps, n.at),
              opacity: 1 - 0.75 * gone,
              translate: `${gone > 0 && gone < 1 ? Math.sin(t * 70) * 10 : 0}px 0px`,
            }}
          >
            <div
              style={{
                width: 280,
                height: 280,
                borderRadius: '50%',
                backgroundColor: C.panel,
                border: `10px solid ${n.color}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 ${40 * alive}px ${n.color}`,
              }}
            >
              {icon(i)}
            </div>
            <div style={{...bigText(58, n.color), marginTop: 10}}>{n.name}</div>
            {i === 2 ? (
              <div
                style={{
                  position: 'absolute',
                  top: 40,
                  ...bigText(220, C.danger),
                  scale: pop(frame, fps, 6.58),
                  textShadow: '0 8px 0 rgba(0,0,0,0.5)',
                }}
              >
                ✕
              </div>
            ) : null}
          </Interactive.Div>
        );
      })}
      <Interactive.Div
        name="Status mesin"
        style={{position: 'absolute', left: 0, right: 0, top: 930, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 5.42)}}
      >
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 64,
            color: C.bg,
            backgroundColor: dead > 0.5 ? C.danger : C.ok,
            borderRadius: 24,
            padding: '6px 34px',
            boxShadow: `0 0 ${50 * alive}px ${C.ok}`,
            scale: 1 + 0.15 * (pop(frame, fps, 7.89, 0.4) - progress(frame, fps, 8.1, 8.4)) * (dead > 0 ? 1 : 0),
          }}
        >
          {dead > 0.5 ? 'MATI' : 'NYALA!'}
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Kurang satu"
        style={{position: 'absolute', left: 80, right: 80, top: 1460, textAlign: 'center', ...appear(frame, fps, 6.15, 20)}}
      >
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 56, color: C.text}}>
          Kurang satu aja → <span style={{color: C.danger}}>nggak nyala!</span>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} volume={0.35} />
        <Audio name="SFX segitiga" src={staticFile('sfx/whip.wav')} from={2.18 * fps} volume={0.3} />
        <Audio name="Bensin" src={staticFile('sfx/blub.wav')} from={2.98 * fps} volume={0.45} />
        <Audio name="Udara" src={staticFile('sfx/whoosh.wav')} from={3.6 * fps} volume={0.35} />
        <Audio name="Api" src={staticFile('sfx/zap.wav')} from={5.03 * fps} volume={0.4} />
        <Audio name="Nyala" src={staticFile('sfx/ding.wav')} from={5.42 * fps} volume={0.35} />
        <Audio name="Silang" src={staticFile('sfx/stempel.wav')} from={6.58 * fps} volume={0.45} />
        <Audio name="Mati" src={staticFile('sfx/dentum-berat.wav')} from={7.89 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/mesin-motor/02-tiga-bahan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const TigaBahan = Interactive.create({
  Component: TigaBahanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
