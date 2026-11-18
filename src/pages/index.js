import Head from "next/head";
import NavBar from "../sections/navBar";
import Banner from "../sections/banner";
import Projects from "../sections/projects";
import Experience from "../sections/experience";
import Skills from "../sections/skills";
import Education from "../sections/education";
import Contact from "../sections/contact";
import Modal from "../components/modal";

const domainName = "https://wajahatali.vercel.app";
const title = "Wajahat Ali | Full Stack Software Engineer";
const description =
  "Wajahat Ali, full stack software engineer with 5+ years of experience in React.js, Next.js, TypeScript and Node.js across fintech, ERP and monitoring products. Based in Pakistan.";

export default function Home() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="image_src" href={`${domainName}/images/wajahat.jpg`} />
        <meta property="og:title" content={title} />
        <meta property="og:site_name" content="Wajahat Ali" />
        <meta property="og:url" content={`${domainName}/`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="profile" />
        <meta property="profile:first_name" content="Wajahat" />
        <meta property="profile:last_name" content="Ali" />
        <meta property="og:image" content={`${domainName}/images/wajahat.jpg`} />
        <meta property="og:image:width" content="864" />
        <meta property="og:image:height" content="1080" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:image" content={`${domainName}/images/wajahat.jpg`} />
      </Head>
      <Modal />
      <NavBar />
      <main>
        <Banner />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  );
}
