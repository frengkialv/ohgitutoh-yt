import React from 'react';
import {AbsoluteFill} from 'remotion';
import {IkonBohlam, IkonOh, IkonSeru, POPPINS} from './icons';

const circle = (size: number): React.CSSProperties => ({
  width: size,
  height: size,
  borderRadius: '50%',
  overflow: 'hidden',
  flexShrink: 0,
});

const variants = [
  {label: 'A · Si Bohlam', Icon: IkonBohlam},
  {label: 'B · "Oh!"', Icon: IkonOh},
  {label: 'C · Bohlam Seru', Icon: IkonSeru},
];

// Shows each icon cropped to a circle the way YouTube does, plus the small sizes it appears at.
export const Preview: React.FC<{channelName: string; handle: string}> = ({channelName, handle}) => (
  <AbsoluteFill
    style={{
      backgroundColor: '#0F0F0F',
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      fontFamily: POPPINS,
    }}
  >
    {variants.map(({label, Icon}) => (
      <div key={label} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36}}>
        <div style={circle(380)}>
          <Icon size={380} />
        </div>
        <div style={{color: '#FFFFFF', fontSize: 34, fontWeight: 800}}>{label}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, width: 460}}>
          <div style={circle(64)}>
            <Icon size={64} />
          </div>
          <div>
            <div style={{color: '#F1F1F1', fontSize: 28, fontWeight: 800}}>{channelName}</div>
            <div style={{color: '#AAAAAA', fontSize: 20}}>{handle} · Shorts edukasi</div>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          {[48, 32, 24].map((s) => (
            <div key={s} style={circle(s)}>
              <Icon size={s} />
            </div>
          ))}
          <span style={{color: '#777777', fontSize: 18}}>48 · 32 · 24 px</span>
        </div>
      </div>
    ))}
  </AbsoluteFill>
);
