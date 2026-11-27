import sources from "../data/sources.json";
import items from "../data/items.json";

export type Platform = "ssw" | "blog" | "youtube" | "x" | "instagram" | "linkedin";
export type ContentType = "article" | "video" | "social";

export interface Source {
  id: string;
  name: string;
  platform: Platform;
  url: string;
  owner: string;
  peopleUrl?: string;
  enabled: boolean;
}

export interface FeedItem {
  id: string;
  sourceId: string;
  type: ContentType;
  title: string;
  excerpt?: string;
  url: string;
  publishedAt: string;
  author?: string;
  image?: string;
}

export const platformLabel: Record<Platform, string> = {
  ssw: "Original articles",
  blog: "Blog",
  youtube: "YouTube",
  x: "X",
  instagram: "Instagram",
  linkedin: "LinkedIn",
};

export const activeSources = (sources as Source[]).filter((s) => s.enabled);

const activeIds = new Set(activeSources.map((s) => s.id));

export const feed = (items as FeedItem[])
  .filter((item) => activeIds.has(item.sourceId))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const sourceById = (id: string) => activeSources.find((s) => s.id === id)!;

export const isInternal = (item: FeedItem) => item.url.startsWith("/");

export const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Sydney" });
