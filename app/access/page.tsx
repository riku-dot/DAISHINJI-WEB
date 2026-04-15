import type { Metadata } from "next";
import Image from "next/image";
import { ADDRESS_LINES, TEL, TEL_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "交通アクセス",
  description: "聖貫山 大信寺への住所・電車でのアクセス・駐車のご案内です。",
};

const MAP_SEARCH =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("広島県広島市安芸区中野東1-6-9-2 大信寺");

export default function AccessPage() {
  return (
    <article className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#1c2e28]">
          交通アクセス
        </h1>
        <section className="mt-10 space-y-4 text-base leading-relaxed text-stone-800">
          <h2 className="font-serif text-xl font-semibold text-[#1c2e28]">所在地</h2>
          <p>
            {ADDRESS_LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p>
            Tel：{" "}
            <a href={TEL_HREF} className="font-medium text-[#2d4a3e] underline-offset-2 hover:underline">
              {TEL}
            </a>
          </p>
        </section>
        <section className="mt-12 space-y-4">
          <h2 className="font-serif text-xl font-semibold text-[#1c2e28]">
            電車でお越しの場合
          </h2>
          <p className="leading-relaxed text-stone-800">
            JR 安芸中野駅から徒歩約10分程度の場所にあります。駅からの詳しい道順は、下記の Google マップでご確認ください。
          </p>
        </section>
        <section className="mt-12">
          <h2 className="font-serif text-xl font-semibold text-[#1c2e28]">地図</h2>
          <p className="mt-2 text-sm text-stone-600">
            埋め込み地図を設置する場合は、Google マップの「地図を埋め込む」から取得した iframe をこのセクションに貼り付けてください。
          </p>
          <a
            href={MAP_SEARCH}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-md border border-[#2d4a3e] px-6 py-4 text-base font-medium text-[#2d4a3e] transition hover:bg-[#2d4a3e] hover:text-white"
          >
            Google マップで見る
          </a>
          <div className="mt-6">
            <Image
              src="/legacy/accessbana.jpg"
              alt="アクセス案内バナー"
              width={200}
              height={70}
              className="h-auto w-[180px]"
            />
          </div>
        </section>
      </div>
    </article>
  );
}
