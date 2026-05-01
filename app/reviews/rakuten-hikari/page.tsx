import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "楽天ひかりの口コミ・評判｜楽天モバイルとの組み合わせ";
const pageDescription =
  "楽天ひかりの口コミ・評判を徹底検証。楽天モバイルとの組み合わせメリット、SPUポイント倍率、月額料金、通信速度など、実際のユーザー評価をもとにメリット・デメリットを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/reviews/rakuten-hikari/";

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
          name: "楽天ひかりの月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "戸建てタイプは月額5,280円、マンションタイプは月額4,180円です。以前あった楽天モバイル利用者向けの1年間無料キャンペーンは終了しており、現在は6ヶ月間0円キャンペーンを実施中です。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりと楽天モバイルの組み合わせメリットは？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "楽天モバイルと楽天ひかりを併用すると、楽天市場でのSPUポイント倍率が+2倍になります。また楽天ひかりの月額料金が6ヶ月間0円になるキャンペーンも利用できます。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりの通信速度は遅いですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測平均は下り約210Mbps、上り約220Mbpsです。IPv6（クロスパス）に対応しており、夜間の速度低下は以前より改善されています。ただし独自回線のNURO光やauひかりと比べると遅めです。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりにセット割はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "楽天ひかりにはスマホの月額料金が割引される「セット割」はありません。ただし楽天モバイルユーザーは楽天ひかりの月額が6ヶ月間0円になるキャンペーンがあり、SPUポイント倍率も+2倍になります。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりの解約違約金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "2年契約プランの途中解約の場合、戸建て5,280円、マンション4,180円の違約金が発生します。契約更新月（24〜26ヶ月目）の解約なら違約金は無料です。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "光回線レビュー", item: "https://tsushin-navi.pages.dev/reviews/" },
        { "@type": "ListItem", position: 3, name: "楽天ひかりの口コミ・評判" },
      ],
    },
  ],
};

