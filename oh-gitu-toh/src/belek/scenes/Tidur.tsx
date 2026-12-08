import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Dot, Eye, INGREDIENTS, lowerAt, SkyIcon, Speck} from '../illustrations';
import {appear, bigText, bodyStyle, C, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Nah, (→0.81) waktu (→1.28) tidur, (→1.86) kita (→2.23) nggak (→2.41) berkedip (→2.68) sama sekali.
// (→3.47) Jadi, (→4.18) kotorannya (→4.57) nggak (→4.69) ikut (→4.82) tersapu. (→5.59) Lendir, (→6.48) minyak, (→7.07) debu,
// (→7.42) dan (→7.62) sel mati (→8.18) pelan-pelan (→8.76) menumpuk. (9.2)"
const AT = [5.59, 6.48, 7.07, 7.62];
// Where each kind of speck settles along the closed lid line (t along the lid).
const PILE = [0.14, 0.22, 0.3, 0.4, 0.52, 0.18, 0.27, 0.36];

const TidurInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const open = 1 - progress(frame, fps, 1.28, 1.8);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, backgroundColor: C.night, opacity: progress(frame, fps, 0.5, 1.5)}} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Nah, waktu…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.81, 40)}}>
          Tidur
        </Interactive.Div>
      </div>
      <Interactive.Div name="Bulan" style={{position: 'absolute', right: 110, top: 190, scale: pop(frame, fps, 1.0)}}>
        <SkyIcon size={170} day={0} />
      </Interactive.Div>
      <Interactive.Div name="Zzz" style={{position: 'absolute', left: 560, top: 300 - 30 * ((t * 0.6) % 1), opacity: progress(frame, fps, 1.8, 2.2) * (0.6 + 0.4 * Math.sin(t * 3))}}>
        <span style={bigText(70, C.muted)}>z Z z</span>
      </Interactive.Div>
      <Interactive.Div name="Mata" style={{position: 'absolute', left: 60, top: 470, ...appear(frame, fps, 0.2, 30)}}>
        <Eye
          width={960}
          open={open}
          overlay={PILE.map((u, i) => {
            const kind = INGREDIENTS[i % 4];
            const at = AT[i % 4] + Math.floor(i / 4) * 0.25;
            const [x, y] = lowerAt(0, u);
            return <Speck key={u} at={[x, y - 4 + (i % 2) * 8]} color={kind.color} r={11} opacity={progress(frame, fps, at, at + 0.25)} />;
          })}
        />
      </Interactive.Div>
      <Interactive.Div name="Nol kedipan" style={{position: 'absolute', left: 0, right: 0, top: 1110, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, scale: pop(frame, fps, 2.41), opacity: 1 - progress(frame, fps, 3.3, 3.6)}}>
        <div style={{width: 96, height: 96, borderRadius: '50%', backgroundColor: C.danger, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 60, color: '#FFFFFF'}}>✕</div>
        <div style={bigText(88, C.text)}>0 kedipan</div>
      </Interactive.Div>
      <Interactive.Div name="Tidak tersapu" style={{position: 'absolute', left: 0, right: 0, top: 1110, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 3.9, 20)}}>
        <div style={bigText(76, C.text)}>
          kotoran <span style={{color: C.danger}}>nggak tersapu</span>
        </div>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1250, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '24px 44px'}}>
        {INGREDIENTS.map((g, i) => (
          <Interactive.Div key={g.key} name={`Legenda ${g.name}`} style={{display: 'flex', alignItems: 'center', gap: 16, scale: pop(frame, fps, AT[i])}}>
            <Dot color={g.color} />
            <span style={bigText(50, C.text)}>{g.name}</span>
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div name="Menumpuk" style={{position: 'absolute', left: 0, right: 0, top: 1460, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.76)}}>
        <div style={{...bigText(120, C.crust), rotate: '-3deg'}}>MENUMPUK!</div>
      </Interactive.Div>
      <Interactive.Div name="Pelan pelan" style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1620, textAlign: 'center', ...appear(frame, fps, 8.18, 15)}}>
        pelan-pelan, sepanjang malam
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Jangkrik" src={staticFile('sfx/jangkrik.wav')} from={0.5 * fps} volume={0.25} />
        <Audio name="Mata terpejam" src={staticFile('sfx/kedip.wav')} from={1.28 * fps} volume={0.45} />
        <Audio name="Nol kedipan" src={staticFile('sfx/stempel.wav')} from={2.41 * fps} volume={0.4} />
        {AT.map((a) => (
          <Audio key={a} name={`Bahan ${a}`} src={staticFile('sfx/blub.wav')} from={a * fps} volume={0.35} />
        ))}
        <Audio name="Menumpuk" src={staticFile('sfx/dentum-berat.wav')} from={8.76 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/belek/04-tidur.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Tidur = Interactive.create({
  Component: TidurInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
