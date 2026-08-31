import Link from "next/link";
import type { Article } from "@/lib/types";
import { articleHref } from "@/lib/utils";
import SafeImage from "./SafeImage";

interface TrendingCompactProps {
  title?: string;
  articles: Article[];
}

export default function TrendingCompact({ title = "Trending", articles }: TrendingCompactProps) {
  if (articles.length === 0) return null;

  return (
    <div className="border-t-[3px] border-accent">
      <h2 className="font-serif text-xl font-semibold pt-3 pb-1 text-ink">{title}</h2>
      <ul>
        {articles.map((article) => (
          <li key={article.slug} className="border-b hairline last:border-b-0">
            <Link href={articleHref(article)} className="group flex items-start gap-3 py-3">
              <div className="relative h-14 w-20 shrink-0 overflow-hidden bg-surface-alt">
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  category={article.category}
                  sizes="100px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
              <span className="font-serif text-[14.5px] leading-snug font-semibold text-ink group-hover:text-accent-dark transition-colors">
                {article.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
