import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Aman} from './scenes/Aman';
import {ClimbingFrame} from './scenes/ClimbingFrame';
import {Fondasi} from './scenes/Fondasi';
import {Langkah} from './scenes/Langkah';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Rakit} from './scenes/Rakit';
import {Turun} from './scenes/Turun';
import {Thumbnail} from './Thumbnail';
import {CraneMemanjat, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './CraneMemanjat';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const CraneMemanjatDenganLogo = withWatermark(CraneMemanjat);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Crane-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Crane-Fondasi', component: Fondasi, key: 'fondasi'},
  {id: 'Crane-Rakit', component: Rakit, key: 'rakit'},
  {id: 'Crane-ClimbingFrame', component: ClimbingFrame, key: 'climbingFrame'},
  {id: 'Crane-Langkah', component: Langkah, key: 'langkah'},
  {id: 'Crane-Aman', component: Aman, key: 'aman'},
  {id: 'Crane-Turun', component: Turun, key: 'turun'},
  {id: 'Crane-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const CraneMemanjatCompositions: React.FC = () => {
  return (
    <Folder name="Crane-Memanjat">
      <Composition id="CraneMemanjat" component={CraneMemanjatDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Crane-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
