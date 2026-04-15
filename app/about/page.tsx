import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "大信寺について",
  description:
    "聖貫山 大信寺のご挨拶と沿革のご紹介。浄土真宗のお寺として、み教えを共に聴く場をご案内しています。",
};

export default function AboutPage() {
  return (
    <article className="bg-[#fdfcfa] py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="font-serif text-3xl font-semibold text-[#1c2e28]">
          大信寺について
        </h1>
        <section className="mt-12 space-y-8 text-base leading-[1.95] text-stone-800 md:text-lg">
          <h2 className="font-serif text-xl font-semibold text-[#1c2e28]">ご挨拶</h2>
          <p>
            ■当山、ホームページをご覧くださりありがとうございます。大信寺は、親鸞聖人を宗祖と仰ぐ真宗（浄土真宗）のお寺です。
            限りある命の中で、貴重な今という時間をこの文章を読んで下さっている事に御礼申し上げます。
          </p>
          <p>
            親鸞聖人のいただかれた浄土真宗のみ教えは、苦しみから目をそむけて逃げ回るのではなく、自己に与えられた苦悩と向き合う中で、阿弥陀仏の教えの力によって己の姿をはっきりとしらせていただき、迷い多き人生をお念佛と共に力強く歩ませていただける道が説かれてあります。
          </p>
          <p>
            たまたま、このサイトをご覧くださった方、また目的をもってこのサイトをご覧くださった方、共に確かにいえるのは、この文章を読んでいる今が、あなた様に確実に与えられている確かな時間＝今であります。
          </p>
          <p>
            いま、今という今を積み重ねていくのを人生とよぶのならば、決して後悔する事のない、後悔する必要のない人生を、「今」を共に阿弥陀仏の願いに耳を傾け、お念佛のみ教えを親鸞聖人のお心をたずねていく中で、お育てにあい歩んでまいりませんか。
          </p>
          <h2 className="pt-6 font-serif text-xl font-semibold text-[#1c2e28]">
            寺院の成り立ち（概要）
          </h2>
          <p>
            昭和40年代に自宅を開放して布教所として出発し、昭和52年に建立されたお寺として、地域の皆さまとともにみ教えを聴かせていただく場として歩んでまいりました。
            より多くの方々に親鸞聖人が教えてくださいました浄土真実のみ教えを共にお聴かせに預かりたいとの思いで、法座の日程や所在地などのご案内をホームページでもお届けしております。
          </p>
          <p className="text-sm text-stone-600">
            ※沿革・写真などは、順次掲載を整備してまいります。
          </p>
        </section>
      </div>
    </article>
  );
}
