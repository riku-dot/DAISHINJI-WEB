import Image from "next/image";
import Link from "next/link";
import {
  HERO_IMAGE_URL,
  HERO_INTRO,
  SITE_NAME,
  TEMPLE_CATCH,
} from "@/lib/site";

export function Hero() {
  return (
    <section className="relative min-h-[min(88vh,720px)] w-full overflow-hidden">
      <Image
        src={HERO_IMAGE_URL}
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/60" />
      <div className="relative mx-auto flex min-h-[min(88vh,720px)] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 md:px-6 md:pb-20 md:pt-36">
        <p className="font-serif text-sm font-medium tracking-[0.2em] text-white/90 md:text-base">
          {SITE_NAME}
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-2xl font-semibold leading-snug tracking-wide text-white md:text-4xl md:leading-tight">
          {TEMPLE_CATCH}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">
          {HERO_INTRO}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/hoza"
            className="inline-flex items-center justify-center rounded-md bg-[#e8e4dc] px-6 py-3 text-base font-medium text-[#1a2f28] shadow-sm transition hover:bg-white"
          >
            法座案内を見る
          </Link>
          <Link
            href="/access"
            className="inline-flex items-center justify-center rounded-md border border-white/70 bg-white/10 px-6 py-3 text-base font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            交通アクセス
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border border-white/70 bg-white/10 px-6 py-3 text-base font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            お問い合わせ
          </Link>
        </div>
      </div>
    </section>
  );
}
