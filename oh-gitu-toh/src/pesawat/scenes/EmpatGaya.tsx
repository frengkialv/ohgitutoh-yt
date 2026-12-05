import {Audio} from '@remotion/media';
import type {CSSProperties} from 'react';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Airliner, ForceArrow, SkyClouds} from '../illustrations';
import {appear, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Rahasianya ada pada empat gaya. (→2.83) Berat menarik pesawat ke bawah, (→4.36) mesin mendorongnya
// ke depan, (→5.68) hambatan udara menahannya ke belakang, (→7.69) dan sayap menghasilkan (→8.46) gaya angkat ke atas. (9.12)"
const CX = 540;
const CY = 1040;
const THICK = 30;
const H = THICK * 2.6;

// Wrapper that puts a ForceArrow's tail at (x, y) and points it `deg` degrees clockwise from "right".
const arrowAt = (x: number, y: number, deg: number): CSSProperties => ({
  position: 'absolute',
  left: x,
  top: y - H / 2,
  transformOrigin: `0px ${H / 2}px`,
  rotate: `${deg}deg`,
});

const EmpatGayaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const grow = (at: number) => progress(frame, fps, at, at + 0.6);
  const bob = Math.sin(t * 2.2) * 6;
  const liftBoost = 1 + 0.25 * progress(frame, fps, 8.46, 9.2);
  return (
    <>
      <SkyClouds t={t} speed={160} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Rahasianya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Ada{' '}
          <span style={{display: 'inline-block', color: C.accent, scale: String(0.6 + 0.4 * pop(frame, fps, 1.46))}}>4</span>{' '}
          Gaya
        </Interactive.Div>
      </div>
      <Interactive.Div name="Panah angkat" style={arrowAt(CX, CY - 20, -90)}>
        <ForceArrow length={320 * liftBoost} color={C.lift} grow={grow(7.69)} thickness={THICK} />
      </Interactive.Div>
      <Interactive.Div name="Panah berat" style={arrowAt(CX, CY + 30, 90)}>
        <ForceArrow length={320} color={C.weight} grow={grow(2.83)} thickness={THICK} />
      </Interactive.Div>
      <Interactive.Div name="Panah dorong" style={arrowAt(800, CY + 6, 0)}>
        <ForceArrow length={200} color={C.thrust} grow={grow(4.36)} thickness={THICK} />
      </Interactive.Div>
      <Interactive.Div name="Panah hambatan" style={arrowAt(280, CY + 6, 180)}>
        <ForceArrow length={190} color={C.drag} grow={grow(5.68)} thickness={THICK} />
      </Interactive.Div>
      <Interactive.Div name="Pesawat" style={{position: 'absolute', left: CX - 260, top: CY - 100 + bob}}>
        <Airliner width={520} />
      </Interactive.Div>
      <Interactive.Div
        name="Label angkat"
        style={{position: 'absolute', left: 0, right: 0, top: 540 - 80 * (liftBoost - 1), display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.46)}}
      >
        <span style={{...chipStyle, backgroundColor: C.lift, color: C.bg}}>↑ Gaya Angkat</span>
      </Interactive.Div>
      <Interactive.Div
        name="Label berat"
        style={{position: 'absolute', left: 0, right: 0, top: 1400, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 2.83)}}
      >
        <span style={{...chipStyle, backgroundColor: C.weight}}>↓ Berat</span>
      </Interactive.Div>
      <Interactive.Div name="Label dorong" style={{position: 'absolute', right: 70, top: 1110, scale: pop(frame, fps, 4.61)}}>
        <span style={{...chipStyle, backgroundColor: C.thrust, color: C.bg}}>Dorong →</span>
      </Interactive.Div>
      <Interactive.Div name="Label hambatan" style={{position: 'absolute', left: 70, top: 1110, scale: pop(frame, fps, 5.68)}}>
        <span style={{...chipStyle, backgroundColor: C.drag, color: C.bg}}>← Hambatan</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Angin" src={staticFile('sfx/angin.wav')} volume={0.18} />
        <Audio name="SFX empat" src={staticFile('sfx/switch.wav')} from={1.46 * fps} volume={0.45} />
        <Audio name="SFX berat" src={staticFile('sfx/dentum-berat.wav')} from={2.83 * fps} volume={0.35} />
        <Audio name="SFX dorong" src={staticFile('sfx/whoosh.wav')} from={4.36 * fps} volume={0.35} />
        <Audio name="SFX hambatan" src={staticFile('sfx/whip.wav')} from={5.68 * fps} volume={0.35} />
        <Audio name="SFX angkat" src={staticFile('sfx/whoosh.wav')} from={7.69 * fps} volume={0.35} />
        <Audio name="Ding angkat" src={staticFile('sfx/ding.wav')} from={8.46 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pesawat/02-empat-gaya.mp3')} from={0.3 * fps} />
    </>
  );
};

export const EmpatGaya = Interactive.create({
  Component: EmpatGayaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
