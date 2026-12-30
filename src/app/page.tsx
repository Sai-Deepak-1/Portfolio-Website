import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import {
  availability, certifications, experience, experiencePage, headings, hero, labels,
  profile, sampleSkills, site, skills, type Section,
} from "@/config/portfolio";
import { contacts, experiencePath, showExperience, socials, visibleSections } from "@/lib/portfolio";
import Header from "@/components/header";
import MagneticLink from "@/components/magnetic";
import Sculpture from "@/components/sculpture";
import Footer from "@/components/sections/footer";
import Projects from "@/components/projects";
import ScrollReveal from "@/components/scroll-reveal";

export const metadata = { alternates: { canonical: "/" } };

function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="intro">
        <div className="role-line">
          <p className="role">{profile.role}</p>
          {availability.enabled && <p className="availability">{availability.text}</p>}
        </div>
        <h1 id="name">{profile.name}<span>.</span></h1>
        {profile.location && <p className="location"><MapPin size={18}/> {profile.location}</p>}
        <div className="actions">
          {hero.action && visibleSections.includes(hero.target) && (
            <MagneticLink href={`#${hero.target}`} variant="primary">{hero.action} <ArrowDown size={18}/></MagneticLink>
          )}
          {hero.showSocials && socials.map(link => (
            <MagneticLink key={link.icon} href={link.href} label={link.label} variant="social">{link.icon === "github" ? <Github/> : <Linkedin/>}</MagneticLink>
          ))}
        </div>
      </div>
      <Sculpture />
    </section>
  );
}

function SectionContent({ id }: { id: Section }) {
  switch (id) {
    case "work":
      return <Projects filters={site.projectFilters || process.env.NEXT_PUBLIC_PROJECT_FILTERS === "true"} />;
    case "about":
      return (
        <div>
          {profile.about && <p>{profile.about}</p>}
          {profile.resume && <a href={profile.resume}>{labels.resume} <ArrowUpRight/></a>}
        </div>
      );
    case "experience":
      return (
        <div className="entries">
          {experience.slice(0, showExperience ? Math.max(1, experiencePage.summaryCount) : undefined).map(job => (
            <div key={job.company + job.role + job.dates}>
              <p>{job.role} {job.sample && <span className="sample">{labels.sample}</span>}</p>
              <small>{job.company} · {job.dates}</small>
            </div>
          ))}
          {showExperience && (
            <MagneticLink variant="experience-link" href={experiencePath}>{experiencePage.link} <ArrowRight/></MagneticLink>
          )}
        </div>
      );
    case "skills":
      return (
        <dl className="skills">
          {skills.map(skill => (
            <div key={skill.group}><dt>{skill.group}</dt><dd>{skill.tools.join(" · ")}</dd></div>
          ))}
        </dl>
      );
    case "certifications":
      return (
        <div className="entries">
          {certifications.map(cert => (
            <div key={cert.name + cert.issuer}>
              <p>
                {cert.url ? <a href={cert.url}>{cert.name} <ArrowUpRight/></a> : cert.name}
                {cert.sample && <span className="sample">{labels.sample}</span>}
              </p>
              <small>{cert.issuer} · {cert.year}</small>
            </div>
          ))}
        </div>
      );
    case "contact":
      return <div>{contacts.map(link => (
        <a key={link.href} href={link.href}>{link.label} <ArrowUpRight/></a>
      ))}</div>;
  }
}

export default function Home() {
  return (
    <div className="frame" id="top">
      <a className="skip" href={`#${visibleSections[0] ?? "name"}`}>{labels.skip}</a>
      <Header/>
      <main>
        {site.scrollReveals && <ScrollReveal/>}
        <Hero/>
        {visibleSections.map(id => (
          <section id={id} key={id} className={id === "work" ? undefined : "row"}>
            {id === "work" ? (
              <div className="heading">
                <h2>{headings.work}</h2>
                {profile.github && <a href={profile.github + "?tab=repositories"}>{labels.allProjects} <ArrowUpRight size={17}/></a>}
              </div>
            ) : (
              <h2>{headings[id]}{id === "skills" && sampleSkills && <span className="sample">{labels.sample}</span>}</h2>
            )}
            <SectionContent id={id}/>
          </section>
        ))}
      </main>
      <Footer/>
    </div>
  );
}
