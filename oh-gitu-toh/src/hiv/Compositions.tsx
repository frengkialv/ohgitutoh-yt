import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Aids} from './scenes/Aids';
import {Akut} from './scenes/Akut';
import {Diam} from './scenes/Diam';
import {Komandan} from './scenes/Komandan';
import {Menular} from './scenes/Menular';
import {Obat} from './scenes/Obat';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Serang} from './scenes/Serang';
import {Thumbnail} from './Thumbnail';
import {Hiv, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './Hiv';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const HivDenganLogo = withWatermark(Hiv);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Hiv-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Hiv-Komandan', component: Komandan, key: 'komandan'},
  {id: 'Hiv-Serang', component: Serang, key: 'serang'},
  {id: 'Hiv-Akut', component: Akut, key: 'akut'},
  {id: 'Hiv-Diam', component: Diam, key: 'diam'},
  {id: 'Hiv-Aids', component: Aids, key: 'aids'},
  {id: 'Hiv-Obat', component: Obat, key: 'obat'},
  {id: 'Hiv-Menular', component: Menular, key: 'menular'},
  {id: 'Hiv-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const HivCompositions: React.FC = () => {
  return (
    <Folder name="Hiv">
      <Composition id="Hiv" component={HivDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Hiv-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
