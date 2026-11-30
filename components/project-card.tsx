import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export type ProjectCardData = {
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  period?: string;
  status: "shipped" | "in-review";
};

export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <Card>
      <h3>
        <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
      </h3>
      <p>{project.summary}</p>
      {project.period ? <p className="dim">{project.period}</p> : null}
      <p className="tag-row">
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
        <Badge tone={project.status === "in-review" ? "accent" : "dim"}>
          {project.status === "in-review" ? "IN REVIEW" : "SHIPPED"}
        </Badge>
      </p>
    </Card>
  );
}
