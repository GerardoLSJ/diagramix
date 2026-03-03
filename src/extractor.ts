import type { Section, LayerTag } from './types.js';
import { sectionId } from './utils/id.js';
import { highlightContent } from './highlighter.js';

/**
 * Extract sections from markdown text.
 * Each section is a heading + code block pair.
 */
export function extractSections(markdown: string): Section[] {
  const lines = markdown.split('\n');
  const sections: Section[] = [];

  let currentHeading: string | null = null;
  let subtitleLines: string[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];
  let sectionCount = 0;

  for (const line of lines) {
    if (inCodeBlock) {
      if (/^```\s*$/.test(line)) {
        // Close code block — create a section
        const content = codeLines.join('\n');
        const title = currentHeading ?? `Section ${sectionCount + 1}`;
        const subtitle =
          subtitleLines.filter((l) => l.trim()).join(' ').trim() || undefined;

        sections.push({
          id: sectionId(sectionCount, title),
          title,
          subtitle,
          content,
          contentHtml: highlightContent(content),
          layer: inferLayer(title),
          position: { x: 0, y: 0 },
        });

        sectionCount++;
        inCodeBlock = false;
        codeLines = [];
        currentHeading = null;
        subtitleLines = [];
      } else {
        codeLines.push(line);
      }
      continue;
    }

    // Check for heading
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      currentHeading = headingMatch[2].trim();
      subtitleLines = [];
      continue;
    }

    // Check for code fence open
    if (/^```/.test(line)) {
      inCodeBlock = true;
      codeLines = [];
      continue;
    }

    // Accumulate subtitle text between heading and code block
    if (currentHeading !== null && line.trim() !== '---') {
      subtitleLines.push(line);
    }
  }

  return sections;
}

/** Infer a LayerTag from a heading string. */
export function inferLayer(heading: string): LayerTag {
  const h = heading.toLowerCase();

  if (/big\s*picture|layer.all|overview|all\s*layers/.test(h)) return 'layer-all';
  if (/orchestrat|layer\s*1|strategic|brain/.test(h)) return 'layer1';
  if (/harness|layer\s*2|lifecycle|message|control\s*plane/.test(h)) return 'layer2';
  if (/subagent|layer\s*3|worker|pool|execution/.test(h)) return 'layer3';
  if (/fail|security|isolat|retry|replan|container\s*isolat/.test(h)) return 'security';
  if (/hardware|deploy|device|host|raspberry|mac\s*mini/.test(h)) return 'hardware';
  if (/trading|applied|intelligence|platform/.test(h)) return 'applied';
  if (/reference|quick|summary|table/.test(h)) return 'reference';
  if (/context|state|protect|flow/.test(h)) return 'layer-all';
  if (/ipc|communicat/.test(h)) return 'layer2';

  return 'default';
}
