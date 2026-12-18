import { useRef, useState } from "react";
import { skillGroups } from "../data/profile";

const count = skillGroups.length;
const step = 360 / count;
const wrap = (i) => ((i % count) + count) % count;

function Chevron({ flip }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M14.5 5 8 12l6.5 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Skills() {
  // `turn` keeps counting past the ends so the ring always spins the short way.
  const [turn, setTurn] = useState(0);
  const [dragDeg, setDragDeg] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [view, setView] = useState("ring");
  const drag = useRef(null);
  const tabs = useRef([]);
  const active = wrap(turn);

  const goTo = (target) => {
    setTurn((current) => {
      let delta = target - wrap(current);
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      return current + delta;
    });
  };

  const onKeyDown = (event) => {
    let next = null;
    if (event.key === "ArrowRight") next = wrap(active + 1);
    if (event.key === "ArrowLeft") next = wrap(active - 1);
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next === null) return;
    event.preventDefault();
    goTo(next);
    if (tabs.current[next]) tabs.current[next].focus();
  };

  const onPointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    drag.current = { x: event.clientX, moved: false };
  };
  const onPointerMove = (event) => {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    if (!drag.current.moved && Math.abs(dx) > 6) {
      drag.current.moved = true;
      setDragging(true);
      if (event.currentTarget.setPointerCapture) event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (drag.current.moved) setDragDeg(dx * 0.3);
  };
  const endDrag = () => {
    if (!drag.current) return;
    if (drag.current.moved) {
      setTurn((current) => current - Math.round(dragDeg / step));
    }
    drag.current = null;
    setDragDeg(0);
    setDragging(false);
  };

  return (
    <section className="block block--skills" id="skills">
      <div className="wrap">
        <header className="block__head block__head--row">
          <div>
            <h2>Skills</h2>
            <p>The tools I use day to day, from React and TypeScript to testing, tooling and AI-assisted development.</p>
          </div>
          <button
            type="button"
            className="btn btn--ghost btn--small"
            onClick={() => setView(view === "ring" ? "list" : "ring")}
          >
            {view === "ring" ? "Show all as a list" : "Show as 3D ring"}
          </button>
        </header>

        {view === "ring" ? (
          <>
            <div
              className={dragging ? "ringStage is-dragging" : "ringStage"}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={endDrag}
            >
              <div className="ring" style={{ "--angle": `${-turn * step + dragDeg}deg` }}>
                {skillGroups.map((group, i) => {
                  const distance = Math.min(Math.abs(i - active), count - Math.abs(i - active));
                  return (
                    <article
                      key={group.title}
                      id={`skills-panel-${i}`}
                      role="tabpanel"
                      aria-labelledby={`skills-tab-${i}`}
                      aria-hidden={i !== active}
                      className={i === active ? "ringPanel is-active" : "ringPanel"}
                      style={{
                        transform: `rotateY(${i * step}deg) translateZ(var(--radius))`,
                        opacity: distance === 0 ? 1 : distance === 1 ? 0.5 : 0.18,
                      }}
                      onClick={() => {
                        if (i !== active) goTo(i);
                      }}
                    >
                      <p className="ringPanel__count">{group.items.length} skills</p>
                      <h3>{group.title}</h3>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="ringControls">
              <button type="button" className="ringArrow" aria-label="Previous skill group" onClick={() => setTurn((t) => t - 1)}>
                <Chevron />
              </button>
              <div className="ringTabs" role="tablist" aria-label="Skill groups" onKeyDown={onKeyDown}>
                {skillGroups.map((group, i) => (
                  <button
                    key={group.title}
                    ref={(node) => {
                      tabs.current[i] = node;
                    }}
                    id={`skills-tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-controls={`skills-panel-${i}`}
                    tabIndex={i === active ? 0 : -1}
                    className={i === active ? "ringTab is-active" : "ringTab"}
                    onClick={() => goTo(i)}
                  >
                    {group.title}
                  </button>
                ))}
              </div>
              <button type="button" className="ringArrow" aria-label="Next skill group" onClick={() => setTurn((t) => t + 1)}>
                <Chevron flip />
              </button>
            </div>
            <p className="ringHint">Drag the ring, use the arrows, or pick a group.</p>
          </>
        ) : (
          <div className="skills">
            {skillGroups.map((group) => (
              <div className="skillset" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items.join(", ")}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
