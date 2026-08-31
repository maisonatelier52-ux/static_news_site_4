import Link from "next/link";
import type { Article } from "@/lib/types";
import { categorySlug } from "@/lib/utils";
import ArticleCard from "./ArticleCard";

interface CategoryFeatureProps {
  category: string;
  articles: Article[];
}

export default function CategoryFeature({ category, articles }: CategoryFeatureProps) {
  if (articles.length === 0) return null;
  const href = `/${categorySlug(category)}`;

  return (
    <section className="container-page py-8 border-t-[3px] border-accent">
      <div className="flex items-center justify-between pt-3 pb-5">
        <h2 className="font-serif text-2xl font-semibold">{category}</h2>
        <Link
          href={href}
          className="group flex items-center gap-1 font-sans text-[12px] font-bold uppercase tracking-wide text-accent hover:text-accent-dark transition-colors"
        >
          View all
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-0.5">
            <polyline points="9 6 15 12 9 18" />
          </svg>
        </Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        {articles.slice(0, 4).map((article) => (
          <ArticleCard key={article.slug} article={article} variant="feature" />
        ))}
      </div>
    </section>
  );
}
