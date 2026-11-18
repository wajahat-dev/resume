import { skillGroups } from "../data/profile";

export default function Skills() {
  return (
    <section className="block" id="skills">
      <div className="wrap">
        <header className="block__head">
          <h2>Skills</h2>
          <p>The tools I use day to day, from frontend and backend to cloud and data.</p>
        </header>
        <div className="skills">
          {skillGroups.map((group) => (
            <div className="skillset" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
