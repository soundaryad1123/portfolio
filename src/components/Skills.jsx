import { skillGroups } from "../data";
import { SkillGroupIcon } from "./Icons";

export function Skills() {
  return (
    <section id="skills" className="section section--tinted" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section__header" data-reveal>
          <span className="section__index">02</span>
          <h2 id="skills-heading" className="section__title">
            Skills &amp; Tools
          </h2>
        </div>

        <div className="skills__grid">
          {skillGroups.map((group, index) => (
            <article
              key={group.id}
              className={`skill-card ${group.featured ? "skill-card--featured" : ""}`}
              style={{ "--reveal-delay": `${index * 65}ms` }}
              data-reveal
            >
              <div className="skill-card__top">
                <span className="skill-card__icon" aria-hidden="true">
                  <SkillGroupIcon
                    groupId={group.id}
                    className={group.featured ? "icon" : "icon icon--sm"}
                  />
                </span>
                <h3 className="skill-card__title">{group.title}</h3>
              </div>

              <ul className="skill-card__list" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li key={item} className="skill-pill">
                    {item}
                  </li>
                ))}
              </ul>

              {group.usedIn && (
                <p className="skill-card__meta">
                  <span className="skill-card__meta-label">Used in:</span>{" "}
                  <span className="skill-card__meta-projects">{group.usedIn}</span>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
