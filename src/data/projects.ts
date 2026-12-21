import { getCollection, type CollectionEntry } from "astro:content";

export type ProjectEntry = CollectionEntry<"projects">;

export type Project = ProjectEntry["data"] & { slug: string };
export type ProjectCategory = Project["category"];
export type ProjectStatus = Project["status"];
export type RoadmapItem = Project["roadmap"][number];

export const categories: ("全部" | ProjectCategory)[] = [
  "全部",
  "AI 基础设施",
  "开发者工具",
  "应用基础",
];

export async function getProjectEntries(): Promise<ProjectEntry[]> {
  const entries = await getCollection("projects");
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export function toProject(entry: ProjectEntry): Project {
  return { ...entry.data, slug: entry.id };
}

export async function getProjects(): Promise<Project[]> {
  return (await getProjectEntries()).map(toProject);
}

export function getProjectStats(projects: Project[]) {
  return {
    total: projects.length,
    languages: new Set(projects.map((project) => project.language)).size,
    licenses: new Set(projects.map((project) => project.license)).size,
    active: projects.filter((project) => project.status === "活跃").length,
  };
}
