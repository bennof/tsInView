import { useEffect, useState } from 'preact/hooks';
import { parseSlides, hideOriginal } from './deck/parser';
import type { Slide } from './deck/types';
import { Deck } from './deck/deck';
import "./Deck/style.css";

export function InView({content}: {content?: string}) {
  const [slides, setSlides] = useState<Slide[] | null>(null);

  useEffect(() => {
    const source = document.getElementById(content || 'content') as HTMLElement | null;
    if (!source) return;
    const parsed = parseSlides(source);
    hideOriginal(source);
    setSlides(parsed);
  }, []);

  if (!slides) return <div class="h-full grid place-content-center text-center text-neutral-300">Lade…</div>;
  return <Deck slides={slides} />;
}