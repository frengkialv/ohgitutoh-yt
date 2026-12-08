import {Audio} from '@remotion/media';
import {interpolate, interpolateColors, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CRUST_AT, Eye, SkyIcon} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, clamp, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Semalaman, (→1.24) airnya (→1.63) menguap. (→2.15) Yang (→2.68) tersisa (→3.05) cuma (→3.34) lendir,
// (→3.92) minyak, (→4.52) dan (→4.64) kotoran (→5.0) yang (→5.12) mengering (→5.44) dan (→5.56) mengeras. (→7.03)
// Jadilah... (→7.6) belek! (8.45)"
const WISPS = [0, 1, 2];

const MengeringInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const day = progress(frame, fps, 5.6, 7.0);
  const steam = progress(frame, fps, 1.4, 1.8) * (1 - progress(frame, fps, 4.0, 4.6));
  const wet = 1 - progress(frame, fps, 3.0, 5.8);
  const open = interpolate(t, [7.6, 7.8, 7.9, 8.2], [0, 0.6, 0.45, 1], clamp);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, backgroundColor: interpolateColors(day, [0, 1], [C.night, C.bg])}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 80% 15%, rgba(255,185,56,0.25), rgba(0,0,0,0) 55%)', opacity: day}} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Semalaman…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.24, 40)}}>
          Airnya <span style={{color: C.tear}}>menguap</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Langit" style={{position: 'absolute', right: 70, top: 90, scale: 0.75, ...appear(frame, fps, 0.1)}}>
        <SkyIcon size={170} day={day} />
      </Interactive.Div>
      <Interactive.Div name="Mata" style={{position: 'absolute', left: 60, top: 470, ...appear(frame, fps, 0.2, 30)}}>
        <Eye
          width={960}
          open={open}
          crust={interpolate(t, [3.0, 5.8], [0.9, 1.15], clamp)}
          crustWet={wet}
          overlay={WISPS.map((i) => {
            const phase = (t * 0.7 + i / 3) % 1;
            const x = CRUST_AT[0] - 12 + i * 14;
            const y = CRUST_AT[1] - 20 - phase * 120;
            return (
              <path
                key={i}
                d={`M${x} ${y + 40} q -14 -10 0 -20 q 14 -10 0 -20`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={6}
                strokeLinecap="round"
                opacity={steam * Math.sin(Math.PI * phase) * 0.85}
              />
            );
          })}
        />
      </Interactive.Div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1110, display: 'flex', justifyContent: 'center', gap: 20}}>
        {[
          {name: 'lendir', color: C.mucus, at: 3.34},
          {name: 'minyak', color: C.oil, at: 3.92},
          {name: 'kotoran', color: C.dust, at: 4.64},
        ].map((c) => (
          <Interactive.Div key={c.name} name={`Chip ${c.name}`} style={{scale: pop(frame, fps, c.at)}}>
            <span style={{...chipStyle, color: C.bg, backgroundColor: c.color}}>{c.name}</span>
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div name="Kering keras" style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center', gap: 28}}>
        <span style={{...bigText(72, C.crust), scale: pop(frame, fps, 5.12)}}>mengering</span>
        <span style={{...bigText(72, C.text), opacity: progress(frame, fps, 5.44, 5.6)}}>&</span>
        <span style={{...bigText(72, C.crustDark), scale: pop(frame, fps, 5.56)}}>mengeras</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1400, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Interactive.Div name="Jadilah" style={{...bodyStyle, fontSize: 60, ...appear(frame, fps, 7.03, 20)}}>
          Jadilah…
        </Interactive.Div>
        <Interactive.Div name="Belek" style={{...bigText(170, C.crust), scale: pop(frame, fps, 7.6), rotate: '-4deg'}}>
          BELEK!
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.35} />
        <Audio name="Uap" src={staticFile('sfx/uap.wav')} from={1.4 * fps} volume={0.35} />
        <Audio name="Lendir" src={staticFile('sfx/blub.wav')} from={3.34 * fps} volume={0.35} />
        <Audio name="Minyak" src={staticFile('sfx/blub.wav')} from={3.92 * fps} volume={0.35} />
        <Audio name="Kotoran" src={staticFile('sfx/blub.wav')} from={4.64 * fps} volume={0.35} />
        <Audio name="Mengeras" src={staticFile('sfx/stempel.wav')} from={5.56 * fps} volume={0.35} />
        <Audio name="Pagi" src={staticFile('sfx/alarm.wav')} from={6.0 * fps} volume={0.2} />
        <Audio name="Belek" src={staticFile('sfx/whip.wav')} from={7.45 * fps} volume={0.35} />
        <Audio name="Ding belek" src={staticFile('sfx/ding.wav')} from={7.6 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/belek/06-mengering.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Mengering = Interactive.create({
  Component: MengeringInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
