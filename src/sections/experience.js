import { useEffect, useRef } from "react";
import { jobs, sections } from "../data/profile";

// Make results easy to scan: wrap figures like "30%" in a highlight.
function withMetrics(text) {
  return text.split(/(\d+%)/).map((part, i) =>
    /^\d+%$/.test(part) ? (
      <strong key={i} className="metric">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export default function Experience() {
  const listRef = useRef(null);

  // Each job slab unfolds from a tilted plane the first time it scrolls into view.
  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(list.querySelectorAll(".job"));
    list.classList.add("is-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="block" id="experience">
      <div className="wrap">
        <header className="block__head">
          <h2>{sections.experience.title}</h2>
          <p>{sections.experience.intro}</p>
        </header>

        <ol className="timeline" ref={listRef}>
          {jobs.map((job) => (
            <li className="job" key={`${job.company}-${job.period}`}>
              <div className="job__when">
                <strong>{job.period}</strong>
                <span>{job.location}</span>
              </div>
              <div className="job__body">
                <h3>{job.title}</h3>
                <p className="job__company">{job.company}</p>
                <ul className="job__points">
                  {job.points.map((point, i) => (
                    <li key={i}>{withMetrics(point)}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
