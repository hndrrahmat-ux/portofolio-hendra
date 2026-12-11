import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { profile, skills, projects, socials } from "./data/portofolio";

function App() {
  return (
    <>
      <Navbar initials={profile.initials} />
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Contact socials={socials} />
    </>
  );
}

export default App;