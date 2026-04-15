import Link from "next/link";
import { ADDRESS_LINES, TEL, TEL_HREF } from "@/lib/site";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=広島県広島市安芸区中野東1-6-9-2";

export function AccessSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-serif text-2xl font-semibold text-[#1c2e28] md:text-3xl">
          アクセス
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-medium text-stone-500">住所</h3>
            <p className="mt-2 text-lg leading-relaxed text-stone-900">
              {ADDRESS_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <h3 className="mt-8 text-sm font-medium text-stone-500">電話</h3>
            <p className="mt-2 text-lg">
              <a
                href={TEL_HREF}
                className="font-medium text-[#2d4a3e] underline-offset-2 hover:underline"
              >
                {TEL}
              </a>
            </p>
            <p className="mt-3 text-sm text-stone-600">
              JR 安芸中野駅から徒歩約10分の案内は、交通アクセスページをご覧ください。
            </p>
          </div>
          <div className="flex flex-col justify-center">
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-[#2d4a3e] px-6 py-4 text-center text-base font-medium text-[#2d4a3e] transition hover:bg-[#2d4a3e] hover:text-white"
            >
              Google マップで開く
            </a>
            <Link
              href="/access"
              className="mt-4 text-center text-sm font-medium text-[#2d4a3e] underline-offset-4 hover:underline"
            >
              詳しい交通案内を見る
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
