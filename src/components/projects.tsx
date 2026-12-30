"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile, work } from "@/data/portfolio";

const categories = ["All", ...new Set(work.map(project => project.category))];

export default function Projects({ filters }: { filters: boolean }) {
  const [category, setCategory] = useState("All");
  const projects = work.filter(project => category === "All" || project.category === category);
  return (
    <>
      {filters && (
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map(name => (
            <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {projects.map(project => (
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
    </>
  );
}
