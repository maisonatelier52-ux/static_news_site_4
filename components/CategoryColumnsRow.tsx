import Link from "next/link";
import type { Article } from "@/lib/types";
import { articleHref, categorySlug, formatDateRelative } from "@/lib/utils";

interface ColumnData {
  category: string;
  articles: Article[];
}

interface CategoryColumnsRowProps {
  columns: ColumnData[];
}

export default function CategoryColumnsRow({ columns }: CategoryColumnsRowProps) {
  const filled = columns.filter((c) => c.articles.length > 0);
  if (filled.length === 0) return null;
  const gridColsClass =
    filled.length === 1
      ? ""
      : filled.length === 2
        ? "sm:grid-cols-2"
        : filled.length === 3
          ? "sm:grid-cols-3"
          : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section className="container-page py-8 border-t-[3px] border-accent">
      <div className={`grid grid-cols-1 ${gridColsClass} gap-x-8 gap-y-8 pt-3`}>
        {filled.map(({ category, articles }) => {
          const [lead, ...rest] = articles;
          return (
            <div key={category}>
              <Link
                href={`/${categorySlug(category)}`}
                className="group inline-flex items-center gap-1 font-serif text-lg font-semibold text-ink hover:text-accent-dark transition-colors"
              >
                {category}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent transition-transform group-hover:translate-x-0.5">
                  <polyline points="9 6 15 12 9 18" />
                </svg>
              </Link>

              {lead && (
                <Link href={articleHref(lead)} className="group mt-3 block">
                  <h4 className="font-serif text-[16px] leading-snug font-semibold text-ink group-hover:text-accent-dark transition-colors">
                    {lead.title}
                  </h4>
                  <span className="mt-1.5 block font-sans text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                    {formatDateRelative(lead.date)}
                  </span>
                </Link>
              )}

              {rest.length > 0 && (
                <ul className="mt-3 border-t hairline">
                  {rest.slice(0, 3).map((article) => (
                    <li key={article.slug} className="border-b hairline">
                      <Link href={articleHref(article)} className="group block py-3">
                        <h5 className="font-serif text-[14.5px] leading-snug font-medium text-ink group-hover:text-accent-dark transition-colors">
                          {article.title}
                        </h5>
                        <span className="mt-1 block font-sans text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                          {formatDateRelative(article.date)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
