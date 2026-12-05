import {loadFont} from '@remotion/google-fonts/Poppins';
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BeanClump, Civet, FloatingBeans} from './illustrations';
import {Maskot} from '../shared/maskot';

// Poppins is the channel's thumbnail font (same as the AC video), so the Shorts look like one series.
const {fontFamily: POPPINS} = loadFont('normal', {weights: ['800'], subsets: ['latin']});

const CREAM = '#F3E6D3';
const GOLD = '#D9A05B';
const YELLOW = '#FFD54F';
const RED = '#E0442F';

const line = (fontSize: number, color: string): React.CSSProperties => ({
  fontFamily: POPPINS,
  fontWeight: 800,
  fontSize,
  lineHeight: 1.02,
  letterSpacing: '-0.02em',
  whiteSpace: 'nowrap',
  color,
  textShadow: '0 10px 0 rgba(0,0,0,0.4)',
});

// A light outline around illustrations so the dark-brown civet stands out from the dark-brown background.
const sticker = [`6px 0 0 ${CREAM}`, `-6px 0 0 ${CREAM}`, `0 6px 0 ${CREAM}`, `0 -6px 0 ${CREAM}`]
  .map((s) => `drop-shadow(${s})`)
  .join(' ');

// Shorts thumbnail (1080×1920). The bottom ~200px stays free because the channel grid puts the view count there.
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 55%, #4A2E1E 0%, #1E120E 68%)'}}>
    <FloatingBeans count={18} seed="thumbnail" opacity={0.14} />
    <div
      style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center'}}
    >
      <div style={line(150, CREAM)}>KOPI DARI</div>
      <div style={line(196, YELLOW)}>KOTORAN</div>
      <div style={line(150, CREAM)}>LUWAK?!</div>
    </div>
    <div
      style={{
        position: 'absolute',
        left: -60,
        right: -60,
        top: 560,
        height: 760,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(217,160,91,0.42) 0%, rgba(217,160,91,0) 62%)',
      }}
    />
    <div style={{position: 'absolute', left: 90, top: 650}}>
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          top: 470,
          height: 60,
          borderRadius: '50%',
          backgroundColor: 'rgba(0,0,0,0.35)',
        }}
      />
      <div style={{filter: sticker}}>
        <Civet width={900} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 90, top: 1230, filter: sticker}}>
      <BeanClump width={380} />
      <div
        style={{
          position: 'absolute',
          left: -40,
          top: -60,
          width: 460,
          height: 330,
          borderRadius: '50%',
          border: `12px solid ${RED}`,
          rotate: '-6deg',
        }}
      />
    </div>
    <div style={{position: 'absolute', right: 70, top: 1170, rotate: '8deg'}}>
      <Maskot height={350} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1600, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: POPPINS,
          fontWeight: 800,
          fontSize: 58,
          color: CREAM,
          backgroundColor: 'rgba(217,160,91,0.2)',
          border: `5px solid ${GOLD}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …kok bisa jadi termahal?
      </span>
    </div>
  </AbsoluteFill>
);
