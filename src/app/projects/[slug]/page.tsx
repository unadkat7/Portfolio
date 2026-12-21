import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { ProjectVisual } from "@/components/project-visual";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return {
    title: project?.name ?? "Project not found",
    description: project?.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main className="shell case-page" id="main">
      <Link href="/#projects" className="text-link case-back">
        All selected work
      </Link>
      <div className="case-intro">
        <p className="eyebrow">{project.category}</p>
        <h1>
          {project.name}
          <span>{project.title.replace("\n", " ")}</span>
        </h1>
        <p className="case-description">{project.description}</p>
        <div className="case-meta">
          <div>
            <span className="eyebrow">My contribution</span>
            <p>{project.role}</p>
          </div>
          <div className="project-links">
            <a
              className="button-primary"
              href={project.repository}
              target="_blank"
              rel="noreferrer"
            >
              View repository
            </a>
            {project.demo && (
              <a
                className="text-link"
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live demo
              </a>
            )}
          </div>
        </div>
      </div>
      <ProjectVisual kind={project.slug} />
      <div className="case-body">
        <aside>
          <span className="eyebrow">Built with</span>
          <ul className="case-stack">
            {project.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </aside>
        <div>
          <section className="case-section" data-reveal>
            <p className="eyebrow">The problem</p>
            <h2>
              What needed <em>solving.</em>
            </h2>
            <p>{project.problem}</p>
          </section>
          <section className="case-section" data-reveal>
            <p className="eyebrow">Inside the implementation</p>
            <h2>
              The decisions <em>underneath.</em>
            </h2>
            {project.decisions.map((decision) => (
              <div className="case-decision" key={decision.title}>
                <h3>{decision.title}</h3>
                <p>{decision.body}</p>
              </div>
            ))}
          </section>
          {project.nextStep && (
            <section className="case-section case-next-step" data-reveal>
              <p className="eyebrow">Architectural direction · In progress</p>
              <h2>
                What I’m <em>exploring next.</em>
              </h2>
              <p>{project.nextStep}</p>
            </section>
          )}
          <section className="case-section case-takeaway" data-reveal>
            <p className="eyebrow">A closing note</p>
            <p>{project.takeaway}</p>
          </section>
        </div>
      </div>
      <Link href={`/projects/${next.slug}`} className="next-project">
        <span className="eyebrow">Next project</span>
        <span>{next.name}</span>
        <span>Explore the case study</span>
      </Link>
    </main>
  );
}
