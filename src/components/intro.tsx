"use client";

import { useEffect, useRef, useState } from "react";

// Original monoline lettering, drawn in writing order rather than typed in.
const signatureStrokes = [
  {
    d: "M40 66C57 39 125 32 152 48C164 57 141 71 111 76M139 43C131 80 113 136 87 156C60 178 31 162 45 140C59 120 99 107 126 106",
    delay: 0.1,
    duration: 0.8,
  },
  {
    d: "M155 105C150 90 128 97 126 114C123 133 146 123 155 103L149 121C149 135 166 121 172 110M176 101C170 117 168 130 177 128C185 125 194 109 197 101L183 145C176 167 159 180 151 169C143 157 173 143 207 124L221 115",
    delay: 0.7,
    duration: 0.75,
  },
  {
    d: "M278 66C286 43 305 34 305 48C303 69 276 111 278 126C280 145 310 131 326 103L349 48C342 63 322 110 326 125C329 135 343 122 352 112",
    delay: 1.22,
    duration: 0.65,
  },
  {
    d: "M355 103L346 127C358 109 375 93 374 106L368 122C367 135 381 122 389 113M415 104C411 91 389 98 387 116C386 131 405 124 415 103L408 124C409 134 424 121 430 112M458 105C452 91 431 99 430 117C429 134 448 124 460 103C477 72 491 38 483 37C473 36 453 89 453 120C453 137 472 121 480 112",
    delay: 1.7,
    duration: 0.65,
  },
  {
    d: "M482 122C495 91 517 41 511 37C504 33 488 77 482 124M483 117C500 95 520 91 514 103C511 111 498 113 488 113C497 112 501 135 515 125L528 113M552 105C548 92 527 98 525 116C525 132 544 124 552 104L546 124C548 135 563 121 571 111M590 77C576 99 566 122 574 127C582 132 598 118 608 109M570 96L606 91",
    delay: 2.2,
    duration: 0.65,
  },
  { d: "M594 126C622 119 650 118 678 112", delay: 2.7, duration: 0.35 },
];

export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const finishRef = useRef<() => void>(() => {});
  const [phase, setPhase] = useState("waiting");

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "pending") return;
    const content = document.getElementById("portfolio-content");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let finished = false;
    let tearTimer: ReturnType<typeof setTimeout>;
    let finishTimer: ReturnType<typeof setTimeout>;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(tearTimer);
      clearTimeout(finishTimer);
      const restoreFocus = root.current?.contains(document.activeElement);
      html.dataset.intro = "done";
      if (content) content.inert = false;
      setPhase("done");
      if (restoreFocus) {
        const main = document.getElementById("main");
        main?.setAttribute("tabindex", "-1");
        main?.focus({ preventScroll: true });
      }
    };
    finishRef.current = finish;
    if (reduced.matches) {
      finish();
      return;
    }
    html.dataset.intro = "playing";
    if (content) content.inert = true;
    setPhase("writing");
    skip.current?.focus({ preventScroll: true });
    tearTimer = setTimeout(() => setPhase("tearing"), 3350);
    finishTimer = setTimeout(finish, 4350);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    const motionChange = () => {
      if (reduced.matches) finish();
    };
    window.addEventListener("keydown", escape);
    reduced.addEventListener("change", motionChange);
    return () => {
      clearTimeout(tearTimer);
      clearTimeout(finishTimer);
      window.removeEventListener("keydown", escape);
      reduced.removeEventListener("change", motionChange);
      if (content) content.inert = false;
      // Preserve pending through React's development effect replay.
      if (!finished) html.dataset.intro = "pending";
    };
  }, []);

  return (
    <div
      ref={root}
      className="site-intro"
      data-phase={phase}
      role="dialog"
      aria-label="Jay Unadkat introduction"
      aria-modal="true"
    >
      <div className="intro-sheet">
        <svg
          className="intro-signature"
          viewBox="0 0 720 210"
          role="img"
          aria-label="Jay Unadkat"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {signatureStrokes.map((stroke, index) => (
              <path
                key={index}
                d={stroke.d}
                pathLength="1"
                style={{
                  animationDelay: `${stroke.delay}s`,
                  animationDuration: `${stroke.duration}s`,
                }}
              />
            ))}
          </g>
        </svg>
      </div>
      <div className="intro-paper-fold" aria-hidden="true" />
      <button
        ref={skip}
        className="intro-skip"
        onClick={() => finishRef.current()}
      >
        Skip intro
      </button>
    </div>
  );
}
