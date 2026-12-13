import { Section } from "@/components/Section";
import { projects } from "@/lib/projects";
import { FeaturedProjectCard } from "./work/FeaturedProjectCard";
import { ProjectCard } from "./work/ProjectCard";

// "02 — Selected work": featured project on top, the others in two columns.
export function SelectedWork() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const others = projects.filter((p) => p !== featured);

  return (
    <Section id="work" label="02 — Selected work" title="Things I’ve built.">
      <div className="flex flex-col gap-6 sm:gap-12">
        <FeaturedProjectCard project={featured} />
        <ul className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
          {others.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
