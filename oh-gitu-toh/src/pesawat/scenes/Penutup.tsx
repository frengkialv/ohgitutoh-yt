import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {Airliner, ForceArrow, SkyClouds} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, clamp, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (→1.09) pesawat tidak melawan gravitasi (→2.51) dengan tenaga mesin saja. (3.38)
// (→4.41) Begitu gaya angkat dari sayapnya (→5.84) lebih besar (→6.29) dari beratnya, (→7.18) pesawat seberat ratusan ton
// (→8.46) pun terangkat ke udara. (8.94) (→10.0) Oh, gitu toh!"
// A vertical force arrow in a 78px-wide box, pointing up or down.
const VArrow: React.FC<{readonly length: number; readonly color: string; readonly grow: number; readonly up?: boolean}> = ({
  length,
  color,
  grow,
  up = false,
}) => (
  <div style={{position: 'relative', width: 78, height: length}}>
    <div style={{position: 'absolute', left: (78 - length) / 2, top: (length - 78) / 2, rotate: up ? '-90deg' : '90deg'}}>
      <ForceArrow length={length} color={color} grow={grow} thickness={30} />
    </div>
  </div>
);

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Everything steps aside at the end so the mascot's catchphrase sits in the middle of the screen.
  const outro = progress(frame, fps, 9.65, 9.95);
  const keep = {opacity: 1 - outro};
  const wobble = Math.sin((t - 10.05) * 9) * 4 * (1 - progress(frame, fps, 10.05, 11.05));
  const fly = interpolate(frame, [7.0 * fps, 9.6 * fps], [0, 1], {...clamp, easing: (x) => x * x * (3 - 2 * x)});
  return (
    <>
      <SkyClouds t={t} speed={60} opacity={0.08} />
      <div style={{...headerBox, ...keep}}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Jadi…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Kesimpulannya
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Kartu bukan cuma mesin"
        style={{...cardStyle, top: 500, ...appear(frame, fps, 1.09), opacity: progress(frame, fps, 1.09, 1.8) * (1 - outro)}}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: '50%',
            backgroundColor: C.danger,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 64,
            color: '#FFFFFF',
            scale: pop(frame, fps, 3.38),
          }}
        >
          ✕
        </div>
        <div style={{flex: 1}}>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 46, color: C.text, whiteSpace: 'nowrap'}}>Bukan cuma tenaga mesin</div>
          <div style={{...bodyStyle, fontSize: 42, ...appear(frame, fps, 1.67, 10)}}>yang melawan gravitasi</div>
        </div>
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 760,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: 30,
          ...keep,
        }}
      >
        <Interactive.Div name="Angkat" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', scale: pop(frame, fps, 4.83)}}>
          <VArrow length={150} color={C.lift} grow={progress(frame, fps, 4.83, 5.4)} up />
          <div style={bigText(96, C.lift)}>ANGKAT</div>
        </Interactive.Div>
        <Interactive.Div name="Lebih besar" style={{...bigText(130, C.accent), marginTop: 140, scale: pop(frame, fps, 5.84)}}>
          {'>'}
        </Interactive.Div>
        <Interactive.Div name="Berat" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', scale: pop(frame, fps, 6.29)}}>
          <div style={{height: 150}} />
          <div style={bigText(96, C.weight)}>BERAT</div>
          <VArrow length={150} color={C.weight} grow={progress(frame, fps, 6.29, 6.8)} />
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Ratusan ton terangkat"
        style={{position: 'absolute', left: 80, right: 80, top: 1170, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 7.74, 20), opacity: progress(frame, fps, 7.74, 8.3) * (1 - outro)}}
      >
        <div style={bigText(66, C.text)}>
          Ratusan ton pun <span style={{color: C.accent}}>terangkat!</span>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Pesawat lepas landas"
        style={{
          position: 'absolute',
          left: -620 + 1800 * fly,
          top: 1560 - 420 * fly,
          rotate: '-13deg',
          opacity: frame > 7.0 * fps ? 1 : 0,
        }}
      >
        <Airliner width={560} />
      </Interactive.Div>
      <Interactive.Div
        name="Maskot"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 640,
          display: 'flex',
          justifyContent: 'center',
          scale: pop(frame, fps, 10.0),
          rotate: `${wobble}deg`,
        }}
      >
        <Maskot height={460} />
      </Interactive.Div>
      <Interactive.Div
        name="Oh gitu toh"
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1150,
          display: 'flex',
          justifyContent: 'center',
          scale: pop(frame, fps, 10.13),
        }}
      >
        <span
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 110,
            color: C.bg,
            backgroundColor: C.accent,
            borderRadius: 40,
            padding: '6px 48px',
            rotate: '-3deg',
          }}
        >
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Ajakan"
        style={{
          ...bodyStyle,
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1380,
          textAlign: 'center',
          ...appear(frame, fps, 11.0),
        }}
      >
        Follow untuk fakta unik lainnya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX jadi" src={staticFile('sfx/page-turn.wav')} from={0.9 * fps} volume={0.4} />
        <Audio name="Stempel silang" src={staticFile('sfx/stempel.wav')} from={3.38 * fps} volume={0.45} />
        <Audio name="SFX angkat" src={staticFile('sfx/whip.wav')} from={4.83 * fps} volume={0.35} />
        <Audio name="SFX lebih besar" src={staticFile('sfx/switch.wav')} from={5.84 * fps} volume={0.45} />
        <Audio name="SFX berat" src={staticFile('sfx/dentum-berat.wav')} from={6.29 * fps} volume={0.3} />
        <Audio name="Pesawat lepas landas" src={staticFile('sfx/pesawat-lewat.wav')} from={6.6 * fps} volume={0.5} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={9.93 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={10.13 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pesawat/08-penutup.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Penutup = Interactive.create({
  Component: PenutupInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});
