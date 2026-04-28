import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "楽天ひかりの口コミ・評判｜楽天モバイルとのセット割は？";
const pageDescription =
  "楽天ひかりの口コミ・評判を徹底検証。楽天モバイルとの組み合わせ効果、SPU+4倍の実力、月額料金、通信速度まで。楽天経済圏ユーザーがお得になる方法を解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/rakuten-hikari/";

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
          name: "楽天ひかりの月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "マンションタイプは月額4,180円、戸建てタイプは月額5,280円です。契約期間は2年で、自動更新されます。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりと楽天モバイルのセット割はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "直接的なスマホ料金の割引はありませんが、楽天市場でのSPU（スーパーポイントアッププログラム）が+4倍になります。楽天市場で買い物する方には実質的なセット割になります。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりの通信速度は実際どれくらいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測平均は下り約230Mbps、上り約220Mbpsです。IPv6クロスパス対応で夜間でも安定した速度が出ます。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりはIPv6に対応していますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、楽天ひかりはIPv6（クロスパス）に対応しています。ただし対応ルーターを自分で用意する必要があります。Wi-Fiルーターの無料レンタルはありません。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりはどんな人におすすめですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "楽天市場で月3万円以上買い物する楽天経済圏ユーザーにおすすめです。SPU+4倍の効果でポイント還元が実質的なセット割になります。楽天市場をあまり使わない方にはGMOとくとくBB光の方がお得です。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "セット割ガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "楽天ひかりの口コミ・評判" },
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
        text: "マンション月額4,180円は普通の価格。GMOとくとくBB光の3,773円と比べると400円高い。ただし楽天ポイントのメリットがある。",
        user: "30代男性・マンション",
      },
      {
        text: "以前あった1年間無料キャンペーンがなくなったのが残念。料金面だけならGMOとくとくBB光の方が安い。",
        user: "20代女性・マンション",
      },
      {
        text: "楽天モバイル（3GBまで1,078円）+ 楽天ひかり（マンション4,180円）= 月額5,258円。トータルコストは安い方だと思う。",
        user: "40代男性・マンション",
      },
    ],
  },
  {
    category: "速度",
    rating: 3,
    comments: [
      {
        text: "IPv6クロスパスを使えば夜でも200Mbps以上出ます。ただし対応ルーターを自分で用意する必要があるのが面倒。",
        user: "20代男性・戸建て",
      },
      {
        text: "IPv4のPPPoE接続だと夜30Mbps程度まで落ちる。IPv6対応ルーターを使わないと遅いです。",
        user: "30代男性・マンション",
      },
      {
        text: "バッファローのIPv6クロスパス対応ルーターを買って使っています。設定後は安定して250Mbps出ています。",
        user: "30代女性・マンション",
      },
    ],
  },
  {
    category: "楽天ポイント・SPU",
    rating: 4,
    comments: [
      {
        text: "楽天市場で毎月5万円くらい買い物するので、SPU+4倍で毎月2,000ポイント以上もらえています。実質的にかなりのセット割。",
        user: "40代女性・戸建て",
      },
      {
        text: "楽天ふるさと納税でも+4倍が効くので、年末のまとめ買いでかなりのポイントが貯まる。楽天経済圏にいるなら選ぶ価値あり。",
        user: "30代男性・マンション",
      },
      {
        text: "楽天市場をあまり使わないなら、正直GMOとくとくBB光の方がシンプルに安い。ポイント目当てでないなら不要。",
        user: "20代男性・マンション",
      },
    ],
  },
  {
    category: "サポート・契約",
    rating: 3,
    comments: [
      {
        text: "フレッツ光からの転用は工事不要でスムーズでした。2週間ほどで切り替わった。",
        user: "30代女性・マンション",
      },
      {
        text: "Wi-Fiルーターの無料レンタルがないのが不便。自分で買う必要がある。IPv6対応のものを選ぶ必要があるので初心者には少しハードルが高い。",
        user: "40代男性・戸建て",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "楽天モバイルとの組み合わせでSPU+4倍",
    "楽天経済圏のユーザーはポイント還元で実質安い",
    "楽天モバイル+楽天ひかりのトータルコストが安い（月額5,258円〜）",
    "IPv6クロスパス対応で安定した速度",
    "フレッツ光からの転用・光コラボ間の事業者変更は工事不要",
    "全国対応（NTTフレッツ光エリア）",
  ],
  cons: [
    "直接的なスマホ料金のセット割がない",
    "月額料金はGMOとくとくBB光より400円高い",
    "Wi-Fiルーターの無料レンタルがない（自費購入が必要）",
    "1年間無料キャンペーンは終了済み",
    "2年契約の途中解約で違約金（マンション4,180円・戸建て5,280円）",
    "楽天市場を使わない人にはメリットが薄い",
  ],
};

const specs = [
  { label: "月額料金（マンション）", value: "4,180円" },
  { label: "月額料金（戸建て）", value: "5,280円" },
  { label: "最大通信速度", value: "1Gbps" },
  { label: "実測平均速度", value: "下り 230Mbps / 上り 220Mbps" },
  { label: "工事費", value: "16,500円〜（キャンペーンで実質無料の場合あり）" },
  { label: "契約期間", value: "2年（自動更新）" },
  { label: "違約金", value: "マンション 4,180円 / 戸建て 5,280円" },
  { label: "セット割", value: "なし（SPU+4倍のみ）" },
  { label: "特典", value: "楽天ポイント1,000pt還元" },
  { label: "提供エリア", value: "全国（NTTフレッツ光エリア）" },
];

const spuSimulation = [
  { monthly: 10000, points: 400, annual: 4800 },
  { monthly: 30000, points: 1200, annual: 14400 },
  { monthly: 50000, points: 2000, annual: 24000 },
  { monthly: 100000, points: 4000, annual: 48000 },
];

const faqs = [
  {
    q: "楽天ひかりの月額料金はいくらですか？",
    a: "マンションタイプは月額4,180円、戸建てタイプは月額5,280円です。GMOとくとくBB光（マンション3,773円）と比較すると月407円高いですが、楽天ポイントの還元を考慮するとお得になるケースもあります。",
  },
  {
    q: "楽天ひかりと楽天モバイルのセット割はありますか？",
    a: "直接的なスマホ料金の割引（セット割）はありません。代わりに楽天市場でのSPU（スーパーポイントアッププログラム）が+4倍になります。楽天市場で月3万円買い物する場合、毎月約1,200ポイントが追加で貯まり、実質的なセット割と同等の効果があります。",
  },
  {
    q: "楽天ひかりの通信速度は実際どれくらいですか？",
    a: "実測平均は下り約230Mbps、上り約220Mbpsです。IPv6クロスパスに対応しているため、対応ルーターを使えば夜間でも安定した速度が出ます。ただし、IPv4接続のままだと夜間に速度が大幅に低下する場合があるため、IPv6対応ルーターの利用を強くおすすめします。",
  },
  {
    q: "楽天ひかりはIPv6に対応していますか？",
    a: "はい、楽天ひかりはIPv6（クロスパス方式）に対応しています。ただし、GMOとくとくBB光やドコモ光のようにWi-Fiルーターの無料レンタルがないため、IPv6クロスパス対応のルーターを自分で購入する必要があります（5,000円〜10,000円程度）。",
  },
  {
    q: "楽天ひかりはどんな人におすすめですか？",
    a: "楽天市場で月3万円以上買い物する楽天経済圏ユーザーに最もおすすめです。SPU+4倍の効果でポイント還元が大きくなり、実質的にはGMOとくとくBB光よりお得になります。逆に、楽天市場をあまり使わない方はGMOとくとくBB光の方がシンプルに安くおすすめです。",
  },
];

const relatedPages = [
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/reviews/gmo-hikari/", label: "GMOとくとくBB光の口コミ・評判" },
  { href: "/articles/ahamo-hikari/", label: "ahamo×光回線のおすすめ組み合わせ" },
  { href: "/articles/cheap-sim-hikari/", label: "格安SIM×光回線の最安組み合わせ" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-500 text-lg" aria-label={`${rating}点（5点満点）`}>
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}

export default function RakutenHikariPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "セット割ガイド", href: "/articles/" }, { label: "楽天ひかりの口コミ・評判" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年4月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            楽天ひかりの口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">楽天モバイルとのセット割は？</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            楽天ひかりの実際のユーザー口コミをもとに、楽天モバイルとの組み合わせ効果・SPU+4倍の実力・通信速度を徹底検証します。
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

      {/* SPUシミュレーション */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">SPU+4倍のポイント還元シミュレーション</h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4 mb-6">
            <p className="text-sm text-[var(--color-text)]">
              楽天ひかり + 楽天モバイルの契約で、楽天市場でのポイント倍率が<strong>+4倍</strong>になります。以下は月間購入額ごとの追加ポイント数です。
            </p>
          </div>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">月間購入額</th>
                  <th className="px-4 py-3 text-right font-semibold">月間追加ポイント</th>
                  <th className="px-4 py-3 text-right font-semibold">年間追加ポイント</th>
                </tr>
              </thead>
              <tbody>
                {spuSimulation.map((sim, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 text-[var(--color-text)]">{sim.monthly.toLocaleString()}円</td>
                    <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">+{sim.points.toLocaleString()}pt</td>
                    <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">+{sim.annual.toLocaleString()}pt</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ SPUの+4倍分（楽天モバイル+楽天ひかり）の追加ポイントのみ計算。他のSPU項目は含みません。ポイント上限あり。
          </p>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">楽天ひかりのメリット・デメリット</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 border border-[var(--color-primary)]/20">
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

      {/* 楽天ひかり vs GMOとくとくBB光 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">楽天ひかり vs GMOとくとくBB光</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">比較項目</th>
                  <th className="px-4 py-3 text-center font-semibold">楽天ひかり</th>
                  <th className="px-4 py-3 text-center font-semibold">GMOとくとくBB光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">マンション月額</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">4,180円</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">3,773円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">契約期間</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">2年</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">なし</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">Wi-Fiルーター</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">自費購入</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">無料レンタル</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">ポイント特典</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">SPU+4倍</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">なし</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">キャッシュバック</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">1,000pt</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">最大126,000円相当</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>結論：</strong>楽天市場で月3万円以上買い物する楽天経済圏ユーザーなら楽天ひかり。それ以外の方はGMOとくとくBB光の方がシンプルに安くておすすめです。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">よくある質問</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden group">
                <summary className="px-6 py-4 cursor-pointer font-semibold text-sm text-[var(--color-text)] hover:bg-[#f8fafb] transition-colors list-none flex items-center justify-between">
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

      {/* こんな人におすすめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">楽天ひかりはこんな人におすすめ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]"><strong>楽天市場で月3万円以上買い物する方：</strong>SPU+4倍で毎月1,200pt以上の追加ポイントが貯まり、実質的なセット割効果が大きくなります。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]"><strong>楽天モバイルユーザー：</strong>楽天モバイル+楽天ひかりのトータルコストは月額5,258円〜と安く、楽天ポイントも貯まりやすくなります。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]"><strong>楽天ふるさと納税を活用する方：</strong>ふるさと納税もSPU対象のため、年末のまとめ買いでポイント還元額が大きくなります。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]"><strong>楽天カード・楽天銀行も使っている方：</strong>楽天経済圏のサービスを多く利用している方ほど、SPU倍率の上乗せ効果が大きくなります。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：楽天ひかりの総合評価</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              楽天ひかりは、楽天経済圏ユーザーにとっては実質的にお得な光回線です。直接的なセット割はありませんが、SPU+4倍のポイント還元は楽天市場での買い物額に応じて大きなリターンになります。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              ただし、楽天市場をあまり使わない方にとっては、GMOとくとくBB光の方がシンプルに月額料金が安く（マンション3,773円 vs 4,180円）、Wi-Fiルーターも無料で、縛りもないためおすすめです。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              自分の楽天市場での買い物額とSPUポイント還元を計算して、楽天ひかりとGMOとくとくBB光のどちらがお得になるか比較してみてください。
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
          <p className="text-sm text-emerald-100 mb-6">楽天ひかりを含む主要光回線の月額料金・速度・特典を比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
