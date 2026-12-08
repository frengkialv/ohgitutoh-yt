import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Belek, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './Belek';
import {AirMata} from './scenes/AirMata';
import {Kedip} from './scenes/Kedip';
import {Mengering} from './scenes/Mengering';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Pojok} from './scenes/Pojok';
import {Tidur} from './scenes/Tidur';
import {Waspada} from './scenes/Waspada';
import {Thumbnail} from './Thumbnail';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const BelekDenganLogo = withWatermark(Belek);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Belek-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Belek-AirMata', component: AirMata, key: 'airMata'},
  {id: 'Belek-Kedip', component: Kedip, key: 'kedip'},
  {id: 'Belek-Tidur', component: Tidur, key: 'tidur'},
  {id: 'Belek-Pojok', component: Pojok, key: 'pojok'},
  {id: 'Belek-Mengering', component: Mengering, key: 'mengering'},
  {id: 'Belek-Waspada', component: Waspada, key: 'waspada'},
  {id: 'Belek-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const BelekCompositions: React.FC = () => {
  return (
    <Folder name="Belek">
      <Composition id="Belek" component={BelekDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Belek-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
