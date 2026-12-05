import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Airfoil, ForceArrow, SkyClouds} from '../illustrations';
import {appear, bodyStyle, C, cardStyle, chipStyle, clamp, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Coba lihat penampang sayapnya. (→2.55) Bentuknya melengkung, (→3.93) dan dipasang sedikit mendongak. (4.77)
// (→5.79) Saat menembus udara, (→7.1) sayap membelokkan aliran udara ke bawah. (8.6) (→9.63) Karena sayap mendorong udara
// ke bawah, (→11.57) udara pun balik mendorong sayap ke atas. (13.0)"
const SayapInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const zoom = interpolate(frame, [0.6 * fps, 1.6 * fps], [0.25, 1], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const chipsOut = 1 - progress(frame, fps, 8.2, 8.5);
  const downOut = 1 - progress(frame, fps, 9.3, 9.6);
  const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 22};
  const label: React.CSSProperties = {fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 46, width: 210};
  return (
    <>
      <SkyClouds t={t} speed={60} opacity={0.06} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Penampang Sayap
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Rahasia Sayap
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Penampang sayap"
        style={{position: 'absolute', left: 40, top: 610, scale: zoom, opacity: progress(frame, fps, 0.6, 1.0)}}
      >
        <Airfoil
          width={1000}
          t={t}
          flow={progress(frame, fps, 5.79, 6.6)}
          aoa={8 * progress(frame, fps, 4.33, 5.2)}
          deflect={progress(frame, fps, 7.42, 8.8)}
          camber={progress(frame, fps, 3.0, 3.9)}
          down={progress(frame, fps, 8.4, 9.2)}
          lift={progress(frame, fps, 12.27, 13.1)}
        />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1300,
          display: 'flex',
          justifyContent: 'center',
          gap: 24,
          opacity: chipsOut,
        }}
      >
        <Interactive.Div name="Chip melengkung" style={{scale: pop(frame, fps, 3.0)}}>
          <span style={{...chipStyle, backgroundColor: C.accent, color: C.bg}}>Melengkung</span>
        </Interactive.Div>
        <Interactive.Div name="Chip mendongak" style={{scale: pop(frame, fps, 4.77)}}>
          <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.sky}`}}>Sedikit mendongak ↗</span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Chip udara ke bawah"
        style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.6), opacity: downOut}}
      >
        <span style={{...chipStyle, backgroundColor: C.sky, color: C.bg}}>Udara dibelokkan ke bawah ↓</span>
      </Interactive.Div>
      <Interactive.Div
        name="Kartu aksi reaksi"
        style={{...cardStyle, top: 1290, flexDirection: 'column', alignItems: 'stretch', gap: 18, ...appear(frame, fps, 9.63)}}
      >
        <div style={row}>
          <div style={{width: 60, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{rotate: '90deg'}}>
              <ForceArrow length={90} color={C.thrust} grow={progress(frame, fps, 9.9, 10.5)} thickness={20} />
            </div>
          </div>
          <div style={{...label, color: C.thrust}}>AKSI</div>
          <div style={{...bodyStyle, fontSize: 42, color: C.text, ...appear(frame, fps, 9.98, 10)}}>Sayap dorong udara ↓</div>
        </div>
        <div style={{...row, ...appear(frame, fps, 11.57)}}>
          <div style={{width: 60, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{rotate: '-90deg'}}>
              <ForceArrow length={90} color={C.lift} grow={progress(frame, fps, 12.27, 12.9)} thickness={20} />
            </div>
          </div>
          <div style={{...label, color: C.lift}}>REAKSI</div>
          <div style={{...bodyStyle, fontSize: 42, color: C.text, ...appear(frame, fps, 11.99, 10)}}>Udara dorong sayap ↑</div>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX zoom" src={staticFile('sfx/whoosh.wav')} from={0.5 * fps} volume={0.35} />
        <Audio name="SFX melengkung" src={staticFile('sfx/switch.wav')} from={3.0 * fps} volume={0.45} />
        <Audio name="SFX mendongak" src={staticFile('sfx/mouse-click.wav')} from={4.77 * fps} volume={0.45} />
        <Audio name="Angin" src={staticFile('sfx/angin.wav')} from={5.6 * fps} volume={0.35} />
        <Audio name="SFX dibelokkan" src={staticFile('sfx/whoosh.wav')} from={7.42 * fps} volume={0.3} />
        <Audio name="SFX aksi" src={staticFile('sfx/whip.wav')} from={9.63 * fps} volume={0.35} />
        <Audio name="SFX reaksi" src={staticFile('sfx/whip.wav')} from={11.57 * fps} volume={0.35} />
        <Audio name="Ding ke atas" src={staticFile('sfx/ding.wav')} from={13.0 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pesawat/03-sayap.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Sayap = Interactive.create({
  Component: SayapInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
