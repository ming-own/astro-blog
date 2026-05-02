import type { CollectionEntry } from "astro:content";
import type { AlternatePath, Lang } from "../site.config";

export type BlogEntry = CollectionEntry<"blog">;
export type ProjectEntry = CollectionEntry<"projects">;

export function sortBlogEntries(entries: BlogEntry[]) {
  return [...entries].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function sortProjectEntries(entries: ProjectEntry[]) {
  return [...entries].sort((a, b) => (a.data.featured ?? 99) - (b.data.featured ?? 99));
}

export function getBlogHref(entry: BlogEntry, lang: Lang = entry.data.lang) {
  return `${lang === "en" ? "/en" : ""}/blog/${entry.data.path}`;
}

export function getBlogArchiveHref(lang: Lang) {
  return `${lang === "en" ? "/en" : ""}/blog/archive`;
}

export function getBlogSeriesIndexHref(lang: Lang) {
  return `${lang === "en" ? "/en" : ""}/blog/series`;
}

export function getBlogSeriesHref(seriesKey: string, lang: Lang) {
  return `${getBlogSeriesIndexHref(lang)}/${seriesKey}`;
}

export function getProjectHref(entry: ProjectEntry, lang: Lang = entry.data.lang) {
  return `${lang === "en" ? "/en" : ""}/projects/${entry.data.path}`;
}

export function getAdjacentEntries<T extends { id: string }>(entries: T[], currentId: string) {
  const index = entries.findIndex((entry) => entry.id === currentId);

  return {
    previous: index >= 0 ? entries[index + 1] : undefined,
    next: index > 0 ? entries[index - 1] : undefined,
  };
}

export function createAlternatePaths(paths: Partial<Record<Lang, string>>): AlternatePath[] {
  const alternates: AlternatePath[] = [];

  if (paths.zh) alternates.push({ lang: "zh", path: paths.zh });
  if (paths.en) alternates.push({ lang: "en", path: paths.en });

  const defaultPath = paths.zh ?? paths.en;
  if (defaultPath) alternates.push({ lang: "x-default", path: defaultPath });

  return alternates;
}

export function findTranslatedEntry<T extends { data: { lang: Lang; path: string; translationKey?: string } }>(
  entries: T[],
  current: T,
  lang: Lang,
) {
  return entries.find((entry) => {
    if (entry.data.lang !== lang) return false;
    if (current.data.translationKey) return entry.data.translationKey === current.data.translationKey;
    return entry.data.path === current.data.path;
  });
}

export function groupBlogEntriesByYear(entries: BlogEntry[]) {
  return sortBlogEntries(entries).reduce<Array<{ year: string; entries: BlogEntry[] }>>((groups, entry) => {
    const year = String(entry.data.pubDate.getFullYear());
    const group = groups.find((item) => item.year === year);

    if (group) {
      group.entries.push(entry);
    } else {
      groups.push({ year, entries: [entry] });
    }

    return groups;
  }, []);
}

export interface BlogSeriesGroup {
  key: string;
  title: string;
  entries: BlogEntry[];
}

export function groupBlogEntriesBySeries(entries: BlogEntry[]) {
  const groups = new Map<string, BlogSeriesGroup>();

  entries.forEach((entry) => {
    if (!entry.data.series) return;

    const { key, title } = entry.data.series;
    const group = groups.get(key) ?? { key, title, entries: [] };
    group.entries.push(entry);
    groups.set(key, group);
  });

  return [...groups.values()]
    .map((group) => ({
      ...group,
      entries: [...group.entries].sort((a, b) => (a.data.series?.order ?? 99) - (b.data.series?.order ?? 99)),
    }))
    .sort((a, b) => a.title.localeCompare(b.title));
}
