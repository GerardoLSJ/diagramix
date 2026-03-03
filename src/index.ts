export { extractSections, inferLayer } from './extractor.js';
export { highlightContent } from './highlighter.js';
export { layoutSections } from './layout.js';
export { generateHtml, generateHtmlFromDocument, parseMarkdown } from './html-generator.js';
export { darkTheme, lightTheme } from './theme.js';
export type {
  Section,
  LayerTag,
  CanvasDocument,
  Point,
  Rect,
  CanvasTheme,
  SyntaxColors,
  GenerateOptions,
} from './types.js';
