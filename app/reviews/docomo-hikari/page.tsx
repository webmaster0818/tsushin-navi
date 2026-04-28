import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "ドコモ光の口コミ・評判｜料金・速度・セット割を検証";
const pageDescription =
  "ドコモ光の口コミ・評判を徹底検証。月額料金・通信速度・ドコモ光セット割の実態、工事費無料特典やキャッシュバック情報まで、実際のユーザー評価をもとにメリット・デメリットを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/reviews/docomo-hikari/";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    type: "article",
    locale: "ja_JP",
    siteName: "通信費最適化ナビ",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: pageTitle,
      description: pageDescription,
      url: pageUrl,
      datePublished: "2026-04-28",
      dateModified: "2026-04-28",
      author: { "@type": "Organization", name: "通信費最適化ナビ編集部" },
      publisher: {
        "@type": "Organization",
        name: "通信費最適化ナビ",
        url: "https://tsushin-navi.pages.dev",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "ドコモ光の月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "マンションタイプは月額4,400円、戸建てタイプは月額5,720円です（1ギガ タイプA・2年定期契約の場合）。",
          },
        },
        {
          "@type": "Question",
          name: "ドコモ光セット割の割引額はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "eximoプランなら月額1,100円割引、irumo 3GB以上なら月額1,100円割引です。irumo 0.5GBプランは対象外です。家族全員に適用されます。",
          },
        },
        {
          "@type": "Question",
          name: "ドコモ光の通信速度は実際どれくらいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測値の平均は下り約270Mbps、上り約280Mbpsです。v6プラス対応プロバイダを選べば夜間でも安定した速度が期待できます。",
          },
        },
        {
          "@type": "Question",
          name: "ドコモ光の工事費は無料ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、ドコモ光は新規工事料が完全無料です。他社のように実質無料（分割割引）ではなく完全無料のため、途中解約しても工事費の残債が発生しません。",
          },
        },
        {
          "@type": "Question",
          name: "ドコモ光のおすすめプロバイダはどこですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GMOとくとくBBが最もおすすめです。最大65,000円のキャッシュバック、高性能Wi-Fiルーター無料レンタル、v6プラス標準対応と特典が充実しています。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "光回線レビュー", item: "https://tsushin-navi.pages.dev/reviews/" },
        { "@type": "ListItem", position: 3, name: "ドコモ光の口コミ・評判" },
      ],
    },
  ],
};

