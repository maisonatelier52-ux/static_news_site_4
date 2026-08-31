import type { Article } from "@/lib/types";
import ArticleCard from "./ArticleCard";

interface ArticleGridProps {
  title?: string;
  articles: Article[];
  columns?: 3 | 4;
}

export default function ArticleGrid({ title, articles, columns = 4 }: ArticleGridProps) {
  if (articles.length === 0) return null;
  const colClass = columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";

  return (
    <section className="container-page py-8 border-t-[3px] border-accent">
      {title && <h2 className="font-serif text-2xl font-semibold pt-3 pb-5">{title}</h2>}
      <div className={`grid grid-cols-2 ${colClass} gap-x-6 gap-y-8 ${title ? "" : "pt-3"}`}>
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} variant="feature" />
        ))}
      </div>
    </section>
  );
}
