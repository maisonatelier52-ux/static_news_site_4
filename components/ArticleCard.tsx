import Link from "next/link";
import type { Article } from "@/lib/types";
import { articleHref, formatDateRelative } from "@/lib/utils";
import SafeImage from "./SafeImage";

type Variant = "lead" | "secondary" | "compact" | "text" | "horizontal" | "feature";

interface ArticleCardProps {
  article: Article;
  variant?: Variant;
  priority?: boolean;
}

export default function ArticleCard({
  article,
  variant = "secondary",
  priority = false,
}: ArticleCardProps) {
  const href = articleHref(article);
  const meta = (
    <span className="font-sans text-[11px] font-semibold tracking-wide">
      <span className="text-accent uppercase">{article.category}</span>
      <span className="text-ink-faint"> &nbsp;|&nbsp; </span>
      <span className="text-ink-muted uppercase">{formatDateRelative(article.date)}</span>
    </span>
  );

  if (variant === "lead") {
    return (
      <Link href={href} className="group block">
        <h1 className="mt-2 font-serif text-[28px] leading-[1.12] font-semibold tracking-tight text-ink group-hover:text-accent-dark transition-colors sm:text-[34px] lg:text-[38px]">
            {article.title}
          </h1>
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-alt">
          <SafeImage
            src={article.image}
            alt={article.title}
            category={article.category}
            priority={priority}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="pt-4">
          {meta}
          <p className="mt-3 font-serif text-[17px] leading-relaxed text-ink-muted">
            {article.excerpt}
          </p>
        </div>
      </Link>
    );
  }

  if (variant === "feature") {
    return (
      <Link href={href} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
          <SafeImage
            src={article.image}
            alt={article.title}
            category={article.category}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <h3 className="mt-3 font-serif text-[16px] leading-snug font-semibold text-ink group-hover:text-accent-dark transition-colors">
          {article.title}
        </h3>
        <div className="mt-2">{meta}</div>
      </Link>
    );
  }

  if (variant === "secondary") {
    return (
      <Link href={href} className="group block">
        <div className="relative aspect-[7/3] overflow-hidden bg-surface-alt">
          <SafeImage
            src={article.image}
            alt={article.title}
            category={article.category}
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <h3 className="mt-3 font-serif text-[19px] leading-snug font-semibold text-ink group-hover:text-accent-dark transition-colors">
          {article.title}
        </h3>
        <div className="mt-2">{meta}</div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={href} className="group flex gap-3 items-start">
        <div className="relative h-16 w-24 shrink-0 overflow-hidden bg-surface-alt">
          <SafeImage
            src={article.image}
            alt={article.title}
            category={article.category}
            sizes="120px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        </div>
        <div className="min-w-0">
          <h4 className="font-serif text-[15px] leading-snug font-semibold text-ink group-hover:text-accent-dark transition-colors line-clamp-2">
            {article.title}
          </h4>
          <div className="mt-1.5">{meta}</div>
        </div>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <Link href={href} className="group flex gap-4 items-start">
        <div className="min-w-0 flex-1 order-1">
          <h4 className="font-serif text-[17px] leading-snug font-semibold text-ink group-hover:text-accent-dark transition-colors">
            {article.title}
          </h4>
          <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-ink-muted line-clamp-2">
            {article.excerpt}
          </p>
          <div className="mt-2">{meta}</div>
        </div>
        <div className="relative h-[76px] w-[104px] shrink-0 overflow-hidden bg-surface-alt order-2">
          <SafeImage
            src={article.image}
            alt={article.title}
            category={article.category}
            sizes="120px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        </div>
      </Link>
    );
  }

  // text-only
  return (
    <Link href={href} className="group block">
      <h4 className="font-serif text-[15px] leading-snug font-semibold text-ink group-hover:text-accent-dark transition-colors">
        {article.title}
      </h4>
      <div className="mt-1.5">{meta}</div>
    </Link>
  );
}
