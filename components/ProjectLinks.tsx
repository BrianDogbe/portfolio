import Link from "next/link";
import { profile, type Project } from "@/lib/data";

type Props = {
  project: Project;
  showCaseStudy?: boolean;
  tone?: "light" | "dark";
};

export function ProjectLinks({ project, showCaseStudy = true, tone = "light" }: Props) {
  const secondary = tone === "dark" ? "btn btn-ghost-light" : "btn btn-outline";
  const primary = tone === "dark" ? "btn btn-primary" : "btn btn-dark";

  return (
    <div className="project-links">
      {showCaseStudy && (
        <Link className={primary} href={`/projects/${project.slug}`}>
          View project
        </Link>
      )}
      {project.github ? (
        <a className={secondary} href={project.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      ) : (
        <a
          className={secondary}
          href={`mailto:${profile.email}?subject=${encodeURIComponent(`Code for ${project.name}`)}`}
          title="Client project: the code is private, but I can walk you through it"
        >
          Ask about the code
        </a>
      )}
      {project.live && (
        <a className={secondary} href={project.live} target="_blank" rel="noopener noreferrer">
          Live site
        </a>
      )}
    </div>
  );
}
