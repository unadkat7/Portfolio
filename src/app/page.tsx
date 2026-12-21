import Link from "next/link";
import { projects, profile, skills } from "@/lib/content";
import activity from "@/lib/github-activity.json";
import { ProjectVisual } from "@/components/project-visual";
import { Icon, type IconName } from "@/components/icons";
import { NotesFolder } from "@/components/notes-folder";
import { Highlights } from "@/components/highlights";

function Heading({
  title,
  sub,
  note,
}: {
  title: string;
  sub: string;
  note?: string;
}) {
  return (
    <div className="section-heading">
      <h2>
        <i />
        {title}
        <span>{sub}</span>
      </h2>
      {note && <span className="section-note">{note}</span>}
    </div>
  );
}
function Band() {
  return <div className="pattern-band" aria-hidden="true" />;
}

export default function Home() {
  const activeDays = activity.days.filter((d) => d.count > 0).length;
  const cards: {
    name: string;
    eyebrow: string;
    handle: string;
    icon: IconName;
    color: string;
    href: string;
    stats: [string, string][];
    footer: string;
  }[] = [
    {
      name: "GitHub",
      eyebrow: `CONTRIBUTIONS ${activity.total}`,
      handle: "@unadkat7",
      icon: "github",
      color: "lime",
      href: profile.github,
      stats: [
        ["ACTIVE DAYS", String(activeDays)],
        ["PUBLIC REPOS", String(activity.repositories)],
      ],
      footer: "KEEP BUILDING",
    },
    {
      name: "AI Engineering",
      eyebrow: "AGENTS + RETRIEVAL",
      handle: "From context to useful responses",
      icon: "code",
      color: "mint",
      href: "#projects",
      stats: [
        ["AGENT WORKFLOWS", "LangGraph"],
        ["RETRIEVAL", "Hybrid RAG"],
      ],
      footer: "CONNECTING THE PIECES",
    },
    {
      name: "HackOut ’25",
      eyebrow: "1ST RUNNER-UP",
      handle: "Synapse · DA-IICT",
      icon: "trophy",
      color: "yellow",
      href: "#highlights",
      stats: [
        ["PARTICIPATING TEAMS", "1,000+"],
        ["MY ROLE", "Team lead"],
      ],
      footer: "BUILDING TOGETHER",
    },
    {
      name: "LeetCode",
      eyebrow: "PROBLEM SOLVING",
      handle: "@JayUnadkat",
      icon: "leetcode",
      color: "pink",
      href: profile.leetcode,
      stats: [
        ["FOCUS", "DSA"],
        ["PRACTICE", "Algorithms"],
      ],
      footer: "KEEP LEARNING",
    },
  ];
  return (
    <main id="main" className="page-width home-content">
      <section id="experience">
        <Heading title="Experience" sub="The work so far" />
        <details className="experience-row">
          <summary>
            <span className="company-mark">
              P<span>AI</span>
            </span>
            <div className="experience-name">
              <h3>
                PragetX-AI <span className="tiny-label">SUMMER INTERNSHIP</span>
              </h3>
              <p>AI Intern · NexusAI</p>
            </div>
            <div className="experience-date">
              May – July 2026
              <span>
                Explore experience <b>⌄</b>
              </span>
            </div>
          </summary>
          <div className="experience-body">
            <div className="experience-facts">
              <div>
                <strong>NexusAI</strong>
                <span>KNOWLEDGE ASSISTANT</span>
              </div>
              <div>
                <strong>Hybrid</strong>
                <span>RETRIEVAL STRATEGY</span>
              </div>
              <div>
                <strong>LangGraph</strong>
                <span>AI WORKFLOW</span>
              </div>
            </div>
            <p>
              Built a document research assistant that answers questions using
              the context in uploaded documents.
            </p>
            <ul>
              <li>
                <strong>Retrieval:</strong> Combined ChromaDB semantic search
                with BM25 keyword search using reciprocal rank fusion.
              </li>
              <li>
                <strong>Orchestration:</strong> Used LangGraph and Gemini to
                produce context-grounded responses.
              </li>
              <li>
                <strong>Backend:</strong> Built FastAPI workflows for document
                processing, indexing, conversations, and session persistence.
              </li>
            </ul>
            <div className="experience-bottom">
              <div className="tech-tags">
                {[
                  "Python",
                  "FastAPI",
                  "LangGraph",
                  "ChromaDB",
                  "BM25",
                  "Gemini",
                ].map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <a
                className="text-link"
                href="https://github.com/unadkat7/NexusAI"
                target="_blank"
                rel="noreferrer"
              >
                View NexusAI ↗
              </a>
            </div>
          </div>
        </details>
      </section>
      <section id="projects">
        <Heading title="Projects" sub="Ideas, implemented" />
        <div className="project-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.slug} data-reveal>
              <Link
                href={`/projects/${p.slug}`}
                className="preview-link"
                aria-label={`Explore ${p.name}`}
              >
                <ProjectVisual kind={p.slug} />
              </Link>
              <div className="project-title">
                <h3>
                  <Link href={`/projects/${p.slug}`}>{p.name}</Link>
                </h3>
                <span className={`status ${p.demo ? "live" : "building"}`}>
                  <i />
                  {p.demo ? "Live" : "Building"}
                </span>
              </div>
              <p className="project-description">{p.description}</p>
              <p className="project-role">{p.role}</p>
              <div className="project-bottom">
                <div className="tech-tags">
                  {p.stack.slice(0, 5).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Link className="text-link" href={`/projects/${p.slug}`}>
                  View project ↗
                </Link>
              </div>
              <div className="project-external">
                <a href={p.repository} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    Live demo ↗
                  </a>
                )}
              </div>
            </article>
          ))}
          <aside className="workbench-note">
            <span className="note-pin">✦</span>
            <p className="tiny-label">CAMPUSONE / WHAT’S NEXT</p>
            <h3>
              Drawing the
              <br />
              next boundary.
            </h3>
            <div className="service-sketch">
              <span>ERP</span>
              <i>↔</i>
              <span>Classroom</span>
              <i>↔</i>
              <span>Placements</span>
            </div>
            <p>
              I’m exploring a move from the current shared Express API towards
              microservices organised around campus domains.
            </p>
            <p className="muted">
              The published application is a modular monolith. This is an
              architectural direction in progress.
            </p>
            <Link className="text-link" href="/projects/campusone">
              Read the backend notes ↗
            </Link>
          </aside>
        </div>
        <div className="section-bottom">
          <a
            className="small-button"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            More on GitHub ↗
          </a>
        </div>
      </section>
      <Band />
      <section id="activity">
        <Heading
          title="Activity"
          sub="Always learning"
          note="GitHub snapshot · 21 Dec 2026"
        />
        <div className="activity-cards">
          {cards.map((c, i) => (
            <a
              className={`activity-card activity-${c.color}`}
              key={c.name}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              <div className="activity-art">
                <span className="activity-eyebrow">{c.eyebrow}</span>
                <div className="pixel-badge">
                  <Icon name={c.icon} />
                  <span>✦</span>
                </div>
                <span className="card-number">0{i + 1}/04</span>
              </div>
              <div className="activity-body">
                <h3>
                  {c.name}
                  <span>↗</span>
                </h3>
                <p>{c.handle}</p>
                <dl>
                  {c.stats.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <span className="activity-foot">
                  <Icon name={c.icon} />
                  {c.footer}
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="calendar-heading">
          <h3>
            GitHub <a href={profile.github}>@unadkat7</a>
          </h3>
          <span>{activity.total} contributions in the displayed year</span>
        </div>
        <div
          className="calendar-scroll"
          tabIndex={0}
          aria-label="GitHub contribution calendar"
        >
          <div className="calendar-months">
            {[
              "Dec",
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ].map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
          <div
            className="contribution-grid"
            role="img"
            aria-label={`${activity.total} GitHub contributions across ${activeDays} active days, December 2025 to December 2026`}
          >
            {activity.days.map((d) => (
              <span
                key={d.date}
                className={`contribution level-${d.level}`}
                title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
              />
            ))}
          </div>
        </div>
        <div className="calendar-legend">
          <a
            href={`${profile.github}?tab=overview`}
            target="_blank"
            rel="noreferrer"
          >
            View current activity ↗
          </a>
          <span>
            Less <i className="level-0" />
            <i className="level-1" />
            <i className="level-2" />
            <i className="level-3" />
            <i className="level-4" /> More
          </span>
        </div>
      </section>
      <Band />
      <section id="skills">
        <Heading title="Toolkit" sub="What I work with" />
        <div className="skills-list">
          {skills.map((s, i) => (
            <div className="skill-row" key={s.name}>
              <span className="skill-number">0{i + 1}</span>
              <div>
                <h3>{s.name}</h3>
                <p>{s.detail}</p>
              </div>
              <div className="skill-tags">
                {s.items.split(", ").map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="education">
        <Heading title="Education" sub="The foundation" />
        <div className="education-row">
          <span className="education-mark">DA</span>
          <div>
            <h3>M.Sc. Information Technology</h3>
            <p>Dhirubhai Ambani University</p>
          </div>
          <div>
            <strong>2025 – 2027</strong>
            <span>CPI 8.00 / 10</span>
          </div>
        </div>
        <div className="education-row">
          <span className="education-mark">GLS</span>
          <div>
            <h3>Bachelor of Computer Applications</h3>
            <p>GLS University</p>
          </div>
          <div>
            <strong>2022 – 2025</strong>
            <span>CPI 8.40 / 10</span>
          </div>
        </div>
      </section>
      <Band />
      <section id="notes">
        <Heading
          title="Build notes"
          sub="Behind the projects"
          note="3 case studies"
        />
        <NotesFolder />
      </section>
      <section id="highlights">
        <Heading title="Highlights" sub="Milestones & more" />
        <Highlights />
      </section>
    </main>
  );
}
