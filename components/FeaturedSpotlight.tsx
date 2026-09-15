import Link from "next/link";
import type { Article } from "@/lib/types";
import { articleHref, formatDateRelative } from "@/lib/utils";
import SafeImage from "./SafeImage";

interface FeaturedSpotlightProps {
  title?: string;
  articles: Article[];
}

export default function FeaturedSpotlight({
  title = "More Top Stories",
  articles,
}: FeaturedSpotlightProps) {
  const [featured, secondary, ...rest] = articles;
  const strip = rest.slice(0, 5);

  if (!featured) return null;

  return (
    <section className="bg-surface-dark">
      <div className="container-page py-8">
        <div className="flex items-center justify-between pb-5">
          <h2 className="font-serif text-2xl font-semibold text-white">{title}</h2>
          <Link
            href="/"
            className="group flex items-center gap-1 font-sans text-[12px] font-bold uppercase tracking-wide text-accent hover:text-white transition-colors"
          >
            View all
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-0.5">
              <polyline points="9 6 15 12 9 18" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <Link href={articleHref(featured)} className="group block lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden bg-black/40">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                category={featured.category}
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </Link>

          <div className="lg:col-span-4 lg:pt-1 flex flex-col">
            <Link href={articleHref(featured)} className="group block">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-wide text-accent">
                {featured.category}
              </span>
              <h3 className="mt-2 font-serif text-[24px] leading-[1.2] font-semibold text-white group-hover:text-white/80 transition-colors">
                {featured.title}
              </h3>
              <p className="mt-3 font-sans text-[14px] leading-relaxed text-white/60 line-clamp-3">
                {featured.excerpt}
              </p>
              <span className="mt-3 block font-sans text-[11px] font-semibold uppercase tracking-wide text-white/40">
                {formatDateRelative(featured.date)}
              </span>
            </Link>

            {secondary && (
              <Link
                href={articleHref(secondary)}
                className="group gap-4 mt-6 pt-6 border-t border-white/10"
              >
                <div className="flex items-center gap-4">
                  <div className="relative w-24 aspect-[4/3] shrink-0 overflow-hidden bg-black/40">
                    <SafeImage
                      src={secondary.image}
                      alt={secondary.title}
                      category={secondary.category}
                      sizes="100px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-col justify-center min-w-0">
                    <span className="font-sans text-[10.5px] font-semibold uppercase tracking-wide text-accent">
                      {secondary.category}
                    </span>
                    <h4 className="mt-1 font-serif text-[14.5px] leading-snug font-semibold text-white group-hover:text-white/80 transition-colors line-clamp-3">
                      {secondary.title}
                    </h4>
                  </div>
                </div>
                <p className="mt-3 font-sans text-[14px] leading-relaxed text-white/60 line-clamp-3">
                  {secondary.excerpt}
                </p>
                <span className="mt-3 block font-sans text-[11px] font-semibold uppercase tracking-wide text-white/40">
                  {formatDateRelative(secondary.date)}
                </span>
              </Link>
            )}
          </div>
        </div>

        {strip.length > 0 && (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8 border-t border-white/10 pt-8">
            {strip.map((article) => (
              <Link key={article.slug} href={articleHref(article)} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-black/40">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    category={article.category}
                    sizes="220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </div>
                <span className="mt-3 block font-sans text-[10.5px] font-semibold uppercase tracking-wide text-accent">
                  {article.category}
                </span>
                <h4 className="mt-1 font-serif text-[14.5px] leading-snug font-semibold text-white group-hover:text-white/80 transition-colors line-clamp-2">
                  {article.title}
                </h4>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}