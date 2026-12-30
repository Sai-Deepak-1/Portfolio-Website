import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import { availability } from "@/config/availability";
import { profile, experience, skills, sampleSkills, certifications } from "@/data/portfolio";
import { ModeToggle } from "@/components/shared/mode-toggle";
import Sculpture from "@/components/sculpture";
import Footer from "@/components/sections/footer";

import CommandPalette from "@/components/command-palette";
import Projects from "@/components/projects";
import ScrollReveal from "@/components/scroll-reveal";

export const metadata = { alternates: { canonical: "/" } };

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
          <div className="controls"><CommandPalette /><ModeToggle /></div>
        </nav>
      </header>
      <main>
        <ScrollReveal />
        <section className="hero" aria-labelledby="name">
          <div className="intro">
            <div className="role-line">
              <p className="role">Full-stack engineer</p>
              {availability.enabled && <p className="availability">{availability.text}</p>}
            </div>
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
          <Projects filters={process.env.NEXT_PUBLIC_PROJECT_FILTERS === "true"} />
        </section>
        <section id="about" className="row">
          <h2>About</h2>
          <div>
            <p>I build web apps and APIs with Java, Python and Next.js. My recent projects explore document search and computer vision.</p>
            {profile.resume && <a href={profile.resume}>Résumé <ArrowUpRight/></a>}
          </div>
        </section>
        <section id="experience" className="row">
          <h2>Experience</h2>
          <div className="entries">
            {experience.map(job => (
              <div key={job.company + job.dates}>
                <p>{job.role} {job.sample && <span className="sample">Sample</span>}</p>
                <small>{job.company} · {job.dates}</small>
              </div>
            ))}
          </div>
        </section>
        <section id="skills" className="row">
          <h2>Skills{sampleSkills && <span className="sample">Sample</span>}</h2>
          <dl className="skills">
            {skills.map(skill => (
              <div key={skill.group}><dt>{skill.group}</dt><dd>{skill.tools.join(" · ")}</dd></div>
            ))}
          </dl>
        </section>
        <section id="certifications" className="row">
          <h2>Certifications</h2>
          <div className="entries">
            {certifications.map(cert => (
              <div key={cert.name}>
                <p>
                  {cert.url ? <a href={cert.url}>{cert.name} <ArrowUpRight/></a> : cert.name}
                  {cert.sample && <span className="sample">Sample</span>}
                </p>
                <small>{cert.issuer} · {cert.year}</small>
              </div>
            ))}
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
