import type { Article } from "./types";

/** Normalize a category name into a URL-safe, lowercase slug. */
export function categorySlug(category: string): string {
  return category
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Build the canonical /[category]/[slug] href for an article. */
export function articleHref(article: Pick<Article, "category" | "slug">): string {
  return `/${categorySlug(article.category)}/${article.slug}`;
}

/** "Now" is pinned to the latest date present in the dataset's universe. */
const REFERENCE_NOW = new Date();

/** Format a date like "AUG 28" (current year) or "AUG 28, 2025" (older). */
export function formatDateShort(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  const sameYear = d.getFullYear() === REFERENCE_NOW.getFullYear();
  return d
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: sameYear ? undefined : "numeric",
    })
    .toUpperCase();
}

/** Format a date like "August 28, 2026". */
export function formatDateLong(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** Relative-ish label: "3 DAYS" if within ~6 days, else short date. */
export function formatDateRelative(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`).getTime();
  const now = REFERENCE_NOW.getTime();
  const diffDays = Math.max(0, Math.round((now - d) / (1000 * 60 * 60 * 24)));

  if (diffDays <= 0) return "TODAY";
  if (diffDays === 1) return "1 DAY";
  if (diffDays <= 6) return `${diffDays} DAYS`;
  return formatDateShort(dateStr);
}

export function sortByDateDesc<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/** Rough reading time estimate derived from HTML article content. */
export function estimateReadMinutes(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ").trim();
  const words = text.length ? text.split(/\s+/).length : 0;
  return Math.max(1, Math.round(words / 200));
}
