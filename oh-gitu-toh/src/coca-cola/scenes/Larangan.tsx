import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Arrow, NoSign, SyrupJar, WineBottle} from '../illustrations';
import {appear, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Masalahnya, kota Atlanta kemudian melarang (2.26) minuman beralkohol.
// (→4.2) Pemberton pun mengganti anggurnya (→5.7) dengan sirup gula."
const LaranganInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const wineDim = 1 - 0.6 * progress(frame, fps, 5.16, 5.6);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Masalah Baru
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Alkohol Dilarang!
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Anggur"
        style={{
          position: 'absolute',
          left: 150,
          top: 700,
          ...appear(frame, fps, 0.6, 40),
          opacity: wineDim * progress(frame, fps, 0.6, 1.3),
        }}
      >
        <WineBottle height={440} />
      </Interactive.Div>
      <Interactive.Div
        name="Tanda dilarang"
        style={{position: 'absolute', left: 60, top: 760, opacity: wineDim, scale: pop(frame, fps, 2.26)}}
      >
        <NoSign size={340} />
      </Interactive.Div>
      <Interactive.Div name="Panah" style={{position: 'absolute', left: 440, top: 890, ...appear(frame, fps, 4.82, 0)}}>
        <Arrow width={160} color={C.accent} />
      </Interactive.Div>
      <Interactive.Div name="Sirup gula" style={{position: 'absolute', left: 640, top: 760, scale: pop(frame, fps, 5.96)}}>
        <SyrupJar width={320} fill={0.2 + 0.7 * progress(frame, fps, 6.0, 7.0)} />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1290,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <Interactive.Div name="Chip anggur" style={appear(frame, fps, 5.16)}>
          <span style={{...chipStyle, backgroundColor: C.panel, color: C.muted, textDecoration: 'line-through'}}>Anggur</span>
        </Interactive.Div>
        <Interactive.Div name="Panah kecil" style={appear(frame, fps, 5.5, 0)}>
          <Arrow width={90} color={C.muted} />
        </Interactive.Div>
        <Interactive.Div name="Chip sirup" style={{scale: pop(frame, fps, 5.96)}}>
          <span style={{...chipStyle, backgroundColor: C.accent, color: C.bg}}>Sirup gula</span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Tanpa alkohol"
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1440,
          display: 'flex',
          justifyContent: 'center',
          ...appear(frame, fps, 6.4),
        }}
      >
        <span style={{...chipStyle, backgroundColor: 'rgba(102,187,106,0.2)', border: `3px solid ${C.ok}`}}>Bebas alkohol</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX masalah" src={staticFile('sfx/page-turn.wav')} from={0.37 * fps} volume={0.4} />
        <Audio name="Stempel dilarang" src={staticFile('sfx/stempel.wav')} from={2.26 * fps} volume={0.55} />
        <Audio name="SFX ganti" src={staticFile('sfx/whoosh.wav')} from={4.82 * fps} volume={0.3} />
        <Audio name="SFX sirup" src={staticFile('sfx/denting-cangkir.wav')} from={5.96 * fps} volume={0.4} />
        <Audio name="SFX bebas alkohol" src={staticFile('sfx/ding.wav')} from={6.4 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/coca-cola/04-larangan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Larangan = Interactive.create({
  Component: LaranganInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
