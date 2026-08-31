import rawData from "@/data/data.json";
import type { Article, Author, DataShape } from "./types";
import { categorySlug, sortByDateDesc } from "./utils";

const data = rawData as DataShape;

/** All published articles, newest first. */
export function getAllArticles(): Article[] {
  const published = data.articles.filter((a) => a.published !== false);
  return sortByDateDesc(published);
}

export function getAllAuthors(): Author[] {
  return data.authors;
}

export function getAuthorById(authorId: number): Author | undefined {
  return data.authors.find((a) => a.id === authorId);
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return data.authors.find((a) => a.slug === slug);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

/** Unique category names as they appear in the dataset, alphabetized. */
export function getAllCategories(): string[] {
  const set = new Set(getAllArticles().map((a) => a.category));
  return Array.from(set).sort();
}

export function getCategoryByCategorySlug(slug: string): string | undefined {
  return getAllCategories().find((c) => categorySlug(c) === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return getAllArticles().filter((a) => a.category === category);
}

export function getArticlesByAuthor(authorId: number): Article[] {
  return getAllArticles().filter((a) => a.authorId === authorId);
}

/** Simple, deterministic "trending" list: latest articles across categories. */
export function getTrendingArticles(count: number, exclude: Article[] = []): Article[] {
  const excludeSlugs = new Set(exclude.map((a) => a.slug));
  return getAllArticles()
    .filter((a) => !excludeSlugs.has(a.slug))
    .slice(0, count);
}

export function getRelatedArticles(article: Article, count: number): Article[] {
  const sameCategory = getArticlesByCategory(article.category).filter(
    (a) => a.slug !== article.slug
  );
  if (sameCategory.length >= count) return sameCategory.slice(0, count);

  const rest = getAllArticles().filter(
    (a) => a.slug !== article.slug && a.category !== article.category
  );
  return [...sameCategory, ...rest].slice(0, count);
}
