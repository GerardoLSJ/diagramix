import type { CanvasTheme } from '../types.js';

export function buildCss(theme: CanvasTheme): string {
  const lc = theme.layerColors;
  return `
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: ${theme.fontFamily}; background: ${theme.background}; color: ${theme.textColor}; overflow: hidden; height: 100vh; }

.toolbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; background: rgba(10,14,26,0.95); backdrop-filter: blur(12px); border-bottom: 1px solid ${theme.cardBorder}; padding: 10px 20px; display: flex; align-items: center; gap: 16px; }
.toolbar h1 { font-size: 15px; font-weight: 600; color: #fff; white-space: nowrap; }
.toolbar .sep { width: 1px; height: 24px; background: ${theme.cardBorder}; }
.zoom-controls { display: flex; gap: 6px; align-items: center; }
.zoom-controls button { background: #1a2235; border: 1px solid #2a3a50; color: #8899aa; width: 32px; height: 32px; border-radius: 6px; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: all 0.15s; }
.zoom-controls button:hover { background: #253045; color: #fff; border-color: #3a5070; }
.zoom-label { font-size: 12px; color: #667788; min-width: 42px; text-align: center; font-variant-numeric: tabular-nums; }
.nav-pills { display: flex; gap: 4px; flex-wrap: wrap; }
.nav-pills button { background: #1a2235; border: 1px solid #2a3a50; color: #8899aa; padding: 5px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; transition: all 0.15s; white-space: nowrap; }
.nav-pills button:hover { background: #253045; color: #fff; }
.nav-pills button.active { background: #1a3a5a; border-color: #2a6aaa; color: #5ab4ff; }

.canvas-wrap { position: absolute; top: 52px; left: 0; right: 0; bottom: 0; overflow: hidden; cursor: grab; }
.canvas-wrap.dragging { cursor: grabbing; }
.canvas { transform-origin: 0 0; will-change: transform; }

.section { position: absolute; background: ${theme.cardBackground}; border: 1px solid ${theme.cardBorder}; border-radius: ${theme.cardBorderRadius}px; padding: 28px 32px; width: 1200px; box-shadow: 0 4px 24px rgba(0,0,0,0.3); }
.section h2 { font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 6px; }
.section .subtitle { font-size: 13px; color: ${theme.textColorDim}; margin-bottom: 20px; }
.section pre { font-family: ${theme.monoFontFamily}; font-size: ${theme.fontSize}px; line-height: 1.55; color: #b0c4d8; white-space: pre; overflow: visible; }

.layer1 { border-left: 3px solid ${lc.layer1}; } .layer1 h2 { color: ${lc.layer1}; }
.layer2 { border-left: 3px solid ${lc.layer2}; } .layer2 h2 { color: ${lc.layer2}; }
.layer3 { border-left: 3px solid ${lc.layer3}; } .layer3 h2 { color: ${lc.layer3}; }
.layer-all { border-left: 3px solid ${lc['layer-all']}; } .layer-all h2 { color: ${lc['layer-all']}; }
.security { border-left: 3px solid ${lc.security}; } .security h2 { color: ${lc.security}; }
.hardware { border-left: 3px solid ${lc.hardware}; } .hardware h2 { color: ${lc.hardware}; }
.applied { border-left: 3px solid ${lc.applied}; } .applied h2 { color: ${lc.applied}; }
.reference { border-left: 3px solid ${lc.reference}; } .reference h2 { color: ${lc.reference}; }
.default { border-left: 3px solid ${lc.default}; } .default h2 { color: ${lc.default}; }

.k { color: ${theme.syntax.keyword}; }
.s { color: ${theme.syntax.value}; }
.c { color: ${theme.syntax.comment}; }
.h { color: ${theme.syntax.header}; }
.e { color: ${theme.syntax.error}; }
.d { color: ${theme.syntax.data}; }
.b { color: ${theme.syntax.boxDraw}; }

.minimap { position: fixed; bottom: 16px; right: 16px; width: 180px; height: 240px; background: rgba(15,21,37,0.9); border: 1px solid ${theme.cardBorder}; border-radius: 8px; z-index: 100; overflow: hidden; }
.minimap-viewport { position: absolute; border: 1.5px solid #5ab4ff; border-radius: 2px; background: rgba(90,180,255,0.06); pointer-events: none; }
.minimap-dot { position: absolute; border-radius: 2px; opacity: 0.6; }

.help { position: fixed; bottom: 16px; left: 16px; font-size: 11px; color: #4a6a8a; z-index: 100; background: rgba(10,14,26,0.9); padding: 8px 12px; border-radius: 6px; border: 1px solid ${theme.cardBorder}; }
.help kbd { background: #1a2235; border: 1px solid #2a3a50; padding: 1px 5px; border-radius: 3px; font-size: 10px; color: #8899aa; }
`.trim();
}
