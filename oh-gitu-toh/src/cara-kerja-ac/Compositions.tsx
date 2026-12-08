import '../shared/fonts';
import {Composition, Folder, Still} from 'remotion';
import {CaraKerjaAC, SCENE_FRAMES, TOTAL_FRAMES} from './CaraKerjaAC';
import {DuaUnit} from './scenes/DuaUnit';
import {Evaporator} from './scenes/Evaporator';
import {Kompresor} from './scenes/Kompresor';
import {Kondensor} from './scenes/Kondensor';
import {MitosFreon} from './scenes/MitosFreon';
import {Pembuka} from './scenes/Pembuka';
import {Penutup} from './scenes/Penutup';
import {Siklus} from './scenes/Siklus';
import {Thumbnail} from './Thumbnail';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const CaraKerjaACDenganLogo = withWatermark(CaraKerjaAC);

const shorts = {fps: 30, width: 1080, height: 1920} as const;

export const CaraKerjaACCompositions: React.FC = () => {
  return (
    <Folder name="Cara-Kerja-AC">
      <Composition id="CaraKerjaAC" component={CaraKerjaACDenganLogo} durationInFrames={TOTAL_FRAMES} {...shorts} />
      <Still id="AC-Thumbnail" component={Thumbnail} width={1080} height={1920} />
      <Folder name="Adegan">
        <Composition
          id="AC-Pembuka"
          component={Pembuka}
          durationInFrames={SCENE_FRAMES.pembuka}
          {...shorts}
          defaultProps={{style: {backgroundColor: '#0B1B2B'}}}
        />
        <Composition
          id="AC-DuaUnit"
          component={DuaUnit}
          durationInFrames={SCENE_FRAMES.duaUnit}
          {...shorts}
          defaultProps={{style: {backgroundColor: '#0D2133'}}}
        />
        <Composition
          id="AC-Evaporator"
          component={Evaporator}
          durationInFrames={SCENE_FRAMES.evaporator}
          {...shorts}
          defaultProps={{style: {backgroundColor: '#0B1F30'}}}
        />
        <Composition
          id="AC-Kompresor"
          component={Kompresor}
          durationInFrames={SCENE_FRAMES.kompresor}
          {...shorts}
          defaultProps={{style: {backgroundColor: '#1C1A24'}}}
        />
        <Composition
          id="AC-Kondensor"
          component={Kondensor}
          durationInFrames={SCENE_FRAMES.kondensor}
          {...shorts}
          defaultProps={{style: {backgroundColor: '#211B22'}}}
        />
        <Composition
          id="AC-Siklus"
          component={Siklus}
          durationInFrames={SCENE_FRAMES.siklus}
          {...shorts}
          defaultProps={{style: {backgroundColor: '#0D2133'}}}
        />
        <Composition
          id="AC-FaktaFreon"
          component={MitosFreon}
          durationInFrames={SCENE_FRAMES.mitosFreon}
          {...shorts}
          defaultProps={{style: {backgroundColor: '#0E1E2E'}}}
        />
        <Composition
          id="AC-Penutup"
          component={Penutup}
          durationInFrames={SCENE_FRAMES.penutup}
          {...shorts}
          defaultProps={{style: {backgroundColor: '#0B1B2B'}}}
        />
      </Folder>
    </Folder>
  );
};
