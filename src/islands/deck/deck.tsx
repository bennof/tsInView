// SPDX-License-Identifier: MIT
/**
 * Project: tsInView
 *
 * Copyright (c) 2025 Benjamin Benno Falkner
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { Slide } from "./types";
import { OverlayCanvas } from "./overlaycanvas";
import { usePreRender } from "./prerender";
import { renderKaTeX } from "./math";
import { AutoScaleSlide } from "./autoscale";

/**
 * Keyboard navigation hooks for the deck.
 * Allows navigation through slides using arrow keys, page up/down, and space.
 * Also supports fullscreen toggle with the 'f' key.
 * @param onPrev
 * @param onNext
 */
function useKeys(onPrev: () => void, onNext: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      e.preventDefault();
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ")
        onNext();
      if (e.key === "ArrowLeft" || e.key === "PageUp" || e.key === "Backspace")
        onPrev();
      if (e.key.toLowerCase() === "f")
        document.documentElement.requestFullscreen?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onPrev, onNext]);
}

/**
 * Deck component that displays a series of slides.
 * It handles slide transitions and navigation.
 * @param slides Array of Slide objects to display.
 */
export function Deck({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"enter" | "active">("enter");

  const cur = slides[i];
  const slideRef = useRef<HTMLDivElement>(null);

  const setFrame = (i: number | ((i: number) => number)) => {
    setI(i);
    setPhase("enter");
    prep.cleanup?.();
  };

  useEffect(() => {
    if (phase !== "enter") return;
    const id1 = requestAnimationFrame(() => {
      const id2 = requestAnimationFrame(() => setPhase("active"));
      (setPhase as any)._id2 = id2;
    });
    return () => {
      cancelAnimationFrame(id1);
      // @ts-ignore
      if ((setPhase as any)._id2) cancelAnimationFrame((setPhase as any)._id2);
    };
  }, [i, phase, cur.transition]);

  useEffect(() => {
    if (slideRef.current) {
      renderKaTeX(slideRef.current);
    }
  }, [i]);

  useKeys(
    () => setFrame((v) => Math.max(0, v - 1)),
    () => setFrame((v) => Math.min(slides.length - 1, v + 1))
  );

  const prep = usePreRender(slides, i);

  // simple enter animation class per transition
  const enterClass = useMemo(() => {
    const t = cur.transition ?? "swap";
    return `slide--${t} ${phase}`;
  }, [cur.transition, phase]);

  return (
    <div class="deck relative">
      <nav class="deck-nav text-sm opacity-80 flex items-center gap-3">
        <span>
          {i + 1}/{slides.length}
        </span>
        <span>— {cur.title}</span>
        <span class="ml-auto">⟷ Pfeile · F = Fullscreen</span>
      </nav>

      <div
        key={cur.id}
        ref={slideRef}
        class={`slide ${cur.classes ?? ""} ${enterClass}`}>
        <AutoScaleSlide>
          <div dangerouslySetInnerHTML={{ __html: cur.html }} />
        </AutoScaleSlide>
        {/* Overlay */}
        <OverlayCanvas />
      </div>

      <div class="deck-ctrl flex justify-end">
        <button
          class="px-3 py-1 rounded bg-white/10 hover:bg-white/20"
          onClick={() => setFrame((v) => Math.max(0, v - 1))}>
          ‹ Zurück
        </button>
        <button
          class="px-3 py-1 rounded bg-white/10 hover:bg-white/20"
          onClick={() => setFrame((v) => Math.min(slides.length - 1, v + 1))}>
          Weiter ›
        </button>
      </div>
    </div>
  );
}
