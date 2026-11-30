import { ProjectCard } from "@/components/project-card";
import { pageMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Engineering write-ups of systems shipped in production. Not a blog.",
  path: "/projects/",
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <article className="stack">
      <h1>Projects</h1>
      <p className="measure">Engineering write-ups of systems shipped in production. Not a blog.</p>
      <div className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </article>
  );
}
