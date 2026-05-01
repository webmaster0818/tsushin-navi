import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "楽天ひかりの口コミ・評判｜楽天モバイルとの組み合わせ";
const pageDescription =
  "楽天ひかりの口コミ・評判を徹底検証。楽天モバイルとの組み合わせメリット、月額料金、通信速度、楽天ポイント還元など、実際のユーザー評価をもとにメリット・デメリットを解説します。";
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
            text: "マンションタイプは月額4,180円、戸建てタイプは月額5,280円です。楽天モバイルユーザーは6ヶ月間無料キャンペーンの対象になることがあります。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりと楽天モバイルのセット割はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "従来の「1年間無料」キャンペーンは終了しましたが、楽天モバイルユーザー向けに6ヶ月間無料キャンペーンが実施されています。恒久的なセット割引ではなくキャンペーン形式です。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりの速度は遅いですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測平均は下り約220Mbps、上り約210Mbpsです。IPv6（クロスパス）対応済みなので、以前より速度は改善しています。ただし光コラボの中では平均的な速度です。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりのSPU倍率はどれくらいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "楽天ひかり契約でSPU（スーパーポイントアッププログラム）が+2倍になります。楽天市場でのお買い物でポイント還元率がアップするため、楽天経済圏のユーザーにメリットがあります。",
          },
        },
        {
          "@type": "Question",
          name: "楽天ひかりの解約違約金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "2年定期契約で更新月以外に解約した場合、マンション4,180円・戸建て5,280円の違約金がかかります。月額料金1ヶ月分相当で、以前より大幅に安くなっています。",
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
    category: "料金",
    rating: 4,
    comments: [
      {
        text: "マンションタイプで月額4,180円は安い部類。楽天モバイルと合わせてキャンペーンの6ヶ月無料を利用できたので、半年間はスマホ代だけで済みました。",
        user: "30代男性・マンション",
      },
      {
        text: "戸建て5,280円は標準的だけど、SPUのポイント倍率アップを考えると楽天経済圏ユーザーには実質的にかなりお得。毎月の楽天市場の買い物で数百円〜数千円分のポイントが追加で付く。",
        user: "40代女性・戸建て",
      },
      {
        text: "以前の1年無料キャンペーンがなくなったのは残念だけど、6ヶ月無料でも十分お得。通常料金自体も光コラボの中では安い方です。",
        user: "20代男性・マンション",
      },
    ],
  },
  {
    category: "速度",
    rating: 3,
    comments: [
      {
        text: "クロスパス（IPv6）に対応してからは安定しました。夜間でも下り200Mbps以上出ることが多い。以前のPPPoE時代と比べたら雲泥の差。",
        user: "30代男性・戸建て",
      },
      {
        text: "正直、速度に関しては可もなく不可もなく。普段使い（動画視聴・Web会議）には十分だけど、ゲーマーには物足りないかも。",
        user: "20代男性・マンション",
      },
      {
        text: "マンションで下り180Mbps程度。以前使っていたNURO光（下り500Mbps超）と比べると遅いですが、料金の安さを考えれば許容範囲です。",
        user: "30代女性・マンション",
      },
    ],
  },
  {
    category: "楽天経済圏との相性",
    rating: 5,
    comments: [
      {
        text: "楽天モバイル＋楽天ひかり＋楽天カード＋楽天銀行でSPU10倍以上。毎月2〜3万円の楽天市場利用で2,000〜3,000ポイント追加で付くから、実質的な割引と考えれば最高。",
        user: "40代男性・戸建て",
      },
      {
        text: "楽天ふるさと納税のタイミングに合わせると、楽天ひかりのSPU+2倍が効いてきます。年間で考えるとかなりのポイント差になる。",
        user: "30代女性・マンション",
      },
    ],
  },
  {
    category: "サポート・手続き",
    rating: 3,
    comments: [
      {
        text: "Webからの申し込みは簡単だったけど、工事日の連絡が遅くて1ヶ月ほど待たされました。もう少し早くしてほしい。",
        user: "20代女性・マンション",
      },
      {
        text: "電話サポートは繋がるまでに時間がかかることが多い。チャットサポートの方がスムーズに対応してもらえた。",
        user: "40代男性・戸建て",
      },
      {
        text: "フレッツ光からの転用はスムーズでした。工事不要で切り替えも数日で完了。手続き面での不満はありません。",
        user: "50代女性・マンション",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "月額料金が光コラボの中で安い（マンション4,180円・戸建て5,280円）",
    "楽天モバイルユーザーは6ヶ月間無料キャンペーンの対象",
    "SPU+2倍で楽天市場のポイント還元率がアップ",
    "IPv6（クロスパス）に標準対応で速度が安定",
    "NTTフレッツ光回線で全国どこでも利用可能",
    "フレッツ光からの転用が工事不要",
    "楽天ポイントで月額料金の支払いが可能",
  ],
  cons: [
    "恒久的なスマホセット割がない（キャンペーン形式のみ）",
    "独自回線と比べると実測速度はやや劣る",
    "Wi-Fiルーターの無料レンタルがない（自前で用意が必要）",
    "キャッシュバック特典がない",
    "楽天経済圏を使わないユーザーにはメリットが薄い",
    "電話サポートの混雑時の待ち時間が長い",
  ],
};

const specs = [
  { label: "月額料金（マンション）", value: "4,180円（2年契約）" },
  { label: "月額料金（戸建て）", value: "5,280円（2年契約）" },
  { label: "最大通信速度", value: "1Gbps" },
  { label: "実測平均速度", value: "下り 220Mbps / 上り 210Mbps" },
  { label: "工事費", value: "実質無料（キャンペーン適用時）" },
  { label: "契約期間", value: "2年（自動更新）" },
  { label: "違約金", value: "マンション 4,180円 / 戸建て 5,280円" },
  { label: "セット割", value: "楽天モバイル6ヶ月無料（キャンペーン）" },
  { label: "SPU", value: "+2倍" },
  { label: "IPv6対応", value: "クロスパス（標準対応・無料）" },
  { label: "提供エリア", value: "全国（NTTフレッツ光エリア）" },
  { label: "支払い方法", value: "クレジットカード・楽天ポイント" },
];

const faqs = [
  {
    q: "楽天ひかりの月額料金はいくらですか？",
    a: "マンションタイプは月額4,180円、戸建てタイプは月額5,280円です（2年定期契約の場合）。光コラボの中では比較的安い料金設定です。初期費用として事務手数料880円〜1,980円がかかります。",
  },
  {
    q: "楽天ひかりと楽天モバイルのセット割はありますか？",
    a: "従来の「1年間無料」キャンペーンは終了しましたが、楽天モバイルユーザー向けに6ヶ月間無料キャンペーンが実施されています（時期により内容が変わる場合があります）。恒久的なセット割引ではないため、キャンペーン終了後は通常料金になります。",
  },
  {
    q: "楽天ひかりの速度は遅いですか？",
    a: "IPv6（クロスパス）対応後、速度は大幅に改善しています。実測平均は下り約220Mbps、上り約210Mbpsで、動画視聴やWeb会議には十分な速度です。ただし独自回線のNURO光やauひかりと比べるとやや劣ります。",
  },
  {
    q: "楽天ひかりのSPU倍率はどれくらいですか？",
    a: "楽天ひかり契約でSPU（スーパーポイントアッププログラム）が+2倍になります。楽天モバイル（+4倍）、楽天カード（+2倍）などと合わせると、楽天市場でのポイント還元率が10倍以上になることも。毎月の買い物額が大きい方ほどお得です。",
  },
  {
    q: "楽天ひかりの解約違約金はいくらですか？",
    a: "2年定期契約で更新月（24〜26ヶ月目）以外に解約した場合、マンション4,180円・戸建て5,280円の違約金がかかります。以前は10,450円でしたが、電気通信事業法の改正により月額料金1ヶ月分相当に引き下げられました。",
  },
];

const relatedPages = [
  { href: "/articles/rakuten-hikari/", label: "楽天モバイル×光回線のおすすめ" },
  { href: "/reviews/docomo-hikari/", label: "ドコモ光の口コミ・評判" },
  { href: "/reviews/softbank-hikari/", label: "ソフトバンク光の口コミ・評判" },
  { href: "/articles/campaign-guide/", label: "キャッシュバック・キャンペーン比較" },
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

export default function RakutenHikariReviewPage() {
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
              { label: "楽天ひかりの口コミ・評判" },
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
            楽天ひかりの口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">楽天モバイルとの組み合わせ</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            楽天ひかりの実際のユーザー口コミをもとに、月額料金・通信速度・楽天モバイルとの相性を徹底検証。SPUの倍率アップや楽天経済圏でのメリットを含めて正直にまとめました。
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
            楽天ひかりの基本情報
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
            楽天ひかりの口コミ・評判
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
            楽天ひかりのメリット・デメリット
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
            楽天ひかりはこんな人におすすめ
          </h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>楽天経済圏を活用している方：</strong>
                  SPU+2倍により楽天市場でのポイント還元率がアップ。楽天モバイル・楽天カードと合わせて最大限の恩恵を受けられます。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>楽天モバイルユーザー：</strong>
                  6ヶ月間無料キャンペーンの対象になるため、乗り換えコストを大幅に削減できます。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>シンプルに安い光回線を探している方：</strong>
                  マンション4,180円は光コラボの中でも安い部類。セット割なしでも十分コスパが良いです。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>楽天ポイントで支払いたい方：</strong>
                  月額料金を楽天ポイントで支払えるため、貯まったポイントの使い道として有効活用できます。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 楽天経済圏シミュレーション */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            楽天経済圏でのポイント還元シミュレーション
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
            <h3 className="text-base font-bold text-[var(--color-text)] mb-4">
              楽天市場で毎月3万円買い物する場合
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] border-collapse text-sm">
                <thead>
                  <tr className="bg-[var(--color-primary)] text-white">
                    <th className="px-3 py-2 text-left font-semibold">SPU対象サービス</th>
                    <th className="px-3 py-2 text-center font-semibold">倍率</th>
                    <th className="px-3 py-2 text-center font-semibold">月間ポイント</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">楽天会員（基本）</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">+1倍</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">300pt</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                    <td className="px-3 py-2 text-[var(--color-text)]">楽天モバイル</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">+4倍</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">1,200pt</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-primary)] font-bold">楽天ひかり</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">+2倍</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">600pt</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                    <td className="px-3 py-2 text-[var(--color-text)]">楽天カード</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">+2倍</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">600pt</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">楽天銀行</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">+0.5倍</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">150pt</td>
                  </tr>
                  <tr className="bg-[var(--color-primary-light)] font-bold">
                    <td className="px-3 py-2 text-[var(--color-text)]">合計</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)]">9.5倍</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)]">2,850pt/月</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-[var(--color-text-light)]">
              ※ 楽天ひかりのSPU+2倍分だけで月600ポイント（年間7,200ポイント）の還元。マンション月額4,180円に対して約14%の実質値引きに相当します。
            </p>
          </div>
        </div>
      </section>

      {/* 他社比較 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            楽天ひかりと他社光回線の比較
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">楽天ひかり</th>
                  <th className="px-3 py-3 text-center font-semibold">ドコモ光</th>
                  <th className="px-3 py-3 text-center font-semibold">ソフトバンク光</th>
                  <th className="px-3 py-3 text-center font-semibold">GMOとくとくBB光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">マンション月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,400円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">3,773円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">戸建て月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,280円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,720円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,720円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">4,818円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">セット割</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">なし（キャンペーン）</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">ドコモ</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">SB / Y!</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">なし</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">キャッシュバック</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">なし</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">最大65,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">最大40,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">最大65,000円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">独自メリット</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">SPU+2倍</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">dポイント特典</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">Yahoo!特典</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">月額最安</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込表示です。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            楽天ひかりのよくある質問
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
            楽天ひかりを含む主要光回線の月額料金・速度・キャッシュバックを比較できます。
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
