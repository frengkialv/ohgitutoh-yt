import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {Banjir} from './scenes/Banjir';
import {Ingat} from './scenes/Ingat';
import {Kemana} from './scenes/Kemana';
import {Lendir} from './scenes/Lendir';
import {Obat} from './scenes/Obat';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Tertelan} from './scenes/Tertelan';
import {Thumbnail} from './Thumbnail';
import {IngusHilang, SCENE_BG, SCENE_FRAMES, TOTAL_FRAMES} from './IngusHilang';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const IngusHilangDenganLogo = withWatermark(IngusHilang);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

const scenes = [
  {id: 'Ingus-Pembuka', component: Pembuka, key: 'pembuka'},
  {id: 'Ingus-Lendir', component: Lendir, key: 'lendir'},
  {id: 'Ingus-Tertelan', component: Tertelan, key: 'tertelan'},
  {id: 'Ingus-Banjir', component: Banjir, key: 'banjir'},
  {id: 'Ingus-Obat', component: Obat, key: 'obat'},
  {id: 'Ingus-Kemana', component: Kemana, key: 'kemana'},
  {id: 'Ingus-Ingat', component: Ingat, key: 'ingat'},
  {id: 'Ingus-Penutup', component: Penutup, key: 'penutup'},
] as const;

export const IngusHilangCompositions: React.FC = () => {
  return (
    <Folder name="Ingus-Hilang">
      <Composition id="IngusHilang" component={IngusHilangDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="Ingus-Thumbnail" component={Thumbnail} width={1080} height={1920} />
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
