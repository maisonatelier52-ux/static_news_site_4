import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  getAllArticles,
  getArticleBySlug,
  getAuthorById,
  getRelatedArticles,
  getTrendingArticles,
} from "@/lib/data";
import { categorySlug, estimateReadMinutes, formatDateLong } from "@/lib/utils";
import SafeImage from "@/components/SafeImage";
import ArticleCard from "@/components/ArticleCard";
import TrendingList from "@/components/TrendingList";

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({
    category: categorySlug(article.category),
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: article.image ? [article.image] : undefined,
      type: "article",
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { category: categoryParam, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || categorySlug(article.category) !== categoryParam) notFound();

  const author = getAuthorById(article.authorId);
  const related = getRelatedArticles(article, 3);
  const trending = getTrendingArticles(5, [article, ...related]);
  const readMinutes = estimateReadMinutes(article.content);

  return (
    <article className="container-page py-8">
      <div className="max-w-[820px]">
        <Link
          href={`/${categorySlug(article.category)}`}
          className="font-sans text-[12px] font-bold uppercase tracking-wide text-accent hover:text-accent-dark transition-colors"
        >
          {article.category}
        </Link>

        <h1 className="mt-3 font-serif text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.1] font-semibold tracking-tight text-ink">
          {article.title}
        </h1>

        <p className="mt-4 font-serif text-[19px] leading-relaxed text-ink-muted italic">
          {article.excerpt}
        </p>

        <div className="mt-6 flex items-center gap-3 border-y hairline py-4">
          {author && (
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-surface-alt">
              <SafeImage
                src={author.photo}
                alt={author.name}
                category={article.category}
                sizes="44px"
                className="object-cover"
              />
            </div>
          )}
          <div className="font-sans text-[13px] leading-tight">
            {author ? (
              <Link
                href={`/author/${author.slug}`}
                className="font-semibold text-ink hover:text-accent-dark transition-colors"
              >
                {author.name}
              </Link>
            ) : (
              <span className="font-semibold text-ink">The Meridian</span>
            )}
            <div className="text-ink-muted">
              {formatDateLong(article.date)} &nbsp;·&nbsp; {readMinutes} min read
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10">
        <div className="lg:col-span-8">
          <div className="relative aspect-[16/9] overflow-hidden bg-surface-alt">
            <SafeImage
              src={article.image}
              alt={article.title}
              category={article.category}
              priority
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="object-cover"
            />
          </div>

          <div
            className="article-body mt-8 max-w-[720px]"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {related.length > 0 && (
            <div className="mt-14 border-t-[3px] border-accent pt-6 max-w-[720px]">
              <h2 className="font-serif text-xl font-semibold mb-5">Related Stories</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-8">
                {related.map((r) => (
                  <ArticleCard key={r.slug} article={r} variant="feature" />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            {trending.length > 0 && <TrendingList title="Trending" articles={trending} />}
          </div>
        </div>
      </div>
    </article>
  );
}
