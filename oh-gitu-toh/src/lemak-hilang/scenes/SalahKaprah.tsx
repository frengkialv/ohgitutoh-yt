import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {PersonIcon} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Ternyata, banyak orang salah (1.61) tebak. Dalam (2.58) survei terhadap seratus (3.59) lima puluh dokter,
// (4.32) ahli gizi, (4.79) dan pelatih kebugaran, (5.58) lebih (6.48) dari separuhnya menjawab lemak (8.18) berubah jadi
// energi (9.22) atau panas. (9.96) Padahal (10.67) itu mustahil, (11.66) karena massa (12.67) nggak bisa hilang begitu saja. (13.84)"
// Source: Meerman & Brown, BMJ 2014;349:g7257 (survey of 150 doctors, dietitians and personal trainers).
const ROLES = [
  {text: 'dokter', at: 4.32},
  {text: 'ahli gizi', at: 4.79},
  {text: 'pelatih', at: 5.58},
] as const;
const PEOPLE = 10;
const WRONG = 6; // "more than half" — drawn as 6 of 10 figures.

const SalahKaprahInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const wrong = progress(frame, fps, 6.48, 7.2);
  const cross = progress(frame, fps, 11.66, 12.0);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Salah kaprah
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Banyak yang <span style={{color: C.danger}}>salah</span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Kartu survei"
        style={{position: 'absolute', left: 80, right: 80, top: 440, borderRadius: 32, backgroundColor: C.panel, padding: '28px 40px', boxSizing: 'border-box', ...appear(frame, fps, 2.58)}}
      >
        <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
          <div style={bigText(100, C.accent)}>150</div>
          <div style={{...bodyStyle, color: C.text, fontSize: 44}}>orang disurvei</div>
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}>
          {ROLES.map((r) => (
            <span key={r.text} style={{...chipStyle, fontSize: 36, padding: '8px 22px', backgroundColor: C.panelLight, scale: pop(frame, fps, r.at)}}>
              {r.text}
            </span>
          ))}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 26}}>
          {Array.from({length: PEOPLE}, (_, i) => {
            const bad = i < WRONG && wrong > (i / WRONG) * 0.8;
            return (
              <div key={i} style={{...appear(frame, fps, 3.0 + i * 0.08, 14, 0.4)}}>
                <PersonIcon size={66} color={bad ? C.danger : C.muted} />
              </div>
            );
          })}
        </div>
        <div style={{...bodyStyle, fontSize: 40, color: C.danger, marginTop: 12, ...appear(frame, fps, 6.48, 12)}}>lebih dari separuhnya menjawab:</div>
      </Interactive.Div>
      <Interactive.Div name="Jawaban salah" style={{position: 'absolute', left: 0, right: 0, top: 920, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.18)}}>
        <div style={{position: 'relative', ...bigText(72, C.text), backgroundColor: C.panel, padding: '18px 40px', borderRadius: 28}}>
          lemak → <span style={{color: C.energy}}>energi</span>
          <span style={{opacity: progress(frame, fps, 9.6, 9.9)}}>
            {' '}/ <span style={{color: C.danger}}>panas</span>
          </span>
          <div style={{position: 'absolute', left: 20, right: 20, top: '50%', height: 12, borderRadius: 6, backgroundColor: C.danger, scale: `${cross} 1`, transformOrigin: 'left center'}} />
        </div>
      </Interactive.Div>
      <Interactive.Div name="Mustahil" style={{position: 'absolute', left: 0, right: 0, top: 1080, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.66)}}>
        <div style={{...bigText(96, C.text), backgroundColor: C.danger, padding: '6px 44px', borderRadius: 24, rotate: '-4deg', border: '8px solid #FFFFFF'}}>MUSTAHIL!</div>
      </Interactive.Div>
      <Interactive.Div name="Kekekalan massa" style={{position: 'absolute', left: 80, right: 80, top: 1270, textAlign: 'center', ...appear(frame, fps, 12.67)}}>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 48, color: C.text}}>
          massa <span style={{color: C.accent}}>nggak bisa hilang</span>
        </div>
        <div style={{...bodyStyle, fontSize: 36}}>(hukum kekekalan massa)</div>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1450, ...appear(frame, fps, 3.0, 10)}}>
        Survei dalam Meerman & Brown, BMJ 2014
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Survei" src={staticFile('sfx/page-turn.wav')} from={2.58 * fps} volume={0.35} />
        {ROLES.map((r) => (
          <Audio key={r.text} name={`Peran ${r.text}`} src={staticFile('sfx/mouse-click.wav')} from={r.at * fps} volume={0.35} />
        ))}
        <Audio name="Separuh" src={staticFile('sfx/blub.wav')} from={6.48 * fps} volume={0.35} />
        <Audio name="Jawaban" src={staticFile('sfx/whip.wav')} from={8.18 * fps} volume={0.35} />
        <Audio name="Coret" src={staticFile('sfx/spidol.wav')} from={11.5 * fps} volume={0.35} />
        <Audio name="Mustahil" src={staticFile('sfx/stempel.wav')} from={11.66 * fps} volume={0.45} />
        <Audio name="Massa" src={staticFile('sfx/ding.wav')} from={12.67 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lemak-hilang/02-salah-kaprah.mp3')} from={0.3 * fps} />
    </>
  );
};

export const SalahKaprah = Interactive.create({
  Component: SalahKaprahInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
