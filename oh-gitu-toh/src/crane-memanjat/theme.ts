import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. Palette: a dusk construction site.
// Meanings stay fixed everywhere: crane steel = safety yellow, hydraulics = orange-red, concrete = warm grey,
// the building = blue glass, the new mast section = bright cyan (so the eye can follow it), green = right, red = wrong.
export const C = {
  bg: '#152033',
  night: '#0E1624',
  sky: '#1E2E48',
  skyLow: '#3A3F5E',
  panel: '#22304A',
  panelLight: '#2E3E5C',
  crane: '#FFC21A',
  craneDark: '#D99A00',
  craneLight: '#FFDB6E',
  newSeg: '#4DD8FF',
  newSegDark: '#1FA9D6',
  hydraulic: '#FF6B3D',
  hydraulicDark: '#C9471F',
  chrome: '#E6EEF7',
  concrete: '#A39C93',
  concreteDark: '#7D766D',
  concreteLight: '#C7C0B6',
  soil: '#6B4A33',
  soilDark: '#4E3423',
  soilLight: '#8A6446',
  rebar: '#B5654A',
  glass: '#5C8FC7',
  glassDark: '#3E6A9C',
  glassLight: '#8DB8E6',
  building: '#4A5878',
  buildingDark: '#384360',
  steel: '#6F7C94',
  steelDark: '#4C566B',
  truck: '#E8E8EC',
  tyre: '#1C1F27',
  wind: '#9FE3FF',
  text: '#F4F6FF',
  muted: '#B4BED6',
  accent: '#FFD54F',
  danger: '#FF5252',
  ok: '#66BB6A',
} as const;

export const FONT_HEAD = 'Poppins';
export const FONT_BODY = 'Nunito';

// Shared text styles (Shorts, 1080×1920). Key text stays ≥80px from the sides; the top ~150px is the logo's.
export const headerBox: CSSProperties = {
  position: 'absolute',
  left: 80,
  right: 80,
  top: 200,
  display: 'flex',
  flexDirection: 'column',
};
export const kickerStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 800,
  fontSize: 44,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: C.crane,
};
export const titleStyle: CSSProperties = {
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 92,
  lineHeight: 1.05,
  color: C.text,
  marginTop: 12,
  whiteSpace: 'nowrap',
};
export const bodyStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 52,
  lineHeight: 1.3,
  color: C.muted,
};
export const chipStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 800,
  fontSize: 44,
  color: C.text,
  padding: '14px 32px',
  borderRadius: 999,
  whiteSpace: 'nowrap',
  display: 'inline-block',
};
export const sourceStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 30,
  lineHeight: 1.3,
  color: 'rgba(180,190,214,0.75)',
  position: 'absolute',
  left: 80,
  right: 80,
  textAlign: 'center',
};
export const bigText = (fontSize: number, color: string): CSSProperties => ({
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize,
  lineHeight: 1.05,
  color,
  whiteSpace: 'nowrap',
});
/** The rounded panel that holds each scene's illustration. */
export const panelStyle = (top: number, height: number): CSSProperties => ({
  position: 'absolute',
  left: 60,
  top,
  width: 960,
  height,
  borderRadius: 32,
  overflow: 'hidden',
  background: `linear-gradient(180deg, ${C.sky} 0%, ${C.skyLow} 100%)`,
});
