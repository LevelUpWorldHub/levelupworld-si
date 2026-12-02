"use client";

import { useState } from "react";
import type { Project, Stage } from "@/lib/projects";
import { STAGE_LABELS } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [stage, setStage] = useState<Stage | "all">("all");
  const present = (Object.keys(STAGE_LABELS) as Stage[]).filter((s) =>
    projects.some((p) => p.stage === s),
  );
  const shown = stage === "all" ? projects : projects.filter((p) => p.stage === stage);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by stage">
        {(["all", ...present] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={stage === s}
            onClick={() => setStage(s)}
          >
            {s === "all" ? "All" : STAGE_LABELS[s]}
          </button>
        ))}
      </div>
      <p className="count" aria-live="polite">
        {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>
      <div className="grid">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
