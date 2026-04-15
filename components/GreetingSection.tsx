import Link from "next/link";
import Image from "next/image";

const EXCERPT =
  "■当山、ホームページをご覧くださりありがとうございます。大信寺は、親鸞聖人を宗祖と仰ぐ真宗（浄土真宗）のお寺です。限りある命の中で、貴重な今という時間をこの文章を読んで下さっている事に御礼申し上げます。親鸞聖人のいただかれた浄土真宗のみ教えは、苦しみから目をそむけて逃げ回るのではなく、自己に与えられた苦悩と向き合う中で、阿弥陀仏の教えの力によって己の姿をはっきりとしらせていただき、迷い多き人生をお念仏と共に力強く歩ませていただける道が説かれてあります。";

export function GreetingSection() {
  return (
    <section className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1.4fr_1fr] md:px-6">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#1c2e28] md:text-3xl">
            ご挨拶
          </h2>
          <p className="mt-8 max-w-3xl text-base leading-[1.9] text-stone-800 md:text-lg">
            {EXCERPT}
          </p>
          <p className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center text-base font-medium text-[#2d4a3e] underline-offset-4 hover:underline"
            >
              続きを読む（大信寺について）
            </Link>
          </p>
        </div>
        <div className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
          <Image
            src="/legacy/5.jpg"
            alt="大信寺のご本尊画像"
            width={107}
            height={144}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
