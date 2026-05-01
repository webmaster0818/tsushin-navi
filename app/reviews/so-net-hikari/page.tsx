import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "So-net光の口コミ・評判｜NUROとの違いを検証";
const pageDescription =
  "So-net光の口コミ・評判を徹底検証。NURO光との違い、月額料金、通信速度、NUROモバイルとのセット割、キャッシュバックなど、実際のユーザー評価をもとにメリット・デメリットを解説します。";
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
          name: "So-net光の月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "So-net光プラスの場合、マンションタイプは月額4,928円、戸建てタイプは月額6,138円です。ただし2年間の大幅割引があり、実質的にはもっと安くなります。",
          },
        },
        {
          "@type": "Question",
          name: "So-net光とNURO光の違いは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "So-net光はNTTフレッツ光回線を使った光コラボで全国対応、NURO光はソニーネットワークコミュニケーションズの独自回線で一部エリア限定です。どちらもソニーグループですが、回線品質と提供エリアが異なります。",
          },
        },
        {
          "@type": "Question",
          name: "So-net光の速度は速いですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測平均は下り約240Mbps、上り約260Mbpsです。v6プラス（IPv6 IPoE）に標準対応しているため、夜間も安定した速度が出やすいです。",
          },
        },
        {
          "@type": "Question",
          name: "So-net光でauスマートバリューは使えますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、So-net光プラスはauスマートバリュー対象です。So-net光電話（月額550円）の加入が条件で、auスマホ1回線あたり最大1,100円/月の割引が家族全員に適用されます。",
          },
        },
        {
          "@type": "Question",
          name: "So-net光のキャッシュバックはありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "公式サイトから申し込みで最大50,000円のキャッシュバックが受け取れます。または月額料金大幅割引との選択制になっている場合があります。",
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
        text: "通常料金だけ見ると高めに感じるけど、2年間の月額割引を適用すると実質的にはかなりお得。ただし3年目から通常料金に戻るので注意が必要。",
        user: "30代男性・マンション",
      },
      {
        text: "auスマートバリューで家族3人分のスマホ代が毎月3,300円引きになるので、トータルで見ればコスパは悪くない。光電話550円は必要だけど。",
        user: "40代男性・戸建て",
      },
      {
        text: "キャッシュバック50,000円を受け取れたので初年度の実質負担はかなり軽い。ただし受け取りが6ヶ月後と12ヶ月後の2回に分かれていて手続きが面倒。",
        user: "20代女性・マンション",
      },
    ],
  },
  {
    category: "速度",
    rating: 4,
    comments: [
      {
        text: "v6プラスが標準で付いているのが大きい。他社だとオプション扱いや申し込みが必要なこともあるけど、So-netは最初から有効で手間いらず。夜間でも安定して200Mbps以上出ます。",
        user: "20代男性・マンション",
      },
      {
        text: "戸建てで下り400Mbps前後。NURO光ほどではないけど、光コラボの中ではかなり速い方だと思います。リモートワークのZoomも途切れたことがない。",
        user: "30代女性・戸建て",
      },
      {
        text: "同じSo-netでもNURO光とは全然違う回線です。NURO光は独自回線で最大2Gbps、So-net光はフレッツ光回線で最大1Gbps。速度を最優先するならNURO光の方が良い。",
        user: "40代男性・マンション",
      },
    ],
  },
  {
    category: "セット割",
    rating: 4,
    comments: [
      {
        text: "auスマートバリューだけでなく、UQモバイルの自宅セット割にも対応しているのが嬉しい。UQモバイルに乗り換えてトータル通信費を大幅に削減できました。",
        user: "30代男性・戸建て",
      },
      {
        text: "NUROモバイルとのセット割もあって、NUROモバイルが1年間無料になるキャンペーンを利用。格安SIMとの相性が良い。",
        user: "20代女性・マンション",
      },
    ],
  },
  {
    category: "サポート・手続き",
    rating: 3,
    comments: [
      {
        text: "So-netのマイページは使いやすい。契約内容の確認やオプションの追加・解約がWebで完結するのは便利。",
        user: "30代男性・マンション",
      },
      {
        text: "キャッシュバックの受け取り手続きがSo-netのメールアドレス宛に届くため、普段使いのメールでは気づきにくい。マイページで確認する癖をつけた方がいい。",
        user: "40代女性・戸建て",
      },
      {
        text: "電話サポートは繋がるまで10分くらい待つことがある。急ぎの問い合わせはチャットサポートがおすすめ。",
        user: "20代男性・マンション",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "v6プラス（IPv6 IPoE）が標準対応で高速通信",
    "au・UQモバイルのセット割に対応",
    "NUROモバイルとのセット割（1年間無料）もあり",
    "最大50,000円の高額キャッシュバック",
    "Wi-Fiルーターが永年無料レンタル",
    "セキュリティソフト「S-SAFE」が無料",
    "NTTフレッツ光回線で全国対応",
  ],
  cons: [
    "通常月額料金が他の光コラボより高め",
    "3年目以降は割引がなくなり料金が上がる",
    "キャッシュバックの受け取り手続きがやや複雑",
    "NURO光と比べると速度は劣る",
    "光電話（月額550円）加入がセット割の条件",
    "プラン体系がやや分かりにくい",
  ],
};

const specs = [
  { label: "月額料金（マンション）", value: "4,928円（割引適用で実質安くなる）" },
  { label: "月額料金（戸建て）", value: "6,138円（割引適用で実質安くなる）" },
  { label: "最大通信速度", value: "1Gbps" },
  { label: "実測平均速度", value: "下り 240Mbps / 上り 260Mbps" },
  { label: "工事費", value: "実質無料（26,400円を分割割引）" },
  { label: "契約期間", value: "2年（自動更新）" },
  { label: "違約金", value: "マンション 3,480円 / 戸建て 4,580円" },
  { label: "セット割", value: "auスマートバリュー / 自宅セット割（UQ）" },
  { label: "キャッシュバック", value: "最大50,000円" },
  { label: "Wi-Fiルーター", value: "永年無料レンタル" },
  { label: "IPv6対応", value: "v6プラス（標準対応・無料）" },
  { label: "提供エリア", value: "全国（NTTフレッツ光エリア）" },
];

const faqs = [
  {
    q: "So-net光の月額料金はいくらですか？",
    a: "So-net光プラスの場合、マンションタイプは月額4,928円、戸建てタイプは月額6,138円です。2年間の大幅割引キャンペーンが適用されると、マンション約3,400円・戸建て約4,400円程度になります。ただし3年目からは通常料金に戻ります。",
  },
  {
    q: "So-net光とNURO光の違いは何ですか？",
    a: "どちらもソニーネットワークコミュニケーションズが提供していますが、回線が異なります。So-net光はNTTフレッツ光回線を使った光コラボで全国対応、NURO光は独自回線で最大2Gbpsの高速通信が可能ですが一部エリア限定です。NURO光エリア外の方にSo-net光がおすすめです。",
  },
  {
    q: "So-net光の速度は速いですか？",
    a: "実測平均は下り約240Mbps、上り約260Mbpsで、光コラボの中では速い部類です。v6プラス（IPv6 IPoE + IPv4 over IPv6）が標準対応しているため、夜間の混雑時でも安定した速度が出やすいのが特徴です。",
  },
  {
    q: "So-net光でauスマートバリューは使えますか？",
    a: "はい、So-net光プラスはauスマートバリュー対象です。So-net光電話（月額550円）の加入が条件で、auスマホ1回線あたり最大1,100円/月の割引が家族全員に適用されます。UQモバイルの自宅セット割にも対応しています。",
  },
  {
    q: "So-net光のキャッシュバックはありますか？",
    a: "公式サイトから申し込みで最大50,000円のキャッシュバックが受け取れます。受け取りは6ヶ月後と12ヶ月後の2回に分かれます。So-netのメールアドレス宛に届く案内から手続きが必要なので、リマインダー設定をおすすめします。",
  },
];

const relatedPages = [
  { href: "/reviews/nuro-hikari/", label: "NURO光の口コミ・評判" },
  { href: "/reviews/au-hikari/", label: "auひかりの口コミ・評判" },
  { href: "/reviews/biglobe-hikari/", label: "ビッグローブ光の口コミ・評判" },
  { href: "/articles/au-set/", label: "auスマートバリュー完全ガイド" },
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

export default function SonetHikariReviewPage() {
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
              { label: "So-net光の口コミ・評判" },
            ]}
          />
        </div>
      </div>

      {/* ヒーロー */}
      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
            2026年5月最新
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            So-net光の口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">NUROとの違いを検証</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            So-net光の実際のユーザー口コミをもとに、月額料金・通信速度・セット割のリアルな評判を徹底検証。同じソニーグループのNURO光との違いも解説します。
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
            So-net光の基本情報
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
            So-net光の口コミ・評判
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
            So-net光のメリット・デメリット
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

      {/* NURO光との比較 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            So-net光とNURO光の違い
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">So-net光プラス</th>
                  <th className="px-3 py-3 text-center font-semibold">NURO光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">運営会社</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">ソニーネットワーク</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">ソニーネットワーク</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">回線種別</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">光コラボ（NTT回線）</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">独自回線（GPON）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">最大速度</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">1Gbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">2Gbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">実測速度</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">240Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">580Mbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">提供エリア</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">全国</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">一部エリア限定</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">マンション月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,928円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">2,090円〜</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">戸建て月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">6,138円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">5,200円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">auスマートバリュー</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">対応</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">非対応</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">工事回数</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">1回</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">2回（宅内＋屋外）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">転用・事業者変更</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">可能</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">不可</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-white rounded-lg border border-[var(--color-border)] p-6">
            <h3 className="text-base font-bold text-[var(--color-text)] mb-3">結論：どちらを選ぶべき？</h3>
            <div className="space-y-3 text-sm text-[var(--color-text)]">
              <p>
                <strong className="text-[var(--color-primary)]">NURO光がおすすめ：</strong>
                NURO光エリア内で、速度を重視する方。戸建てなら月額もNURO光の方が安いです。
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">So-net光がおすすめ：</strong>
                NURO光エリア外の方、auスマートバリューを使いたい方、フレッツ光からの転用で工事なしで乗り換えたい方。
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込表示です。実測速度はみんなのネット回線速度の平均値です。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* こんな人におすすめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            So-net光はこんな人におすすめ
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>NURO光エリア外のauユーザー：</strong>
                  NURO光が使えないエリアでもauスマートバリューが適用される光コラボ。v6プラス標準対応で速度も安定しています。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>Wi-Fiルーターを自分で用意したくない方：</strong>
                  高性能Wi-Fiルーターが永年無料でレンタルできるため、初期費用も抑えられます。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>セキュリティも重視する方：</strong>
                  総合セキュリティソフト「S-SAFE」が無料で利用可能。最大7台までのデバイスを保護できます。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>高額キャッシュバックを重視する方：</strong>
                  最大50,000円のキャッシュバックは光コラボの中でもトップクラスの金額です。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 申し込みの流れ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            So-net光の申し込みから開通までの流れ
          </h2>
          <div className="space-y-4">
            {[
              { step: 1, title: "公式サイトから申し込み", desc: "キャッシュバック対象になるため、必ず公式サイトから申し込みましょう。フレッツ光からの転用の場合は、事前にNTTから転用承諾番号を取得してください。" },
              { step: 2, title: "工事日の調整", desc: "申し込みから数日以内にSo-netから工事日調整の連絡があります。転用・事業者変更の場合は工事不要で、切り替え日のみ決定します。" },
              { step: 3, title: "開通工事・利用開始", desc: "立ち会い工事（約1〜2時間）後、ONUとレンタルWi-Fiルーターを接続して利用開始。v6プラスは自動で有効になります。" },
              { step: 4, title: "キャッシュバック申請（6ヶ月後・12ヶ月後）", desc: "開通から6ヶ月後と12ヶ月後にSo-netメールアドレス宛に案内が届きます。マイページから45日以内に手続きを完了してください。" },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-4 bg-white rounded-lg border border-[var(--color-border)] p-4">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-bold text-sm text-[var(--color-text)]">{item.title}</h3>
                  <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            So-net光のよくある質問
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] overflow-hidden group"
              >
                <summary className="px-6 py-4 cursor-pointer font-semibold text-sm text-[var(--color-text)] hover:bg-[#f8fafb] transition-colors list-none flex items-center justify-between">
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
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            関連記事
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPages.map((page, i) => (
              <Link
                key={i}
                href={page.href}
                className="block bg-white rounded-lg border border-[var(--color-border)] p-4 hover:bg-[#f8fafb] transition-colors"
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
            So-net光を含む主要光回線の月額料金・速度・キャッシュバックを比較できます。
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
