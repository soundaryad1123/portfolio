import { beyondCode } from "../data";
import { CreativeIcon, SoftSkillIcon } from "./Icons";

export function BeyondCode() {
  return (
    <section id="beyond-code" className="section" aria-labelledby="beyond-heading">
      <div className="container">
        <div className="section__header" data-reveal>
          <span className="section__index">03</span>
          <h2 id="beyond-heading" className="section__title">
            Beyond Code
          </h2>
        </div>

        <div className="beyond__group">
          <h3 className="beyond__subheading" data-reveal>
            Soft Skills
          </h3>
          <div className="soft-skills__grid">
            {beyondCode.softSkills.map((skill, index) => (
              <article
                key={skill.id}
                className="soft-card"
                style={{ "--reveal-delay": `${index * 55}ms` }}
                data-reveal
              >
                <span className="soft-card__icon" aria-hidden="true">
                  <SoftSkillIcon skillId={skill.id} className="icon icon--sm" />
                </span>
                <h4 className="soft-card__title">{skill.title}</h4>
                <p className="soft-card__text">{skill.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="beyond__group beyond__group--spaced">
          <h3 className="beyond__subheading" data-reveal>
            Creative Interests
          </h3>
          <div className="creative__grid">
            {beyondCode.creativeInterests.map((interest, index) => (
              <article
                key={interest.id}
                className={`creative-tile creative-tile--${interest.tone}`}
                style={{ "--reveal-delay": `${index * 80}ms` }}
                data-reveal
              >
                <span className="creative-tile__pattern" aria-hidden="true" />
                <div className="creative-tile__content">
                  <span className="creative-tile__icon" aria-hidden="true">
                    <CreativeIcon interestId={interest.id} className="icon" />
                  </span>
                  <span className="creative-tile__label">Creative Interest</span>
                  <h4 className="creative-tile__title">{interest.title}</h4>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
