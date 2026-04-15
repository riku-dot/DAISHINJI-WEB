import Link from "next/link";
import Image from "next/image";
import {
  ADDRESS_LINES,
  NAV_ITEMS,
  NOTE_LIST_URL,
  SITE_NAME,
  TEL,
  TEL_HREF,
} from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#fdfcfa]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Image
          src="/legacy/jyoudosinsyushouji.jpg"
          alt="浄土真宗の寺院"
          width={395}
          height={47}
          className="h-auto w-[220px] md:w-[300px]"
        />
        <Image
          src="/legacy/sinsyuseiksnnzandaishinji.jpg"
          alt="聖貫山 大信寺"
          width={395}
          height={55}
          className="h-auto w-[220px] md:w-[300px]"
        />
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link href="/" className="group min-w-0">
          <p className="font-serif text-lg font-semibold tracking-wide text-[#1c2e28] md:text-xl">
            {SITE_NAME}
          </p>
          <p className="mt-0.5 text-xs text-stone-500 group-hover:text-stone-700">
            {ADDRESS_LINES[1]}
          </p>
        </Link>

        <div className="flex flex-wrap items-center gap-3 md:gap-4">
          <a
            href={TEL_HREF}
            className="hidden rounded-full border border-[#2d4a3e] px-3 py-1.5 text-sm font-medium text-[#2d4a3e] hover:bg-[#2d4a3e] hover:text-white sm:inline-block"
          >
            電話 {TEL}
          </a>
          <a
            href={NOTE_LIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#6b5344] underline-offset-4 hover:underline"
          >
            note
          </a>
        </div>
      </div>

      <nav
        aria-label="メインメニュー"
        className="border-t border-stone-200/60 bg-white/80"
      >
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-1 px-2 py-2 md:gap-2 md:px-6">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md px-3 py-2 text-sm text-stone-800 hover:bg-stone-100 hover:text-[#1c3d32]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
