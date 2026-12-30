import {
  certifications, experience, experiencePage, headings, labels, navigation, profile,
  projects, sections, site, skills, type Section,
} from "@/config/portfolio";

export const siteUrl = new URL(site.url);
export const experiencePath = "/experience/";
export const socials = [
  { label: labels.github, href: profile.github, icon: "github" },
  { label: labels.linkedin, href: profile.linkedin, icon: "linkedin" },
].filter(link => link.href);

export const contacts = [
  ...(profile.email ? [{ label: profile.email, href: "mailto:" + profile.email }] : []),
  ...socials.slice().reverse(),
];

const hasContent: Record<Section, boolean> = {
  work: projects.length > 0,
  about: Boolean(profile.about || profile.resume),
  experience: experience.length > 0,
  skills: skills.length > 0,
  certifications: certifications.length > 0,
  contact: contacts.length > 0,
};

export const visibleSections = sections.filter(id => hasContent[id]);
export const showExperience = visibleSections.includes("experience") && experiencePage.enabled;
export const indexExperience = showExperience && !experience.some(job => job.sample);
export const headerSections = navigation.filter(id => visibleSections.includes(id));
export function sectionLabel(id: Section) {
  return id === "work" ? labels.work : headings[id];
}
