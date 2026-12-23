import { navLinks, profile } from "../data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{profile.name}</span>
          <span className="footer__copy">
            &copy; {year} {profile.name}
          </span>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="footer__link">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
