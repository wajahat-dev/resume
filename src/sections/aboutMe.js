import { useContext } from 'react';
import { Contexto } from '../appContext';

export default function AboutMe() {
  const { setIsOpen } = useContext(Contexto);

  function openModal() {
    setIsOpen(true);
  }

  const email = 'aliwajahat021@gmail.com';
  return (
    <section className="container">
      <div className="containerCont sectionCont sectionContAbout">
        <div id="about" className="target"></div>
        <header>
          <h2>about me</h2>
          <h3>
            Hi! I'm Wajahat Ali,{' '}
            <span className="colorRed">Full Stack Software Engineer</span>
          </h3>
        </header>

        <p>
          I'm a Full Stack Software Engineer with 5+ years of experience
          building scalable, user-centric web applications with React.js,
          Next.js, TypeScript and Node.js. I work across frontend architecture,
          REST API development, centralized authentication (SSO), performance
          optimization, code review and CI/CD with AWS, Docker, Jenkins and
          Azure DevOps.
        </p>
        <p>
          I've improved application performance and data processing speed by
          up to 35% across fintech, ERP and monitoring products. I'm currently
          pursuing a Master's Degree in Data Science at the University of
          Messina, Italy, building skills in Python, data analysis and machine
          learning.
        </p>
        <p>
          Based in Messina, Italy (CET / UTC+1). I hold an Italian student
          residence permit and am eligible to work up to 20 hours/week.
        </p>
        <p>
          You can get in touch with me by filling this{' '}
          <strong>
            <a onClick={openModal}>📄form</a>
          </strong>
          , or you can send me an email to
          <br />
          <strong>
            <a href={`mailto:${email}`}>📧{email}</a>
          </strong>
          ; also you are more than welcome to follow my work on my{' '}
          <strong>
            <a target="_blank" href="https://github.com/wajahat-dev">
              github
            </a>
          </strong>{' '}
          and visit my{' '}
          <strong>
            <a
              target="_blank"
              href="https://www.linkedin.com/in/wajahat-dev/"
            >
              linkedin
            </a>
          </strong>{' '}
          profile.
        </p>
      </div>
    </section>
  );
}
