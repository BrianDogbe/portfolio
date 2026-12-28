import Link from "next/link";
import type { Project } from "@/lib/data";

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
      <a className={secondary} href={project.github} target="_blank" rel="noopener noreferrer">
        GitHub
      </a>
      {project.live && (
        <a className={secondary} href={project.live} target="_blank" rel="noopener noreferrer">
          Live site
        </a>
      )}
    </div>
  );
}
