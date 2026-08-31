import type { Article } from "@/lib/types";
import ArticleCard from "./ArticleCard";
import TrendingList from "./TrendingList";
import NewsletterSignup from "./Newsletter";

interface HeroProps {
  lead: Article;
  supporting: Article[];
  trending: Article[];
  moreArticles: Article[]; // exactly 3 articles for the grid row below
}

export default function Hero({ lead, supporting, trending, moreArticles }: HeroProps) {
  return (
    <section className="container-page pt-6 pb-4 lg:pt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-8">
        <div className="lg:col-span-6">
          <ArticleCard article={lead} variant="lead" priority />
        </div>

        <div className="lg:col-span-3 flex flex-col gap-6">
          {supporting.map((article) => (
            <ArticleCard key={article.slug} article={article} variant="secondary" />
          ))}
        </div>

        <div className="lg:col-span-3">
          <TrendingList articles={trending} />
        </div>

        {/* Row 2: 3-column article grid + newsletter, aligned with the row above */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t hairline pt-8">
          {moreArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} variant="secondary" />
          ))}
        </div>

        <div className="lg:col-span-3 border-t hairline pt-8">
          <NewsletterSignup />
        </div>
      </div>
    </section>
  );
}