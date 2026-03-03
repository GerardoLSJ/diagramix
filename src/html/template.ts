import type { Section, CanvasTheme } from '../types.js';

export function buildHtml(
  title: string,
  sections: Section[],
  cssText: string,
  jsText: string,
  theme: CanvasTheme,
): string {
  const pills = sections
    .map(
      (s, i) =>
        `<button class="${s.layer}" data-index="${i}">${esc(truncate(s.title, 25))}</button>`,
    )
    .join('\n        ');

  const cards = sections
    .map(
      (s) => `
    <div class="section ${s.layer}" id="${s.id}" style="left:${s.position.x}px; top:${s.position.y}px;">
      <h2>${esc(s.title)}</h2>
      ${s.subtitle ? `<div class="subtitle">${esc(s.subtitle)}</div>` : ''}
      <pre>${s.contentHtml}</pre>
    </div>`,
    )
    .join('\n');

  const dots = sections
    .map(
      (s, i) =>
        `<div class="minimap-dot ${s.layer}" data-index="${i}" style="background:${theme.layerColors[s.layer]};"></div>`,
    )
    .join('\n    ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<style>
${cssText}
</style>
</head>
<body>

<div class="toolbar">
  <h1>${esc(title)}</h1>
  <div class="sep"></div>
  <div class="zoom-controls">
    <button data-action="zoom-out" title="Zoom out">\u2212</button>
    <span class="zoom-label" id="zoomLabel">100%</span>
    <button data-action="zoom-in" title="Zoom in">+</button>
    <button data-action="zoom-reset" title="Reset view" style="font-size:12px;width:auto;padding:0 8px;">Reset</button>
  </div>
  <div class="sep"></div>
  <div class="nav-pills">
    ${pills}
  </div>
</div>

<div class="canvas-wrap" id="canvasWrap">
  <div class="canvas" id="canvas">
    ${cards}
  </div>
</div>

<div class="minimap">
  <div class="minimap-viewport"></div>
  ${dots}
</div>

<div class="help">
  <kbd>Drag</kbd> pan &nbsp; <kbd>Scroll</kbd> zoom &nbsp; <kbd>+</kbd><kbd>\u2212</kbd> zoom &nbsp; <kbd>0</kbd> reset &nbsp; <kbd>1</kbd>\u2013<kbd>9</kbd> jump
</div>

<script>
${jsText}
</script>

</body>
</html>`;
}

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function truncate(s: string, maxLen: number): string {
  if (s.length <= maxLen) return s;
  return s.slice(0, maxLen - 1) + '\u2026';
}
