import {Audio} from '@remotion/media';
import type {CSSProperties} from 'react';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {appear, bigText, C, FONT_BODY, headerBox, kickerStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "HIV menular (0.69) lewat darah, (1.10) hubungan seks (1.84) tanpa pengaman, jarum (2.81) suntik bergantian, dan dari (4.14)
// ibu ke bayi. HIV (5.42) tidak menular (5.89) lewat salaman, (6.32) pelukan, (6.94) makan (7.57) bersama, atau gigitan (8.60) nyamuk.
// Satu-satunya (9.80) cara untuk tahu adalah tes HIV. (11.00) Di Indonesia, (11.54) tes dan obat ARV bisa didapat gratis (13.48) di fasilitas
// kesehatan pemerintah, seperti puskesmas. (15.30)"
const YES = [
  {at: 1.1, text: 'darah'},
  {at: 1.84, text: 'seks tanpa pengaman'},
  {at: 2.81, text: 'jarum suntik bergantian'},
  {at: 4.14, text: 'ibu ke bayi'},
] as const;
const NO = [
  {at: 6.32, text: 'salaman'},
  {at: 6.94, text: 'pelukan'},
  {at: 7.57, text: 'makan bersama'},
  {at: 8.6, text: 'gigitan nyamuk'},
] as const;

const card = (left: number, color: string): CSSProperties => ({
  position: 'absolute',
  left,
  top: 430,
  width: 465,
  height: 640,
  borderRadius: 32,
  background: `linear-gradient(180deg, ${C.panelLight} 0%, ${C.panel} 100%)`,
  border: `5px solid ${color}`,
  boxSizing: 'border-box',
  padding: '30px 28px',
  display: 'flex',
  flexDirection: 'column',
  gap: 30,
});
const head = (color: string): CSSProperties => ({...bigText(46, color), whiteSpace: 'normal', marginBottom: 8});
const item: CSSProperties = {fontFamily: FONT_BODY, fontWeight: 800, fontSize: 46, lineHeight: 1.15, color: C.text, display: 'flex', gap: 16, alignItems: 'flex-start'};
const mark = (color: string, sym: string) => (
  <span style={{flex: 'none', width: 52, height: 52, borderRadius: 26, backgroundColor: color, color: C.night, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>{sym}</span>
);

const MenularInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Penularan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 80, ...appear(frame, fps, 0.38, 40)}}>
          Menular lewat <span style={{color: C.accent}}>apa?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Menular" style={{...card(60, C.danger), ...appear(frame, fps, 0.69, 30)}}>
        <div style={head(C.danger)}>Menular lewat</div>
        {YES.map((y) => (
          <div key={y.text} style={{...item, ...appear(frame, fps, y.at, 20, 0.4)}}>
            {mark(C.danger, '!')}
            <span>{y.text}</span>
          </div>
        ))}
      </Interactive.Div>
      <Interactive.Div name="Tidak menular" style={{...card(555, C.ok), ...appear(frame, fps, 5.42, 30)}}>
        <div style={head(C.ok)}>Tidak menular</div>
        {NO.map((n) => (
          <div key={n.text} style={{...item, ...appear(frame, fps, n.at, 20, 0.4)}}>
            {mark(C.ok, '✓')}
            <span>{n.text}</span>
          </div>
        ))}
      </Interactive.Div>
      <Interactive.Div
        name="Tes HIV"
        style={{
          position: 'absolute',
          left: 60,
          top: 1100,
          width: 960,
          height: 330,
          borderRadius: 32,
          background: `linear-gradient(180deg, ${C.panelLight} 0%, ${C.panel} 100%)`,
          border: `5px solid ${C.accent}`,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 30,
          padding: '0 40px',
          ...appear(frame, fps, 9.8, 30),
        }}
      >
        {/* a test kit with the control line and the test window */}
        <svg width={170} height={260} viewBox="0 0 170 260" style={{flex: 'none', scale: pop(frame, fps, 11.0)}}>
          <rect x={25} y={10} width={120} height={240} rx={26} fill={C.text} />
          <rect x={50} y={60} width={70} height={110} rx={10} fill="#DDE5F2" />
          <line x1={58} y1={95} x2={112} y2={95} stroke={C.danger} strokeWidth={8} />
          <text x={85} y={150} fill={C.muted} fontFamily={FONT_BODY} fontWeight={800} fontSize={26} textAnchor="middle">
            C · T
          </text>
          <circle cx={85} cy={210} r={20} fill="#DDE5F2" />
        </svg>
        <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 34, color: C.muted, ...appear(frame, fps, 9.8, 16, 0.4)}}>satu-satunya cara untuk tahu:</div>
          <div style={{...bigText(76, C.accent), scale: pop(frame, fps, 11.0), transformOrigin: 'left center'}}>Tes HIV</div>
          <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, lineHeight: 1.2, color: C.text, ...appear(frame, fps, 13.48, 16, 0.5)}}>
            <span style={{color: C.ok}}>gratis</span> di faskes pemerintah,
            <br />
            seperti <span style={{opacity: progress(frame, fps, 15.03, 15.4)}}>puskesmas</span>
          </div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Catatan" style={{...sourceStyle, top: 1460, ...appear(frame, fps, 9.8, 10)}}>
        Video edukasi, bukan pengganti saran dokter. Sumber: CDC, HIV.gov, Kemenkes RI
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Halaman" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.4} />
        {[...YES, ...NO].map((x, i) => (
          <Audio key={x.text} name={`Butir ${i + 1}`} src={staticFile('sfx/kedip.wav')} from={x.at * fps} volume={0.28} />
        ))}
        <Audio name="Tidak menular" src={staticFile('sfx/switch.wav')} from={5.42 * fps} volume={0.35} />
        <Audio name="Tes" src={staticFile('sfx/ding.wav')} from={11.0 * fps} volume={0.35} />
        <Audio name="Gratis" src={staticFile('sfx/koin.wav')} from={13.48 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/hiv/08-menular.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Menular = Interactive.create({
  Component: MenularInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