const reviews = [
  {
    category: "料金・コスパ",
    rating: 4,
    comments: [
      {
        text: "楽天モバイルと併用で6ヶ月間0円！月額もマンション4,180円で標準的。楽天経済圏ヘビーユーザーならSPUポイントでさらにお得。",
        user: "30代男性・マンション",
      },
      {
        text: "以前の1年間無料キャンペーンと比べると見劣りするけど、6ヶ月0円でも十分お得。楽天市場でのポイント倍率UPが地味に大きい。",
        user: "20代女性・マンション",
      },
      {
        text: "戸建て5,280円は他社と比べても同水準。キャッシュバックがないのがやや残念だけど、楽天ポイントの還元率で考えるとトントン。",
        user: "40代男性・戸建て",
      },
    ],
  },
  {
    category: "速度",
    rating: 3,
    comments: [
      {
        text: "IPv6（クロスパス）対応になってから速度が安定。以前は夜に10Mbpsまで落ちていたけど、今は150Mbps前後で安定している。",
        user: "30代男性・戸建て",
      },
      {
        text: "正直、速度はそこまで速くない。200Mbps前後で普段使いには困らないけど、ゲームや大容量ダウンロードをする人は物足りないかも。",
        user: "20代男性・マンション",
      },
      {
        text: "テレワークのZoom会議は問題なし。YouTube 4Kも普通に見られる。速度重視でなければ十分なスペック。",
        user: "40代女性・戸建て",
      },
    ],
  },
  {
    category: "楽天経済圏との連携",
    rating: 5,
    comments: [
      {
        text: "楽天市場のSPU+2倍が最大のメリット。月に5万円くらい楽天市場で買い物するので、年間1万ポイント以上の差が出る。",
        user: "30代女性・マンション",
      },
      {
        text: "楽天カード、楽天モバイル、楽天ひかり、楽天銀行を全部使っているので、SPU倍率がすごいことに。ポイントで光回線代を支払えることも。",
        user: "20代男性・戸建て",
      },
      {
        text: "楽天ポイントで支払いができるのが便利。貯まったポイントの使い道として最適。",
        user: "40代男性・マンション",
      },
    ],
  },
  {
    category: "サポート・開通",
    rating: 3,
    comments: [
      {
        text: "開通までに約1ヶ月。光コラボなので工事は1回で済んだ。サポートの電話はやや繋がりにくい印象。",
        user: "30代男性・戸建て",
      },
      {
        text: "フレッツ光からの転用だったので工事不要。切り替えも10日程度でスムーズだった。",
        user: "40代女性・マンション",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "楽天モバイルユーザーは6ヶ月間月額0円キャンペーン",
    "楽天市場のSPUポイント倍率が+2倍",
    "楽天ポイントで月額料金の支払いが可能",
    "IPv6（クロスパス）対応で夜間も安定",
    "フレッツ光コラボで全国対応",
    "フレッツ光からの転用・他社光コラボからの事業者変更は工事不要",
  ],
  cons: [
    "スマホ月額料金が割引される「セット割」はない",
    "キャッシュバック特典がない",
    "通信速度は光コラボの中でも標準〜やや遅め",
    "2年契約で途中解約に違約金が発生",
    "Wi-Fiルーターは自分で用意する必要がある",
    "楽天経済圏を使わない人にはメリットが薄い",
  ],
};

const specs = [
  { label: "月額料金（戸建て）", value: "5,280円" },
  { label: "月額料金（マンション）", value: "4,180円" },
  { label: "最大通信速度", value: "1Gbps" },
  { label: "実測平均速度", value: "下り 210Mbps / 上り 220Mbps" },
  { label: "工事費", value: "戸建て 19,800円 / マンション 16,500円" },
  { label: "契約期間", value: "2年（自動更新）" },
  { label: "違約金", value: "戸建て 5,280円 / マンション 4,180円" },
  { label: "セット割", value: "なし（楽天モバイル併用で6ヶ月0円キャンペーンあり）" },
  { label: "SPU特典", value: "楽天市場ポイント+2倍" },
  { label: "キャッシュバック", value: "なし（楽天ポイント還元あり）" },
  { label: "提供エリア", value: "全国（フレッツ光提供エリア）" },
];

const faqs = [
  {
    q: "楽天ひかりの月額料金はいくらですか？",
    a: "戸建てタイプは月額5,280円、マンションタイプは月額4,180円です。楽天モバイルユーザーなら最初の6ヶ月間は月額0円で利用できます。工事費は戸建て19,800円、マンション16,500円が別途かかります。",
  },
  {
    q: "楽天ひかりと楽天モバイルの組み合わせメリットは？",
    a: "主なメリットは2つ。1つ目は楽天ひかりの月額が6ヶ月間0円になるキャンペーン。2つ目は楽天市場でのSPUポイント倍率が+2倍になることです。楽天市場でよく買い物をする方ほど恩恵が大きくなります。",
  },
  {
    q: "楽天ひかりの通信速度は遅いですか？",
    a: "実測平均は下り約210Mbps、上り約220Mbpsで、光コラボの中ではやや遅めの部類です。ただしIPv6（クロスパス）に対応しているため、夜間の極端な速度低下は軽減されています。日常的な使い方には十分な速度です。",
  },
  {
    q: "楽天ひかりにセット割はありますか？",
    a: "楽天ひかりにはスマホ月額料金の割引（セット割）はありません。ドコモ光のドコモ光セット割やauひかりのauスマートバリューのような仕組みはないため、楽天モバイル以外のキャリアユーザーにはメリットが少なめです。",
  },
  {
    q: "楽天ひかりの解約違約金はいくらですか？",
    a: "2年契約プランの途中解約の場合、戸建て5,280円、マンション4,180円の違約金がかかります。24〜26ヶ月目の契約更新月に解約すれば違約金は無料です。更新月はマイページで確認できます。",
  },
];

const relatedPages = [
  { href: "/articles/rakuten-hikari/", label: "楽天ひかり×楽天モバイルの組み合わせガイド" },
  { href: "/reviews/gmo-hikari/", label: "GMOとくとくBB光の口コミ・評判" },
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/articles/cost-saving/", label: "通信費節約テクニック" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-500 text-lg" aria-label={`${rating}点（5点満点）`}>
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}

export default function RakutenHikariReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "光回線レビュー", href: "/reviews/" }, { label: "楽天ひかりの口コミ・評判" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            楽天ひかりの口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">楽天モバイルとの組み合わせ</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            楽天ひかりのリアルな口コミをもとに、楽天モバイルとのシナジー効果、SPUポイント倍率、実際の通信速度を徹底検証します。
          </p>
          <p className="mt-3 text-xs text-[var(--color-text-light)]">※掲載している口コミは、価格.com・みん評等の投稿を参考に要約・再構成したものです。</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">楽天ひかりの基本情報</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">楽天ひかりの口コミ・評判</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">楽天ひかりのメリット・デメリット</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">楽天ひかりはこんな人におすすめ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]"><strong>楽天モバイルユーザー：</strong>6ヶ月間0円キャンペーンとSPU+2倍のダブル特典。楽天経済圏を最大限活用できます。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]"><strong>楽天市場ヘビーユーザー：</strong>月に数万円以上楽天市場で買い物する方は、SPU+2倍の恩恵が非常に大きくなります。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]"><strong>楽天ポイントを有効活用したい方：</strong>月額料金を楽天ポイントで支払えるため、ポイントの使い道として最適です。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]"><strong>速度よりコスパ重視の方：</strong>月額料金は標準的ですが、ポイント還元を含めた実質コストは業界トップクラスの安さです。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">楽天ひかりと他社光回線の比較</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">楽天ひかり</th>
                  <th className="px-3 py-3 text-center font-semibold">GMOとくとくBB光</th>
                  <th className="px-3 py-3 text-center font-semibold">ドコモ光</th>
                  <th className="px-3 py-3 text-center font-semibold">ソフトバンク光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">戸建て月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,280円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">4,818円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,720円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,720円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">マンション月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">3,773円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,400円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">実測速度</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">210Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">260Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">270Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">310Mbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">セット割</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">なし</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">なし</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">ドコモ光セット割</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">おうち割光セット</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">独自特典</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">SPU+2倍</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">CB最大72,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">dポイント還元</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">CB最大40,000円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ 料金は税込表示です。実測速度はみんなのネット回線速度の平均値です。（2026年5月時点）</p>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">楽天モバイル×楽天ひかりの組み合わせシミュレーション</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <h3 className="text-base font-bold text-[var(--color-text)] mb-4">マンション住まい・楽天モバイル利用の場合</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-3 py-2 text-left font-semibold text-[var(--color-text)]">項目</th>
                    <th className="px-3 py-2 text-right font-semibold text-[var(--color-text)]">月額</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[var(--color-border)]">
                    <td className="px-3 py-2 text-[var(--color-text)]">楽天ひかり（マンション）</td>
                    <td className="px-3 py-2 text-right text-[var(--color-text)]">4,180円</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <td className="px-3 py-2 text-[var(--color-text)]">楽天モバイル（3GB〜無制限）</td>
                    <td className="px-3 py-2 text-right text-[var(--color-text)]">1,078円〜3,278円</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-primary-light)]">
                    <td className="px-3 py-2 font-bold text-[var(--color-primary)]">合計（7ヶ月目以降）</td>
                    <td className="px-3 py-2 text-right font-bold text-[var(--color-primary)]">5,258円〜7,458円</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-bold text-[var(--color-primary)]">最初の6ヶ月</td>
                    <td className="px-3 py-2 text-right font-bold text-[var(--color-primary)]">1,078円〜3,278円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-[var(--color-text-light)]">※ さらにSPU+2倍のポイント還元で実質コストはさらに下がります。楽天市場で月5万円の買い物をする場合、年間約12,000ポイントの上乗せが見込めます。</p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">楽天ひかりのよくある質問</h2>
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

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：楽天ひかりの総合評価</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              楽天ひかりは、楽天経済圏ユーザーに最適化された光回線です。スマホの月額割引という形のセット割はありませんが、楽天モバイルとの併用で6ヶ月間0円になるキャンペーンとSPU+2倍のポイント還元は、楽天市場のヘビーユーザーにとって大きなメリットです。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              通信速度は実測210Mbps平均と光コラボの中ではやや遅めですが、日常使いには十分。IPv6対応で夜間の安定性も改善されています。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              楽天経済圏を使わない方は、月額料金が安いGMOとくとくBB光や、スマホセット割があるドコモ光・ソフトバンク光の方がお得になる可能性があります。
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
          <p className="text-sm text-emerald-100 mb-6">楽天ひかりを含む主要光回線の月額料金・速度・キャッシュバックを比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
