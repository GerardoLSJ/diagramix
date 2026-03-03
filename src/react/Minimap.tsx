import React from 'react';
import type { Section, Rect, CanvasTheme } from '../types.js';
import type { ViewportState } from './use-canvas.js';

export function Minimap({
  sections,
  viewport,
  canvasBounds,
  wrapSize,
  theme,
}: {
  sections: Section[];
  viewport: ViewportState;
  canvasBounds: Rect;
  wrapSize: { width: number; height: number };
  theme: CanvasTheme;
}) {
  const mw = 180;
  const mh = 240;
  const bw = Math.max(canvasBounds.width, 2600);
  const bh = Math.max(canvasBounds.height, 6000);
  const scale = Math.min(mw / bw, mh / bh);

  const vpW = wrapSize.width / viewport.zoom;
  const vpH = wrapSize.height / viewport.zoom;
  const vpX = -viewport.panX / viewport.zoom;
  const vpY = -viewport.panY / viewport.zoom;

  return (
    <div className="minimap">
      <div
        className="minimap-viewport"
        style={{
          left: vpX * scale,
          top: vpY * scale,
          width: vpW * scale,
          height: vpH * scale,
        }}
      />
      {sections.map((s, i) => (
        <div
          key={i}
          className={`minimap-dot ${s.layer}`}
          style={{
            left: s.position.x * scale,
            top: s.position.y * scale,
            width: 1200 * scale,
            height: Math.max(4, 400 * scale),
            background: theme.layerColors[s.layer],
          }}
        />
      ))}
    </div>
  );
}
