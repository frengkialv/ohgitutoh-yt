import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {PerbatasanPapua, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './PerbatasanPapua';
import {Belanda} from './scenes/Belanda';
import {GarisBujur} from './scenes/GarisBujur';
import {Pembuka} from './scenes/Pembuka';
import {Penggaris} from './scenes/Penggaris';
import {Penutup} from './scenes/Penutup';
import {SungaiFly} from './scenes/SungaiFly';
import {TigaNegara} from './scenes/TigaNegara';
import {Thumbnail} from './Thumbnail';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const PerbatasanPapuaDenganLogo = withWatermark(PerbatasanPapua);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Papua-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Papua-GarisBujur', component: GarisBujur, key: 'garisBujur'},
  {id: 'Papua-Belanda', component: Belanda, key: 'belanda'},
  {id: 'Papua-TigaNegara', component: TigaNegara, key: 'tigaNegara'},
  {id: 'Papua-Penggaris', component: Penggaris, key: 'penggaris'},
  {id: 'Papua-SungaiFly', component: SungaiFly, key: 'sungaiFly'},
  {id: 'Papua-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const PerbatasanPapuaCompositions: React.FC = () => {
  return (
    <Folder name="Perbatasan-Papua">
      <Composition id="PerbatasanPapua" component={PerbatasanPapuaDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Papua-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
