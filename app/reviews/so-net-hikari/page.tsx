import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "So-net光の口コミ・評判｜NUROとの違いを検証";
const pageDescription =
  "So-net光の口コミ・評判を徹底検証。NURO光との違い、月額料金、セット割、通信速度など、実際のユーザー評価をもとにメリット・デメリットを解説します。So-net光とNURO光どちらを選ぶべきかも比較。";
const pageUrl = "https://tsushin-navi.pages.dev/reviews/so-net-hikari/";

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
      datePublished: "2026-05-01",
      dateModified: "2026-05-01",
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
          name: "So-net光とNURO光の違いは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "So-net光はNTTフレッツ光回線を利用した光コラボで全国対応。NURO光はSo-netが運営する独自回線（最大2Gbps）でエリアが限定的です。運営会社は同じソニーネットワークコミュニケーションズですが、回線の種類と速度が異なります。",
          },
        },
        {
          "@type": "Question",
          name: "So-net光の月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "So-net光プラスの場合、戸建て月額6,138円、マンション月額4,928円です。2年間の月額割引が適用されると実質的に安くなります。",
          },
        },
        {
          "@type": "Question",
          name: "So-net光でauスマートバリューは使えますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、So-net光プラスはauスマートバリューに対応しています。So-net光電話（月額550円）への加入が条件で、auスマホ1回線あたり毎月最大1,100円割引されます。UQモバイルの自宅セット割にも対応しています。",
          },
        },
        {
          "@type": "Question",
          name: "So-net光の通信速度はどれくらいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "So-net光プラスの実測平均速度は下り約240Mbps、上り約260Mbpsです。v6プラス（IPv6 IPoE）に標準対応しているため、夜間でも比較的安定した速度が出ます。",
          },
        },
        {
          "@type": "Question",
          name: "So-net光とビッグローブ光のどちらがおすすめですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "月額料金の安さならビッグローブ光（戸建て5,478円 vs So-net光6,138円）。So-net光はセキュリティソフト無料やWi-Fiルーター無料貸し出しなどの付帯サービスが充実しています。どちらもauスマートバリュー対応です。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "光回線レビュー", item: "https://tsushin-navi.pages.dev/reviews/" },
        { "@type": "ListItem", position: 3, name: "So-net光の口コミ・評判" },
      ],
    },
  ],
};

