import Tilt from "../components/tilt";
import { featuredProjects, moreProjects, sections } from "../data/profile";

function DemandArt() {
  const rows = [
    { width: 150, status: "New", tone: "#8CC2FF" },
    { width: 190, status: "In progress", tone: "#F4B740" },
    { width: 120, status: "Done", tone: "#7FD1A8" },
  ];
  return (
    <svg viewBox="0 0 400 220" className="art" aria-hidden="true">
      {rows.map((row, i) => (
        <g key={row.status} transform={`translate(40 ${30 + i * 58})`}>
          <rect width="320" height="44" rx="10" fill="#222E5E" stroke="#33407A" />
          <rect x="16" y="13" width={row.width} height="8" rx="4" fill="#A3ACCB" fillOpacity="0.55" />
          <rect x="16" y="27" width={row.width * 0.6} height="6" rx="3" fill="#A3ACCB" fillOpacity="0.25" />
          <rect x="222" y="11" width="84" height="22" rx="11" fill={row.tone} fillOpacity="0.18" stroke={row.tone} />
          <text x="264" y="26" textAnchor="middle" fontSize="11" fontWeight="600" fill={row.tone}>
            {row.status}
          </text>
        </g>
      ))}
    </svg>
  );
}

function UniArt() {
  return (
    <svg viewBox="0 0 400 220" className="art" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => {
        const height = 30 + i * 18;
        return (
          <g key={i} transform={`translate(${44 + i * 42} 0)`}>
            <rect y={180 - height} width="28" height={height} rx="6" fill={i === 7 ? "#F4B740" : "#33407A"} />
            <text x="14" y="204" textAnchor="middle" fontSize="12" fill="#A3ACCB">
              {i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const art = { demand: DemandArt, uni: UniArt };

export default function Projects() {
  return (
    <section className="block" id="work">
      <div className="wrap">
        <header className="block__head">
          <h2>{sections.work.title}</h2>
          <p>{sections.work.intro}</p>
        </header>

        <div className="work">
          {featuredProjects.map((project, index) => {
            // Projects added from /admin get one of the two drawings by position.
            const Art = art[project.id] || (index % 2 ? UniArt : DemandArt);
            return (
              <Tilt as="article" key={project.id || project.title} max={7} shift={14} className="project">
                <div className="project__plane">
                  <Art />
                </div>
                <div className="project__body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.stack && project.stack.length > 0 && (
                    <p className="project__stack">Built with {project.stack.join(", ")}</p>
                  )}
                  {project.link && project.link.href && (
                    <a className="textLink" href={project.link.href} target="_blank" rel="noopener noreferrer">
                      {project.link.label || project.link.href}
                    </a>
                  )}
                </div>
              </Tilt>
            );
          })}
        </div>

        {moreProjects.length > 0 && (
        <div className="more">
          <h3>{sections.work.moreTitle}</h3>
          <ul>
            {moreProjects.map((project) => (
              <li key={project.title}>
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.title}
                </a>
                <p>{project.description}</p>
              </li>
            ))}
          </ul>
        </div>
        )}
      </div>
    </section>
  );
}
