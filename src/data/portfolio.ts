export const profile = {
  github: "https://github.com/Sai-Deepak-1",
  linkedin: "https://www.linkedin.com/in/sai-deepak-perumbudur/",
  email: "", // Public email address
  resume: "", // URL or path to a PDF in public/
};

export const work = [
  {
    title: "Document chatbot",
    summary: "Ask questions about unstructured documents and get answers from their contents.",
    stack: "Next.js · FastAPI · OpenAI · AWS",
    repo: "Unstructured-Document-Insights-on-AWS",
    artwork: "documents",
    category: "AI",
  },
  {
    title: "Biometric voter ID",
    summary: "Register voters and verify their identity using live facial recognition.",
    stack: "Python · Flask · OpenCV",
    repo: "Biometric-Voter-Identification-System",
    artwork: "identity",
    category: "Computer vision",
  },
];

// Replace the sample entries and set sample to false when publishing real details.
export const experience = [
  { role: "Full-stack engineer", company: "Example Studio", dates: "2024 – Present", sample: true },
];

export const sampleSkills = true;
export const skills = [
  { group: "Frontend", tools: ["React", "Next.js", "TypeScript"] },
  { group: "Backend", tools: ["Java", "Python", "FastAPI"] },
  { group: "Cloud", tools: ["AWS", "Docker"] },
];

export const certifications = [
  { name: "Cloud fundamentals", issuer: "Example Academy", year: "2026", url: "", sample: true },
];
