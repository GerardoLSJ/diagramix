import type { Section, Rect } from './types.js';

/**
 * Assign positions to sections for canvas layout.
 * Mutates section.position in place.
 * Returns the bounding rect of all cards.
 */
export function layoutSections(
  sections: Section[],
  options?: {
    layout?: 'grid' | 'vertical';
    cardWidth?: number;
    cardSpacing?: number;
  },
): Rect {
  const cardWidth = options?.cardWidth ?? 1200;
  const spacing = options?.cardSpacing ?? 60;
  const layout = options?.layout ?? 'grid';

  if (sections.length === 0) {
    return { x: 0, y: 0, width: 0, height: 0 };
  }

  if (layout === 'vertical') {
    return layoutVertical(sections, cardWidth, spacing);
  }

  return layoutGrid(sections, cardWidth, spacing);
}

function estimateCardHeight(content: string): number {
  const lineCount = content.split('\n').length;
  const lineHeight = 19.5; // 12.5px font * 1.55 line-height
  const headerHeight = 60;
  const padding = 56; // 28px * 2
  return headerHeight + lineCount * lineHeight + padding;
}

function layoutVertical(
  sections: Section[],
  cardWidth: number,
  spacing: number,
): Rect {
  let y = 40;
  for (const section of sections) {
    section.position = { x: 40, y };
    y += estimateCardHeight(section.content) + spacing;
  }
  return { x: 0, y: 0, width: cardWidth + 80, height: y };
}

function layoutGrid(
  sections: Section[],
  cardWidth: number,
  spacing: number,
): Rect {
  const cols = 2;
  const colWidth = cardWidth + spacing;
  const colHeights = new Array(cols).fill(40);

  for (let i = 0; i < sections.length; i++) {
    // Place in the shortest column
    const col = colHeights.indexOf(Math.min(...colHeights));
    const x = 40 + col * colWidth;
    const y = colHeights[col];

    sections[i].position = { x, y };
    colHeights[col] += estimateCardHeight(sections[i].content) + spacing;
  }

  const maxHeight = Math.max(...colHeights);
  return { x: 0, y: 0, width: 40 + cols * colWidth, height: maxHeight };
}
