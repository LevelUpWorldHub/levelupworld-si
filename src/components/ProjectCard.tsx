import Link from "next/link";
import type { Project } from "@/lib/projects";
import { Deadline } from "./Deadline";

export function LinkRow({ project }: { project: Project }) {
  const { demo, repo, video, devpost } = project.links;
  const items: [string, string | null][] = [
    ["Live demo", demo],
    ["Source", repo],
    ["Video", video],
    ["Devpost", devpost],
  ];
  return (
    <ul className="links">
      {items
        .filter(([, href]) => href)
        .map(([label, href]) => (
          <li key={label}>
            <a href={href as string} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          </li>
        ))}
    </ul>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card project">
      <div className="meta">
        <span className={`badge ${project.stage}`}>{project.status}</span>
        <Deadline iso={project.deadline} label={project.deadlineLabel} />
      </div>
      <h3>
        <Link href={`/projects/${project.slug}`}>{project.name}</Link>
      </h3>
      <p>{project.pitch}</p>
      <p className="event">{project.event}</p>
      <ul className="tags">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <LinkRow project={project} />
    </article>
  );
}
