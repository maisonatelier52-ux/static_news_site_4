import type { Article } from "@/lib/types";
import { getAllArticles, getAllCategories, getArticlesByCategory } from "@/lib/data";
import Hero from "@/components/Hero";
import ArticleGrid from "@/components/ArticleGrid";
import CategoryFeature from "@/components/CategoryFeature";
import CategoryColumnsRow from "@/components/CategoryColumnsRow";
import LatestNewsList from "@/components/LatestNewsList";
import FeaturedSpotlight from "@/components/FeaturedSpotlight";

export default function HomePage() {
  const allArticles = getAllArticles();
  const used = new Set<string>();

  function take(pool: Article[], n: number): Article[] {
    const res: Article[] = [];
    for (const a of pool) {
      if (res.length >= n) break;
      if (!used.has(a.slug)) {
        res.push(a);
        used.add(a.slug);
      }
    }
    return res;
  }

  // Hero: lead + supporting + trending
  const lead = take(allArticles, 1)[0];
  const supporting = take(allArticles, 2);
  const trending = take(allArticles, 5);
  const moreArticles = take(allArticles, 3);

  // Secondary river of top stories
  const moreTopStories = take(allArticles, 8);

  // Category counts, richest categories become full feature sections
  const categories = getAllCategories();
  const byCount = [...categories].sort(
    (a, b) => getArticlesByCategory(b).length - getArticlesByCategory(a).length
  );
  const featureCategories = byCount.slice(0, 2);
  const columnCategories = byCount.slice(2);

  const featureSections = featureCategories
    .map((cat) => ({
      category: cat,
      articles: take(getArticlesByCategory(cat), 4),
    }))
    .filter((section) => section.articles.length > 0);

  const columnSections = columnCategories.map((cat) => ({
    category: cat,
    articles: take(getArticlesByCategory(cat), 4),
  }));

  const columnsToShow = columnSections.filter(
    (section) => section.articles.length > 0
  );

  const latest = take(allArticles, 6);

  if (!lead) {
    return (
      <div className="container-page py-24 text-center text-ink-muted font-serif text-xl">
        No published articles yet.
      </div>
    );
  }

  return (
    <>
      <Hero lead={lead} supporting={supporting} trending={trending} moreArticles={moreArticles} />
      {moreTopStories.length > 0 && (
        <ArticleGrid title="More Top Stories" articles={moreTopStories} columns={4} />
      )}
      {moreTopStories.length > 0 && (
        <FeaturedSpotlight title="Featured Spotlight" articles={moreTopStories} />
      )}
      {latest.length > 0 && <LatestNewsList articles={latest} />}
      {featureSections.map((section) => (
        <CategoryFeature
          key={section.category}
          category={section.category}
          articles={section.articles}
        />
      ))}
      {columnsToShow.length > 0 && <CategoryColumnsRow columns={columnsToShow} />}
    </>
  );
}