import { profile } from "../data";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";

export function Contact() {
  const { contact } = profile;

  const items = [
    contact.email && {
      id: "email",
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      external: false,
      icon: MailIcon,
    },
    contact.phone && {
      id: "phone",
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phoneHref || contact.phone}`,
      external: false,
      icon: PhoneIcon,
    },
    contact.github && {
      id: "github",
      label: "GitHub",
      value: contact.githubLabel || contact.github,
      href: contact.github,
      external: true,
      icon: GitHubIcon,
    },
    contact.linkedin && {
      id: "linkedin",
      label: "LinkedIn",
      value: contact.linkedinLabel || contact.linkedin,
      href: contact.linkedin,
      external: true,
      icon: LinkedInIcon,
    },
  ].filter(Boolean);

  return (
    <section id="contact" className="section section--tinted" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section__header" data-reveal>
          <span className="section__index">04</span>
          <h2 id="contact-heading" className="section__title">
            Contact
          </h2>
        </div>

        <p className="contact__intro" data-reveal>
          Feel free to reach out by email, phone, or connect on GitHub and LinkedIn.
        </p>

        <div className="contact__grid">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                className="contact-card"
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                data-reveal
              >
                <span className="contact-card__icon" aria-hidden="true">
                  <Icon className="icon" />
                </span>
                <span className="contact-card__text">
                  <span className="contact-card__label">{item.label}</span>
                  <span className="contact-card__value">{item.value}</span>
                </span>
                <ArrowUpRightIcon className="icon icon--sm contact-card__arrow" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
