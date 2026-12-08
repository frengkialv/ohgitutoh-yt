import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Girder} from './scenes/Girder';
import {Masalah} from './scenes/Masalah';
import {Pembuka} from './scenes/Pembuka';
import {Penemu} from './scenes/Penemu';
import {Penutup} from './scenes/Penutup';
import {Pilar} from './scenes/Pilar';
import {Putar} from './scenes/Putar';
import {Sosrobahu} from './scenes/Sosrobahu';
import {Thumbnail} from './Thumbnail';
import {SCENE_BG, SCENE_FRAMES, TolLayang, TOTAL_FRAMES} from './TolLayang';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const TolLayangDenganLogo = withWatermark(TolLayang);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Tol-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Tol-Pilar', component: Pilar, key: 'pilar'},
  {id: 'Tol-Masalah', component: Masalah, key: 'masalah'},
  {id: 'Tol-Penemu', component: Penemu, key: 'penemu'},
  {id: 'Tol-Putar', component: Putar, key: 'putar'},
  {id: 'Tol-Sosrobahu', component: Sosrobahu, key: 'sosrobahu'},
  {id: 'Tol-Girder', component: Girder, key: 'girder'},
  {id: 'Tol-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const TolLayangCompositions: React.FC = () => {
  return (
    <Folder name="Tol-Layang">
      <Composition id="TolLayang" component={TolLayangDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Tol-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
