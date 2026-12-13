// Single source of truth for project facts.
// The hero graph nodes, the Selected Work cards and (later) the case-study
// pages all read from here, so the wording always matches.

export type Project = {
  slug: "databridge-ai" | "agrovision" | "elite-cloak-room";
  name: string;
  /** Hero graph node label, after "TRANSFORM · " */
  nodeLabel: string;
  /** One-line node description (mono) */
  nodeDesc: string;
  /** Work card eyebrow (desktop) */
  eyebrow: string;
  /** Shorter eyebrow for small screens */
  eyebrowShort: string;
  /** Work card description (desktop) */
  summary: string;
  /** Shorter description for small screens */
  summaryShort: string;
  /** Tech chips / tech line */
  stack: string[];
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "databridge-ai",
    name: "DataBridge AI",
    nodeLabel: "Featured",
    nodeDesc: "profile → map → match → golden record",
    eyebrow: "Featured · 2026 · Full-stack + AI",
    eyebrowShort: "Featured · 2026 · Full-stack + AI",
    summary:
      "An AI copilot that cleans and unifies messy customer data from many systems. AI suggests the column mapping, a human approves, duplicates become one golden record — then you can ask the data questions in plain English.",
    summaryShort:
      "An AI copilot that cleans and unifies messy customer data — AI suggests the mapping, a human approves, and duplicates become one golden record.",
    stack: ["React", "TypeScript", "Node/Express", "MongoDB", "FastAPI", "Celery", "Gemini"],
    featured: true,
    liveUrl: "https://databridge-api-3c2h.onrender.com",
    repoUrl: "https://github.com/Suraj-Singh-CSE/databridge-ai",
  },
  {
    slug: "agrovision",
    name: "AgroVision",
    nodeLabel: "Computer vision",
    nodeDesc: "disease detection · crop recommendations",
    eyebrow: "2024 · Computer vision · SIH",
    eyebrowShort: "2024 · Computer vision · SIH",
    summary:
      "An all-in-one, farmer-friendly web platform: upload a photo of an affected leaf to detect the disease, choose an organic or inorganic treatment and follow it step by step — plus crop recommendations and live weather.",
    summaryShort:
      "A farmer-friendly web platform: snap an affected leaf to detect the disease, then follow an organic or inorganic treatment step by step.",
    stack: ["TensorFlow", "OpenCV", "React", "Node", "MongoDB"],
  },
  {
    slug: "elite-cloak-room",
    name: "Elite Cloak Room",
    nodeLabel: "Campus service",
    nodeDesc: "campus luggage · pick-up & drop-off",
    eyebrow: "Startup · 1st Runner-Up · Launching soon",
    eyebrowShort: "Startup · Launching soon",
    summary:
      "A storage service for LPU students: when hostels must be vacated before summer, we pick up extra luggage, keep it in our warehouse and bring it back when they return. 1st Runner-Up at Code Carvan 2.0, now getting ready to launch. I led design, full-stack development and the team.",
    summaryShort:
      "A storage service for LPU students: when hostels must be vacated, we pick up extra luggage, keep it in our warehouse and bring it back later. Launching soon.",
    stack: ["Figma", "React", "Node/Express", "MongoDB"],
  },
];

export const caseStudyHref = (slug: Project["slug"]) => `/work/${slug}/`;
