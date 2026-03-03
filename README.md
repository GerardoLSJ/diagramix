# Diagramix

Figma-like canvas viewer for ASCII diagrams in markdown. Extracts code blocks from `.md` files and renders them as syntax-highlighted cards on a pannable, zoomable infinite canvas.

## Features

- **Infinite canvas** — pan (drag), zoom (scroll), keyboard shortcuts
- **Auto-extraction** — pulls ASCII diagrams from markdown code blocks
- **Syntax highlighting** — box-drawing chars, keywords, errors, headers colorized
- **Layer-colored cards** — auto-categorized by heading (orchestrator, harness, security, etc.)
- **Navigation** — toolbar pills, minimap, keyboard 1–9 jump
- **Self-contained output** — single HTML file with all CSS/JS inlined, zero dependencies
- **React component** — embeddable `<DiagramViewer>` for React apps

## Install

```bash
npm install github:GerardoLSJ/diagramix
```

## CLI Usage

```bash
# Generate HTML from markdown
npx diagramix architecture.md

# Generate and open in browser
npx diagramix architecture.md --open

# Custom output path and title
npx diagramix architecture.md output.html --title "My Architecture" --open
```

## Programmatic Usage

```typescript
import { generateHtml } from 'diagramix/html';
import { readFileSync, writeFileSync } from 'fs';

const md = readFileSync('architecture.md', 'utf-8');
const html = generateHtml(md);
writeFileSync('output.html', html);
```

### Extract sections without rendering

```typescript
import { extractSections, highlightContent } from 'diagramix';

const sections = extractSections(markdownText);
// sections[0].title, sections[0].content, sections[0].contentHtml, sections[0].layer
```

### React component

```tsx
import { DiagramViewer } from 'diagramix/react';

function App() {
  return <DiagramViewer markdown={markdownText} />;
}
```

## Input Format

Any markdown file with code blocks containing ASCII diagrams:

````markdown
## 1. Architecture Overview

Description of this section.

```
╔═══════════════════╗
║  My Architecture  ║
╠═══════════════════╣
║                   ║
║  ┌─────┐ ┌─────┐ ║
║  │  A  │→│  B  │ ║
║  └─────┘ └─────┘ ║
╚═══════════════════╝
```

## 2. Data Flow

Another section.

```
┌──────┐    ┌──────┐    ┌──────┐
│ Input│───▶│ Proc │───▶│Output│
└──────┘    └──────┘    └──────┘
```
````

Each heading + code block pair becomes a card on the canvas. The heading determines the card's color category.

## Package Exports

| Export | API |
|--------|-----|
| `diagramix` | `extractSections()`, `highlightContent()`, `parseMarkdown()`, `generateHtml()` |
| `diagramix/react` | `<DiagramViewer>`, `useCanvas`, `Toolbar`, `Minimap`, `SectionCard` |
| `diagramix/html` | `generateHtml()`, `generateHtmlFromDocument()` |

## Development

```bash
npm install
npm run build    # Compile TypeScript
npm test         # Run tests (40 tests)
```

## License

MIT
