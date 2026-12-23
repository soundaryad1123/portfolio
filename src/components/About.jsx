import { profile } from "../data";
import { GraduationCapIcon } from "./Icons";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section__header" data-reveal>
          <span className="section__index">01</span>
          <h2 id="about-heading" className="section__title">
            About
          </h2>
        </div>

        <div className="about__grid">
          <div className="about__text" data-reveal>
            <p className="about__lead">{profile.about}</p>
          </div>

          <div className="education-card" data-reveal>
            <div className="education-card__icon" aria-hidden="true">
              <GraduationCapIcon className="icon" />
            </div>
            <div className="education-card__body">
              <span className="education-card__eyebrow">Education</span>
              <h3 className="education-card__degree">{profile.education.degree}</h3>
              <p className="education-card__institution">
                {profile.education.institution}
              </p>
              <p className="education-card__date">{profile.education.graduation}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
