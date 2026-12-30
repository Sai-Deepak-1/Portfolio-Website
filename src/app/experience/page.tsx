import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/sections/footer";
import ScrollReveal from "@/components/scroll-reveal";
import { experience, experiencePage, labels, profile, site } from "@/config/portfolio";
import { experiencePath, indexExperience, showExperience } from "@/lib/portfolio";

export const metadata = {
  title: experiencePage.title + " | " + profile.name,
  description: experiencePage.description,
  alternates: { canonical: experiencePath },
  openGraph: {
    type: "website",
    siteName: profile.name,
    url: experiencePath,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.title }],
  },
  robots: { index: indexExperience },
};

export default function ExperiencePage() {
  if (!showExperience) notFound();
  return (
    <div className="frame" id="top">
      <a className="skip" href="#jobs">{labels.skip}</a>
      <Header detail/>
      <main className="history" id="jobs">
        {site.scrollReveals && <ScrollReveal/>}
        <div className="history-intro intro">
          <Link href="/#experience"><ArrowLeft size={16}/> {labels.backHome}</Link>
          <h1>{experiencePage.title}<span>.</span></h1>
          <p>{experiencePage.description}</p>
        </div>
        {experience.map(job => (
          <article className="row" key={job.company + job.role + job.dates}>
            <div>
              <p className="period">{job.dates}</p>
              <h2>{job.role}</h2>
              <p className="company">
                {job.company}{job.location && " · " + job.location}
                {job.sample && <span className="sample">{labels.sample}</span>}
              </p>
            </div>
            <div>
              {job.summary && <p>{job.summary}</p>}
              {!!job.highlights?.length && <ul>{job.highlights.map(point => <li key={point}>{point}</li>)}</ul>}
              {!!job.tools?.length && <small>{job.tools.join(" · ")}</small>}
            </div>
          </article>
        ))}
      </main>
      <Footer/>
    </div>
  );
}
