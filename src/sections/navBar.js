import { useEffect, useRef, useState } from "react";
import { person } from "../data/profile";

const links = [
  { label: "Work", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export default function NavBar() {
  const [current, setCurrent] = useState("");
  const barRef = useRef(null);

  // Highlight the section in view and show reading progress.
  useEffect(() => {
    const sections = links.map((link) => document.getElementById(link.id)).filter(Boolean);
    let observer;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setCurrent(entry.target.id);
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      sections.forEach((section) => observer.observe(section));
    }

    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      if (window.scrollY < window.innerHeight * 0.5) setCurrent("");
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (observer) observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a href="#top" className="nav__name">
          <span className="nav__mark" aria-hidden="true">
            WA
          </span>
          {person.name}
        </a>
        <nav className="nav__links" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={current === link.id ? "is-current" : undefined}
              aria-current={current === link.id ? "true" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--primary btn--small" href={person.cv} download>
          Download CV
        </a>
      </div>
      <span className="nav__progress" ref={barRef} aria-hidden="true" />
    </header>
  );
}
