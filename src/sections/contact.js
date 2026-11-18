import { useContext, useState } from "react";
import { Contexto } from "../appContext";
import Tilt from "../components/tilt";
import { person } from "../data/profile";

export default function Contact() {
  const { setIsOpen } = useContext(Contexto);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Tilt className="contact__slab" max={3}>
          <h2>Need a full stack engineer?</h2>
          <p>I'm available full time for on-site, hybrid or remote roles.</p>
          <div className="contact__emailRow">
            <a className="contact__email" href={`mailto:${person.email}`}>
              {person.email}
            </a>
            <button type="button" className="copyBtn" onClick={copyEmail}>
              {copied ? "Copied" : "Copy email"}
            </button>
            <span className="srOnly" aria-live="polite">
              {copied ? "Email address copied" : ""}
            </span>
          </div>
          <div className="contact__actions">
            <button type="button" className="btn btn--primary" onClick={() => setIsOpen(true)}>
              Send a message
            </button>
            <a className="btn btn--ghost" href={person.cv} download>
              Download CV
            </a>
          </div>
        </Tilt>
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
