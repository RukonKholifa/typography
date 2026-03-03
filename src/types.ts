export type Page = 'HOME' | 'BASICS' | 'FONTS' | 'RULES' | 'FORMATS' | 'ADVANCED' | 'PRESETS' | 'FONT GUIDE' | 'PLAYGROUND' | 'ABOUT' | 'REELS STYLES';

export interface TextLayer {
  id: string;
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  tracking: number;
  leading: number;
  x: number;
  y: number;
  opacity: number;
  stroke: boolean;
  isSmall?: boolean;
  color?: string;
  textShadow?: string;
  webkitTextStroke?: string;
  textTransform?: string;
}

export interface Preset {
  name: string;
  category: string;
  bigFont: string;
  bigText: string;
  bigWeight: number;
  layers: Omit<TextLayer, 'id'>[];
}

export interface FontData {
  id: string;
  name: string;
  cssFamily: string;
  type: string;
  weights: number[];
  usage?: string;
  avoidance?: string;
  sampleText?: string;
  tips?: string;
  famousUsage?: string;
}

