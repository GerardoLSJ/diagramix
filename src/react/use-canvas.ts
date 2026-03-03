import { useRef, useState, useCallback, useEffect } from 'react';
import type { Section } from '../types.js';

export interface ViewportState {
  panX: number;
  panY: number;
  zoom: number;
}

export function useCanvas(options?: { minZoom?: number; maxZoom?: number }) {
  const minZoom = options?.minZoom ?? 0.1;
  const maxZoom = options?.maxZoom ?? 3;

  const [viewport, setViewport] = useState<ViewportState>({
    panX: 0,
    panY: 0,
    zoom: 1,
  });

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
  });

  const clampZoom = useCallback(
    (z: number) => Math.min(maxZoom, Math.max(minZoom, z)),
    [minZoom, maxZoom],
  );

  const zoomIn = useCallback(
    () => setViewport((v) => ({ ...v, zoom: clampZoom(v.zoom * 1.2) })),
    [clampZoom],
  );

  const zoomOut = useCallback(
    () => setViewport((v) => ({ ...v, zoom: clampZoom(v.zoom * 0.8) })),
    [clampZoom],
  );

  const zoomReset = useCallback(
    () => setViewport({ panX: 0, panY: 0, zoom: 1 }),
    [],
  );

  const jumpToSection = useCallback(
    (index: number, sections: Section[]) => {
      if (index >= sections.length || !wrapRef.current) return;
      const s = sections[index];
      const cx = wrapRef.current.offsetWidth / 2;
      const cy = wrapRef.current.offsetHeight / 2;
      setViewport((v) => ({
        ...v,
        panX: cx - (s.position.x + 600) * v.zoom,
        panY: cy - (s.position.y + 100) * v.zoom,
      }));
    },
    [],
  );

  // Mouse pan
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      dragRef.current = {
        dragging: true,
        startX: e.clientX,
        startY: e.clientY,
        startPanX: viewport.panX,
        startPanY: viewport.panY,
      };
      wrap.style.cursor = 'grabbing';
    };

    const onMouseMove = (e: MouseEvent) => {
      const d = dragRef.current;
      if (!d.dragging) return;
      setViewport((v) => ({
        ...v,
        panX: d.startPanX + (e.clientX - d.startX),
        panY: d.startPanY + (e.clientY - d.startY),
      }));
    };

    const onMouseUp = () => {
      dragRef.current.dragging = false;
      wrap.style.cursor = 'grab';
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = wrap.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const delta = e.deltaY > 0 ? 0.9 : 1.1;

      setViewport((v) => {
        const newZoom = clampZoom(v.zoom * delta);
        const ratio = newZoom / v.zoom;
        return {
          panX: mx - ratio * (mx - v.panX),
          panY: my - ratio * (my - v.panY),
          zoom: newZoom,
        };
      });
    };

    wrap.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    wrap.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      wrap.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      wrap.removeEventListener('wheel', onWheel);
    };
  }, [viewport.panX, viewport.panY, clampZoom]);

  return {
    viewport,
    wrapRef,
    canvasRef,
    zoomIn,
    zoomOut,
    zoomReset,
    jumpToSection,
  };
}
