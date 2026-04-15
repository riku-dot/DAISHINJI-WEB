import Link from "next/link";
import hoza from "@/data/hoza.json";

export function HozaSection() {
  return (
    <section className="border-y border-stone-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-serif text-2xl font-semibold text-[#1c2e28] md:text-3xl">
          法座のご案内
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone-600 md:text-base">
          {hoza.detailIntro}
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-stone-200 bg-[#f7f5f0] p-6">
            <h3 className="font-medium text-stone-900">定例の開催日</h3>
            <p className="mt-3 text-lg font-medium text-[#1c2e28]">
              {hoza.scheduleSummary}
            </p>
            <p className="mt-2 text-stone-700">
              時間：{hoza.timeRange}
            </p>
          </div>
          <div className="rounded-lg border border-stone-200 bg-[#fdfcfa] p-6">
            <h3 className="font-medium text-stone-900">次回の法座</h3>
            <p className="mt-3 text-base leading-relaxed text-stone-800">
              {hoza.nextNotice}
            </p>
          </div>
        </div>
        <p className="mt-10">
          <Link
            href="/hoza"
            className="inline-flex rounded-md bg-[#2d4a3e] px-6 py-3 text-base font-medium text-white transition hover:bg-[#243d32]"
          >
            詳しく見る
          </Link>
        </p>
      </div>
    </section>
  );
}
