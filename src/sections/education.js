import { awards, certifications, degrees, languages } from "../data/profile";

export default function Education() {
  return (
    <section className="block" id="education">
      <div className="wrap">
        <header className="block__head">
          <h2>Education</h2>
          <p>A software engineering degree from Karachi, plus certifications in computer science, project management and cyber security.</p>
        </header>

        <div className="edu">
          <div>
            <h3 className="edu__title">Degrees</h3>
            {degrees.map((degree) => (
              <div className="entry" key={degree.title}>
                <h4>{degree.title}</h4>
                <p>{degree.school}</p>
                <p>{degree.period}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 className="edu__title">Certifications</h3>
            {certifications.map((cert) => (
              <div className="entry" key={cert.title}>
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 className="edu__title">Honours and awards</h3>
            {awards.map((award) => (
              <div className="entry" key={award}>
                <p className="entry__text">{award}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 className="edu__title">Languages</h3>
            {languages.map((language) => (
              <div className="entry" key={language.name}>
                <h4>{language.name}</h4>
                <p>{language.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
