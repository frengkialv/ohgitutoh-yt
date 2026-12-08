import './fonts';
import {Composition, Folder, Still} from 'remotion';
import {KopiLuwak} from './KopiLuwak';
import {Ditemukan} from './scenes/Ditemukan';
import {KopiTiba} from './scenes/KopiTiba';
import {Larangan} from './scenes/Larangan';
import {Mencicipi} from './scenes/Mencicipi';
import {Mendunia} from './scenes/Mendunia';
import {Opening} from './scenes/Opening';
import {Penemuan} from './scenes/Penemuan';
import {Penutup} from './scenes/Penutup';
import {Proses} from './scenes/Proses';
import {KopiLuwakShorts} from './KopiLuwakShorts';
import {DitemukanShorts} from './shorts/DitemukanShorts';
import {KopiTibaShorts} from './shorts/KopiTibaShorts';
import {LaranganShorts} from './shorts/LaranganShorts';
import {LuwakShorts} from './shorts/LuwakShorts';
import {MencicipiShorts} from './shorts/MencicipiShorts';
import {MenduniaShorts} from './shorts/MenduniaShorts';
import {PembukaShorts} from './shorts/PembukaShorts';
import {PenutupShorts} from './shorts/PenutupShorts';
import {ProsesShorts} from './shorts/ProsesShorts';
import {Thumbnail} from './Thumbnail';
import {withWatermark} from '../shared/logo';

// The channel logo sits on top of every frame of the finished video (see src/shared/logo.tsx).
const KopiLuwakShortsDenganLogo = withWatermark(KopiLuwakShorts);

export const KopiLuwakCompositions: React.FC = () => {
  return (
    <Folder name="Kopi-Luwak">
      <Still id="Kopi-Thumbnail" component={Thumbnail} width={1080} height={1920} />
      <Composition
        id="KopiLuwak"
        component={KopiLuwak}
        durationInFrames={2600}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="KopiLuwakShorts"
        component={KopiLuwakShortsDenganLogo}
        durationInFrames={2600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Folder name="Adegan-Shorts">
        <Composition
          id="Kopi-PembukaShorts"
          component={PembukaShorts}
          durationInFrames={280}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{style: {backgroundColor: '#1E120E'}}}
        />
        <Composition
          id="Kopi-KopiTibaShorts"
          component={KopiTibaShorts}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{style: {backgroundColor: '#0F2A33'}}}
        />
        <Composition
          id="Kopi-LaranganShorts"
          component={LaranganShorts}
          durationInFrames={340}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{style: {backgroundColor: '#24160F'}}}
        />
        <Composition
          id="Kopi-LuwakDatangShorts"
          component={LuwakShorts}
          durationInFrames={280}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{style: {backgroundColor: '#18211A'}}}
        />
        <Composition
          id="Kopi-BijiDitemukanShorts"
          component={DitemukanShorts}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{style: {backgroundColor: '#F4CF96'}}}
        />
        <Composition
          id="Kopi-PengolahanShorts"
          component={ProsesShorts}
          durationInFrames={280}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{style: {backgroundColor: '#2B1A12'}}}
        />
        <Composition
          id="Kopi-MencicipiShorts"
          component={MencicipiShorts}
          durationInFrames={260}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{style: {backgroundColor: '#24160F'}}}
        />
        <Composition
          id="Kopi-MenduniaShorts"
          component={MenduniaShorts}
          durationInFrames={320}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{style: {backgroundColor: '#1E120E'}}}
        />
        <Composition
          id="Kopi-PenutupShorts"
          component={PenutupShorts}
          durationInFrames={260}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{style: {backgroundColor: '#1A120D'}}}
        />
      </Folder>
      <Folder name="Adegan">
        <Composition
          id="Kopi-Pembuka"
          component={Opening}
          durationInFrames={280}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#1E120E'}}}
        />
        <Composition
          id="Kopi-KopiTiba"
          component={KopiTiba}
          durationInFrames={300}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#0F2A33'}}}
        />
        <Composition
          id="Kopi-Larangan"
          component={Larangan}
          durationInFrames={340}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#24160F'}}}
        />
        <Composition
          id="Kopi-LuwakDatang"
          component={Penemuan}
          durationInFrames={280}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#18211A'}}}
        />
        <Composition
          id="Kopi-BijiDitemukan"
          component={Ditemukan}
          durationInFrames={360}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#F4CF96'}}}
        />
        <Composition
          id="Kopi-Pengolahan"
          component={Proses}
          durationInFrames={280}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#2B1A12'}}}
        />
        <Composition
          id="Kopi-Mencicipi"
          component={Mencicipi}
          durationInFrames={260}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#24160F'}}}
        />
        <Composition
          id="Kopi-Mendunia"
          component={Mendunia}
          durationInFrames={320}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#1E120E'}}}
        />
        <Composition
          id="Kopi-Penutup"
          component={Penutup}
          durationInFrames={260}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#1A120D'}}}
        />
      </Folder>
    </Folder>
  );
};
