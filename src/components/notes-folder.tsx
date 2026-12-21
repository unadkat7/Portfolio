"use client";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/lib/content";
export function NotesFolder() {
  const [open, setOpen] = useState(false);
  return (
    <div className={`notes-display ${open ? "folder-open" : ""}`}>
      <div className="folder-art">
        <div className="folder-back" />
        <div className="folder-papers">
          {projects.map((p, i) => (
            <Link
              href={`/projects/${p.slug}`}
              key={p.slug}
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
              style={{ "--paper": i } as React.CSSProperties}
            >
              <span>0{i + 1}</span>
              <div>
                <strong>
                  {
                    [
                      "Coordinating specialist agents",
                      "Separating intake from execution",
                      "Where service boundaries belong",
                    ][i]
                  }
                </strong>
                <small>{p.name} · Engineering case study</small>
              </div>
              <b>↗</b>
            </Link>
          ))}
        </div>
        <button
          className="folder-front"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={
            open ? "Close project notes folder" : "Open project notes folder"
          }
        >
          <span className="folder-star">✦</span>
          <strong>Build notes</strong>
          <span>3 projects. The decisions underneath.</span>
        </button>
      </div>
      <div className="folder-actions">
        <span className="pixel">A look under the hood.</span>
        <p>Architecture, trade-offs, and what I’m exploring next.</p>
        <button
          className="pill-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close folder" : "Open folder"}{" "}
          <span>{open ? "−" : "↗"}</span>
        </button>
      </div>
    </div>
  );
}
