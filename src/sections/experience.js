import { jobs } from "../data/profile";

export default function Experience() {
  return (
    <section className="block" id="experience">
      <div className="wrap">
        <header className="block__head">
          <h2>Experience</h2>
          <p>Five years shipping production web apps for fintech, ERP and monitoring products.</p>
        </header>

        <ol className="timeline">
          {jobs.map((job) => (
            <li className="job" key={job.company}>
              <div className="job__when">
                <strong>{job.period}</strong>
                <span>{job.location}</span>
              </div>
              <div className="job__body">
                <h3>{job.title}</h3>
                <p className="job__company">{job.company}</p>
                <ul className="job__points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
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
