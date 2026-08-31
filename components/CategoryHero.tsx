import Link from "next/link";
import type { Article, Author } from "@/lib/types";
import { articleHref, formatDateRelative } from "@/lib/utils";
import SafeImage from "./SafeImage";

interface CategoryHeroProps {
  article: Article;
  author?: Author;
}

export default function CategoryHero({ article, author }: CategoryHeroProps) {
  const href = articleHref(article);

  return (
    <Link href={href} className="group grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-alt order-1">
        <SafeImage
          src={article.image}
          alt={article.title}
          category={article.category}
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="order-2 lg:pt-1">
        <h1 className="font-serif text-[26px] sm:text-[32px] lg:text-[36px] leading-[1.12] font-semibold tracking-tight text-ink group-hover:text-accent-dark transition-colors">
          {article.title}
        </h1>
        <p className="mt-3 font-serif text-[16px] lg:text-[17px] leading-relaxed text-ink-muted">
          {article.excerpt}
        </p>
        <span className="mt-4 block font-sans text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
          {article.category} &nbsp;|&nbsp; {formatDateRelative(article.date)} &nbsp;|&nbsp; {author ? author.name : "The Meridian"}
        </span>
      </div>
    </Link>
  );
}
