import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/projects";
import { Deadline } from "@/components/Deadline";
import { LinkRow } from "@/components/ProjectCard";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.pitch,
    alternates: { canonical: `/projects/${p.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return (
    <section className="detail" aria-labelledby="name">
      <p className="crumbs">
        <Link href="/projects">Work</Link> / {p.name}
      </p>
      <div className="meta">
        <span className={`badge ${p.stage}`}>{p.status}</span>
        <Deadline iso={p.deadline} label={p.deadlineLabel} />
      </div>
      <h1 id="name" style={{ fontSize: "2.4rem" }}>{p.name}</h1>
      <p className="lead">{p.pitch}</p>
      <p>{p.description}</p>
      <dl className="facts">
        <dt>Event</dt>
        <dd>
          {p.event}
          {p.eventUrl ? (
            <>
              {" "}
              (<a href={p.eventUrl} target="_blank" rel="noopener noreferrer">event page</a>)
            </>
          ) : null}
        </dd>
        <dt>Built with</dt>
        <dd>{p.tech.join(", ")}</dd>
      </dl>
      {p.note ? <p className="note">{p.note}</p> : null}
      <LinkRow project={p} />
    </section>
  );
}
