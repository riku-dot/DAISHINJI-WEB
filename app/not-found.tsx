import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center bg-[#fdfcfa] px-4 py-20 text-center">
      <h1 className="font-serif text-2xl font-semibold text-[#1c2e28]">ページが見つかりません</h1>
      <p className="mt-4 text-stone-600">お探しのページは移動したか、削除された可能性があります。</p>
      <Link
        href="/"
        className="mt-8 text-sm font-medium text-[#2d4a3e] underline-offset-4 hover:underline"
      >
        トップへ戻る
      </Link>
    </div>
  );
}
