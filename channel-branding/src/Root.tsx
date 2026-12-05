import {Folder, Still} from 'remotion';
import {IkonBohlam, IkonOh, IkonSeru} from './icons';
import {Preview} from './Preview';
import {Banner, BANNER, BannerPreview} from './Banner';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Ikon-Channel">
        <Still id="IkonBohlam" component={IkonBohlam} width={800} height={800} />
        <Still id="IkonOh" component={IkonOh} width={800} height={800} />
        <Still id="IkonSeru" component={IkonSeru} width={800} height={800} />
      </Folder>
      <Folder name="Banner">
        <Still id="Banner" component={Banner} width={BANNER.width} height={BANNER.height} />
        <Still id="PratinjauBanner" component={BannerPreview} width={1600} height={900} />
      </Folder>
      <Still
        id="Pratinjau"
        component={Preview}
        width={1800}
        height={1000}
        defaultProps={{channelName: 'Oh Gitu Toh!', handle: '@ohgitutoh'}}
      />
    </>
  );
};
