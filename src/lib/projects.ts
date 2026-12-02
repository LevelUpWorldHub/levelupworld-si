import data from "../../content/projects.json";

export type Stage = "live-demo" | "submitted" | "in-progress";

export type Project = {
  slug: string;
  name: string;
  pitch: string;
  description: string;
  stage: Stage;
  status: string;
  kind: "hackathon" | "product";
  event: string;
  eventUrl: string | null;
  deadline: string | null;
  deadlineLabel: string | null;
  tech: string[];
  note: string | null;
  visibility: string;
  links: {
    demo: string | null;
    repo: string | null;
    video: string | null;
    devpost: string | null;
  };
};

export const STAGE_LABELS: Record<Stage, string> = {
  "live-demo": "Live demo",
  submitted: "Submitted",
  "in-progress": "In progress",
};

// Only entries marked "public" are ever rendered. Anything else in the file is ignored.
export function getProjects(): Project[] {
  return (data.projects as Project[]).filter((p) => p.visibility === "public");
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getUpdated(): string {
  return data.updated;
}
