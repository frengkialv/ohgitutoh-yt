import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {MesinMotor, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './MesinMotor';
import {Campuran} from './scenes/Campuran';
import {HisapKompresi} from './scenes/HisapKompresi';
import {Kelistrikan} from './scenes/Kelistrikan';
import {KrukAs} from './scenes/KrukAs';
import {Ledakan} from './scenes/Ledakan';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {TigaBahan} from './scenes/TigaBahan';
import {Thumbnail} from './Thumbnail';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const MesinMotorDenganLogo = withWatermark(MesinMotor);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Motor-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Motor-TigaBahan', component: TigaBahan, key: 'tigaBahan'},
  {id: 'Motor-Campuran', component: Campuran, key: 'campuran'},
  {id: 'Motor-HisapKompresi', component: HisapKompresi, key: 'hisapKompresi'},
  {id: 'Motor-Kelistrikan', component: Kelistrikan, key: 'kelistrikan'},
  {id: 'Motor-Ledakan', component: Ledakan, key: 'ledakan'},
  {id: 'Motor-KrukAs', component: KrukAs, key: 'krukAs'},
  {id: 'Motor-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const MesinMotorCompositions: React.FC = () => {
  return (
    <Folder name="MesinMotor">
      <Composition id="MesinMotor" component={MesinMotorDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Motor-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
