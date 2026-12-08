import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {CocaCola, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './CocaCola';
import {AnggurKoka} from './scenes/AnggurKoka';
import {Apotek} from './scenes/Apotek';
import {Apoteker} from './scenes/Apoteker';
import {Larangan} from './scenes/Larangan';
import {Nama} from './scenes/Nama';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Sepi} from './scenes/Sepi';
import {Thumbnail} from './Thumbnail';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const CocaColaDenganLogo = withWatermark(CocaCola);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Coca-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Coca-Apoteker', component: Apoteker, key: 'apoteker'},
  {id: 'Coca-AnggurKoka', component: AnggurKoka, key: 'anggurKoka'},
  {id: 'Coca-Larangan', component: Larangan, key: 'larangan'},
  {id: 'Coca-Apotek', component: Apotek, key: 'apotek'},
  {id: 'Coca-Nama', component: Nama, key: 'nama'},
  {id: 'Coca-Sepi', component: Sepi, key: 'sepi'},
  {id: 'Coca-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const CocaColaCompositions: React.FC = () => {
  return (
    <Folder name="Coca-Cola">
      <Composition id="CocaCola" component={CocaColaDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Coca-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
