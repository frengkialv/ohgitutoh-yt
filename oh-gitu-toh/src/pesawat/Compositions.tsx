import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Pesawat, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './Pesawat';
import {EmpatGaya} from './scenes/EmpatGaya';
import {Kecepatan} from './scenes/Kecepatan';
import {Mesin} from './scenes/Mesin';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Sayap} from './scenes/Sayap';
import {SayapRaksasa} from './scenes/SayapRaksasa';
import {Tekanan} from './scenes/Tekanan';
import {Thumbnail} from './Thumbnail';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const PesawatDenganLogo = withWatermark(Pesawat);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Pesawat-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Pesawat-EmpatGaya', component: EmpatGaya, key: 'empatGaya'},
  {id: 'Pesawat-Sayap', component: Sayap, key: 'sayap'},
  {id: 'Pesawat-Tekanan', component: Tekanan, key: 'tekanan'},
  {id: 'Pesawat-Kecepatan', component: Kecepatan, key: 'kecepatan'},
  {id: 'Pesawat-Mesin', component: Mesin, key: 'mesin'},
  {id: 'Pesawat-SayapRaksasa', component: SayapRaksasa, key: 'sayapRaksasa'},
  {id: 'Pesawat-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const PesawatCompositions: React.FC = () => {
  return (
    <Folder name="Pesawat">
      <Composition id="Pesawat" component={PesawatDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Pesawat-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
