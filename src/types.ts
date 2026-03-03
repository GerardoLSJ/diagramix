export interface Section {
  id: string;
  title: string;
  subtitle?: string;
  /** Raw ASCII content from the code block */
  content: string;
  /** Syntax-highlighted HTML */
  contentHtml: string;
  /** Color category */
  layer: LayerTag;
  /** Canvas position (assigned by layout) */
  position: Point;
}

export type LayerTag =
  | 'layer1'
  | 'layer2'
  | 'layer3'
  | 'layer-all'
  | 'security'
  | 'hardware'
  | 'applied'
  | 'reference'
  | 'default';

export interface CanvasDocument {
  id: string;
  title: string;
  sections: Section[];
  bounds: Rect;
}

export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CanvasTheme {
  background: string;
  cardBackground: string;
  cardBorder: string;
  cardBorderRadius: number;
  textColor: string;
  textColorDim: string;
  fontFamily: string;
  monoFontFamily: string;
  fontSize: number;
  layerColors: Record<LayerTag, string>;
  syntax: SyntaxColors;
}

export interface SyntaxColors {
  keyword: string;
  value: string;
  comment: string;
  header: string;
  error: string;
  data: string;
  boxDraw: string;
}

export interface GenerateOptions {
  title?: string;
  theme?: Partial<CanvasTheme>;
  layout?: 'grid' | 'vertical';
  cardWidth?: number;
  cardSpacing?: number;
}
