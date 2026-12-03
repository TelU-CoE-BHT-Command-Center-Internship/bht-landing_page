"use client";

import { TYPING_MS } from "@configs/motion";
import { useEffect, useState } from "react";

// The old site's typed line: it types each phrase, holds it, deletes it and moves on. Plain text, not a button or a badge.
// Screen readers get all phrases at once. With reduced motion the phrases are listed without typing.
export function RotatingText({ phrases }: { phrases: string[] }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (still) return;
    const phrase = phrases[phraseIndex] ?? "";
    let delay: number = deleting ? TYPING_MS.erase : TYPING_MS.type;
    if (!deleting && typed === phrase.length) delay = TYPING_MS.hold;
    if (deleting && typed === 0) delay = TYPING_MS.pause;

    const timer = setTimeout(() => {
      if (!deleting && typed < phrase.length) setTyped(typed + 1);
      else if (!deleting) setDeleting(true);
      else if (typed > 0) setTyped(typed - 1);
      else {
        setDeleting(false);
        setPhraseIndex((phraseIndex + 1) % phrases.length);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [deleting, phraseIndex, phrases, still, typed]);

  const shown = still
    ? phrases.join(" / ")
    : (phrases[phraseIndex] ?? "").slice(0, typed);

  return (
    <p className="min-h-9 text-xl font-medium text-highlight sm:text-2xl">
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true">
        {shown}
        {still ? null : (
          <span className="hero-caret ml-0.5 inline-block w-0.5 bg-highlight align-middle">
            &nbsp;
          </span>
        )}
      </span>
    </p>
  );
}
