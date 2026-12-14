import type { Metadata } from "next";
import { getProjects } from "@/lib/projects";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";

export const metadata: Metadata = {
  title: "Work",
  description: "Hackathon projects and tools built by Level Up World LLC, with live demos, source and videos.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section aria-labelledby="work">
      <h1 id="work" style={{ fontSize: "2.4rem" }}>Work</h1>
      <p className="lead">
        Projects we have built for hackathons and programs. Every link below is public. Stages
        change as work ships.
      </p>
      <ProjectsBrowser projects={getProjects()} />
    </section>
  );
}
