// Copy for the /about/ page, kept in one place.
// "…Short" fields are the phone copy (< 640px) from the mobile design.

export const bio = {
  first:
    "I’m a 2026 Computer Science graduate from Lovely Professional University, originally from Bihar and now living in Bangalore.",
  firstShortTail: " I enjoy turning everyday challenges into useful software.",
  second:
    "I enjoy turning everyday challenges into useful software, whether that calls for a web product, a data workflow, or an AI feature. I care as much about how it feels as how it works.",
};

export const now = [
  { label: "building", text: "Polishing DataBridge AI — real screenshots, tests and a demo video." },
  { label: "learning", text: "System design, application security, and better ways to ship AI features." },
  {
    label: "looking for",
    text: "A software developer role — plus freelance projects. Bangalore or remote.",
  },
];

export type JourneyStep = {
  when: string;
  title: string;
  sub: string;
  /** One-line phone version (title + short detail). */
  short?: string;
};

export const journey: JourneyStep[] = [
  { when: "school", title: "St. Xavier’s, Bihar", sub: "where it started" },
  {
    when: "2022",
    title: "B.Tech CSE begins",
    sub: "Lovely Professional University",
    short: "B.Tech CSE begins · LPU",
  },
  {
    when: "apr 2024",
    title: "Code Carvan 2.0",
    sub: "1st Runner-Up · Elite Cloak Room",
    short: "Code Carvan 2.0 · 1st Runner-Up",
  },
  {
    when: "sep 2024",
    title: "Smart India Hackathon",
    sub: "cleared internal round 1 · AgroVision",
    short: "Smart India Hackathon · cleared round 1",
  },
  {
    when: "2025",
    title: "Elite Cloak Room → startup",
    sub: "pick-up, drop-off & packing for LPU · launching soon",
  },
  { when: "2026", title: "Graduated · DataBridge AI", sub: "B.Tech CSE · flagship project live" },
];

export const toolbox = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML / CSS"] },
  { label: "Frontend", items: ["React", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Figma"] },
  { label: "Backend", items: ["Node.js", "Express", "FastAPI", "Celery", "REST APIs"] },
  {
    label: "Data & AI",
    items: ["MongoDB", "Pandas · NumPy", "TensorFlow · OpenCV", "Gemini API", "RAG"],
  },
];

export const toolboxNote =
  "[confirm this list against your resume — keep only what you can talk about in an interview]";

const verify = "https://www.coursera.org/account/accomplishments/verify/";

export type Certification = { name: string; short: string; date: string; href: string };

export const certifications: Certification[] = [
  {
    name: "C++ Basics: Selection and Iteration · Codio",
    short: "C++ Basics · Codio",
    date: "Jan 2025",
    href: `${verify}18KE1T4DCSYN`,
  },
  {
    name: "Programming with JavaScript · Meta",
    short: "Programming with JavaScript · Meta",
    date: "Dec 2024",
    href: `${verify}31KWJGQ6DZMF`,
  },
  {
    name: "Introduction to Git and GitHub · Google",
    short: "Git and GitHub · Google",
    date: "Dec 2024",
    href: `${verify}5N4XHGQI8BHN`,
  },
  {
    name: "Generative AI: Boost Your Cybersecurity Career · IBM",
    short: "Generative AI for Cybersecurity · IBM",
    date: "Dec 2024",
    href: `${verify}QIX2MMYA9J8W`,
  },
  {
    name: "Ethical Hacking Essentials (EHE) · EC-Council",
    short: "Ethical Hacking Essentials · EC-Council",
    date: "Oct 2024",
    href: `${verify}LY305DD3C1FZ`,
  },
  {
    name: "C for Everyone: Programming Fundamentals · UC Santa Cruz",
    short: "C for Everyone · UC Santa Cruz",
    date: "Mar 2024",
    href: `${verify}2XEM9WFGHKJN`,
  },
  {
    name: "Introduction to Cybersecurity Essentials · IBM",
    short: "Cybersecurity Essentials · IBM",
    date: "Mar 2024",
    href: `${verify}L2Y947ZZDJ6P`,
  },
];

/** Non-certificate rows: label, desktop text, date, phone text. */
export const credentialRows = {
  education: {
    label: "education",
    text: "B.Tech Computer Science & Engineering · Lovely Professional University",
    date: "2026",
    short: "B.Tech CSE · LPU · 2026",
  },
  hackathons: [
    {
      label: "hackathon",
      text: "1st Runner-Up · Code Carvan 2.0, LPU — Elite Cloak Room",
      date: "Apr 2024",
      short: "1st Runner-Up · Code Carvan 2.0 · Apr 2024",
    },
    {
      label: "hackathon",
      text: "Smart India Hackathon 2024 · Gear Up Season-3 — cleared internal round 1",
      date: "Sep 2024",
      short: "SIH 2024 · cleared internal round 1",
    },
  ],
  resume: {
    label: "resume",
    text: "resume.pdf — download",
    date: "[coming soon]",
    short: "resume.pdf · [soon]",
  },
};

export const hobbies = ["chess", "cricket", "badminton", "boxing", "long rides", "gym"];
