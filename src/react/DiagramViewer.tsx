import React, { useMemo, useState } from 'react';
import type { Section, CanvasDocument, GenerateOptions, CanvasTheme } from '../types.js';
import { parseMarkdown } from '../html-generator.js';
import { darkTheme } from '../theme.js';
import { useCanvas } from './use-canvas.js';
import { Toolbar } from './Toolbar.js';
import { SectionCard } from './SectionCard.js';
import { Minimap } from './Minimap.js';

export interface DiagramViewerProps {
  markdown?: string;
  document?: CanvasDocument;
  options?: GenerateOptions;
  className?: string;
  onSectionClick?: (section: Section) => void;
}

export function DiagramViewer({
  markdown,
  document: docProp,
  options,
  className,
  onSectionClick,
}: DiagramViewerProps) {
  const doc = useMemo(() => {
    if (docProp) return docProp;
    if (markdown) return parseMarkdown(markdown, options);
    return null;
  }, [docProp, markdown, options]);

  const theme: CanvasTheme = useMemo(
    () => ({ ...darkTheme, ...options?.theme }),
    [options?.theme],
  );

  const {
    viewport,
    wrapRef,
    canvasRef,
    zoomIn,
    zoomOut,
    zoomReset,
    jumpToSection,
  } = useCanvas();

  const [activeIndex, setActiveIndex] = useState(-1);

  if (!doc) return null;

  const handleJump = (index: number) => {
    setActiveIndex(index);
    jumpToSection(index, doc.sections);
  };

  const wrapSize = {
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight - 52 : 800,
  };

  return (
    <div className={className} style={{ position: 'relative', width: '100%', height: '100vh', background: theme.background }}>
      <Toolbar
        title={doc.title}
        sections={doc.sections}
        zoom={viewport.zoom}
        activeIndex={activeIndex}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onZoomReset={zoomReset}
        onJumpToSection={handleJump}
      />
      <div
        ref={wrapRef}
        className="canvas-wrap"
        style={{ position: 'absolute', top: 52, left: 0, right: 0, bottom: 0, overflow: 'hidden', cursor: 'grab' }}
      >
        <div
          ref={canvasRef}
          className="canvas"
          style={{
            transformOrigin: '0 0',
            transform: `translate(${viewport.panX}px, ${viewport.panY}px) scale(${viewport.zoom})`,
          }}
        >
          {doc.sections.map((s) => (
            <SectionCard key={s.id} section={s} onClick={onSectionClick} />
          ))}
        </div>
      </div>
      <Minimap
        sections={doc.sections}
        viewport={viewport}
        canvasBounds={doc.bounds}
        wrapSize={wrapSize}
        theme={theme}
      />
      <div className="help" style={{ position: 'fixed', bottom: 16, left: 16, fontSize: 11, color: '#4a6a8a', background: 'rgba(10,14,26,0.9)', padding: '8px 12px', borderRadius: 6, border: '1px solid #1e2a3a', zIndex: 100 }}>
        <kbd>Drag</kbd> pan &nbsp; <kbd>Scroll</kbd> zoom &nbsp; <kbd>1</kbd>–<kbd>9</kbd> jump
      </div>
    </div>
  );
}
