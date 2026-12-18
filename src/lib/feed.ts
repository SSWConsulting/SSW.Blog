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
  image?: { src: string; width: number; height: number };
}

export const platformLabel: Record<Platform, string> = {
  ssw: "SSW",
  blog: "Blog",
  youtube: "YouTube",
  x: "X",
  instagram: "Instagram",
  linkedin: "LinkedIn",
};

/** Each item sits in exactly one tab. Originals are articles SSW itself publishes. */
export type Kind = "original" | "blog" | "video" | "social";

export const kindOf = (item: FeedItem): Kind =>
  item.type === "article" ? (sourceById(item.sourceId).platform === "ssw" ? "original" : "blog") : item.type;

export const typeFilters: { value: Kind | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "original", label: "Originals" },
  { value: "blog", label: "Team blogs" },
  { value: "video", label: "Videos" },
  { value: "social", label: "Social" },
];

const platformOrder: Platform[] = ["ssw", "blog", "youtube", "x", "instagram", "linkedin"];

export const activeSources = (sources as Source[])
  .filter((s) => s.enabled)
  .sort((a, b) => platformOrder.indexOf(a.platform) - platformOrder.indexOf(b.platform) || a.name.localeCompare(b.name));

const activeIds = new Set(activeSources.map((s) => s.id));

export const feed = (items as FeedItem[])
  .filter((item) => activeIds.has(item.sourceId))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const sourceById = (id: string) => activeSources.find((s) => s.id === id)!;

export const isInternal = (url: string) => url.startsWith("/");

/** Prefixes a site-relative path with the deploy base. */
export const withBase = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;

export const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Sydney" });
