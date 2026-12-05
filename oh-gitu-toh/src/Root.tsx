import {CaraKerjaACCompositions} from './cara-kerja-ac/Compositions';
import {CocaColaCompositions} from './coca-cola/Compositions';
import {KopiLuwakCompositions} from './kopi-luwak/Compositions';
import {MesinMotorCompositions} from './mesin-motor/Compositions';
import {PesawatCompositions} from './pesawat/Compositions';
import {PisangCompositions} from './pisang/Compositions';

// Every video of the "Oh Gitu Toh!" channel lives in its own folder under src/ and registers its
// compositions in its own Folder. Composition ids must be unique across all videos, so scene ids
// carry the video's prefix (AC-, Kopi-, ...).
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <CaraKerjaACCompositions />
      <KopiLuwakCompositions />
      <CocaColaCompositions />
      <PesawatCompositions />
      <PisangCompositions />
      <MesinMotorCompositions />
    </>
  );
};
