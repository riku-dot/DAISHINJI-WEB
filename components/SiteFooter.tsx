import Link from "next/link";
import Image from "next/image";
import {
  ADDRESS_LINES,
  NAV_ITEMS,
  SHIN_GR,
  SITE_NAME,
  TEL,
  TEL_HREF,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-[#f7f5f0]">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-serif text-lg font-semibold text-[#1c2e28]">
              {SITE_NAME}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              {ADDRESS_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-3 text-sm text-stone-700">
              Tel{" "}
              <a href={TEL_HREF} className="font-medium underline-offset-2 hover:underline">
                {TEL}
              </a>
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-stone-800">サイト内リンク</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-stone-600">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#1c3d32] hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/sitemap" className="hover:text-[#1c3d32] hover:underline">
                  サイトマップ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#1c3d32] hover:underline">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-sm text-stone-600">
              <a
                href={SHIN_GR}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 underline-offset-2 hover:underline"
              >
                <Image
                  src="/legacy/sinsyuukyoudanrengoubar.gif"
                  alt="真宗教団連合"
                  width={255}
                  height={50}
                  className="h-auto w-[180px]"
                />
                真宗教団連合ホームページ
              </a>
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-stone-200/80 pt-6 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} 聖貫山 大信寺
        </p>
      </div>
    </footer>
  );
}
