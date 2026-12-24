import Link from "next/link";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Cars", href: "/#cars" },
  { label: "About", href: "/#about" },
  { label: "Login", href: "/login" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p>
            Family-run Japanese import specialists. Sourcing low-mileage, verified cars for
            drivers across the Midlands since 2011.
          </p>
          <div className="footer__social">
            <a href="#home" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 9V7.2c0-.9.2-1.2 1.3-1.2H17V3.2c-.8-.1-1.7-.2-2.5-.2-2.6 0-4.1 1.5-4.1 4.2V9H8v3h2.4v9H14v-9h2.6l.4-3H14Z" fill="currentColor" />
              </svg>
            </a>
            <a href="#home" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
              </svg>
            </a>
            <a href="#home" aria-label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2.5" y="6" width="19" height="12" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="m10 9.5 4.5 2.5L10 14.5v-5Z" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <h3>Explore</h3>
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="footer__contact">
          <h3>Visit us</h3>
          <address>
            Unit 7, Coventry Road
            <br />
            Birmingham B25 8FP
          </address>
          <a href="tel:01215550148">0121 555 0148</a>
          <a href="mailto:sales@hashelcarsales.co.uk">sales@hashelcarsales.co.uk</a>
        </div>

        <div className="footer__hours">
          <h3>Opening hours</h3>
          <p>
            Monday – Friday <span>9:00 – 18:00</span>
          </p>
          <p>
            Saturday <span>9:00 – 17:00</span>
          </p>
          <p>
            Sunday <span>By appointment</span>
          </p>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; 2026 Hashel Car Sales LTD. All rights reserved.</p>
        <p className="footer__legal">Registered in England &amp; Wales · Company no. 07845123</p>
      </div>
    </footer>
  );
}
