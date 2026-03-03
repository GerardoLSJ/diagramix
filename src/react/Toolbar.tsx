import React from 'react';
import type { Section } from '../types.js';

export function Toolbar({
  title,
  sections,
  zoom,
  activeIndex,
  onZoomIn,
  onZoomOut,
  onZoomReset,
  onJumpToSection,
}: {
  title: string;
  sections: Section[];
  zoom: number;
  activeIndex: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomReset: () => void;
  onJumpToSection: (index: number) => void;
}) {
  return (
    <div className="toolbar">
      <h1>{title}</h1>
      <div className="sep" />
      <div className="zoom-controls">
        <button onClick={onZoomOut} title="Zoom out">
          −
        </button>
        <span className="zoom-label">{Math.round(zoom * 100)}%</span>
        <button onClick={onZoomIn} title="Zoom in">
          +
        </button>
        <button
          onClick={onZoomReset}
          title="Reset view"
          style={{ fontSize: 12, width: 'auto', padding: '0 8px' }}
        >
          Reset
        </button>
      </div>
      <div className="sep" />
      <div className="nav-pills">
        {sections.map((s, i) => (
          <button
            key={s.id}
            className={`${s.layer}${i === activeIndex ? ' active' : ''}`}
            onClick={() => onJumpToSection(i)}
          >
            {s.title.length > 25 ? s.title.slice(0, 24) + '…' : s.title}
          </button>
        ))}
      </div>
    </div>
  );
}
