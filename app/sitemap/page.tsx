import type { Metadata } from "next";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/site";

export const metadata: Metadata = {
  title: "サイトマップ",
  description: "大信寺ウェブサイトのページ一覧です。",
};

export default function SitemapPage() {
  return (
    <div className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#1c2e28]">サイトマップ</h1>
        <ul className="mt-10 space-y-3 text-base">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-[#2d4a3e] underline-offset-4 hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/news" className="text-[#2d4a3e] underline-offset-4 hover:underline">
              お知らせ一覧
            </Link>
          </li>
          <li>
            <Link href="/privacy" className="text-[#2d4a3e] underline-offset-4 hover:underline">
              プライバシーポリシー
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
