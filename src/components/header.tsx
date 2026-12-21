"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { Nebula } from "./nebula";
import { SocialLinks } from "./social-links";
import { profile } from "@/lib/content";
const sections = [
  "Experience",
  "Projects",
  "Activity",
  "Skills",
  "Education",
  "Notes",
  "Highlights",
];
function PixelHelix() {
  return (
    <svg className="pixel-helix" viewBox="0 0 100 240" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => {
        const x = 46 + Math.sin(i * 0.42) * 32,
          y = i * 7;
        return (
          <g key={i} style={{ animationDelay: `${i * -0.08}s` }}>
            <path
              d={`M${x} ${y + 3}H${92 - x}`}
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="5 2"
              opacity=".25"
            />
            <rect x={x} y={y} width="6" height="6" fill="#e2bd36" />
            <rect x={92 - x} y={y} width="6" height="6" fill="#657ce0" />
          </g>
        );
      })}
    </svg>
  );
}
export function Header() {
  const home = usePathname() === "/";
  const [clock, setClock] = useState("--:--:--"),
    [active, setActive] = useState("Experience"),
    [query, setQuery] = useState(""),
    [avatar, setAvatar] = useState(true),
    [cursor, setCursor] = useState(true),
    [footerVisible, setFooterVisible] = useState(false),
    [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    spark = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" }),
      );
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!home) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = sections[0];
      for (const section of sections) {
        const element = document.getElementById(section.toLowerCase());
        if (element && element.getBoundingClientRect().top <= innerHeight * 0.35) current = section;
      }
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [home]);
  const showMenu = () => {
    setQuery("");
    dialog.current?.showModal();
    setOpen(true);
  };
  useEffect(() => {
    const footer = document.getElementById("contact");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => {
    dialog.current?.close();
    setOpen(false);
    trigger.current?.focus();
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) {
          dialog.current.close();
          setOpen(false);
        } else {
          setQuery("");
          dialog.current?.showModal();
          setOpen(true);
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (
      !cursor ||
      !matchMedia("(pointer: fine)").matches ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (spark.current) {
          spark.current.style.transform = `translate3d(${e.clientX - 18}px,${e.clientY - 18}px,0)`;
          spark.current.style.opacity = ".65";
        }
      });
    };
    const hide = () => {
      if (spark.current) spark.current.style.opacity = "0";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      hide();
    };
  }, [cursor]);
  const commands = [
    ...sections.map((s) => ({ label: s, href: `/#${s.toLowerCase()}` })),
    { label: "Contact", href: "/#contact" },
    { label: "Résumé", href: profile.resume },
    { label: "GitHub", href: profile.github },
  ].filter((x) => x.label.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <div
        className={`cosmic-banner ${!home ? "compact-banner" : ""}`}
        id="top"
      >
        <Nebula />
        <div className="truck-road">
          <button
            className="art-truck"
            onClick={() => setCursor(!cursor)}
            aria-label={`${cursor ? "Disable" : "Enable"} pixel cursor effect`}
            aria-pressed={cursor}
            title="Toggle pixel cursor"
          >
            <Image
              src="/images/truck-art.webp"
              alt=""
              width={570}
              height={328}
              priority
            />
          </button>
        </div>
        <time className="banner-clock" aria-label={`India time ${clock}`}>
          {clock}
        </time>
      </div>
      {home ? (
        <header className="profile-header page-width">
          <div className="identity-row">
            <button
              className="profile-photo"
              onClick={() => setAvatar(!avatar)}
              aria-label="Switch between GitHub avatar and pixel initials"
            >
              <span className="avatar-frame">
                {avatar ? (
                  <Image
                    src="/images/jay-avatar.jpg"
                    alt="Jay’s GitHub avatar"
                    width={152}
                    height={152}
                    priority
                  />
                ) : (
                  <span className="pixel-initials">
                    JU<span>PLAYER 01</span>
                  </span>
                )}
              </span>
              <span>Gandhinagar, India</span>
            </button>
            <div className="identity">
              <h1>Jay Unadkat</h1>
              <p>Aspiring AI Engineer & Software Developer.</p>
              <a className="hero-award" href="#highlights">
                ✦ HackOut ’25 · 1st Runner-Up
              </a>
            </div>
            <div className="header-social">
              <div className="utility-controls">
                <button
                  ref={trigger}
                  className="command-trigger"
                  onClick={showMenu}
                  aria-label="Open navigation menu"
                  aria-expanded={open}
                >
                  ⌘ K
                </button>
                <ThemeToggle />
              </div>
              <SocialLinks />
            </div>
          </div>
          <div className="profile-baseline">
            <p>
              Building{" "}
              <strong>AI agents, retrieval systems, and backends.</strong>
              <span>M.Sc. IT ’27 · Dhirubhai Ambani University</span>
            </p>
            <SocialLinks variant="actions" />
          </div>
        </header>
      ) : (
        <header className="case-header page-width">
          <Link className="pixel" href="/">
            Jay Unadkat
          </Link>
          <div className="utility-controls">
            <button
              ref={trigger}
              className="command-trigger"
              onClick={showMenu}
              aria-label="Open navigation menu"
            >
              ⌘ K
            </button>
            <ThemeToggle />
          </div>
        </header>
      )}
      {home && !footerVisible && (
        <aside className="section-index">
          <span>INDEX</span>
          <nav aria-label="Section index">
            {sections.map((s) => (
              <a
                key={s}
                href={`#${s.toLowerCase()}`}
                className={active === s ? "active" : ""}
                aria-current={active === s ? "location" : undefined}
              >
                {s}
              </a>
            ))}
          </nav>
          <PixelHelix />
        </aside>
      )}
      <dialog
        ref={dialog}
        className="command-dialog"
        onCancel={() => setOpen(false)}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
        aria-labelledby="command-title"
      >
        <div className="command-heading">
          <div>
            <strong id="command-title">Navigation menu</strong>
            <p>Jump to a section or find a link.</p>
          </div>
          <button onClick={closeMenu} aria-label="Close menu">
            ×
          </button>
        </div>
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a section…"
          aria-label="Search navigation"
        />
        <nav>
          {commands.map((c, i) => (
            <a key={c.label} href={c.href} onClick={closeMenu}>
              <span className="command-symbol">
                {String(i + 1).padStart(2, "0")}
              </span>
              {c.label}
              <span>↗</span>
            </a>
          ))}
          {!commands.length && (
            <p className="no-results">No matching sections.</p>
          )}
        </nav>
        <div className="command-hint">
          Tab to navigate <span>esc to close</span>
        </div>
      </dialog>
      <div ref={spark} className="cursor-pixels" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}
