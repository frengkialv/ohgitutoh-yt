import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brain, Cabinet, MemoryCard, Tag, Zzz} from '../illustrations';
import {appear, C, FONT_BODY, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Penyebab (0.33) kedua, (0.74) hipokampus. (1.50) Ini (2.56) bagian otak yang memindahkan (3.49) ingatan (4.17) baru
// (4.55) ke penyimpanan (4.86) jangka (5.48) panjang. (5.85) Hipokampus (6.67) diduga (7.34) termasuk bagian yang paling (8.68)
// telat (8.99) bangun. (9.29) Jadi (9.98) saat kita sudah melek, (10.96) mimpinya (11.70) cuma mampir (12.39) sebentar (12.74) di
// ingatan jangka (13.55) pendek, (13.90) lalu (14.57) menguap. (14.80)"
const W = 960;
const H = 600;
const BX = 360;
const BY = 300;
const BS = 1.15;
const HIPPO = {x: BX + 10 * BS, y: BY + 40 * BS};
const CAB = {x: 830, y: 300};

const HipokampusInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const carry = progress(frame, fps, 3.6, 5.6);
  const drawer = progress(frame, fps, 4.9, 5.3) * (1 - progress(frame, fps, 5.7, 6.0));
  const sleepAll = progress(frame, fps, 6.67, 7.0);
  const cortexWake = progress(frame, fps, 7.9, 8.6);
  const dim = sleepAll * (1 - cortexWake);
  const hippoDim = sleepAll;
  const cardX = HIPPO.x + (CAB.x - HIPPO.x) * carry;
  const cardY = HIPPO.y + (CAB.y - 60 - HIPPO.y) * carry - Math.sin(carry * Math.PI) * 120;
  // lower panel: the dream drops into short-term memory, finds the cabinet locked, and evaporates
  const inBox = progress(frame, fps, 11.7, 12.2);
  const evap = progress(frame, fps, 14.8, 15.6);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.hippo, ...appear(frame, fps, 0.33)}}>
          Penyebab 2
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.5, 40)}}>
          Si <span style={{color: C.hippo}}>hipokampus</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Otak" style={{...panelStyle(430, H), ...appear(frame, fps, 0.3, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Brain x={BX} y={BY} s={BS} dim={dim} hippoGlow={progress(frame, fps, 1.5, 2.0) * (1 - sleepAll)} hippoDim={hippoDim} />
          <g opacity={progress(frame, fps, 1.6, 2.0)}>
            <path d={`M ${HIPPO.x} ${HIPPO.y + 50} L ${HIPPO.x - 40} 520`} stroke={C.hippo} strokeWidth={5} />
            <Tag x={HIPPO.x - 40} y={540} text="hipokampus" center size={32} color={C.hippo} />
          </g>
          <g opacity={progress(frame, fps, 4.86, 5.2)}>
            <Cabinet x={CAB.x} y={CAB.y} s={0.72} open={drawer} />
            <Tag x={CAB.x} y={430} text="jangka panjang" center size={28} color={C.accent} />
          </g>
          {carry > 0 && carry < 1 ? <MemoryCard x={cardX} y={cardY} s={0.75} rot={-8 + carry * 16} color={C.accent} /> : null}
          <Zzz x={HIPPO.x + 40} y={HIPPO.y - 30} t={t} s={1.1} opacity={progress(frame, fps, 7.0, 7.3)} />
          <Tag x={HIPPO.x + 150} y={120} text="telat bangun!" center size={32} color={C.hippo} scale={pop(frame, fps, 8.99)} />
          <Tag x={BX - 140} y={80} text="otak lain: sudah bangun" center size={26} color={C.muted} scale={pop(frame, fps, 8.2) * (1 - progress(frame, fps, 8.9, 9.0))} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Jangka pendek" style={{...panelStyle(1070, 430), ...appear(frame, fps, 9.98, 30)}}>
        <svg width={W} height={430} viewBox={`0 0 ${W} 430`}>
          {/* short-term memory: a small tray */}
          <rect x={70} y={140} width={300} height={200} rx={24} fill={C.night} stroke={C.dream} strokeWidth={5} strokeDasharray="18 12" />
          <text x={220} y={390} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={30} fill={C.dream}>
            jangka pendek
          </text>
          <MemoryCard x={220} y={240 - (1 - inBox) * 160 - evap * 60} s={1.1} rot={-6} opacity={inBox * (1 - evap)} />
          {evap > 0 && evap < 1
            ? [0, 1, 2].map((i) => (
                <path
                  key={i}
                  d={`M ${190 + i * 30} ${200 - evap * 80} q 12 -16 0 -32 q -12 -16 0 -32`}
                  fill="none"
                  stroke={C.dream}
                  strokeWidth={6}
                  strokeLinecap="round"
                  opacity={1 - evap}
                />
              ))
            : null}
          {/* the way to long-term storage is shut */}
          <g opacity={progress(frame, fps, 12.6, 13.0)}>
            <path d="M 400 240 L 610 240" stroke={C.muted} strokeWidth={8} strokeDasharray="20 14" strokeLinecap="round" />
            <path d="M 590 220 L 614 240 L 590 260" fill="none" stroke={C.muted} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            <Cabinet x={760} y={235} s={0.7} locked={progress(frame, fps, 13.3, 13.6)} />
          </g>
          <Tag x={220} y={70} text="menguap!" center size={34} color={C.danger} scale={pop(frame, fps, 14.8)} />
        </svg>
        <div style={{position: 'absolute', left: 40, top: 30, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 32, color: C.muted, opacity: progress(frame, fps, 10.96, 11.3) * (1 - progress(frame, fps, 14.6, 14.8))}}>
          sudah melek → mimpi mampir sebentar…
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Penyebab" src={staticFile('sfx/page-turn.wav')} from={0.33 * fps} volume={0.35} />
        <Audio name="Hipokampus" src={staticFile('sfx/kedip.wav')} from={1.5 * fps} volume={0.3} />
        <Audio name="Antar" src={staticFile('sfx/whoosh.wav')} from={3.6 * fps} volume={0.35} />
        <Audio name="Laci" src={staticFile('sfx/stempel.wav')} from={5.6 * fps} volume={0.25} />
        <Audio name="Telat" src={staticFile('sfx/kedip.wav')} from={8.99 * fps} volume={0.3} />
        <Audio name="Mampir" src={staticFile('sfx/page-turn.wav')} from={11.7 * fps} volume={0.3} />
        <Audio name="Terkunci" src={staticFile('sfx/stempel.wav')} from={13.3 * fps} volume={0.3} />
        <Audio name="Menguap" src={staticFile('sfx/poof.wav')} from={14.8 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lupa-mimpi/05-hipokampus.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Hipokampus = Interactive.create({
  Component: HipokampusInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
