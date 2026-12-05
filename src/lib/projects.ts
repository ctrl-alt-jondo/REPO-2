import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** All published projects, sorted by `order`. */
export async function getProjects(section?: Project["data"]["section"]) {
  const all = await getCollection("projects", ({ data }) => !data.draft);
  return all
    .filter((p) => !section || p.data.section === section)
    .sort((a, b) => a.data.order - b.data.order);
}
