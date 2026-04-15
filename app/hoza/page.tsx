import type { Metadata } from "next";
import Link from "next/link";
import hoza from "@/data/hoza.json";

export const metadata: Metadata = {
  title: "法座案内",
  description:
    "大信寺の法座（法話会）の定例日程とご参加のご案内です。",
};

export default function HozaPage() {
  return (
    <article className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#1c2e28]">法座案内</h1>
        <p className="mt-6 text-base leading-relaxed text-stone-800 md:text-lg">
          {hoza.detailIntro}
        </p>
        <section className="mt-12 space-y-6">
          <h2 className="font-serif text-xl font-semibold text-[#1c2e28]">定例スケジュール</h2>
          <p className="text-lg font-medium text-[#1c2e28]">{hoza.scheduleSummary}</p>
          <p className="text-stone-800">時間：{hoza.timeRange}</p>
          <div className="rounded-lg border border-stone-200 bg-white p-6">
            <h3 className="font-medium text-stone-900">直近のご案内</h3>
            <p className="mt-3 leading-relaxed text-stone-800">{hoza.nextNotice}</p>
          </div>
          <p className="text-sm text-stone-600">
            月ごとの詳細や行事のお知らせは、トップの「お知らせ」に順次反映してまいります。
          </p>
        </section>
        <p className="mt-12">
          <Link href="/" className="text-sm font-medium text-[#2d4a3e] underline-offset-4 hover:underline">
            トップへ戻る
          </Link>
        </p>
      </div>
    </article>
  );
}
