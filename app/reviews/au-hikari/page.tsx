import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "auひかりの口コミ・評判｜料金・速度・キャッシュバック";
const pageDescription =
  "auひかりの口コミ・評判を徹底検証。独自回線による高速通信の実力、月額料金、auスマートバリューの実態、高額キャッシュバック情報まで、実際のユーザー評価をもとにメリット・デメリットを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/reviews/au-hikari/";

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
          name: "auひかりの月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "マンションタイプは月額4,180円〜、戸建てタイプは月額5,610円（ずっとギガ得プラン・1年目）です。戸建ては長期利用で段階的に安くなります。",
          },
        },
        {
          "@type": "Question",
          name: "auひかりの通信速度は実際どれくらいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測平均は下り約520Mbps、上り約540Mbpsで、光コラボ回線より大幅に高速です。独自回線のため夜間の混雑も少なく安定しています。",
          },
        },
        {
          "@type": "Question",
          name: "auひかりのキャッシュバックはいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "代理店経由の申し込みで最大72,000円のキャッシュバックが受けられます。プロバイダのキャンペーンと合わせると総額が大きくなります。",
          },
        },
        {
          "@type": "Question",
          name: "auひかりの提供エリアはどこですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "全国の一部エリアで提供されています。関西エリア（大阪・京都・兵庫など）や東海エリア（愛知・静岡・岐阜など）の戸建てタイプは提供外です。マンションタイプは設備導入済みの建物で利用可能です。",
          },
        },
        {
          "@type": "Question",
          name: "auスマートバリューの割引額はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "auスマホの使い放題MAXプランなら月額1,100円割引、スマホミニプランなら月額550円割引です。家族最大10回線まで適用可能で、ひかり電話（月額550円）への加入が条件です。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "光回線レビュー", item: "https://tsushin-navi.pages.dev/reviews/" },
        { "@type": "ListItem", position: 3, name: "auひかりの口コミ・評判" },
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
        text: "マンションタイプで月額4,180円。au使い放題MAXとのセット割で1,100円引きなので、実質的にはかなり安く使えています。",
        user: "30代男性・マンション",
      },
      {
        text: "戸建て5,610円は標準的な価格。ただしキャッシュバックが高額なので、2〜3年で見ると実質月額は相当安くなる。",
        user: "40代男性・戸建て",
      },
      {
        text: "ひかり電話（月額550円）がセット割の条件なのが唯一の難点。電話を使わない人にとっては余計な出費。",
        user: "20代女性・マンション",
      },
    ],
  },
  {
    category: "速度",
    rating: 5,
    comments: [
      {
        text: "独自回線なので混雑しにくい。夜のゴールデンタイムでも下り500Mbps以上出ます。フレッツ光とは段違いの速さ。",
        user: "20代男性・戸建て",
      },
      {
        text: "マンションでも下り400Mbps出ています。以前のフレッツ光マンションでは夜20Mbpsまで落ちていたので、乗り換えて本当に正解。",
        user: "30代男性・マンション",
      },
      {
        text: "オンラインゲームのPing値が低く、FPSゲームでも全くラグを感じません。ゲーマーにはauひかり一択だと思います。",
        user: "20代男性・マンション",
      },
    ],
  },
  {
    category: "キャッシュバック",
    rating: 4,
    comments: [
      {
        text: "代理店経由で72,000円のキャッシュバックを受け取りました。受け取りまでの手続きは少し面倒でしたが、金額が大きいので満足。",
        user: "30代女性・戸建て",
      },
      {
        text: "プロバイダのキャンペーンも合わせると総額10万円以上の特典。実質月額で考えると圧倒的に安い。",
        user: "40代男性・マンション",
      },
    ],
  },
  {
    category: "サポート・工事",
    rating: 3,
    comments: [
      {
        text: "申し込みから開通まで1ヶ月半かかりました。戸建ては屋外工事と宅内工事で2回立ち会いが必要だったのが面倒。",
        user: "30代男性・戸建て",
      },
      {
        text: "マンションは設備がすでに入っていたので2週間で開通。設備のあるマンションなら早いです。",
        user: "20代女性・マンション",
      },
      {
        text: "解約時の撤去工事費（31,680円）が高いのが気になる。ただ、2022年7月以降の契約なら撤去は任意になったので改善されている。",
        user: "40代男性・戸建て",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "独自回線で実測速度が平均520Mbpsと業界トップクラス",
    "夜間でも速度低下が少なく安定した通信品質",
    "auスマートバリューでau/UQモバイルのスマホ代が最大1,100円/月割引",
    "最大72,000円の高額キャッシュバック",
    "工事費が実質無料（月額割引で相殺）",
    "5ギガ・10ギガの超高速プランも提供",
  ],
  cons: [
    "提供エリアが限られる（関西・東海の戸建ては対象外）",
    "マンションは設備導入済み物件のみ対応",
    "ひかり電話（月額550円）がセット割の条件",
    "開通工事に時間がかかる場合がある（戸建ては2回工事）",
    "解約時に撤去工事が必要な場合がある",
  ],
};

const specs = [
  { label: "月額料金（マンション）", value: "4,180円〜（タイプV 16契約以上の場合）" },
  { label: "月額料金（戸建て）", value: "5,610円（ずっとギガ得プラン・1年目）" },
  { label: "最大通信速度", value: "1Gbps（5ギガ・10ギガプランあり）" },
  { label: "実測平均速度", value: "下り 520Mbps / 上り 540Mbps" },
  { label: "工事費", value: "実質無料（マンション33,000円・戸建て41,250円を月額割引）" },
  { label: "契約期間", value: "2年（マンション「お得プランA」）/ 3年（戸建て「ずっとギガ得」）" },
  { label: "違約金", value: "マンション 2,290円 / 戸建て 4,730円" },
  { label: "セット割", value: "auスマートバリュー / 自宅セット割（最大1,100円/月×最大10回線）" },
  { label: "キャッシュバック", value: "最大72,000円（代理店経由）" },
  { label: "提供エリア", value: "全国（関西・東海の戸建て、一部マンション除く）" },
];

const faqs = [
  {
    q: "auひかりの月額料金はいくらですか？",
    a: "マンションタイプは月額4,180円〜（プランにより異なる）、戸建てタイプは月額5,610円（ずっとギガ得プラン・1年目）です。戸建ては2年目5,500円、3年目以降5,390円と段階的に安くなります。",
  },
  {
    q: "auひかりの通信速度は実際どれくらいですか？",
    a: "実測平均は下り約520Mbps、上り約540Mbpsです。独自回線のためNTTフレッツ光回線を使う光コラボよりも混雑しにくく、特に夜間の速度が安定しています。オンラインゲームや大容量ファイルのやり取りにも最適です。",
  },
  {
    q: "auひかりのキャッシュバックはいくらですか？",
    a: "代理店経由で最大72,000円のキャッシュバックを受け取れます。申し込み窓口によって金額や条件が異なるため、信頼できる代理店を選ぶことが重要です。不要なオプション加入が条件の場合もあるので注意しましょう。",
  },
  {
    q: "auひかりの提供エリアはどこですか？",
    a: "全国の一部エリアで提供されていますが、関西エリア（大阪・京都・兵庫・滋賀・奈良・和歌山）と東海エリア（愛知・静岡・岐阜・三重）では戸建てタイプが提供されていません。マンションタイプは設備が導入されている建物で利用可能です。公式サイトで提供エリアの確認ができます。",
  },
  {
    q: "auスマートバリューの割引額はいくらですか？",
    a: "auスマホの使い放題MAXプランなら月額1,100円割引、スマホミニプランなら月額550円割引です。家族最大10回線まで適用可能です。適用にはひかり電話（月額550円）の加入が条件ですが、セット割の方が金額が大きいので実質プラスになります。",
  },
];

const relatedPages = [
  { href: "/articles/au-set/", label: "auスマートバリュー完全ガイド" },
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/reviews/docomo-hikari/", label: "ドコモ光の口コミ・評判" },
  { href: "/reviews/nuro-hikari/", label: "NURO光の口コミ・評判" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-500 text-lg" aria-label={`${rating}点（5点満点）`}>
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}

export default function AuHikariReviewPage() {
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
              { label: "auひかりの口コミ・評判" },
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
            auひかりの口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">料金・速度・キャッシュバック</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            auひかりの実際のユーザー口コミをもとに、独自回線の速度実力・月額料金・キャッシュバック・auスマートバリューの評判を徹底検証します。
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
            auひかりの基本情報
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <tbody>
                {specs.map((spec, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)] w-1/3">{spec.label}</th>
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
            auひかりの口コミ・評判
          </h2>
          <div className="space-y-8">
            {reviews.map((section, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="bg-[var(--color-primary)] px-6 py-3 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{section.category}の評判</h3>
                  <StarRating rating={section.rating} />
                </div>
                <div className="p-6 space-y-4">
                  {section.comments.map((c, ci) => (
                    <div key={ci} className="border-b border-[var(--color-border)] last:border-b-0 pb-4 last:pb-0">
                      <p className="text-sm text-[var(--color-text)] leading-relaxed">{c.text}</p>
                      <p className="text-xs text-[var(--color-text-light)] mt-2">-- {c.user}</p>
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
            auひかりのメリット・デメリット
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--color-primary-light)] rounded-lg p-6 border border-[var(--color-primary)]/20">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-4">メリット</h3>
              <ul className="space-y-3">
                {prosAndCons.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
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
                    <span className="text-red-500 font-bold mt-0.5 shrink-0">×</span>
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
            auひかりはこんな人におすすめ
          </h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>通信速度を最重視する方：</strong>独自回線で実測520Mbps。夜間でも安定した速度で、オンラインゲームや動画配信にも最適です。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>au・UQモバイルユーザー：</strong>auスマートバリュー / 自宅セット割で家族全員のスマホ代が毎月最大1,100円割引になります。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>高額キャッシュバックを受け取りたい方：</strong>最大72,000円のキャッシュバックで実質月額が大幅に下がります。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>長期利用を予定している方：</strong>戸建ては3年目以降月額5,390円まで下がり、長く使うほどお得になる料金体系です。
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
            auひかりと他社光回線の比較
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">auひかり</th>
                  <th className="px-3 py-3 text-center font-semibold">NURO光</th>
                  <th className="px-3 py-3 text-center font-semibold">ドコモ光</th>
                  <th className="px-3 py-3 text-center font-semibold">ソフトバンク光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">マンション月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円〜</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">2,090円〜</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,400円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">実測速度</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">520Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">620Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">270Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">310Mbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">回線種別</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">独自回線</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">独自回線</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">光コラボ</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">光コラボ</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">キャッシュバック</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">最大72,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">最大45,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">最大65,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">最大37,000円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">セット割</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">au / UQ</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">SB / NUROモバイル</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">ドコモ</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">SB / Y!</td>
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
            auひかりのよくある質問
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden group">
                <summary className="px-6 py-4 cursor-pointer font-semibold text-sm text-[var(--color-text)] hover:bg-[var(--color-section-bg)] transition-colors list-none flex items-center justify-between">
                  <span>Q. {faq.q}</span>
                  <span className="text-[var(--color-primary)] text-lg ml-4 shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-6 pb-4">
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed">A. {faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 関連記事 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPages.map((page, i) => (
              <Link key={i} href={page.href} className="block bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4 hover:bg-[#f8fafb] transition-colors">
                <span className="text-sm font-semibold text-[var(--color-primary)]">{page.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">光回線の詳細比較をチェック</h2>
          <p className="text-sm text-emerald-100 mb-6">auひかりを含む主要光回線の月額料金・速度・キャッシュバックを比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
