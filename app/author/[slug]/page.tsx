import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FaXTwitter, FaMedium, FaQuora, FaRedditAlien } from "react-icons/fa6";
import { getAllAuthors, getArticlesByAuthor, getAuthorBySlug } from "@/lib/data";
import SafeImage from "@/components/SafeImage";
import ArticleCard from "@/components/ArticleCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllAuthors().map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) return {};

  return {
    title: author.name,
    description: author.bio,
    openGraph: author.photo
    ? {
      title: author.name,
      description: author.bio,
      images: [author.photo],
    }
    : undefined,
  };
}

const SOCIAL_LINKS = [
  {
    key: "twitter", label: "X / Twitter", icon: FaXTwitter,
  },
  {
    key: "medium", label: "Medium", icon: FaMedium,
  },
  {
    key: "quora", label: "Quora",  icon: FaQuora,
  },
  {
   key: "reddit", label: "Reddit", icon: FaRedditAlien
  },
] as const;

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) notFound();

  const articles = getArticlesByAuthor(author.id);
  const [lead, ...rest] = articles;

  const links = SOCIAL_LINKS.filter(
    (social) => Boolean(author[social.key])
  );

  return ( 
    <div className="container-page py-10">
      <div className="flex flex-col items-start gap-6 border-t-[3px] border-accent pt-8 pb-10 sm:flex-row">
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-surface-alt"> 
          <SafeImage
            src={author.photo}
            alt={author.name}
            sizes="112px"
            className="object-cover"
          />
        </div>

        <div>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-wide text-accent">
            Journalist
          </span>

          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight lg:text-[38px]">
            {author.name}
          </h1>

          <p className="mt-3 max-w-2xl font-serif text-[17px] leading-relaxed text-ink-muted">
            {author.bio}
          </p>

          {links.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {links.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.key}
                    href={author[social.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-rule text-[17px] text-accent transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          )}

          <p className="mt-4 font-sans text-[12px] uppercase tracking-wide text-ink-faint">
            {articles.length}{" "}
            {articles.length === 1 ? "article" : "articles"} published
          </p>
        </div>
      </div>

      {lead ? (
        <>
          <div className="border-t hairline pt-8">
            <h2 className="mb-5 font-serif text-xl font-semibold">
              Latest from {author.name.split(" ")[0]}
            </h2>

            <div className="max-w-3xl">
              <ArticleCard article={lead} variant="lead" />
            </div>
          </div>

          {rest.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 border-t hairline pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  variant="feature"
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="border-t hairline pt-8 font-serif text-lg text-ink-muted">
          No published articles from {author.name} yet.
        </p>
      )}
    </div>
  );
}
