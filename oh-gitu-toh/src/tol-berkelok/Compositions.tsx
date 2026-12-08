import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Aturan} from './scenes/Aturan';
import {Cipali} from './scenes/Cipali';
import {Data} from './scenes/Data';
import {Hipnosis} from './scenes/Hipnosis';
import {Microsleep} from './scenes/Microsleep';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Tikungan} from './scenes/Tikungan';
import {Thumbnail} from './Thumbnail';
import {SCENE_BG, SCENE_FRAMES, TolBerkelok, TOTAL_FRAMES} from './TolBerkelok';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const TolBerkelokDenganLogo = withWatermark(TolBerkelok);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Kelok-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Kelok-Hipnosis', component: Hipnosis, key: 'hipnosis'},
  {id: 'Kelok-Microsleep', component: Microsleep, key: 'microsleep'},
  {id: 'Kelok-Data', component: Data, key: 'data'},
  {id: 'Kelok-Cipali', component: Cipali, key: 'cipali'},
  {id: 'Kelok-Aturan', component: Aturan, key: 'aturan'},
  {id: 'Kelok-Tikungan', component: Tikungan, key: 'tikungan'},
  {id: 'Kelok-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const TolBerkelokCompositions: React.FC = () => {
  return (
    <Folder name="Tol-Berkelok">
      <Composition id="TolBerkelok" component={TolBerkelokDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Kelok-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
