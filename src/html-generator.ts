import type { CanvasDocument, GenerateOptions } from './types.js';
import { extractSections } from './extractor.js';
import { layoutSections } from './layout.js';
import { darkTheme } from './theme.js';
import { documentId } from './utils/id.js';
import { buildCss } from './html/styles.js';
import { buildJs } from './html/scripts.js';
import { buildHtml } from './html/template.js';

/**
 * Generate a self-contained HTML file from markdown content.
 * Returns a complete HTML string with all CSS and JS inlined.
 */
export function generateHtml(
  markdown: string,
  options?: GenerateOptions,
): string {
  const doc = parseMarkdown(markdown, options);
  return generateHtmlFromDocument(doc, options);
}

/**
 * Generate HTML from a pre-parsed CanvasDocument.
 */
export function generateHtmlFromDocument(
  doc: CanvasDocument,
  options?: GenerateOptions,
): string {
  const theme = { ...darkTheme, ...options?.theme };
  const css = buildCss(theme);
  const js = buildJs();
  return buildHtml(doc.title, doc.sections, css, js, theme);
}

/**
 * Parse markdown into a CanvasDocument with sections positioned for display.
 */
export function parseMarkdown(
  markdown: string,
  options?: GenerateOptions,
): CanvasDocument {
  const sections = extractSections(markdown);
  const bounds = layoutSections(sections, {
    layout: options?.layout ?? 'grid',
    cardWidth: options?.cardWidth,
    cardSpacing: options?.cardSpacing,
  });

  // Try to extract a document title from the first H1
  const titleMatch = markdown.match(/^#\s+(.+)$/m);
  const title = options?.title ?? titleMatch?.[1] ?? 'Diagram';

  return {
    id: documentId(markdown),
    title,
    sections,
    bounds,
  };
}
