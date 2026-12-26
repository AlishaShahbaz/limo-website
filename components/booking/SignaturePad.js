'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/* A signature box the visitor draws in with a mouse, finger or stylus.

   Pointer events cover all three with one set of handlers, so there is no
   separate touch path to keep in step.

   WHAT THE STROKES ARRAY IS FOR. The first version of this redrew the canvas
   from its own toDataURL() after a resize. That failed twice over: the
   restore ran inside an Image.onload, so anything reading the canvas in the
   same tick got a blank one, and the "is there anything to restore" test
   closed over the mount-time state and was therefore always false - a
   signature vanished for good the moment a phone was rotated.

   So the strokes are kept as points in CSS pixels and the canvas is redrawn
   from them. A resize costs one synchronous redraw and loses nothing.

   onChange is handed a PNG data URL, or an empty string once cleared. */

export default function SignaturePad({ onChange, label = 'Signature' }) {
  const canvasRef = useRef(null);
  const strokes = useRef([]);        // [[{x,y}, ...], ...] in CSS pixels
  const drawing = useRef(false);
  const [empty, setEmpty] = useState(true);

  /* Sizes the bitmap to the element in device pixels - a canvas stretched by
     CSS alone draws a blurred line - and repaints every stroke. */
  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return null;
    const dpr = window.devicePixelRatio || 1;

    if (canvas.width !== Math.round(rect.width * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#F6F3EC';

    for (const pts of strokes.current) {
      if (pts.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
    }
    return canvas;
  }, []);

  useEffect(() => {
    redraw();
    window.addEventListener('resize', redraw);
    window.addEventListener('orientationchange', redraw);
    return () => {
      window.removeEventListener('resize', redraw);
      window.removeEventListener('orientationchange', redraw);
    };
  }, [redraw]);

  const pointIn = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const start = (e) => {
    e.preventDefault();
    try { canvasRef.current.setPointerCapture(e.pointerId); } catch {}
    drawing.current = true;
    strokes.current.push([pointIn(e)]);
    if (empty) setEmpty(false);
  };

  const move = (e) => {
    if (!drawing.current) return;
    e.preventDefault();
    strokes.current[strokes.current.length - 1].push(pointIn(e));
    redraw();
  };

  const end = (e) => {
    if (!drawing.current) return;
    drawing.current = false;
    try { canvasRef.current.releasePointerCapture(e.pointerId); } catch {}
    // A tap with no movement leaves a single point and no ink: drop it.
    const last = strokes.current[strokes.current.length - 1];
    if (last && last.length < 2) strokes.current.pop();
    const canvas = redraw();
    const any = strokes.current.length > 0;
    setEmpty(!any);
    onChange(any && canvas ? canvas.toDataURL('image/png') : '');
  };

  const clear = () => {
    strokes.current = [];
    redraw();
    setEmpty(true);
    onChange('');
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-2">
        <span className="text-sm font-semibold text-ivory">{label}</span>
        <button
          type="button"
          onClick={clear}
          className="text-xs text-ivory-muted hover:text-champagne underline underline-offset-4"
        >
          Clear signature
        </button>
      </div>
      <div className="relative bg-obsidian-card border border-obsidian-border rounded-xl overflow-hidden">
        <canvas
          ref={canvasRef}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerLeave={end}
          onPointerCancel={end}
          className="block w-full h-40 touch-none cursor-crosshair"
          aria-label="Draw your signature"
          role="img"
        />
        {empty && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-ivory-muted/60"
          >
            Sign here
          </span>
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-6 right-6 bottom-7 border-b border-dashed border-obsidian-border"
        />
      </div>
      <p className="text-xs text-ivory-muted mt-2">
        Use your mouse, finger or stylus in the box above.
      </p>
    </div>
  );
}
