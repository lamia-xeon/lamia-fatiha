"use client";

import { useEffect, useRef } from "react";

const LIFE = 900; // how long a drawn line stays, in ms

type Segment = { x1: number; y1: number; x2: number; y2: number; born: number };

// Draws along the background grid wherever the mouse goes; the lines then fade out.
export default function GridTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Matches the 1.25rem background-size of the grid in globals.css.
    const cell = 1.25 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    let segments: Segment[] = [];
    let last: { x: number; y: number } | null = null; // grid point, counted in cells
    let frame = 0;

    function resize() {
      const ratio = window.devicePixelRatio || 1;
      canvas!.width = canvas!.clientWidth * ratio;
      canvas!.height = canvas!.clientHeight * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(now: number) {
      ctx!.clearRect(0, 0, canvas!.clientWidth, canvas!.clientHeight);
      segments = segments.filter((s) => now - s.born < LIFE);
      ctx!.strokeStyle = getComputedStyle(canvas!).color;
      ctx!.lineWidth = 1;
      ctx!.lineCap = "round";
      for (const s of segments) {
        ctx!.globalAlpha = 0.35 * Math.min(1, 1 - (now - s.born) / LIFE);
        ctx!.beginPath();
        // Segments are stored in page coordinates, so they scroll with the grid.
        ctx!.moveTo(s.x1 * cell + 0.5 - window.scrollX, s.y1 * cell + 0.5 - window.scrollY);
        ctx!.lineTo(s.x2 * cell + 0.5 - window.scrollX, s.y2 * cell + 0.5 - window.scrollY);
        ctx!.stroke();
      }
      frame = segments.length ? requestAnimationFrame(draw) : 0;
    }

    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const target = { x: Math.round(e.pageX / cell), y: Math.round(e.pageY / cell) };
      // After a jump (entering the window, for instance) start afresh.
      if (!last || Math.abs(target.x - last.x) + Math.abs(target.y - last.y) > 30) {
        last = target;
        return;
      }
      const born = performance.now();
      // Walk to the new point one grid edge at a time, along the longer direction first.
      while (last.x !== target.x || last.y !== target.y) {
        const dx = target.x - last.x;
        const dy = target.y - last.y;
        const next: { x: number; y: number } =
          Math.abs(dx) >= Math.abs(dy) ? { x: last.x + Math.sign(dx), y: last.y } : { x: last.x, y: last.y + Math.sign(dy) };
        segments.push({ x1: last.x, y1: last.y, x2: next.x, y2: next.y, born });
        last = next;
      }
      if (!frame && segments.length) frame = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full text-accent" />;
}
