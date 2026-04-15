"use client";

import { useState } from "react";

const TYPES = [
  "仏事のご相談",
  "葬儀・法要のご相談",
  "永代納骨墓について",
  "法座・参拝について",
  "その他",
] as const;

export function ContactForm() {
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(
      "送信先（Formspree / Resend 等）は別途設定予定です。お急ぎの場合は必ずお電話にてお問い合わせください。",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-xl space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-stone-800">
          お名前 <span className="text-red-700">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="mt-2 w-full rounded-md border border-stone-300 px-3 py-3 text-base text-stone-900 shadow-sm focus:border-[#2d4a3e] focus:outline-none focus:ring-1 focus:ring-[#2d4a3e]"
        />
      </div>
      <div>
        <label htmlFor="kana" className="block text-sm font-medium text-stone-800">
          ふりがな
        </label>
        <input
          id="kana"
          name="kana"
          type="text"
          autoComplete="off"
          className="mt-2 w-full rounded-md border border-stone-300 px-3 py-3 text-base text-stone-900 shadow-sm focus:border-[#2d4a3e] focus:outline-none focus:ring-1 focus:ring-[#2d4a3e]"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-stone-800">
          メールアドレス <span className="text-red-700">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-2 w-full rounded-md border border-stone-300 px-3 py-3 text-base text-stone-900 shadow-sm focus:border-[#2d4a3e] focus:outline-none focus:ring-1 focus:ring-[#2d4a3e]"
        />
      </div>
      <div>
        <label htmlFor="tel" className="block text-sm font-medium text-stone-800">
          電話番号（任意）
        </label>
        <input
          id="tel"
          name="tel"
          type="tel"
          autoComplete="tel"
          className="mt-2 w-full rounded-md border border-stone-300 px-3 py-3 text-base text-stone-900 shadow-sm focus:border-[#2d4a3e] focus:outline-none focus:ring-1 focus:ring-[#2d4a3e]"
        />
      </div>
      <div>
        <label htmlFor="type" className="block text-sm font-medium text-stone-800">
          お問い合わせ種別
        </label>
        <select
          id="type"
          name="type"
          className="mt-2 w-full rounded-md border border-stone-300 px-3 py-3 text-base text-stone-900 shadow-sm focus:border-[#2d4a3e] focus:outline-none focus:ring-1 focus:ring-[#2d4a3e]"
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="body" className="block text-sm font-medium text-stone-800">
          お問い合わせ内容 <span className="text-red-700">*</span>
        </label>
        <textarea
          id="body"
          name="body"
          required
          rows={6}
          className="mt-2 w-full rounded-md border border-stone-300 px-3 py-3 text-base text-stone-900 shadow-sm focus:border-[#2d4a3e] focus:outline-none focus:ring-1 focus:ring-[#2d4a3e]"
        />
      </div>
      <div className="flex items-start gap-3">
        <input
          id="privacy"
          name="privacy"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded border-stone-300 text-[#2d4a3e] focus:ring-[#2d4a3e]"
        />
        <label htmlFor="privacy" className="text-sm leading-relaxed text-stone-700">
          個人情報の取り扱いに同意します。
        </label>
      </div>
      <p className="rounded-md bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
        お急ぎの方、緊急を要する場合は、フォームではなく必ずお電話にてご連絡ください。
      </p>
      <button
        type="submit"
        className="w-full rounded-md bg-[#2d4a3e] px-6 py-4 text-base font-medium text-white transition hover:bg-[#243d32]"
      >
        送信する（接続準備中）
      </button>
      {message && (
        <p className="rounded-md border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800">
          {message}
        </p>
      )}
    </form>
  );
}
