import { useContext } from "react";
import { Contexto } from "../appContext";
import { person } from "../data/profile";

export default function Contact() {
  const { setIsOpen } = useContext(Contexto);
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact__slab">
          <h2>Need a full stack engineer?</h2>
          <p>
            I'm available full time for on-site, hybrid or remote roles.
          </p>
          <a className="contact__email" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <div className="contact__actions">
            <button type="button" className="btn btn--primary" onClick={() => setIsOpen(true)}>
              Send a message
            </button>
            <a className="btn btn--ghost" href={person.cv} download>
              Download CV
            </a>
          </div>
        </div>
      </div>
      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {person.name}</span>
        <span className="footer__links">
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={person.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </span>
      </footer>
    </section>
  );
}
