import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Bukti} from './scenes/Bukti';
import {Dihapus} from './scenes/Dihapus';
import {Hipokampus} from './scenes/Hipokampus';
import {Ingat} from './scenes/Ingat';
import {Kimia} from './scenes/Kimia';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Siklus} from './scenes/Siklus';
import {Thumbnail} from './Thumbnail';
import {LupaMimpi, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './LupaMimpi';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const LupaMimpiDenganLogo = withWatermark(LupaMimpi);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Mimpi-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Mimpi-Siklus', component: Siklus, key: 'siklus'},
  {id: 'Mimpi-Bukti', component: Bukti, key: 'bukti'},
  {id: 'Mimpi-Kimia', component: Kimia, key: 'kimia'},
  {id: 'Mimpi-Hipokampus', component: Hipokampus, key: 'hipokampus'},
  {id: 'Mimpi-Dihapus', component: Dihapus, key: 'dihapus'},
  {id: 'Mimpi-Ingat', component: Ingat, key: 'ingat'},
  {id: 'Mimpi-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const LupaMimpiCompositions: React.FC = () => {
  return (
    <Folder name="Lupa-Mimpi">
      <Composition id="LupaMimpi" component={LupaMimpiDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Mimpi-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
