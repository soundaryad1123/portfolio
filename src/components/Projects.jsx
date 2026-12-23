import { projects } from "../data";
import { ArrowUpRightIcon, CheckIcon, GitHubIcon } from "./Icons";

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section__header" data-reveal>
          <span className="section__index">03</span>
          <h2 id="projects-heading" className="section__title">
            Projects
          </h2>
        </div>

        <div className="projects__list">
          {projects.map((project, index) => (
            <article key={project.id} className="project-card" data-reveal>
              <div className="project-card__banner">
                <div className="project-card__banner-top">
                  <span className="project-card__label">
                    {`Project ${String(index + 1).padStart(2, "0")}`}
                  </span>
                  {project.subtitle && (
                    <span className="project-card__subtitle">{project.subtitle}</span>
                  )}
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                {project.portals && project.portals.length > 0 && (
                  <ul className="portal-strip" aria-label="Application portals">
                    {project.portals.map((portal) => (
                      <li key={portal} className="portal-chip">
                        {portal}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="project-card__body">
                <p className="project-card__description">{project.description}</p>

                {project.result && (
                  <div className="project-card__result">
                    <span className="project-card__result-label">Result</span>
                    <p className="project-card__result-text">{project.result}</p>
                  </div>
                )}

                {project.features && project.features.length > 0 && (
                  <div className="project-card__section">
                    <h4 className="project-card__subheading">Key Features</h4>
                    <ul className="feature-list">
                      {project.features.map((feature) => (
                        <li key={feature} className="feature-list__item">
                          <CheckIcon className="icon icon--xs feature-list__icon" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="project-card__footer">
                  <div className="project-card__tags" aria-label="Tech stack">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.github || project.liveDemo) && (
                    <div className="project-card__actions">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--primary btn--sm"
                        >
                          <GitHubIcon className="icon icon--sm" />
                          <span>GitHub</span>
                          <ArrowUpRightIcon className="icon icon--xs" />
                        </a>
                      )}
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--secondary btn--sm"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRightIcon className="icon icon--xs" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
