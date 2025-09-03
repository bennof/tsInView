// SPDX-License-Identifier: MIT
import { useEffect, useRef, useState } from "preact/hooks";

export function AutoScaleSlide({ children }: { children: preact.ComponentChildren }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!ref.current || !parent) return;

    const ro = new ResizeObserver(() => {
      const pw = parent.clientWidth;
      const ph = parent.clientHeight;
      const cw = ref.current!.scrollWidth;
      const ch = ref.current!.scrollHeight;
      const s = Math.min(pw / cw, ph / ch, 1); // nicht größer als 1
      setScale(s);
    });
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      class=""
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "center",
        width: "fit-content",
        height: "fit-content",
      }}
      ref={ref}
    >
      {children}
    </div>
  );
}