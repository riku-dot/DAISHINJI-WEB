import Image from "next/image";
import type { RssItem } from "@/lib/parse-rss";
import { NOTE_LIST_URL } from "@/lib/site";

type Props = {
  items: RssItem[];
  ok: boolean;
};

function formatPubDate(raw: string) {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(d);
}

export function NoteSection({ items, ok }: Props) {
  return (
    <section className="bg-[#f7f5f0] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#1c2e28] md:text-3xl">
              note 記事
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              日記・エッセイは note にて更新しています。
            </p>
          </div>
          <a
            href={NOTE_LIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#2d4a3e] underline-offset-4 hover:underline"
          >
            note 記事一覧を見る
          </a>
        </div>

        {!ok || items.length === 0 ? (
          <p className="mt-10 rounded-lg border border-dashed border-stone-300 bg-white/60 px-6 py-10 text-center text-stone-600">
            最新の記事は note にて更新しています。
            <br />
            <a
              href={NOTE_LIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-medium text-[#2d4a3e] underline-offset-4 hover:underline"
            >
              記事一覧を見る
            </a>
            <span className="mt-4 block text-xs text-stone-500">
              （RSS の取得に失敗した場合、または NOTE_RSS_URL 未設定時はこの表示になります）
            </span>
          </p>
        ) : (
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.link}>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:border-stone-300 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] bg-stone-200">
                    {item.thumbnailUrl ? (
                      <Image
                        src={item.thumbnailUrl}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        unoptimized
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-stone-500">
                        画像なし
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <time className="text-xs text-stone-500">
                      {formatPubDate(item.pubDate)}
                    </time>
                    <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-[#1c2e28] group-hover:text-[#1c3d32]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-600">
                        {item.description}
                      </p>
                    )}
                    <span className="mt-4 text-sm font-medium text-[#2d4a3e] hover:underline">
                      続きを読む（note）
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
