import {CaraKerjaACCompositions} from './cara-kerja-ac/Compositions';
import {BelekCompositions} from './belek/Compositions';
import {CocaColaCompositions} from './coca-cola/Compositions';
import {KopiLuwakCompositions} from './kopi-luwak/Compositions';
import {MesinMotorCompositions} from './mesin-motor/Compositions';
import {PesawatCompositions} from './pesawat/Compositions';
import {PerbatasanPapuaCompositions} from './perbatasan-papua/Compositions';
import {PisangCompositions} from './pisang/Compositions';
import {TolLayangCompositions} from './tol-layang/Compositions';
import {TolBerkelokCompositions} from './tol-berkelok/Compositions';
import {LemakHilangCompositions} from './lemak-hilang/Compositions';
import {CraneMemanjatCompositions} from './crane-memanjat/Compositions';
import {IngusHilangCompositions} from './ingus-hilang/Compositions';
import {HivCompositions} from './hiv/Compositions';
import {LupaMimpiCompositions} from './lupa-mimpi/Compositions';
import {DemamCompositions} from './demam/Compositions';
import {Folder, Still} from 'remotion';
import {LogoPolosStill, LogoStill} from './shared/logo';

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
      <PerbatasanPapuaCompositions />
      <BelekCompositions />
      <TolLayangCompositions />
      <TolBerkelokCompositions />
      <LemakHilangCompositions />
      <CraneMemanjatCompositions />
      <IngusHilangCompositions />
      <HivCompositions />
      <LupaMimpiCompositions />
      <DemamCompositions />
      <Folder name="Logo-Channel">
        <Still id="Logo" component={LogoStill} width={1200} height={320} />
        <Still id="Logo-Polos" component={LogoPolosStill} width={1200} height={320} />
      </Folder>
    </>
  );
};
