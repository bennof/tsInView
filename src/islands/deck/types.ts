// SPDX-License-Identifier: MIT
/**
 * Project: tsInView
 *
 * Copyright (c) 2025 Benjamin Benno Falkner
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Transition types for slides in the deck presentation.
 */
export type Transition = "swap" | "fade" | "slide-left" | "slide-up";

/**
 * Represents a single slide in the deck presentation.
 * * @property id - Unique identifier for the slide.
 * * @property title - Title of the slide.
 * * @property html - HTML content of the slide.
 * * @property transition - Transition effect applied when entering the slide.
 * @see Transition
 */
export type Slide = {
  id: string;
  title: string;
  html: string;
  transition: Transition;
  classes?: string;
};
