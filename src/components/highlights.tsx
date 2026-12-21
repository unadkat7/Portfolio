"use client";
import { useRef } from "react";
import { Icon } from "./icons";
const highlights = [
  {
    tag: "HACKOUT ’25",
    title: "1st Runner-Up · HackOut ’25",
    detail: "Led a team among 1,000+ teams at Synapse, DA-IICT.",
    big: "1st",
    sub: "RUNNER-UP",
    theme: "gold",
  },
  {
    tag: "COMPETITIVE PROGRAMMING",
    title: "2nd Runner-Up · FaceOff",
    detail: "1v1 DSA and competitive programming, organised by MSTC.",
    big: "2nd",
    sub: "RUNNER-UP",
    theme: "blue",
  },
  {
    tag: "CAMPUS RESPONSIBILITY",
    title: "Student Placement Cell",
    detail:
      "Coordinating placement activities and communication since November 2025.",
    big: "SPC",
    sub: "TEAM MEMBER",
    theme: "green",
  },
  {
    tag: "BEYOND TECHNOLOGY",
    title: "On and off the field",
    detail:
      "Football, cricket, and supporting sports events with Team Concours.",
    big: "PLAY",
    sub: "SPORTS & TEAMWORK",
    theme: "rose",
  },
];
export function Highlights() {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="highlight-controls">
        <span>Milestones & the people side</span>
        <div>
          <button
            aria-label="Previous highlights"
            onClick={() =>
              rail.current?.scrollBy({
                left: -360,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            ←
          </button>
          <button
            aria-label="Next highlights"
            onClick={() =>
              rail.current?.scrollBy({
                left: 360,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            →
          </button>
        </div>
      </div>
      <div
        className="highlights-rail"
        ref={rail}
        tabIndex={0}
        aria-label="Highlights, scroll to explore"
      >
        {highlights.map((h, i) => (
          <article className="highlight-card" key={h.title}>
            <div className={`highlight-poster poster-${h.theme}`}>
              <span>{h.tag}</span>
              <Icon name={i < 2 ? "trophy" : i === 2 ? "contact" : "code"} />
              <strong>{h.big}</strong>
              <b>{h.sub}</b>
              <span>JAY UNADKAT / {i < 2 ? "2025" : "BEYOND THE CODE"}</span>
            </div>
            <div className="highlight-copy">
              <span className="tiny-label">{h.tag}</span>
              <h3>{h.title}</h3>
              <p>{h.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
