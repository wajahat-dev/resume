import { useContext, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { Contexto } from "../appContext";
import Tilt from "../components/tilt";
import { person } from "../data/profile";

const logLines = [
  { time: "14:02:11.204", source: "engine-02", level: "INFO", tone: "", text: "session logon SenderCompID=LGS" },
  { time: "14:02:11.318", source: "risk", level: "PASS", tone: "ok", text: "pre-trade limit check 0.4 ms" },
  { time: "14:02:11.320", source: "engine-02", level: "INFO", tone: "", text: "order accepted ClOrdID=A7F1" },
  { time: "14:02:11.402", source: "cis", level: "OK", tone: "ok", text: "sso token refreshed" },
  { time: "14:02:11.517", source: "engine-01", level: "WARN", tone: "warn", text: "heartbeat late +120 ms" },
  { time: "14:02:11.630", source: "risk", level: "PASS", tone: "ok", text: "reassessment queued" },
];

const fixFields = [
  ["8", "FIX.4.4"],
  ["35", "D"],
  ["49", "CLIENT"],
  ["56", "LGS"],
  ["55", "EURUSD"],
  ["54", "1"],
  ["38", "1000000"],
  ["40", "2"],
  ["44", "1.0842"],
];

export default function Banner() {
  const { setIsOpen } = useContext(Contexto);
  const heroRef = useRef(null);

  // As the hero scrolls away, tip the 3D scene back and push it into depth.
  useEffect(() => {
    const hero = heroRef.current && heroRef.current.querySelector(".stage");
    if (!hero || !window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      const progress = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.9)));
      hero.style.setProperty("--srx", `${progress * 22}deg`);
      hero.style.setProperty("--sz", `${progress * -120}px`);
      hero.style.setProperty("--sfade", `${1 - progress * 0.6}`);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <Tilt as="section" className="hero" id="top" restX={6} restY={-16} max={9} shift={16} drag>
      <div ref={heroRef} className="hero__frame">
      <div className="wrap hero__inner">
        <div className="hero__copy">
          <h1 className="hero__name">
            Wajahat
            <br />
            Ali
          </h1>
          <p className="hero__role">{person.role}</p>
          <p className="hero__lede">
            I build fast, responsive fintech frontends with React, TypeScript
            and JavaScript: certification tools, risk assessment, log
            monitoring and single sign-on across a whole product suite.
          </p>

          <dl className="hero__facts">
            <div>
              <dt>Experience</dt>
              <dd>5+ years</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Pakistan</dd>
            </div>
            <div>
              <dt>Available</dt>
              <dd>Full time</dd>
            </div>
          </dl>

          <div className="hero__actions">
            <a className="btn btn--primary" href={person.cv} download>
              Download CV
            </a>
            <button type="button" className="btn btn--ghost" onClick={() => setIsOpen(true)}>
              Send a message
            </button>
            <a className="iconLink" href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
            <a className="iconLink" href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <FontAwesomeIcon icon={faGithub} />
            </a>
          </div>
        </div>

        <div className="stage">
          <div className="rig">
            <div className="pane pane--log layer" aria-hidden="true">
              <div className="pane__bar">
                <span>engine-monitor</span>
                <span className="pane__live">live</span>
              </div>
              <ol>
                {logLines.map((line) => (
                  <li key={line.time}>
                    <span className="pane__dim">{line.time}</span> {line.source.padEnd(9, " ")}{" "}
                    <span className={line.tone ? `lvl lvl--${line.tone}` : "lvl"}>{line.level.padEnd(4, " ")}</span>{" "}
                    {line.text}
                  </li>
                ))}
              </ol>
            </div>

            <div className="plate plate--3 layer" aria-hidden="true" />
            <div className="plate plate--2 layer" aria-hidden="true" />
            <div className="plate plate--1 layer" aria-hidden="true" />
            <figure className="portrait layer">
              <img src={person.photo} alt="Portrait of Wajahat Ali" width="864" height="1080" />
              <span className="portrait__sheen" aria-hidden="true" />
            </figure>

            <div className="pane pane--fix layer" aria-hidden="true">
              <div className="pane__bar">
                <span>NewOrderSingle</span>
                <span>FIX 4.4</span>
              </div>
              <code>
                {fixFields.map(([tag, value]) => (
                  <span key={tag} className="fix">
                    <span className="fix__tag">{tag}</span>={value}
                  </span>
                ))}
              </code>
            </div>

            <p className="status layer">Based in Pakistan</p>
          </div>
        </div>
      </div>
      </div>
    </Tilt>
  );
}
