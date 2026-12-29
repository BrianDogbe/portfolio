import Image from "next/image";
import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { HomeScrollReset } from "@/components/HomeScrollReset";
import { PostList } from "@/components/PostList";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Slideshow } from "@/components/Slideshow";
import {
  contactPhoto,
  education,
  evidence,
  experience,
  principles,
  profile,
  projects,
  services,
  skills,
} from "@/lib/data";
import { posts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

const projectName = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug;

// Tells search engines who this site is about, so they can link the name to these profiles.
const personData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Tema", addressCountry: "GH" },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase"],
};

export default function HomePage() {
  const featured = projects.filter((p) => p.kind === "client");
  const others = projects.filter((p) => p.kind === "personal");
  const heroShot = projects.find((p) => p.slug === "classy-luxe")!.shots[0];

  return (
    <>
      <HomeScrollReset />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personData).replace(/</g, "\\u003c") }}
      />

      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <div>
            <h1 id="hero-title" className="hero-name">
              Brian Dela Dogbe
            </h1>
            <span className="bar" aria-hidden="true" />
            <p className="hero-lede">
              Full-stack developer in Tema, Ghana. I build ordering systems, online stores and school platforms for
              real clients, with Next.js, TypeScript and PostgreSQL.
            </p>
            <p className="hero-meta">
              {profile.availability} {profile.timezone}
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">
                See my work
              </a>
              <a className="btn btn-ghost-light" href="#contact">
                Get in touch
              </a>
            </div>
          </div>

          <div className="hero-showcase">
            <div className="browser">
              <div className="browser-bar" aria-hidden="true">
                <div className="browser-lights">
                  <span className="light-close" />
                  <span className="light-min" />
                  <span className="light-max" />
                </div>
                <div className="browser-nav">
                  <svg viewBox="0 0 16 16" width="16" height="16">
                    <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg viewBox="0 0 16 16" width="16" height="16">
                    <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="browser-address">
                  <svg viewBox="0 0 16 16" width="11" height="11">
                    <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <rect x="3" y="7" width="10" height="7.5" rx="1.5" fill="currentColor" />
                  </svg>
                  <span>Classy Luxe</span>
                </div>
                <div className="browser-spacer" />
              </div>
              <Image
                src={heroShot.src}
                width={heroShot.width}
                height={heroShot.height}
                alt="Home page of the Classy Luxe online fragrance store"
                sizes="(min-width: 1152px) 1072px, 94vw"
                loading="eager"
                fetchPriority="high"
                className="hero-shot"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="work-title">Client work</h2>
            <p>Projects I&apos;ve built for businesses and schools.</p>
          </div>

          <div className="features">
            {featured.map((project, i) => (
              <article
                key={project.slug}
                className={i % 2 === 1 ? "feature feature-flip" : "feature"}
                aria-labelledby={`${project.slug}-title`}
              >
                <Slideshow
                  shots={project.shots}
                  projectName={project.name}
                  initialIndex={project.coverIndex ?? 0}
                  startDelay={i * 1000}
                  sizes="(min-width: 900px) 640px, 94vw"
                  className="feature-slideshow"
                />
                <div className="feature-body">
                  <p className="project-status">{project.status}</p>
                  <h3 id={`${project.slug}-title`} className="feature-title">
                    {project.name}
                  </h3>
                  <p className="feature-summary">{project.summary}</p>
                  <ul className="built-list">
                    {project.built.slice(0, 2).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="stack-line">
                    <span>Built with</span> {project.stack.join(", ")}
                  </p>
                  <ProjectLinks project={project} />
                </div>
              </article>
            ))}
          </div>

          <h3 className="sub-title others-title">Personal projects</h3>
          <div className="others">
            {others.map((project, i) => (
              <article key={project.slug} className="other" aria-labelledby={`${project.slug}-title`}>
                <Slideshow
                  shots={project.shots}
                  projectName={project.name}
                  startDelay={500 + i * 1000}
                  sizes="(min-width: 1152px) 520px, (min-width: 640px) 46vw, 94vw"
                  className="other-slideshow"
                />
                <div className="other-body">
                  <p className="project-status">{project.status}</p>
                  <h4 id={`${project.slug}-title`}>{project.name}</h4>
                  <p>{project.summary}</p>
                  <p className="stack-line">
                    <span>Built with</span> {project.stack.join(", ")}
                  </p>
                  <ProjectLinks project={project} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="how-title">
        <div className="wrap how-grid">
          <div>
            <div className="section-head">
              <h2 id="how-title">How I build</h2>
              <p>Three habits I bring to every project, and real code that shows them.</p>
            </div>
            <div className="principles">
              {principles.map((item) => (
                <div key={item.title} className="principle">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <p className="seen-in">
                    See it in{" "}
                    {item.seenIn.map((slug, i) => (
                      <span key={slug}>
                        {i > 0 && " and "}
                        <Link href={`/projects/${slug}`}>{projectName(slug)}</Link>
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="evidence">
            <figure className="code-figure">
              <figcaption>{evidence.policyCaption}</figcaption>
              <pre className="code-block">
                <code>{evidence.policy}</code>
              </pre>
            </figure>
            <figure className="code-figure">
              <figcaption>{evidence.testsCaption}</figcaption>
              <ul className="test-list">
                {evidence.tests.map((test) => (
                  <li key={test}>
                    <span className="test-pass">Pass</span>
                    <span>{test}</span>
                  </li>
                ))}
              </ul>
            </figure>
            <p className="evidence-note">
              From the SkoolSync code. It&rsquo;s a private client repository, so{" "}
              <a href={`mailto:${profile.email}?subject=${encodeURIComponent("SkoolSync code")}`}>ask me</a>{" "}
              if you&rsquo;d like a walkthrough.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="section" aria-labelledby="about-title">
        <div className="wrap about-grid">
          <div className="about-intro">
            <div className="section-head">
              <h2 id="about-title">About me</h2>
            </div>
            <div className="about-text">
              <p>
                I&apos;m a Software Engineering student at GCTU in Accra, currently in Level 300, and I already build
                software for real clients.
              </p>
              <p>
                I work across the whole stack: the screens people use, the APIs behind them and the database that keeps
                their data safe. I care most about the details that decide whether software works in real life: speed
                on a slow connection, clear screens, and permissions that hold.
              </p>
              <p>{education.note}</p>
            </div>
          </div>

          <div>
            <h3 className="sub-title">Experience and education</h3>
            <ol className="timeline">
              {experience.map((job) => (
                <li key={job.role}>
                  <h4>{job.role}</h4>
                  <p className="timeline-org">
                    {job.org}, {job.dates}
                  </p>
                  <ul className="built-list">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
              <li>
                <h4>{education.degree}</h4>
                <p className="timeline-org">
                  {education.school}, {education.dates}
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="skills-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="skills-title">Skills</h2>
          </div>
          <dl className="skills">
            {skills.map((group) => (
              <div key={group.group}>
                <dt>{group.group}</dt>
                <dd>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="services" className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="services-title">Work with me</h2>
            <p>I take on freelance projects for businesses and individuals, in Ghana and worldwide.</p>
          </div>
          <div className="services">
            {services.map((service) => (
              <div key={service.title} className="service">
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </div>
            ))}
          </div>
          <div className="services-cta">
            <a className="btn btn-dark" href={`mailto:${profile.email}?subject=Project%20enquiry`}>
              Email me about a project
            </a>
            <a className="btn btn-outline" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
              Message me on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="writing" className="section section-alt" aria-labelledby="writing-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="writing-title">Writing</h2>
            <p>Short notes on problems I&apos;ve solved in real projects.</p>
          </div>
          <PostList posts={posts.slice(0, 2)} />
        </div>
      </section>

      <section id="contact" className="section contact-section" aria-labelledby="contact-title">
        <div className="contact-wrap">
          <div className="contact-panel">
            <Image
              src={contactPhoto.src}
              alt=""
              fill
              sizes="(min-width: 1152px) 1072px, 94vw"
              className="contact-photo"
            />
            <div className="contact-content">
              <h2 id="contact-title">Get in touch</h2>
              <p className="contact-lede">
                Hiring for a remote role, or need a website or web app built? Email me and I&apos;ll get back to you.
              </p>
              <div className="contact-email-row">
                <a className="contact-email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} className="btn btn-ghost-light copy-email" />
              </div>
              <ul className="contact-list">
                <li>
                  <a className="btn btn-primary" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                    WhatsApp<span className="wa-number">{" "}{profile.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a className="btn btn-ghost-light" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a className="btn btn-ghost-light" href={profile.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a className="btn btn-ghost-light" href={profile.cv} download>
                    Download CV
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
