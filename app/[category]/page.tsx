import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllCategories,
  getArticlesByCategory,
  getAuthorById,
  getCategoryByCategorySlug,
} from "@/lib/data";
import { categorySlug } from "@/lib/utils";
import CategoryHero from "@/components/CategoryHero";
import ArticleCard from "@/components/ArticleCard";
import TrendingCompact from "@/components/TrendingCompact";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";

interface PageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ category: categorySlug(category) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryByCategorySlug(slug);
  if (!category) return {};
  return {
    title: category,
    description: `The latest ${category.toLowerCase()} coverage from The Meridian.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  const category = getCategoryByCategorySlug(slug);
  if (!category) notFound();

  const articles = getArticlesByCategory(category);
  if (articles.length === 0) notFound();

  const [lead, ...rest] = articles;
  const secondary = rest.slice(0, 3);
  const listArticles = rest.slice(3, 10);
  const sidebarTrending = rest.slice(10, 15).length > 0 ? rest.slice(10, 15) : rest.slice(2, 7);
  const leadAuthor = getAuthorById(lead.authorId);

  return (
    <div className="container-page py-6">
      <div className="border-b hairline pb-4 mb-8">
        <h1 className="font-sans text-[28px] lg:text-[32px] font-bold tracking-tight text-ink">
          {category}
        </h1>
      </div>

      <CategoryHero article={lead} author={leadAuthor} />

      {secondary.length > 0 && (
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-8 border-t hairline pt-8 max-w-6xl">
          {secondary.map((article) => (
            <ArticleCard key={article.slug} article={article} variant="secondary" />
          ))}

          {leadAuthor && (
            <div className="flex flex-col items-start">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-surface-alt">
                <SafeImage
                  src={leadAuthor.photo}
                  alt={leadAuthor.name}
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <span className="mt-3 font-sans text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                Story by
              </span>
              <Link href={`/author/${leadAuthor.slug}`} className="mt-1 font-serif text-[17px] font-semibold leading-snug text-ink">
                {leadAuthor.name}
              </Link>
              <p className="mt-2 font-sans text-[13px] leading-relaxed text-ink-muted line-clamp-3">
                {leadAuthor.bio}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10 border-t hairline pt-8">
        <div className="lg:col-span-8">
          <h2 className="font-sans text-xl font-bold mb-4">More on {category}</h2>
          <div className="border-t hairline">
            {listArticles.map((article) => (
              <div key={article.slug} className="py-5 border-b hairline">
                <ArticleCard article={article} variant="horizontal" />
              </div>
            ))}
          </div>
          {listArticles.length === 0 && (
            <p className="font-sans text-sm text-ink-muted">
              Check back soon for more {category.toLowerCase()} coverage.
            </p>
          )}
        </div>
        <div className="lg:col-span-4">
          <TrendingCompact title="Trending" articles={sidebarTrending} />
        </div>
      </div>
    </div>
  );
}