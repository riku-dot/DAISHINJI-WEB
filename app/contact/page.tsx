import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { TEL, TEL_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "聖貫山 大信寺へのお問い合わせ・ご相談窓口です。",
};

export default function ContactPage() {
  return (
    <div className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#1c2e28]">
          お問い合わせ
        </h1>
        <p className="mt-6 text-base leading-relaxed text-stone-800">
          仏事・葬儀・法要・永代納骨墓など、お気軽にご相談ください。フォーム送信の接続は別途準備中です。お急ぎの場合はお電話にてお願いいたします。
        </p>
        <p className="mt-4 text-lg">
          <a href={TEL_HREF} className="font-semibold text-[#2d4a3e] underline-offset-2 hover:underline">
            {TEL}
          </a>
        </p>
        <div className="mt-12">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
