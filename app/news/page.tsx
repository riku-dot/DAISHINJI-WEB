import type { Metadata } from "next";
import Link from "next/link";
import type { NewsEntry } from "@/components/NewsSection";
import newsData from "@/data/news.json";

export const metadata: Metadata = {
  title: "お知らせ一覧",
  description: "大信寺からのお知らせ・法座・行事の情報です。",
};

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${y}年${m}月${d}日`;
}

export default function NewsPage() {
  const items = newsData as NewsEntry[];
  return (
    <div className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#1c2e28]">お知らせ一覧</h1>
        <ul className="mt-10 divide-y divide-stone-200 border border-stone-200 bg-white">
          {items.map((n) => (
            <li
              key={`${n.date}-${n.title}`}
              className="flex flex-col gap-1 px-4 py-4 md:flex-row md:items-baseline md:gap-6 md:px-6"
            >
              <time
                dateTime={n.date}
                className="shrink-0 text-sm tabular-nums text-stone-500"
              >
                {formatDate(n.date)}
              </time>
              <div className="min-w-0 flex-1">
                {n.category && (
                  <span className="mr-2 inline-block rounded bg-stone-200/80 px-2 py-0.5 text-xs text-stone-700">
                    {n.category}
                  </span>
                )}
                {n.href ? (
                  <Link href={n.href} className="text-base text-stone-900 hover:text-[#1c3d32] hover:underline">
                    {n.title}
                  </Link>
                ) : (
                  <span className="text-base text-stone-900">{n.title}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/" className="text-sm font-medium text-[#2d4a3e] underline-offset-4 hover:underline">
            トップへ戻る
          </Link>
        </p>
      </div>
    </div>
  );
}
