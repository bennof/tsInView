// SPDX-License-Identifier: MIT
/**
 * Project: tsInView
 *
 * Copyright (c) 2025 Benjamin Benno Falkner
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useEffect, useRef, useState } from 'preact/hooks';

export function OverlayCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext('2d')!;
    const resize = () => { c.width = c.clientWidth; c.height = c.clientHeight; };
    resize(); const ro = new ResizeObserver(resize); ro.observe(c);

    let last: [number, number] | null = null;
    const down = (e: PointerEvent) => { setDrawing(true); last = [e.offsetX, e.offsetY]; c.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!drawing || !last) return;
      ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,0,0,.95)';
      ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(e.offsetX, e.offsetY); ctx.stroke();
      last = [e.offsetX, e.offsetY];
    };
    const up = (e: PointerEvent) => { setDrawing(false); last = null; c.releasePointerCapture?.(e.pointerId); };
    c.addEventListener('pointerdown', down);
    c.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => { ro.disconnect(); c.removeEventListener('pointerdown', down); c.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
  }, []);
  return <canvas ref={ref} class="absolute inset-0 touch-none"></canvas>;
}