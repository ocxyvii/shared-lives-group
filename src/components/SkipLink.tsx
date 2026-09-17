"use client";

import Link from "next/link";

/**
 * Accessible skip-to-content link, visually hidden until focused.
 * On activation it moves keyboard focus to <main> so assistive tech lands on
 * the content rather than the browser's own (often unreliable) anchor focus.
 */
export default function SkipLink() {
  return (
    <Link
      href="#main"
      onClick={(e) => {
        e.preventDefault();
        const main = document.getElementById("main");
        if (main) {
          main.focus({ preventScroll: true });
          main.scrollIntoView();
        } else {
          window.scrollTo(0, 0);
        }
      }}
      className="sr-only z-[60] rounded-md bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to content
    </Link>
  );
}