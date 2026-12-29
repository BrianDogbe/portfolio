import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectLinks } from "@/components/ProjectLinks";
import { projects } from "@/lib/data";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const cover = project.shots[0];
  return {
    title: project.name,
    description: project.summary,
    openGraph: {
      title: `${project.name} | Brian Dela Dogbe`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: `${project.name}: ${cover.caption}` }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="project-hero" aria-labelledby="project-title">
        <div className="wrap">
          <Link href="/#work" className="back-link">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to all projects
          </Link>
          <p className="project-status">{project.status}</p>
          <h1 id="project-title">{project.name}</h1>
          <span className="bar" aria-hidden="true" />
          <p className="project-hero-summary">{project.summary}</p>
          <ProjectLinks project={project} showCaseStudy={false} tone="dark" />
        </div>
      </section>

      <div className="section">
        <div className="wrap">
          <div className="case-study">
            <div className="case-facts">
              <section aria-labelledby="problem-title">
                <h2 id="problem-title">The problem</h2>
                <p>{project.problem}</p>
              </section>
              {project.role && (
                <section aria-labelledby="role-title">
                  <h2 id="role-title">My role</h2>
                  <p>{project.role}</p>
                </section>
              )}
              {project.current && (
                <section aria-labelledby="current-title">
                  <h2 id="current-title">Where it stands</h2>
                  <p>{project.current}</p>
                </section>
              )}
            </div>
            {project.challenge && (
              <section className="challenge" aria-labelledby="challenge-title">
                <h2 id="challenge-title">The hard part</h2>
                <h3>{project.challenge.title}</h3>
                <p>{project.challenge.body}</p>
              </section>
            )}
          </div>

          <div className="project-body">
            <div className="project-aside">
              <section aria-labelledby="built-title">
                <h2 id="built-title">What I built</h2>
                <ul className="built-list">
                  {project.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="stack-title">
                <h2 id="stack-title">Built with</h2>
                <p>{project.stack.join(", ")}</p>
              </section>
            </div>

            <section aria-labelledby="screens-title">
              <h2 id="screens-title" className="sr-only">
                Screens
              </h2>
              <ul className="gallery">
                {project.shots.map((shot, i) => (
                  <li key={shot.src}>
                    <figure>
                      <div className="gallery-frame">
                        <Image
                          src={shot.src}
                          width={shot.width}
                          height={shot.height}
                          alt={`${project.name}: ${shot.caption}`}
                          sizes="(min-width: 1152px) 700px, (min-width: 900px) 62vw, 94vw"
                          loading={i === 0 ? "eager" : "lazy"}
                        />
                      </div>
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <nav className="next-project" aria-label="Next project">
            <div className="next-card">
              <div className="next-text">
                <p className="next-label">Next project</p>
                <p className="next-name">{next.name}</p>
                <p className="next-summary">{next.summary}</p>
              </div>
              <Link href={`/projects/${next.slug}`} className="next-arrow" aria-label={`Next project: ${next.name}`}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
