// One place for facts used across the site.
export const site = {
  name: "Suraj Singh",
  title: "Suraj Singh — Software Developer",
  description:
    "I build software that makes complex work easier. Software developer in Bangalore building practical web, data and AI solutions.",
  // Change this when the real domain is decided.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio.surajsingh2002india.workers.dev",
  email: "surajsingh2002india@gmail.com",
  linkedin: "https://www.linkedin.com/in/suraj-singh-tech/",
  github: "https://github.com/Suraj-Singh-CSE",
  status: "Open to software roles & freelance projects · available now",
} as const;

export const navLinks = [
  { href: "/#work", label: "work" },
  { href: "/about/", label: "about" },
  { href: "/#contact", label: "contact" },
] as const;
