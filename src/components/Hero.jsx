import { profile, projects } from "../data";
import { ArrowRightIcon, GraduationCapIcon } from "./Icons";

export function Hero() {
  const featured = projects[0];

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {profile.eyebrow}
          </p>

          <h1 id="hero-heading" className="hero__title">
            {profile.name}
          </h1>

          <p className="hero__role">{profile.role}</p>

          <p className="hero__summary">{profile.heroSummary}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>View Projects</span>
              <ArrowRightIcon className="icon icon--sm" />
            </a>
            <a href="#contact" className="btn btn--secondary">
              Contact
            </a>
          </div>
        </div>

        <aside className="hero__panel" aria-label="Academic snapshot" data-reveal>
          <div className="snapshot-card">
            <div className="snapshot-card__header">
              <span className="snapshot-card__label">Profile Overview</span>
              <span className="snapshot-card__badge">VTU · 2027</span>
            </div>

            <div className="snapshot-card__block">
              <div className="snapshot-card__meta">
                <GraduationCapIcon className="icon icon--sm icon--accent" />
                <span>Education</span>
              </div>
              <p className="snapshot-card__value">{profile.education.degree}</p>
              <p className="snapshot-card__sub">{profile.education.institution}</p>
            </div>

            {featured && (
              <div className="snapshot-card__block snapshot-card__block--divider">
                <div className="snapshot-card__meta">
                  <span className="snapshot-card__dot" aria-hidden="true" />
                  <span>Featured Project</span>
                </div>
                <p className="snapshot-card__value">{featured.title}</p>
                <p className="snapshot-card__sub">{featured.subtitle}</p>
                <div className="snapshot-card__tags" aria-label="Project stack preview">
                  {featured.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag tag--subtle">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
