import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Air} from './scenes/Air';
import {Atom} from './scenes/Atom';
import {Napas} from './scenes/Napas';
import {Olahraga} from './scenes/Olahraga';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Reaksi} from './scenes/Reaksi';
import {SalahKaprah} from './scenes/SalahKaprah';
import {Thumbnail} from './Thumbnail';
import {LemakHilang, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './LemakHilang';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const LemakHilangDenganLogo = withWatermark(LemakHilang);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Lemak-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Lemak-SalahKaprah', component: SalahKaprah, key: 'salahKaprah'},
  {id: 'Lemak-Atom', component: Atom, key: 'atom'},
  {id: 'Lemak-Reaksi', component: Reaksi, key: 'reaksi'},
  {id: 'Lemak-Napas', component: Napas, key: 'napas'},
  {id: 'Lemak-Air', component: Air, key: 'air'},
  {id: 'Lemak-Olahraga', component: Olahraga, key: 'olahraga'},
  {id: 'Lemak-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const LemakHilangCompositions: React.FC = () => {
  return (
    <Folder name="Lemak-Hilang">
      <Composition id="LemakHilang" component={LemakHilangDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Lemak-Thumbnail" component={Thumbnail} width={1080} height={1920} />
      <Folder name="Adegan">
        {scenes.map(({id, component, key}) => (
          <Composition
            key={id}
            id={id}
            component={component}
            durationInFrames={SCENE_FRAMES[key]}
            {...shorts}
            defaultProps={{style: {backgroundColor: SCENE_BG[key]}}}
          />
        ))}
      </Folder>
    </Folder>
  );
};
