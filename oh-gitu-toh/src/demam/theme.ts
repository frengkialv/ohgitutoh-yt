import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. Palette: a dark warm plum so both the hot (orange/red) and the cold
// (icy blue) states read clearly. Meanings stay fixed everywhere: heat = orange, cold = icy blue, germs = green,
// white blood cells = off-white, cytokine alarm signal = violet, prostaglandin E2 = pink, the hypothalamus /
// thermostat = the yellow accent, red = danger / wrong, green = right / safe.
export const C = {
  bg: '#1A1230',
  night: '#110B22',
  panel: '#2A1D45',
  panelLight: '#38285A',
  heat: '#FF8A3D',
  heatDark: '#E0601A',
  hot: '#FF5A5F',
  cold: '#6FD3FF',
  coldDark: '#2FA4DB',
  germ: '#8BD46B',
  germDark: '#5A9E3F',
  virus: '#B6E36B',
  wbc: '#F4F1FF',
  wbcDark: '#C9C0E6',
  cyto: '#C792FF',
  cytoDark: '#9A5BE8',
  pge: '#FF6FB5',
  pgeDark: '#D23F8A',
  brain: '#FFB3C1',
  brainDark: '#E07F94',
  brainDeep: '#B85670',
  rbc: '#C2414B',
  rbcDark: '#8E2A35',
  blood: '#4A1A2E',
  skin: '#F2B48C',
  skinShade: '#D8926A',
  skinLayer: '#F6C9A8',
  fat: '#FBE3A6',
  hair: '#3B2A2A',
  pillow: '#EDE8FF',
  blanket: '#7C5CD6',
  blanketDark: '#5A3FB0',
  blanket2: '#E07A5F',
  sand: '#E9C27A',
  sandDark: '#C99A4E',
  lizard: '#7DBE5A',
  lizardDark: '#4F8A34',
  sweat: '#8FD8FF',
  paper: '#FFF8E6',
  text: '#F7F3FF',
  muted: '#C4B8E6',
  accent: '#FFD54F',
  danger: '#FF5A5F',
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
  color: C.heat,
};
export const titleStyle: CSSProperties = {
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 88,
  lineHeight: 1.05,
  color: C.text,
  marginTop: 12,
  whiteSpace: 'nowrap',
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
  color: 'rgba(196,184,230,0.75)',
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
/** The rounded illustration panel every scene uses (left 60, width 960). */
export const panelStyle = (top: number, height: number): CSSProperties => ({
  position: 'absolute',
  left: 60,
  top,
  width: 960,
  height,
  borderRadius: 32,
  overflow: 'hidden',
  background: `linear-gradient(180deg, ${C.panelLight} 0%, ${C.panel} 100%)`,
});
