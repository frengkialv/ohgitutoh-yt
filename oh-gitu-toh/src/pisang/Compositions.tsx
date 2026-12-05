import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Pisang, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './Pisang';
import {Auksin} from './scenes/Auksin';
import {Hutan} from './scenes/Hutan';
import {LebihPanjang} from './scenes/LebihPanjang';
import {MelawanGravitasi} from './scenes/MelawanGravitasi';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Tandan} from './scenes/Tandan';
import {Thumbnail} from './Thumbnail';

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Pisang-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Pisang-Tandan', component: Tandan, key: 'tandan'},
  {id: 'Pisang-MelawanGravitasi', component: MelawanGravitasi, key: 'melawanGravitasi'},
  {id: 'Pisang-Auksin', component: Auksin, key: 'auksin'},
  {id: 'Pisang-LebihPanjang', component: LebihPanjang, key: 'lebihPanjang'},
  {id: 'Pisang-Hutan', component: Hutan, key: 'hutan'},
  {id: 'Pisang-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const PisangCompositions: React.FC = () => {
  return (
    <Folder name="Pisang">
      <Composition id="Pisang" component={Pisang} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Pisang-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
