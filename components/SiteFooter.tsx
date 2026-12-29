import Link from "next/link";
import { BackToTop } from "@/components/BackToTop";
import { profile, projects } from "@/lib/data";

const pageLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/writing", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-name">
              <span className="brand-mark" aria-hidden="true">
                BD
              </span>
              {profile.name}
            </p>
            <p className="footer-intro">
              Full-stack developer in {profile.location}. Open to remote roles worldwide and freelance projects.
            </p>
            <a className="btn btn-primary footer-cv" href={profile.cv} download>
              Download CV
            </a>
          </div>

          <nav className="footer-col" aria-labelledby="footer-pages">
            <h2 id="footer-pages">Pages</h2>
            <ul>
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-labelledby="footer-projects">
            <h2 id="footer-projects">Projects</h2>
            <ul>
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/projects/${project.slug}`}>{project.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2 id="footer-contact">Contact</h2>
            <ul aria-labelledby="footer-contact">
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="footer-phone">
                  <span>WhatsApp</span> <span className="nowrap">{profile.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {profile.name}. Designed and built by me with Next.js and TypeScript.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
