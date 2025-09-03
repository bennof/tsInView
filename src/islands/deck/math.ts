// SPDX-License-Identifier: MIT
import renderMathInElement from "katex/contrib/auto-render";

export function renderKaTeX(root: HTMLElement) {
  try {
    renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
      ],
      throwOnError: false,
    });
  } catch (e) {
    console.warn("KaTeX render error:", e);
  }
}
