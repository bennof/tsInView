// SPDX-License-Identifier: MIT
/**
 * Project: tsInView
 *
 * Copyright (c) 2025 Benjamin Benno Falkner
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
import type { Slide, Transition } from "./types";

/**
 * Parses slides from a given container element.
 * @param container The container element containing the slides.
 * Parses the slides from the container and returns an array of Slide objects.
 * Each slide is represented by its ID, title, HTML content, and transition type.
 * @returns List of parsed slides.
 * @see Slide
 * @see Transition
 */
export function parseSlides(container: HTMLElement): Slide[] {
  const sections = Array.from(
    container.querySelectorAll<HTMLElement>("section[data-slide]")
  );
  return sections.map((sec, i) => {
    const title = (
      sec.querySelector("h1,h2,h3")?.textContent ?? `Slide ${i + 1}`
    ).trim();
    const html = sec.innerHTML;
    const transition = (sec.dataset.transition as Transition) ?? "swap";
    const classes = sec.className.trim();
    return { id: sec.id || `s${i}`, title, html, transition, classes };
  });
}

/**
 * Hides the original content of the container by moving it out of view.
 * This is useful for progressive enhancement, keeping the original content in the DOM
 * but not visible to the user.
 * @param container The container element to hide.
 */
export function hideOriginal(container: HTMLElement) {
  // progressive enhancement: aus dem Sichtbereich, aber im DOM
  container.style.position = "absolute";
  container.style.left = "-9999px";
  container.style.display = "none";
  container.setAttribute("aria-hidden", "true");
}
