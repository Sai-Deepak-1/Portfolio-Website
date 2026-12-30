"use client";

import { useState, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { labels, projects as work, theme } from "@/config/portfolio";

const categories = [labels.allCategories, ...new Set(work.map(project => project.category))];

function trackLight(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse" || !matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover)").matches) return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--light-at", `${event.clientX - bounds.left}px ${event.clientY - bounds.top}px`);
}

export default function Projects({ filters }: { filters: boolean }) {
  const [category, setCategory] = useState(labels.allCategories);
  const projects = work.filter(project => category === labels.allCategories || project.category === category);
  return (
    <>
      {filters && (
        <div className="filters" role="group" aria-label={labels.filter}>
          {categories.map(name => (
            <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {projects.map(project => (
          <a className="project" key={project.url} href={project.url}
            data-glow={theme.projectGlow || undefined}
            onPointerMove={theme.projectGlow ? trackLight : undefined}>
            {project.artwork.startsWith("/") ? (
              <div className="preview"><Image src={project.artwork} alt="" fill className="custom-art"/></div>
            ) : (
              <div className={`preview ${project.artwork}`} aria-hidden="true">
                <div className="art"><i/><i/><i/></div>
              </div>
            )}
            <h3>{project.title} <ArrowUpRight /></h3>
            <p>{project.summary}</p>
            <small>{project.stack}</small>
          </a>
        ))}
      </div>
    </>
  );
}