const reviews = [
  {
    category: "料金",
    rating: 3,
    comments: [
      {
        text: "戸建て月額6,138円は正直高い。ただし2年間の月額割引で実質4,000円台になるキャンペーンがあるので、そこを考慮するとまあまあ。",
        user: "40代男性・戸建て",
      },
      {
        text: "マンション4,928円。ビッグローブ光と比べると高めだけど、セキュリティソフトとWi-Fiルーターが無料なので、追加費用を考えると差は小さい。",
        user: "30代女性・マンション",
      },
      {
        text: "auスマートバリューが使える点は大きい。家族3人でauなので月3,300円割引。光回線の実質月額は2,838円相当になる。",
        user: "50代男性・戸建て",
      },
    ],
  },
  {
    category: "速度",
    rating: 3,
    comments: [
      {
        text: "v6プラスのおかげで夜でも200Mbps前後。以前のPPPoE接続時代は夜に20Mbps以下だったので雲泥の差。",
        user: "30代男性・マンション",
      },
      {
        text: "NURO光エリア外でSo-net光にしたけど、速度はまあまあ。300Mbps出ることもあるし、100Mbpsくらいの時もある。安定感はそこそこ。",
        user: "20代男性・戸建て",
      },
      {
        text: "テレワークや動画視聴には問題なし。ゲームのラグも許容範囲内。ただNURO光を使っていた友人の話を聞くと羨ましくなる速度差。",
        user: "30代男性・マンション",
      },
    ],
  },
  {
    category: "付帯サービス",
    rating: 4,
    comments: [
      {
        text: "S-SAFE（セキュリティソフト）が無料で使えるのが嬉しい。市販のセキュリティソフトだと年3,000円以上するので節約になる。",
        user: "40代女性・戸建て",
      },
      {
        text: "Wi-Fiルーターの無料レンタルがある。IPv6対応ルーターを自分で買わなくていいのは初心者にはありがたい。",
        user: "20代女性・マンション",
      },
      {
        text: "サポートが24時間対応なのが安心。深夜にネットが繋がらなくなった時に電話で対応してもらえた。",
        user: "30代男性・戸建て",
      },
    ],
  },
  {
    category: "NURO光との比較",
    rating: 3,
    comments: [
      {
        text: "NURO光がエリア外だったのでSo-net光に。同じソニーグループなので安心感はあるけど、速度はNURO光の半分以下。エリアが来たら乗り換えたい。",
        user: "30代男性・戸建て",
      },
      {
        text: "So-net光は工事1回で2〜3週間で開通したけど、NURO光は2〜3ヶ月かかるらしい。すぐ使いたい人にはSo-net光の方がいい。",
        user: "20代女性・マンション",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "auスマートバリュー・UQモバイル自宅セット割に対応",
    "セキュリティソフト（S-SAFE）が無料",
    "IPv6対応Wi-Fiルーターが無料レンタル",
    "v6プラス（IPv6 IPoE）標準対応で速度安定",
    "フレッツ光コラボで全国対応",
    "24時間サポート対応",
  ],
  cons: [
    "月額料金が光コラボの中ではやや高め（戸建て6,138円）",
    "NURO光と比べると速度は劣る（実測240Mbps vs 620Mbps）",
    "キャッシュバック受け取りが複雑（メール案内から手続き）",
    "契約期間なしプランは月額がさらに高い",
    "NURO光と混同されやすく情報が分かりにくい",
  ],
};

const specs = [
  { label: "月額料金（戸建て）", value: "6,138円（So-net光プラス）" },
  { label: "月額料金（マンション）", value: "4,928円（So-net光プラス）" },
  { label: "最大通信速度", value: "1Gbps" },
  { label: "実測平均速度", value: "下り 240Mbps / 上り 260Mbps" },
  { label: "工事費", value: "実質無料（26,400円を月額割引で相殺）" },
  { label: "契約期間", value: "2年（自動更新）" },
  { label: "違約金", value: "戸建て 4,580円 / マンション 3,480円" },
  { label: "セット割", value: "auスマートバリュー（最大1,100円/月）/ UQモバイル自宅セット割" },
  { label: "キャッシュバック", value: "最大50,000円（公式サイト）" },
  { label: "付帯サービス", value: "S-SAFE無料・Wi-Fiルーター無料レンタル" },
  { label: "提供エリア", value: "全国（フレッツ光提供エリア）" },
];

const faqs = [
  {
    q: "So-net光とNURO光の違いは何ですか？",
    a: "どちらもソニーネットワークコミュニケーションズが運営していますが、回線が違います。So-net光はNTTフレッツ光回線（最大1Gbps・全国対応）、NURO光はGPON独自回線（最大2Gbps・一部地域限定）です。NURO光の方が速いですがエリアが限られるため、NURO光エリア外ではSo-net光が選択肢になります。",
  },
  {
    q: "So-net光の月額料金はいくらですか？",
    a: "So-net光プラスの月額は戸建て6,138円、マンション4,928円です。光コラボの中では高めですが、2年間の月額割引キャンペーンで実質4,000円台になることがあります。セキュリティソフトやWi-Fiルーターの無料付帯を含めると、実質的な差は縮まります。",
  },
  {
    q: "So-net光でauスマートバリューは使えますか？",
    a: "はい、So-net光プラスでauスマートバリューが使えます。So-net光電話（月額550円）への加入が条件です。auスマホ1回線あたり毎月最大1,100円割引で、家族10回線まで適用可能。UQモバイルの自宅セット割にも対応しています。",
  },
  {
    q: "So-net光の通信速度はどれくらいですか？",
    a: "実測平均は下り約240Mbps、上り約260Mbpsです。v6プラス（IPv6 IPoE + IPv4 over IPv6）に標準対応しており、特に設定不要でIPv6接続が利用できます。夜間のピーク時でも比較的安定した速度が維持されます。",
  },
  {
    q: "So-net光とビッグローブ光のどちらがおすすめですか？",
    a: "月額料金を重視するならビッグローブ光（戸建て5,478円）。付帯サービスの充実度ならSo-net光（セキュリティ無料・ルーター無料）。どちらもauスマートバリュー対応で全国エリアなので、キャッシュバックやキャンペーン内容で比較して決めるのがおすすめです。",
  },
];

const relatedPages = [
  { href: "/reviews/nuro-hikari/", label: "NURO光の口コミ・評判" },
  { href: "/reviews/biglobe-hikari/", label: "ビッグローブ光の口コミ・評判" },
  { href: "/reviews/au-hikari/", label: "auひかりの口コミ・評判" },
  { href: "/articles/au-set/", label: "au×光回線セット割完全ガイド" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-500 text-lg" aria-label={`${rating}点（5点満点）`}>
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}

export default function SonetHikariReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "光回線レビュー", href: "/reviews/" }, { label: "So-net光の口コミ・評判" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            So-net光の口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">NUROとの違いを検証</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            So-net光プラスのリアルな口コミをもとに、NURO光との違い、au・UQモバイルのセット割効果、実際の通信速度を徹底検証します。
          </p>
          <p className="mt-3 text-xs text-[var(--color-text-light)]">※掲載している口コミは、価格.com・みん評等の投稿を参考に要約・再構成したものです。</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">So-net光の基本情報</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">So-net光の口コミ・評判</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">So-net光のメリット・デメリット</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">So-net光 vs NURO光 徹底比較</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">項目</th>
                  <th className="px-4 py-3 text-center font-semibold">So-net光プラス</th>
                  <th className="px-4 py-3 text-center font-semibold">NURO光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">運営会社</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]" colSpan={2}>ソニーネットワークコミュニケーションズ</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">回線種別</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">NTTフレッツ光（光コラボ）</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">GPON独自回線</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">最大速度</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">1Gbps</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">2Gbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">実測速度</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">240Mbps</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">620Mbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">戸建て月額</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">6,138円</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">5,200円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">提供エリア</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">全国</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">一部地域</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">セット割</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">au・UQモバイル</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">ソフトバンク</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">開通期間</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">2〜3週間</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">1〜3ヶ月</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-white rounded-lg border border-[var(--color-border)] p-4">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              <strong>結論：</strong>NURO光エリア内で速度を重視するならNURO光、NURO光エリア外でau・UQモバイルのセット割を使いたいならSo-net光がおすすめです。So-net光は全国対応で開通も早いため、すぐに光回線を使い始めたい方にも適しています。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">So-net光はこんな人におすすめ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]"><strong>NURO光エリア外のau・UQモバイルユーザー：</strong>同じソニーグループの光回線で、auスマートバリューに対応。NURO光が使えない地域の代替としてベスト。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]"><strong>セキュリティソフトにお金をかけたくない方：</strong>S-SAFEが無料で付帯。年間3,000円以上のセキュリティソフト代を節約できます。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]"><strong>すぐに光回線を開通させたい方：</strong>フレッツ光コラボなので工事1回・2〜3週間で開通。NURO光の1〜3ヶ月待ちと比べて圧倒的に早い。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]"><strong>サポート体制を重視する方：</strong>24時間サポート対応。初心者でも安心して利用できます。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">So-net光のよくある質問</h2>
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

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：So-net光の総合評価</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              So-net光プラスは、NURO光と同じソニーグループが運営する全国対応の光コラボです。月額料金はやや高めですが、auスマートバリュー・UQモバイル自宅セット割に対応し、セキュリティソフトやWi-Fiルーターの無料付帯など付帯サービスが充実しています。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              NURO光エリア外でau系セット割を使いたい方、セキュリティや付帯サービスを重視する方におすすめです。速度を最重視する方はNURO光やauひかり、月額の安さを重視する方はビッグローブ光やGMOとくとくBB光も検討してみてください。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              開通の速さも強みで、フレッツ光からの転用なら工事不要で約10日、新規でも2〜3週間で利用開始できます。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPages.map((page, i) => (
              <Link key={i} href={page.href} className="block bg-white rounded-lg border border-[var(--color-border)] p-4 hover:bg-[#f8fafb] transition-colors">
                <span className="text-sm font-semibold text-[var(--color-primary)]">{page.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">光回線の詳細比較をチェック</h2>
          <p className="text-sm text-emerald-100 mb-6">So-net光を含む主要光回線の月額料金・速度・キャッシュバックを比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
