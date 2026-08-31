import Link from "next/link";
import type { Article } from "@/lib/types";
import { articleHref } from "@/lib/utils";

interface TrendingListProps {
  title?: string;
  articles: Article[];
}

export default function TrendingList({ title = "Trending", articles }: TrendingListProps) {
  return (
    <div className="border-2 border-accent px-5">
      <h2 className="flex items-center gap-2 pt-4 pb-2">
        <span className="w-4 h-[3px] bg-accent shrink-0" />
        <span className="font-sans text-base font-bold text-ink">{title}</span>
      </h2>
      <ol>
        {articles.map((article, i) => (
          <li key={article.slug} className="border-b hairline last:border-b-0">
            <Link
              href={articleHref(article)}
              className="group flex items-start gap-3 py-4"
            >
              <span className="font-serif text-3xl font-bold text-accent leading-none w-6 shrink-0">
                {i + 1}
              </span>
              <span className="font-sans text-[15px] leading-snug font-normal text-ink group-hover:text-accent-dark transition-colors">
                {article.title}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}