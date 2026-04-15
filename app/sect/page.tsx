import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "真宗木辺派について",
  description: "真宗木辺派と浄土真宗の教えの入門的なご案内です。",
};

export default function SectPage() {
  return (
    <article className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#1c2e28]">
          真宗木辺派について
        </h1>
        <div className="mt-10 space-y-6 text-base leading-[1.95] text-stone-800 md:text-lg">
          <p>
            浄土真宗は、親鸞聖人の示された教えを継承する宗派のひとつです。真宗木辺派として、地域の皆さまとともに、み教えを聴かせていただく道場として大信寺は門を開いております。
          </p>
          <p>
            初めての方にもわかりやすいよう、教えの概要や信仰の基本的な姿について、順次整理して掲載してまいります。
          </p>
          <p className="text-sm text-stone-600">
            ※詳細な宗派説明は準備中です。外部資料として真宗教団連合のホームページもご参照ください。
          </p>
        </div>
      </div>
    </article>
  );
}
