import Link from "next/link";

export type NewsEntry = {
  date: string;
  title: string;
  category?: string;
  href?: string;
};

type Props = {
  items: NewsEntry[];
};

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${y}年${m}月${d}日`;
}

export function NewsSection({ items }: Props) {
  const display = items.slice(0, 5);
  return (
    <section className="border-b border-stone-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#1c2e28] md:text-3xl">
              お知らせ
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              法座・行事・更新情報を時系列で掲載しています。
            </p>
          </div>
          <Link
            href="/news"
            className="text-sm font-medium text-[#2d4a3e] underline-offset-4 hover:underline"
          >
            一覧を見る
          </Link>
        </div>
        <ul className="mt-10 divide-y divide-stone-200 border border-stone-200 bg-[#fdfcfa]">
          {display.map((n) => (
            <li key={`${n.date}-${n.title}`} className="flex flex-col gap-1 px-4 py-4 md:flex-row md:items-baseline md:gap-6 md:px-6">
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
      </div>
    </section>
  );
}
