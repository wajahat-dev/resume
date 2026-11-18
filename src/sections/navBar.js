import { person } from "../data/profile";

const links = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a href="#top" className="nav__name">
          {person.name}
        </a>
        <nav className="nav__links" aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--primary btn--small" href={person.cv} download>
          Download CV
        </a>
      </div>
    </header>
  );
}
