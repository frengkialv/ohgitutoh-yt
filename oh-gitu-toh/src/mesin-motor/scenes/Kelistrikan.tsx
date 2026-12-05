import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Battery, BigPlug, Coil, SparkIcon} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, FONT_BODY, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Nah, sekarang giliran (→1.44) kelistrikan! (→2.42) Listrik dari (→3.01) aki (→3.32) cuma (→3.59) dua belas
// volt. (→4.84) [excited] Koil pengapian (→5.50) melipatgandakannya (→6.39) jadi (→6.61) belasan ribu (→7.32) volt, (→7.96) cukup
// kuat untuk (→8.76) melompati (→9.19) celah (→9.41) busi dan bikin (→10.24) percikan (→10.64) api! (10.9)"

// Layout: battery top-left → coil middle-left → big spark plug bottom-centre, joined by wires.
const BAT = {left: 110, top: 480, width: 300};
const COIL = {left: 150, top: 790, width: 220};
const PLUG = {left: 470, top: 1000, width: 200};
const LOW_WIRE = 'M 260 702 L 260 760 L 260 800';
const HT_WIRE = 'M 330 930 C 470 930 570 900 570 1004';

const KelistrikanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const lowOn = progress(frame, fps, 2.42, 2.9);
  const charge = progress(frame, fps, 5.5, 7.3);
  const highOn = progress(frame, fps, 7.32, 7.9);
  const volts = Math.round(interpolate(frame, [6.39 * fps, 7.32 * fps], [12, 15000], {...clamp, easing: (x) => x ** 3}));
  // The spark flickers on "melompati celah busi" and keeps firing through "percikan api".
  const flick = t >= 9.19 ? (Math.floor(t * 12) % 3 === 0 ? 0.35 : 1) * progress(frame, fps, 9.19, 9.3) : 0;
  const shown = volts < 1000 ? `${volts} V` : `±${volts.toLocaleString('id-ID')} V`;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Giliran listrik
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.0, 40)}}>
          Kelistrikan
        </Interactive.Div>
      </div>
      <Interactive.Div name="Kabel" style={{position: 'absolute', inset: 0}}>
        <svg width={1080} height={1920} style={{display: 'block'}}>
          <path d={LOW_WIRE} stroke="#3A3350" strokeWidth={12} fill="none" opacity={progress(frame, fps, 2.4, 2.8)} />
          <path
            d={LOW_WIRE}
            stroke={C.electric}
            strokeWidth={8}
            fill="none"
            strokeDasharray="6 26"
            strokeDashoffset={-t * 60}
            strokeLinecap="round"
            opacity={lowOn}
          />
          <path d={HT_WIRE} stroke="#3A3350" strokeWidth={20} fill="none" opacity={progress(frame, fps, 4.8, 5.2)} />
          <path
            d={HT_WIRE}
            stroke={C.electric}
            strokeWidth={14}
            fill="none"
            strokeDasharray="10 22"
            strokeDashoffset={-t * 420}
            strokeLinecap="round"
            opacity={highOn}
          />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Aki" style={{position: 'absolute', left: BAT.left, top: BAT.top, scale: pop(frame, fps, 2.42)}}>
        <Battery width={BAT.width} />
      </Interactive.Div>
      <Interactive.Div name="Label aki" style={{position: 'absolute', left: 460, top: 530, ...appear(frame, fps, 3.01, 15)}}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 46, color: C.text}}>Aki</div>
        <div style={{...bigText(64, C.electric), scale: pop(frame, fps, 3.59)}}>cuma 12 V</div>
      </Interactive.Div>
      <Interactive.Div name="Koil" style={{position: 'absolute', left: COIL.left, top: COIL.top, scale: pop(frame, fps, 4.84)}}>
        <Coil width={COIL.width} charge={charge} />
      </Interactive.Div>
      <Interactive.Div name="Label koil" style={{position: 'absolute', left: 620, top: 790, ...appear(frame, fps, 4.84, 15)}}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 46, color: C.text}}>Koil pengapian</div>
        <div style={{...bigText(72, C.electric), opacity: progress(frame, fps, 6.3, 6.5)}}>{shown}</div>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: C.accent, ...appear(frame, fps, 7.32, 10)}}>belasan ribu volt!</div>
      </Interactive.Div>
      <Interactive.Div name="Busi" style={{position: 'absolute', left: PLUG.left, top: PLUG.top, scale: pop(frame, fps, 7.96)}}>
        <BigPlug width={PLUG.width} spark={flick} />
      </Interactive.Div>
      <Interactive.Div name="Label busi" style={{position: 'absolute', left: 120, top: 1180, ...appear(frame, fps, 8.0, 15)}}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 46, color: C.text}}>Busi →</div>
      </Interactive.Div>
      <Interactive.Div name="Label celah" style={{position: 'absolute', left: 700, top: 1470, ...appear(frame, fps, 9.19, 15)}}>
        <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 42, color: C.muted}}>← celah busi</div>
      </Interactive.Div>
      <Interactive.Div
        name="Percikan api"
        style={{position: 'absolute', left: 80, top: 1640, right: 80, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.24)}}
      >
        <span style={{...chipStyle, fontSize: 56, color: C.bg, backgroundColor: C.spark, display: 'flex', alignItems: 'center', gap: 14}}>
          <SparkIcon size={44} color={C.bg} /> percikan api!
        </span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/switch.wav')} from={0.3 * fps} volume={0.4} />
        <Audio name="SFX aki" src={staticFile('sfx/blub.wav')} from={2.42 * fps} volume={0.4} />
        <Audio name="SFX 12 volt" src={staticFile('sfx/mouse-click.wav')} from={3.59 * fps} volume={0.4} />
        <Audio name="SFX koil" src={staticFile('sfx/blub.wav')} from={4.84 * fps} volume={0.4} />
        <Audio name="Dengung koil" src={staticFile('sfx/dengung.wav')} from={5.4 * fps} volume={0.5} />
        <Audio name="Ding volt" src={staticFile('sfx/ding.wav')} from={7.32 * fps} volume={0.3} />
        <Audio name="Zap 1" src={staticFile('sfx/zap.wav')} from={9.19 * fps} volume={0.5} />
        <Audio name="Zap 2" src={staticFile('sfx/zap.wav')} from={10.2 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/mesin-motor/05-kelistrikan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Kelistrikan = Interactive.create({
  Component: KelistrikanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
