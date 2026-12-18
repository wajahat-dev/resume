import Head from "next/head";
import NavBar from "../sections/navBar";
import Banner from "../sections/banner";
import Projects from "../sections/projects";
import Experience from "../sections/experience";
import Skills from "../sections/skills";
import Education from "../sections/education";
import Contact from "../sections/contact";
import Modal from "../components/modal";

import { person, site } from "../data/profile";

const domainName = site.domain;
const title = site.title;
const description = site.description;
const [firstName, ...rest] = person.name.split(" ");
const lastName = rest.join(" ");
// A wide share image set from /admin wins; otherwise link previews use the portrait.
const absolute = (path) => (/^https?:\/\//.test(path) ? path : `${domainName}${encodeURI(path)}`);
const shareImage = site.shareImage
  ? { url: absolute(site.shareImage), width: "1200", height: "630", card: "summary_large_image" }
  : { url: absolute(person.photo), width: "864", height: "1080", card: "summary" };

export default function Home() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="image_src" href={shareImage.url} />
        <meta property="og:title" content={title} />
        <meta property="og:site_name" content={person.name} />
        <meta property="og:url" content={`${domainName}/`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="profile" />
        <meta property="profile:first_name" content={firstName} />
        <meta property="profile:last_name" content={lastName} />
        <meta property="og:image" content={shareImage.url} />
        <meta property="og:image:width" content={shareImage.width} />
        <meta property="og:image:height" content={shareImage.height} />
        <meta name="twitter:card" content={shareImage.card} />
        <meta name="twitter:image" content={shareImage.url} />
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
