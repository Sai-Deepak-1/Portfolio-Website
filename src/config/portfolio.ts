// Edit the public portfolio here. Changes take effect on the next build.
// Empty links and empty sections are hidden. Never put secrets in this file.
export const profile = {
  name: "Sai Deepak",
  initials: "SD",
  role: "Full-stack engineer",
  location: "Hyderabad, India",
  about: "I build web apps and APIs with Java, Python and Next.js. My recent projects explore document search and computer vision.",
  github: "https://github.com/Sai-Deepak-1",
  linkedin: "https://www.linkedin.com/in/sai-deepak-perumbudur/",
  email: "",
  resume: "", // URL or a file in public, e.g. "/resume.pdf"
};

export const availability: {
  enabled: boolean;
  text: "Open to work" | "Currently working, not looking for jobs";
} = {
  enabled: false,
  text: "Open to work",
};

export const site = {
  url: "https://saideepak.vercel.app/",
  title: `${profile.name} | ${profile.role}`,
  description: `${profile.role} based in ${profile.location}. Selected work in web development, AI and computer vision.`,
  defaultTheme: "dark",
  scrollReveals: true,
  commandPalette: true,
  projectFilters: false,
  footerName: profile.name,
};

export const theme = {
  light: { bg: "#fafafa", ink: "#16161c", muted: "#555661", line: "#dedee6", accent: "#6044cc" },
  dark: { bg: "#0b0b0e", ink: "#f5f5f7", muted: "#aaaab6", line: "#29292f", accent: "#b19aff" },
  animateArtwork: true,
  projectGlow: true,
  gradient: [
    { offset: 0, color: "#419bff" },
    { offset: 0.38, color: "#7173ff" },
    { offset: 0.69, color: "#bc86ff" },
    { offset: 1, color: "#ff9cbc" },
  ],
};

// Travel in pixels. innerStrength is the label movement relative to the surface.
export const magnet = {
  enabled: true,
  strength: 11,
  iconStrength: 5,
  innerStrength: 1.4,
  stiffness: 200,
  damping: 15,
};

export type Section = "work" | "about" | "experience" | "skills" | "certifications" | "contact";

// Reorder sections here or remove an ID to hide it. Keep the mobile header short.
export const sections: Section[] = ["work", "about", "experience", "skills", "certifications", "contact"];
export const navigation: Section[] = ["work", "about", "contact"];
export const headings: Record<Section, string> = {
  work: "Selected work",
  about: "About",
  experience: "Experience",
  skills: "Skills",
  certifications: "Certifications",
  contact: "Contact",
};

export const hero: { action: string; target: Section; showSocials: boolean } = {
  action: "View work",
  target: "work",
  showSocials: true,
};

export type Project = {
  title: string;
  summary: string;
  stack: string;
  url: string;
  artwork: "documents" | "identity" | `/${string}`; // Or a local image, e.g. "/demo.webp"
  category: string;
};

export const projects: Project[] = [
  {
    title: "Document chatbot",
    summary: "Ask questions about unstructured documents and get answers from their contents.",
    stack: "Next.js · FastAPI · OpenAI · AWS",
    url: "https://github.com/Sai-Deepak-1/Unstructured-Document-Insights-on-AWS",
    artwork: "documents",
    category: "AI",
  },
  {
    title: "Biometric voter ID",
    summary: "Register voters and verify their identity using live facial recognition.",
    stack: "Python · Flask · OpenCV",
    url: "https://github.com/Sai-Deepak-1/Biometric-Voter-Identification-System",
    artwork: "identity",
    category: "Computer vision",
  },
];

// The homepage and /experience use the same jobs. Put the most recent first.
// Remove sample flags after replacing examples. Sample detail pages aren't indexed.
export const experiencePage = {
  enabled: true,
  title: "Experience",
  description: "Roles, responsibilities and selected highlights.",
  link: "View experience",
  summaryCount: 2,
};

export type Job = {
  role: string;
  company: string;
  dates: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  tools?: string[];
  sample?: boolean;
};

export const experience: Job[] = [
  {
    role: "Full-stack engineer",
    company: "Example Studio",
    dates: "2024 – Present",
    location: "Hyderabad, India",
    summary: "Built a document search tool for internal teams.",
    highlights: [
      "Designed the upload and search flow for large document collections.",
      "Connected the Next.js interface to a Python API and deployed it on AWS.",
    ],
    tools: ["Next.js", "FastAPI", "AWS"],
    sample: true,
  },
];

export const sampleSkills = true;
export const skills: { group: string; tools: string[] }[] = [
  { group: "Frontend", tools: ["React", "Next.js", "TypeScript"] },
  { group: "Backend", tools: ["Java", "Python", "FastAPI"] },
  { group: "Cloud", tools: ["AWS", "Docker"] },
];

export const certifications: {
  name: string; issuer: string; year: string; url?: string; sample?: boolean;
}[] = [
  { name: "Cloud fundamentals", issuer: "Example Academy", year: "2026", url: "", sample: true },
];

export const labels = {
  home: "Home",
  work: "Work",
  skip: "Skip to content",
  allProjects: "All projects",
  allCategories: "All",
  filter: "Filter projects",
  resume: "Résumé",
  github: "GitHub",
  linkedin: "LinkedIn",
  sample: "Sample",
  backToTop: "Back to top",
  backHome: "Back home",
  missing: "Page not found",
  error: "Error 404",
  theme: "Toggle color theme",
  light: "Switch to light mode",
  dark: "Switch to dark mode",
  search: "Search portfolio…",
  palette: "Command palette",
  close: "Close palette",
  noMatches: "No matches",
  jump: "Jump to",
  links: "Projects and profiles",
  appearance: "Appearance",
};
