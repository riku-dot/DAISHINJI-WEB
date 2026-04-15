import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "聖貫山 大信寺ウェブサイトの個人情報の取り扱いについて。",
};

export default function PrivacyPage() {
  return (
    <article className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#1c2e28]">
          プライバシーポリシー
        </h1>
        <div className="mt-10 space-y-6 text-sm leading-relaxed text-stone-800 md:text-base">
          <p>
            当サイトでは、お問い合わせフォーム等を通じて取得する個人情報について、関係法令を遵守し、適切に取り扱います。
          </p>
          <p>
            送信先サービス（Formspree / Resend 等）の選定にあわせ、委託先・利用目的・保存期間を追って本ページに明示します。
          </p>
          <p className="text-stone-600">
            ※現在、フォーム送信の接続準備中です。接続後に内容を更新します。
          </p>
        </div>
      </div>
    </article>
  );
}
