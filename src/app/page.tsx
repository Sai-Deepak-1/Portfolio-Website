import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import { profile, work } from "@/data/portfolio";
import { ModeToggle } from "@/components/shared/mode-toggle";
import Sculpture from "@/components/sculpture";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="frame" id="top">
      <a className="skip" href="#work">Skip to projects</a>
      <header>
        <a className="mark" href="#top" aria-label="Sai Deepak home">SD<span>.</span></a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <ModeToggle />
        </nav>
      </header>
      <main>
        <section className="hero" aria-labelledby="name">
          <div className="intro">
            <p className="role">Full-stack engineer</p>
            <h1 id="name">Sai Deepak<span>.</span></h1>
            <p className="location"><MapPin size={18} /> Hyderabad, India</p>
            <div className="actions">
              <a href="#work" className="primary">View work <ArrowDown size={18}/></a>
              <a href={profile.github} aria-label="GitHub"><Github /></a>
              <a href={profile.linkedin} aria-label="LinkedIn"><Linkedin /></a>
            </div>
          </div>
          <Sculpture />
        </section>
        <section id="work">
          <div className="heading">
            <h2>Selected work</h2>
            <a href={profile.github + "?tab=repositories"}>All projects <ArrowUpRight size={17}/></a>
          </div>
          <div className="grid">
            {work.map(project => (
              <a className="project" key={project.repo} href={profile.github + "/" + project.repo}>
                <div className={`preview ${project.artwork}`} aria-hidden="true">
                  <div className="art"><i/><i/><i/></div>
                </div>
                <h3>{project.title} <ArrowUpRight /></h3>
                <p>{project.summary}</p>
                <small>{project.stack}</small>
              </a>
            ))}
          </div>
        </section>
        <section id="about" className="row">
          <h2>About</h2>
          <div>
            <p>I build web apps and APIs with Java, Python and Next.js. My recent projects explore document search and computer vision.</p>
            {profile.resume && <a href={profile.resume}>Résumé <ArrowUpRight/></a>}
          </div>
        </section>
        <section id="contact" className="row">
          <h2>Contact</h2>
          <div>
            {profile.email && <a href={"mailto:" + profile.email}>{profile.email} <ArrowUpRight/></a>}
            <a href={profile.linkedin}>LinkedIn <ArrowUpRight/></a>
            <a href={profile.github}>GitHub <ArrowUpRight/></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
