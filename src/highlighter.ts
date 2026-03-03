/**
 * Convert raw ASCII text to syntax-highlighted HTML.
 * Processes line by line, applying highlight rules.
 */
export function highlightContent(text: string): string {
  return text.split('\n').map(highlightLine).join('\n');
}

function highlightLine(line: string): string {
  // HTML-escape first
  let html = escapeHtml(line);

  // Full-line ALL CAPS header (e.g. "LAYER 2: HARNESS — Failure Classification")
  if (/^[\s]*[A-Z][A-Z\s\d\-—:│║╔╗╚╝═/().,×+]+$/.test(line) && /[A-Z]{3,}/.test(line)) {
    return `<span class="h">${html}</span>`;
  }

  // Box-drawing characters → dim
  html = html.replace(
    /[─│┌┐└┘├┤┬┴┼═║╔╗╚╝╠╣╦╩╬╒╕╘╛╞╡╤╧╪╓╖╙╜╟╢╥╨╫╭╮╰╯]+/g,
    '<span class="b">$&</span>',
  );

  // Arrows → dim (same class as box-drawing)
  html = html.replace(/[▼▲►◄→←↓↑↔↕▶]+/g, '<span class="b">$&</span>');

  // Error/failure tokens
  html = html.replace(
    /\b(FAIL(?:ED)?|ERROR|DENY|BLOCK(?:ED)?|NEVER|CANNOT)\b/g,
    '<span class="e">$&</span>',
  );
  html = html.replace(/[✗✘]/g, '<span class="e">$&</span>');

  // Success tokens
  html = html.replace(/[✓✔]/g, '<span class="s">$&</span>');

  // Quoted strings
  html = html.replace(
    /&quot;([^&]*?)&quot;/g,
    '<span class="s">&quot;$1&quot;</span>',
  );

  // File paths and data identifiers (word/word or word.word patterns with slashes or dots)
  html = html.replace(
    /\b([a-zA-Z_][\w]*(?:[./][\w]+)+(?:\.\w+)?)\b/g,
    '<span class="d">$&</span>',
  );

  // Data structures in braces/brackets
  html = html.replace(
    /(\{[^}]*\})/g,
    '<span class="d">$&</span>',
  );

  return html;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
