import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Alarm} from './scenes/Alarm';
import {Bukti} from './scenes/Bukti';
import {Kenapa} from './scenes/Kenapa';
import {Menggigil} from './scenes/Menggigil';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Termostat} from './scenes/Termostat';
import {Turun} from './scenes/Turun';
import {Thumbnail} from './Thumbnail';
import {Demam, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './Demam';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const DemamDenganLogo = withWatermark(Demam);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Demam-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Demam-Alarm', component: Alarm, key: 'alarm'},
  {id: 'Demam-Termostat', component: Termostat, key: 'termostat'},
  {id: 'Demam-Menggigil', component: Menggigil, key: 'menggigil'},
  {id: 'Demam-Kenapa', component: Kenapa, key: 'kenapa'},
  {id: 'Demam-Bukti', component: Bukti, key: 'bukti'},
  {id: 'Demam-Turun', component: Turun, key: 'turun'},
  {id: 'Demam-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const DemamCompositions: React.FC = () => {
  return (
    <Folder name="Demam">
      <Composition id="Demam" component={DemamDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Demam-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
