import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "ソフトバンク光の口コミ・評判｜おうち割・速度を検証";
const pageDescription =
  "ソフトバンク光の口コミ・評判を徹底検証。おうち割光セットの実態、通信速度、月額料金、工事費特典まで、実際のユーザー評価をもとにメリット・デメリットを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/reviews/softbank-hikari/";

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
          name: "ソフトバンク光の月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "マンションタイプは月額4,180円、戸建てタイプは月額5,720円です（2年自動更新プランの場合）。",
          },
        },
        {
          "@type": "Question",
          name: "おうち割光セットの割引額はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ソフトバンクのデータプランメリハリ無制限+なら月額1,100円割引。ワイモバイルのシンプル2 M/Lなら月額1,650円割引です。家族最大10回線まで適用されます。",
          },
        },
        {
          "@type": "Question",
          name: "ソフトバンク光の通信速度は実際どれくらいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測平均は下り約310Mbps、上り約300Mbpsです。光BBユニットを利用したIPv6高速ハイブリッド接続で安定した速度が出ます。",
          },
        },
        {
          "@type": "Question",
          name: "ソフトバンク光の工事費はかかりますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "新規申し込みの場合、工事費（最大31,680円）は月額割引で実質無料になるキャンペーンを実施中です。フレッツ光からの転用や他社光コラボからの事業者変更は工事不要です。",
          },
        },
        {
          "@type": "Question",
          name: "ソフトバンク光で他社の違約金を負担してもらえますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、「あんしん乗り換えキャンペーン」で他社の違約金・撤去工事費を最大10万円まで還元してもらえます。他社光回線からの乗り換えで発生する費用をほぼ全額カバーできます。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "光回線レビュー", item: "https://tsushin-navi.pages.dev/reviews/" },
        { "@type": "ListItem", position: 3, name: "ソフトバンク光の口コミ・評判" },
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
        text: "マンション4,180円は平均的な料金だけど、ワイモバイルとのセット割で1,650円引きになるのが強い。スマホ+光回線で月6,500円くらい。",
        user: "30代女性・マンション",
      },
      {
        text: "オプションパック（月額550円）がセット割の条件なのが少しネック。ただ光BBユニットはIPv6に必要だから実質必須の機器です。",
        user: "40代男性・戸建て",
      },
      {
        text: "他社からの乗り換えで違約金を10万円まで負担してもらえたのが大きい。初期費用を気にせず乗り換えられました。",
        user: "20代男性・マンション",
      },
    ],
  },
  {
    category: "速度",
    rating: 4,
    comments: [
      {
        text: "光BBユニットのIPv6高速ハイブリッドを使ってから、夜でも安定して300Mbps以上出るようになった。光BBユニットは必須です。",
        user: "20代男性・戸建て",
      },
      {
        text: "光BBユニットなしの時は夜30Mbpsくらいまで落ちていましたが、光BBユニットを追加してからは改善。最初から使っておけばよかった。",
        user: "30代女性・マンション",
      },
      {
        text: "10ギガプランに変更したら下り800Mbps以上出るように。ゲーミングPCのダウンロードが爆速になりました。",
        user: "20代男性・戸建て",
      },
    ],
  },
  {
    category: "おうち割",
    rating: 5,
    comments: [
      {
        text: "家族3人ワイモバイルで全員シンプル2 Mプラン。おうち割で毎月4,950円引き。年間約6万円の節約はすごい。",
        user: "40代男性・戸建て",
      },
      {
        text: "ソフトバンクからワイモバイルに乗り換えて、おうち割(A)を適用。スマホ代が月2,365円になって大満足。",
        user: "30代女性・マンション",
      },
    ],
  },
  {
    category: "サポート・開通",
    rating: 3,
    comments: [
      {
        text: "開通前にSoftBank Airを無料で貸してもらえたので、工事待ちの間もネットが使えたのは良かった。",
        user: "20代女性・マンション",
      },
      {
        text: "ショップの待ち時間が長い。電話サポートもつながりにくいことがある。Webの手続きがもっと充実してほしい。",
        user: "50代男性・戸建て",
      },
      {
        text: "フレッツ光からの転用は工事不要で2週間ほどで切り替わった。転用はスムーズでおすすめ。",
        user: "30代男性・マンション",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "おうち割光セットでソフトバンク/ワイモバイルのスマホ代が大幅割引",
    "ワイモバイルとの組み合わせで最大1,650円/月の高額割引",
    "他社違約金を最大10万円まで還元（あんしん乗り換えキャンペーン）",
    "光BBユニットでIPv6高速ハイブリッド接続が利用可能",
    "フレッツ光からの転用・他社光コラボからの事業者変更は工事不要",
    "開通前にWi-Fi機器を無料レンタル（ネットが使えない期間なし）",
  ],
  cons: [
    "オプションパック（月額550円）がセット割の条件",
    "光BBユニットなしだと速度が遅くなりがち",
    "電話サポートがつながりにくいことがある",
    "月額料金自体は他社と比べて特に安くはない",
    "2年契約の解約金がマンション4,180円・戸建て5,720円",
  ],
};

const specs = [
  { label: "月額料金（マンション）", value: "4,180円（2年自動更新）" },
  { label: "月額料金（戸建て）", value: "5,720円（2年自動更新）" },
  { label: "最大通信速度", value: "1Gbps（10ギガプランあり）" },
  { label: "実測平均速度", value: "下り 310Mbps / 上り 300Mbps" },
  { label: "工事費", value: "実質無料（最大31,680円を月額割引で相殺）" },
  { label: "契約期間", value: "2年（自動更新）" },
  { label: "違約金", value: "マンション 4,180円 / 戸建て 5,720円" },
  { label: "セット割", value: "おうち割光セット（SB最大1,100円/月）/ おうち割光セット(A)（Y!最大1,650円/月）" },
  { label: "キャッシュバック", value: "最大37,000円（代理店経由）" },
  { label: "提供エリア", value: "全国（NTTフレッツ光エリア）" },
];

const faqs = [
  {
    q: "ソフトバンク光の月額料金はいくらですか？",
    a: "マンションタイプは月額4,180円、戸建てタイプは月額5,720円です（2年自動更新プランの場合）。おうち割光セットの適用にはオプションパック（月額550円）が必要です。",
  },
  {
    q: "おうち割光セットの割引額はいくらですか？",
    a: "ソフトバンクのデータプランメリハリ無制限+なら月額1,100円割引です。ワイモバイルのシンプル2 M/Lプランなら月額1,650円割引、シンプル2 Sなら月額1,100円割引です。家族最大10回線まで適用されます。",
  },
  {
    q: "ソフトバンク光の通信速度は実際どれくらいですか？",
    a: "実測平均は下り約310Mbps、上り約300Mbpsです。光BBユニットを利用したIPv6高速ハイブリッド接続を使うことで、夜間でも安定した速度が期待できます。光BBユニットなしだと速度が大幅に低下する場合があるので注意してください。",
  },
  {
    q: "ソフトバンク光の工事費はかかりますか？",
    a: "新規申し込みの場合、工事費（最大31,680円）は月額割引で実質無料になるキャンペーンを実施中です。フレッツ光からの「転用」や他社光コラボからの「事業者変更」なら工事自体が不要で手軽に乗り換えられます。",
  },
  {
    q: "ソフトバンク光で他社の違約金を負担してもらえますか？",
    a: "はい、「あんしん乗り換えキャンペーン」で他社の違約金・撤去工事費を最大10万円まで還元してもらえます。他社からの乗り換えで発生する違約金や工事費残債などをほぼ全額カバーできるため、安心して乗り換えが可能です。",
  },
];

const relatedPages = [
  { href: "/articles/softbank-set/", label: "おうち割光セット完全ガイド" },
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

export default function SoftbankHikariReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "光回線レビュー", href: "/reviews/" }, { label: "ソフトバンク光の口コミ・評判" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年4月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            ソフトバンク光の口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">おうち割・速度を検証</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            ソフトバンク光の実際のユーザー口コミをもとに、おうち割光セットの割引効果・通信速度・乗り換え特典のリアルな評判を徹底検証します。
          </p>
          <p className="mt-3 text-xs text-[var(--color-text-light)]">※掲載している口コミは、価格.com・みん評等の投稿を参考に要約・再構成したものです。</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ソフトバンク光の基本情報</h2>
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

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">ソフトバンク光の口コミ・評判</h2>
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

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ソフトバンク光のメリット・デメリット</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--color-primary-light)] rounded-lg p-6 border border-[var(--color-primary)]/20">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-4">メリット</h3>
              <ul className="space-y-3">
                {prosAndCons.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>{pro}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 rounded-lg p-6 border border-red-200">
              <h3 className="text-lg font-bold text-red-600 mb-4">デメリット</h3>
              <ul className="space-y-3">
                {prosAndCons.cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-red-500 font-bold mt-0.5 shrink-0">×</span>{con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ソフトバンク光はこんな人におすすめ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]"><strong>ソフトバンク・ワイモバイルユーザー：</strong>おうち割光セットで毎月最大1,650円の割引。特にワイモバイルとの組み合わせがコスパ最強です。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]"><strong>他社からの乗り換えを検討している方：</strong>違約金を最大10万円還元。乗り換え費用を気にせず切り替えられます。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]"><strong>フレッツ光から安く乗り換えたい方：</strong>転用なら工事不要で簡単に切り替え。月額料金も下がるケースが多いです。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]"><strong>開通まで待てない方：</strong>開通前にWi-Fi機器を無料で貸してもらえるので、インターネットが使えない期間がありません。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ソフトバンク光と他社光回線の比較</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">ソフトバンク光</th>
                  <th className="px-3 py-3 text-center font-semibold">ドコモ光</th>
                  <th className="px-3 py-3 text-center font-semibold">auひかり</th>
                  <th className="px-3 py-3 text-center font-semibold">NURO光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">マンション月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,400円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円〜</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">2,090円〜</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">実測速度</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">310Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">270Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">520Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">620Mbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">セット割対象</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">SB / Y!</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">ドコモ</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">au / UQ</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">SB / NUROモバイル</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">乗換違約金負担</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">最大10万円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">なし</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">最大3万円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">最大2万円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">提供エリア</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">全国</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">全国</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">一部</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">一部</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ 料金は税込表示です。実測速度はみんなのネット回線速度の平均値です。（2026年4月時点）</p>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ソフトバンク光のよくある質問</h2>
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

      {/* 申し込み手順 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ソフトバンク光の申し込みから開通までの流れ
          </h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">1</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">Web・代理店から申し込み</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">代理店経由ならキャッシュバック最大37,000円。公式サイトや家電量販店からも申し込み可能です。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">2</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">工事日の調整</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">新規の場合は工事が必要です。転用・事業者変更の場合は工事不要で、2週間程度で切り替わります。開通前にWi-Fi機器を無料レンタルしてもらえます。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">3</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">開通工事・利用開始</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">工事完了後、光BBユニットを接続すればすぐにインターネットが利用可能。IPv6高速ハイブリッドも自動で有効になります。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">4</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">おうち割光セットの申し込み</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">開通後、ソフトバンクショップまたはMy SoftBankからおうち割光セットを申し込みます。家族分も含めて手続きが必要です。自動適用ではないので忘れずに申し込みましょう。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：ソフトバンク光の総合評価</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              ソフトバンク光は、ソフトバンク・ワイモバイルユーザーにとって最も相性の良い光回線です。特にワイモバイルとの組み合わせは、おうち割光セット(A)で最大1,650円/月という業界最大の割引を受けられ、トータルコストが圧倒的に安くなります。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              他社からの乗り換え時に違約金を最大10万円まで還元してくれる「あんしん乗り換えキャンペーン」も大きな魅力。現在の光回線に不満がある方も、費用を気にせず乗り換えが可能です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              光BBユニットによるIPv6高速ハイブリッド接続で速度も安定しており、実測310Mbps平均と日常利用には十分な速度です。全国どこでも使えるフレッツ光回線なので、エリアの心配も不要です。
            </p>
          </div>
        </div>
      </section>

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

      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">光回線の詳細比較をチェック</h2>
          <p className="text-sm text-emerald-100 mb-6">ソフトバンク光を含む主要光回線の月額料金・速度・キャッシュバックを比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