const reviews = [
  {
    category: "料金",
    rating: 4,
    comments: [
      {
        text: "マンションタイプで月額4,400円。セット割で家族4人分4,400円引かれるので、光回線の料金が実質タダみたいなもの。",
        user: "40代男性・マンション",
      },
      {
        text: "戸建ては5,720円で正直安くはないが、工事費が完全無料なのが大きい。他社だと途中解約で残債が発生するけど、ドコモ光はそれがないから安心。",
        user: "30代女性・戸建て",
      },
      {
        text: "タイプAのプロバイダ（GMOとくとくBB）を選べば月額4,400円。タイプBだと4,620円になるので注意。",
        user: "20代男性・マンション",
      },
    ],
  },
  {
    category: "速度",
    rating: 4,
    comments: [
      {
        text: "GMOとくとくBBのv6プラスで使っていますが、夜でも下り300Mbps以上出ます。動画もゲームも全く問題なし。",
        user: "20代男性・マンション",
      },
      {
        text: "以前はフレッツ光で夜間に遅くなっていましたが、ドコモ光に転用してプロバイダをGMOに変えたら劇的に改善。v6プラスの効果は大きい。",
        user: "30代男性・戸建て",
      },
      {
        text: "マンションのVDSL方式なので最大100Mbps。実測で60Mbps程度ですが、普段使いには十分。建物の設備次第ですね。",
        user: "40代女性・マンション",
      },
    ],
  },
  {
    category: "セット割",
    rating: 5,
    comments: [
      {
        text: "家族5人全員ドコモなので、セット割だけで毎月5,500円引き。年間66,000円の節約は本当に大きい。",
        user: "50代男性・戸建て",
      },
      {
        text: "離れて暮らす両親もファミリー割引グループに入れているので、両親のスマホ代からもセット割が適用されています。",
        user: "30代女性・マンション",
      },
    ],
  },
  {
    category: "サポート・手続き",
    rating: 3,
    comments: [
      {
        text: "ドコモショップで対面で手続きできるのは安心感がある。ただし混雑していて待ち時間が長いことも。事前予約は必須。",
        user: "60代女性・戸建て",
      },
      {
        text: "Webから申し込んでキャッシュバックをもらいました。電話対応のオペレーターは丁寧でした。",
        user: "20代女性・マンション",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "工事費が「完全無料」（実質無料ではなく完全無料）",
    "ドコモスマホとのセット割で家族全員最大1,100円/月割引",
    "フレッツ光の回線を利用するため全国どこでも利用可能",
    "v6プラス対応プロバイダで夜間も高速通信",
    "dポイント最大17,000pt還元の特典あり",
    "プロバイダが選べる（タイプA: 23社、タイプB: 6社）",
  ],
  cons: [
    "戸建て月額5,720円は最安ではない",
    "フレッツ光回線のため、独自回線（auひかり・NURO光）ほどの速度は出にくい",
    "2年定期契約の場合、更新月以外の解約で違約金（マンション4,180円・戸建て5,500円）",
    "ahamoはセット割の対象外",
    "プロバイダ選びを間違えると速度が遅くなる場合がある",
  ],
};

const specs = [
  { label: "月額料金（マンション）", value: "4,400円（タイプA・2年契約）" },
  { label: "月額料金（戸建て）", value: "5,720円（タイプA・2年契約）" },
  { label: "最大通信速度", value: "1Gbps（10ギガプランは10Gbps）" },
  { label: "実測平均速度", value: "下り 270Mbps / 上り 280Mbps" },
  { label: "工事費", value: "完全無料" },
  { label: "契約期間", value: "2年（自動更新）" },
  { label: "違約金", value: "マンション 4,180円 / 戸建て 5,500円" },
  { label: "セット割", value: "ドコモ光セット割（最大1,100円/月×家族全員）" },
  { label: "キャッシュバック", value: "最大65,000円（GMOとくとくBB経由）" },
  { label: "提供エリア", value: "全国（NTTフレッツ光エリア）" },
];

const faqs = [
  {
    q: "ドコモ光の月額料金はいくらですか？",
    a: "マンションタイプは月額4,400円、戸建てタイプは月額5,720円です（1ギガ タイプA・2年定期契約の場合）。タイプBのプロバイダを選ぶと各220円高くなります。定期契約なしの場合はさらに1,650円高くなりますが、定期契約ありがおすすめです。",
  },
  {
    q: "ドコモ光セット割の割引額はいくらですか？",
    a: "eximoプランなら月額1,100円割引、irumo 3GB以上なら月額1,100円割引です。irumo 0.5GBプランは対象外です。割引はファミリー割引グループ内の家族全員（最大20回線）に適用されるため、家族4人なら毎月4,400円、年間52,800円の節約になります。",
  },
  {
    q: "ドコモ光の通信速度は実際どれくらいですか？",
    a: "実測値の平均は下り約270Mbps、上り約280Mbpsです。GMOとくとくBBなどのv6プラス対応プロバイダを選べば、夜間の混雑時でも安定した速度が期待できます。マンションのVDSL方式の場合は最大100Mbpsとなります。",
  },
  {
    q: "ドコモ光の工事費は無料ですか？",
    a: "はい、ドコモ光は新規工事料が完全無料です。他社の「実質無料」とは異なり、工事費自体が0円のため途中解約しても工事費の残債は発生しません。引越しの可能性がある方にとって大きなメリットです。",
  },
  {
    q: "ドコモ光のおすすめプロバイダはどこですか？",
    a: "GMOとくとくBBが最もおすすめです。最大65,000円のキャッシュバック、v6プラスによる高速通信、高性能Wi-Fiルーター無料レンタルと特典が最も充実しています。タイプAのプロバイダなので月額料金も最安です。",
  },
];

const relatedPages = [
  { href: "/articles/docomo-set/", label: "ドコモ光セット割完全ガイド" },
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/reviews/au-hikari/", label: "auひかりの口コミ・評判" },
  { href: "/reviews/softbank-hikari/", label: "ソフトバンク光の口コミ・評判" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-500 text-lg" aria-label={`${rating}点（5点満点）`}>
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </span>
  );
}

export default function DocomoHikariReviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "光回線レビュー", href: "/reviews/" },
              { label: "ドコモ光の口コミ・評判" },
            ]}
          />
        </div>
      </div>

      {/* ヒーロー */}
      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
            2026年4月最新
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            ドコモ光の口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">料金・速度・セット割を検証</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            ドコモ光の実際のユーザー口コミをもとに、月額料金・通信速度・セット割のリアルな評判を徹底検証。メリット・デメリットを正直にまとめました。
          </p>
          <p className="mt-3 text-xs text-[var(--color-text-light)]">
            ※掲載している口コミは、価格.com・みん評等の投稿を参考に要約・再構成したものです。
          </p>
        </div>
      </section>

      {/* 基本スペック */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ドコモ光の基本情報
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <tbody>
                {specs.map((spec, i) => (
                  <tr
                    key={i}
                    className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}
                  >
                    <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)] w-1/3">
                      {spec.label}
                    </th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 口コミ・評判 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            ドコモ光の口コミ・評判
          </h2>
          <div className="space-y-8">
            {reviews.map((section, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden"
              >
                <div className="bg-[var(--color-primary)] px-6 py-3 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">
                    {section.category}の評判
                  </h3>
                  <StarRating rating={section.rating} />
                </div>
                <div className="p-6 space-y-4">
                  {section.comments.map((c, ci) => (
                    <div
                      key={ci}
                      className="border-b border-[var(--color-border)] last:border-b-0 pb-4 last:pb-0"
                    >
                      <p className="text-sm text-[var(--color-text)] leading-relaxed">
                        {c.text}
                      </p>
                      <p className="text-xs text-[var(--color-text-light)] mt-2">
                        -- {c.user}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* メリット・デメリット */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ドコモ光のメリット・デメリット
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--color-primary-light)] rounded-lg p-6 border border-[var(--color-primary)]/20">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-4">
                メリット
              </h3>
              <ul className="space-y-3">
                {prosAndCons.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">
                      ○
                    </span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 rounded-lg p-6 border border-red-200">
              <h3 className="text-lg font-bold text-red-600 mb-4">デメリット</h3>
              <ul className="space-y-3">
                {prosAndCons.cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-red-500 font-bold mt-0.5 shrink-0">
                      ×
                    </span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* こんな人におすすめ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ドコモ光はこんな人におすすめ
          </h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>ドコモスマホユーザー：</strong>
                  セット割で家族全員のスマホ代が毎月最大1,100円割引。家族が多いほどお得になります。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>引越しの可能性がある方：</strong>
                  工事費が完全無料のため、途中解約でも工事費の残債が一切発生しません。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>dポイントを貯めている方：</strong>
                  dポイント特典やdカードGOLDとの組み合わせで、さらにポイントが貯まります。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>全国どこでも使いたい方：</strong>
                  NTTフレッツ光回線を利用するため、日本全国のほぼすべてのエリアで利用できます。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 他社比較 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ドコモ光と他社光回線の比較
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">ドコモ光</th>
                  <th className="px-3 py-3 text-center font-semibold">auひかり</th>
                  <th className="px-3 py-3 text-center font-semibold">ソフトバンク光</th>
                  <th className="px-3 py-3 text-center font-semibold">GMOとくとくBB光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">マンション月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,400円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円〜</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">3,773円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">戸建て月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,720円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,610円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,720円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">4,818円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">実測速度</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">270Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">520Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">310Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">260Mbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">工事費</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">完全無料</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">実質無料</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">実質無料</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">実質無料</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">セット割</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">ドコモ</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">au / UQ</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">SB / Y!</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">なし</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込表示です。実測速度はみんなのネット回線速度の平均値です。（2026年4月時点）
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ドコモ光のよくある質問
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden group"
              >
                <summary className="px-6 py-4 cursor-pointer font-semibold text-sm text-[var(--color-text)] hover:bg-[var(--color-section-bg)] transition-colors list-none flex items-center justify-between">
                  <span>Q. {faq.q}</span>
                  <span className="text-[var(--color-primary)] text-lg ml-4 shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-6 pb-4">
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                    A. {faq.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 関連記事 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            関連記事
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPages.map((page, i) => (
              <Link
                key={i}
                href={page.href}
                className="block bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4 hover:bg-[#f8fafb] transition-colors"
              >
                <span className="text-sm font-semibold text-[var(--color-primary)]">
                  {page.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            光回線の詳細比較をチェック
          </h2>
          <p className="text-sm text-emerald-100 mb-6">
            ドコモ光を含む主要光回線の月額料金・速度・キャッシュバックを比較できます。
          </p>
          <Link
            href="/ranking/"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors"
          >
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
