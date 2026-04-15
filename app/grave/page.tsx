import type { Metadata } from "next";
import Link from "next/link";
import { TEL, TEL_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "永代納骨墓のご案内",
  description: "聖貫山 大信寺の永代納骨墓に関するご案内です。",
};

export default function GravePage() {
  return (
    <article className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#1c2e28]">
          永代納骨墓のご案内
        </h1>
        <div className="mt-10 space-y-6 text-base leading-[1.95] text-stone-800 md:text-lg">
          <p>
            永代納骨墓に関する詳細なご案内文・写真は、順次このページへ掲載してまいります。
          </p>
          <p>
            ご相談・お問い合わせは、営業色を前面に出さず、安心してご相談いただけるよう丁寧に対応いたします。まずはお気軽にご連絡ください。
          </p>
          <p>
            お電話：{" "}
            <a href={TEL_HREF} className="font-medium text-[#2d4a3e] underline-offset-2 hover:underline">
              {TEL}
            </a>
          </p>
          <p>
            <Link href="/contact" className="font-medium text-[#2d4a3e] underline-offset-4 hover:underline">
              お問い合わせフォームへ
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}
