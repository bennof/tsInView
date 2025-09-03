// SPDX-License-Identifier: MIT
import { useEffect, useRef, useState } from "preact/hooks";
import type { Slide } from "./types";
import { renderKaTeX } from "./math";

type PrepResult = { ready: boolean; cleanup?: () => void };

/**
 *
 * @param el The element to prepare for rendering.
 * Prepares the slide DOM by decoding images and loading videos.
 * This function ensures that all media elements are ready before rendering.
 * It also renders KaTeX math expressions within the element.
 */
async function prepareSlideDom(el: HTMLElement) {
  // decode images:
  await Promise.all(
    Array.from(el.querySelectorAll("img")).map((img) =>
      img.decode?.().catch(() => {})
    )
  );
  // load videos
  await Promise.all(
    Array.from(el.querySelectorAll("video")).map(
      (v) =>
        new Promise<void>((res) => {
          v.preload = "auto";
          v.muted = true;
          const onok = () => {
            v.removeEventListener("canplaythrough", onok);
            res();
          };
          v.addEventListener("canplaythrough", onok);
          v.load();
          // Fallback-Timeout
          setTimeout(onok, 800);
        })
    )
  );

  renderKaTeX(el);
}

/**
 * Prepares the next slide for rendering.
 * This function is used to pre-render the next slide in the deck.
 * It ensures that the slide is ready before it is displayed.
 * @param slides Array of Slide objects.
 * @param index Index of the current slide.
 * @returns PrepResult indicating readiness and cleanup function.
 */
export function usePreRender(slides: Slide[], index: number) {
  const [state, setState] = useState<PrepResult>({ ready: false });
  const offscreen = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let abort = false;
    if (!offscreen.current) {
      let c = document.getElementById(
        "tsinview-prerender"
      ) as HTMLElement | null;
      if (!c) {
        c = document.createElement("div");
        c.id = "tsinview-prerender";
        c.classList.add("tsinview-prerender");
        document.body.appendChild(c);
      }
      offscreen.current = c;
    }

    const next = slides[index + 1];
    if (!next) {
      setState({ ready: false });
      return;
    }

    // Offscreen DOM
    const mount = document.createElement("div");
    mount.className = `slide slide--${next.transition} enter`; // Startzustand
    mount.innerHTML = next.html;
    offscreen.current!.innerHTML = "";
    offscreen.current!.appendChild(mount);

    (async () => {
      try {
        await prepareSlideDom(mount);
        if (!abort)
          setState({
            ready: true,
            cleanup: () => {
              offscreen.current!.innerHTML = "";
            },
          });
      } catch {
        if (!abort) setState({ ready: false });
      }
    })();

    return () => {
      abort = true;
    };
  }, [slides, index]);

  return state;
}
