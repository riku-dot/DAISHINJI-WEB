/** サイト共通の文言・連絡先（差し替えはこのファイルと data/*.json を中心に） */

export const SITE_NAME = "真宗 聖貫山 大信寺";
export const SITE_NAME_SHORT = "大信寺";

export const SITE_DESCRIPTION =
  "広島県広島市安芸区中野東にある浄土真宗の寺院、聖貫山 大信寺の公式サイトです。";

export const TEMPLE_CATCH =
  "親鸞聖人がいただかれた浄土真宗のみ教えを、共に聴かせていただきませんか。";

export const HERO_INTRO =
  "大信寺は、親鸞聖人を宗祖と仰ぐ真宗（浄土真宗）のお寺です。限りある命の中で、今という時間に御礼申し上げます。阿弥陀仏の願いに耳を傾け、お念仏のみ教えを共に歩んでまいりませんか。";

/** トップのメインビジュアル（public 配下の画像） */
export const HERO_IMAGE_URL = "/daishinjiHero.jpg";

export const TEL = "082-893-0405";
export const TEL_HREF = "tel:+81828930405";
export const FAX = "082-893-0416";
export const ADDRESS_LINES = [
  "〒739-0323",
  "広島県広島市安芸区中野東 1-6-9-2",
] as const;

/** note 一覧（RSS URL は環境変数 NOTE_RSS_URL を推奨。未設定時はプレースホルダ） */
export const NOTE_LIST_URL = "https://note.com/";

export const SHIN_GR = "http://www.shin.gr.jp/";

export const NAV_ITEMS = [
  { href: "/", label: "ホーム" },
  { href: "/about", label: "大信寺について" },
  { href: "/hoza", label: "法座案内" },
  { href: "/grave", label: "永代納骨墓" },
  { href: "/sect", label: "真宗木辺派について" },
  { href: "/access", label: "交通アクセス" },
  { href: "/contact", label: "お問い合わせ" },
] as const;
