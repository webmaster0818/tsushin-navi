import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "auスマートバリュー完全ガイド｜auひかり×auスマホの割引";
const pageDescription =
  "auスマートバリューを徹底解説。auひかり×auスマホの割引額・対象プラン・適用条件・対象光回線の一覧から申し込み手順まで。au・UQモバイルユーザーが最大限お得になる方法を紹介します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/au-set/";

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
          name: "auスマートバリューの割引額はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "使い放題MAXプランなら月額1,100円割引、スマホミニプラン5G/4Gなら月額550円割引です。家族最大10回線まで適用されます。",
          },
        },
        {
          "@type": "Question",
          name: "auスマートバリューの対象光回線は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "auひかり、ビッグローブ光、So-net光、eo光、コミュファ光、メガエッグ、ピカラ光、BBIQ、J:COMなど幅広い光回線が対象です。",
          },
        },
        {
          "@type": "Question",
          name: "auスマートバリューの適用条件は何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "対象の光回線の契約に加え、ひかり電話（月額550円）への加入が必要です。ひかり電話の料金を差し引いてもセット割の方が大きいので実質プラスになります。",
          },
        },
        {
          "@type": "Question",
          name: "UQモバイルでもauスマートバリューは使えますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "UQモバイルの場合は「自宅セット割 インターネットコース」が適用されます。トクトクプラン・ミニミニプランで最大1,100円割引です。条件はauスマートバリューと同じです。",
          },
        },
        {
          "@type": "Question",
          name: "povoはauスマートバリューの対象ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "いいえ、povoはauスマートバリューの対象外です。povoユーザーはGMOとくとくBB光など月額料金の安い光回線を選ぶ方がお得です。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "セット割ガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "auスマートバリュー完全ガイド" },
      ],
    },
  ],
};

const discountTable = [
  { plan: "使い放題MAX 5G/4G", data: "無制限", discount: "1,100円/月" },
  { plan: "使い放題MAX 5G/4G（各種パック）", data: "無制限", discount: "1,100円/月" },
  { plan: "スマホミニプラン 5G/4G", data: "〜4GB", discount: "550円/月" },
  { plan: "povo", data: "トッピング制", discount: "対象外" },
];

const uqDiscountTable = [
  { plan: "トクトクプラン", data: "1GB〜15GB", discount: "1,100円/月" },
  { plan: "ミニミニプラン", data: "4GB", discount: "1,100円/月" },
  { plan: "コミコミプラン", data: "20GB", discount: "対象外" },
];

const targetHikari = [
  { name: "auひかり", area: "全国（一部除く）", feature: "独自回線で高速。実測520Mbps平均" },
  { name: "ビッグローブ光", area: "全国", feature: "光コラボ。auひかりエリア外の方に最適" },
  { name: "So-net光", area: "全国", feature: "光コラボ。キャッシュバックが充実" },
  { name: "eo光", area: "関西", feature: "関西限定。独自回線で高速・安い" },
  { name: "コミュファ光", area: "東海", feature: "東海限定。独自回線で高速" },
  { name: "メガエッグ", area: "中国", feature: "中国地方限定の電力系光回線" },
  { name: "ピカラ光", area: "四国", feature: "四国限定の電力系光回線" },
  { name: "BBIQ", area: "九州", feature: "九州限定の電力系光回線" },
];

const familySimulations = [
  { label: "1人（使い放題MAX）", monthly: 1100, annual: 13200 },
  { label: "夫婦2人（使い放題MAX×2）", monthly: 2200, annual: 26400 },
  { label: "家族3人（使い放題MAX×3）", monthly: 3300, annual: 39600 },
  { label: "家族4人（使い放題MAX×2 + ミニ×2）", monthly: 3300, annual: 39600 },
  { label: "家族5人（使い放題MAX×5）", monthly: 5500, annual: 66000 },
];

const faqs = [
  {
    q: "auスマートバリューの割引額はいくらですか？",
    a: "使い放題MAXプラン（5G/4G各種）なら月額1,100円割引、スマホミニプラン（5G/4G）なら月額550円割引です。この割引が家族最大10回線に適用されるため、家族で使うほどお得になります。割引は永年適用されます。",
  },
  {
    q: "auスマートバリューの対象光回線は？",
    a: "auひかりだけでなく、ビッグローブ光、So-net光、eo光、コミュファ光、メガエッグ、ピカラ光、BBIQ、J:COMなど幅広い光回線が対象です。auひかりが提供エリア外でも、他の対象光回線を利用すればセット割が使えます。",
  },
  {
    q: "auスマートバリューの適用条件は何ですか？",
    a: "対象の光回線の契約に加え、ひかり電話（月額550円）への加入が必要です。一見余計な出費に感じますが、セット割の割引額（550〜1,100円）の方が大きいため実質プラスになります。ひかり電話は固定電話として実際に使うこともできます。",
  },
  {
    q: "UQモバイルでもauスマートバリューは使えますか？",
    a: "UQモバイルの場合は「自宅セット割 インターネットコース」が適用されます。条件はauスマートバリューと同じ（対象光回線+ひかり電話）で、トクトクプラン・ミニミニプランで最大1,100円/月の割引が受けられます。コミコミプランは対象外です。",
  },
  {
    q: "povoはauスマートバリューの対象ですか？",
    a: "いいえ、povoはauスマートバリューの対象外です。povoは基本料0円のトッピング制で元々安いため、セット割なしでも通信費を抑えられます。光回線はGMOとくとくBB光（月額3,773円）など月額料金の安い回線を選ぶのがおすすめです。",
  },
];

const relatedPages = [
  { href: "/reviews/au-hikari/", label: "auひかりの口コミ・評判" },
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/articles/docomo-set/", label: "ドコモ光セット割完全ガイド" },
  { href: "/articles/softbank-set/", label: "おうち割光セット完全ガイド" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function AuSetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "セット割ガイド", href: "/articles/" }, { label: "auスマートバリュー完全ガイド" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年4月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            auスマートバリュー完全ガイド
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">auひかり×auスマホの割引</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            auスマートバリューの仕組みを徹底解説。プラン別の割引額・対象光回線一覧・適用条件・UQモバイルの自宅セット割との違いまで詳しく紹介します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">auスマートバリューとは？</h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-6 mb-8">
            <p className="text-[var(--color-text)] leading-relaxed">
              auスマートバリューは、auのスマホと対象の光回線をセットで利用することで、<strong>auスマホの月額料金から最大1,100円が永年割引</strong>される制度です。
              対象の光回線はauひかりだけでなく、<strong>ビッグローブ光やeo光など全国の幅広い光回線</strong>が含まれます。
              家族最大10回線まで割引が適用されるため、家族でauを使っている世帯ほどお得です。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">最大1,100円</div>
              <p className="text-sm text-[var(--color-text-light)]">使い放題MAXプランで毎月1,100円の永年割引が適用されます。</p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">最大10回線</div>
              <p className="text-sm text-[var(--color-text-light)]">家族最大10回線まで割引が適用。家族が多いほどお得です。</p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">豊富な対象回線</div>
              <p className="text-sm text-[var(--color-text-light)]">auひかり以外にもビッグローブ光、eo光等多数の光回線が対象。</p>
            </div>
          </div>
        </div>
      </section>

      {/* au割引額 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">auプラン別の割引額</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0 mb-8">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">プラン名</th>
                  <th className="px-4 py-3 text-center font-semibold">データ容量</th>
                  <th className="px-4 py-3 text-center font-semibold">割引額（税込/月）</th>
                </tr>
              </thead>
              <tbody>
                {discountTable.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 font-semibold text-[var(--color-text)]">{row.plan}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.data}</td>
                    <td className={`px-4 py-3 text-center font-bold ${row.discount === "対象外" ? "text-red-500" : "text-[var(--color-primary)]"}`}>{row.discount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">UQモバイル 自宅セット割の割引額</h3>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-accent)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">プラン名</th>
                  <th className="px-4 py-3 text-center font-semibold">データ容量</th>
                  <th className="px-4 py-3 text-center font-semibold">割引額（税込/月）</th>
                </tr>
              </thead>
              <tbody>
                {uqDiscountTable.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 font-semibold text-[var(--color-text)]">{row.plan}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.data}</td>
                    <td className={`px-4 py-3 text-center font-bold ${row.discount === "対象外" ? "text-red-500" : "text-[var(--color-primary)]"}`}>{row.discount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 対象光回線 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">対象の光回線一覧</h2>
          <div className="space-y-4">
            {targetHikari.map((h, i) => (
              <div key={i} className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4 flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="sm:w-1/4">
                  <p className="font-bold text-[var(--color-text)]">{h.name}</p>
                </div>
                <div className="sm:w-1/4">
                  <span className="text-xs px-2 py-1 bg-[var(--color-primary-light)] text-[var(--color-primary)] rounded">{h.area}</span>
                </div>
                <div className="sm:w-1/2">
                  <p className="text-sm text-[var(--color-text-light)]">{h.feature}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 上記以外にもJ:COM等のCATV回線も対象です。詳細はau公式サイトでご確認ください。
          </p>
        </div>
      </section>

      {/* 家族シミュレーション */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">家族人数別の節約シミュレーション</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">家族構成</th>
                  <th className="px-4 py-3 text-right font-semibold">月額割引合計</th>
                  <th className="px-4 py-3 text-right font-semibold">年間節約額</th>
                </tr>
              </thead>
              <tbody>
                {familySimulations.map((sim, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 text-[var(--color-text)]">{sim.label}</td>
                    <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">{sim.monthly.toLocaleString()}円</td>
                    <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">{sim.annual.toLocaleString()}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ ひかり電話（月額550円）の料金は含まれていません。</p>
        </div>
      </section>

      {/* 適用条件・注意点 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">適用条件と注意点</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
              <div>
                <p className="text-sm font-bold text-[var(--color-text)]">対象光回線の契約</p>
                <p className="text-sm text-[var(--color-text-light)] mt-1">auひかり、ビッグローブ光、eo光などの対象光回線を契約していること。</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
              <div>
                <p className="text-sm font-bold text-[var(--color-text)]">ひかり電話への加入（月額550円）</p>
                <p className="text-sm text-[var(--color-text-light)] mt-1">ドコモ光セット割と異なり、ひかり電話への加入が必要です。ただしセット割の割引額（550〜1,100円）の方が大きいため実質プラスです。</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
              <div>
                <p className="text-sm font-bold text-[var(--color-text)]">対象プランの利用</p>
                <p className="text-sm text-[var(--color-text-light)] mt-1">au: 使い放題MAX/スマホミニプラン。UQ: トクトクプラン/ミニミニプラン。povo・UQコミコミプランは対象外です。</p>
              </div>
            </div>
          </div>
          <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>注意：</strong>auスマートバリューは自動適用されません。光回線の開通後、auショップまたはMy auから別途申し込みが必要です。忘れると割引が適用されないので注意してください。
            </p>
          </div>
        </div>
      </section>

      {/* auひかりエリア外の場合 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">auひかりがエリア外の場合</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              auひかりは関西・東海の戸建てや一部マンションでは提供されていません。しかし、auスマートバリューは<strong>auひかり以外の光回線でも適用可能</strong>です。
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                <p className="text-sm text-[var(--color-text)]"><strong>全国：</strong>ビッグローブ光、So-net光（光コラボ回線のため全国で利用可能）</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                <p className="text-sm text-[var(--color-text)]"><strong>関西：</strong>eo光（独自回線で高速・月額料金も安い）</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                <p className="text-sm text-[var(--color-text)]"><strong>東海：</strong>コミュファ光（独自回線で高速）</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                <p className="text-sm text-[var(--color-text)]"><strong>中国：</strong>メガエッグ / <strong>四国：</strong>ピカラ光 / <strong>九州：</strong>BBIQ</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">よくある質問</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] overflow-hidden group">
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

      {/* おすすめの組み合わせ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">おすすめの組み合わせパターン</h2>
          <div className="space-y-4">
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">速度重視：au + auひかり</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">独自回線で実測520Mbps。速度を最重視するauユーザーに最適。セット割でスマホ代も毎月1,100円割引。</p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">コスパ重視：UQモバイル + ビッグローブ光</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">UQモバイル ミニミニプラン（1,078円/月）+ ビッグローブ光 + 自宅セット割でトータルコストを最小限に。全国対応。</p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">関西在住：au + eo光</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">auひかりが使えない関西エリアではeo光が最適。独自回線で高速・月額料金も安く、auスマートバリューも適用可能。</p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">東海在住：au + コミュファ光</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">東海エリアの方にはコミュファ光。独自回線で高速・安定しており、auスマートバリューも使えます。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              auスマートバリューは、対象の光回線が多く、auひかりがエリア外でもビッグローブ光やeo光で適用できる柔軟性が魅力です。使い放題MAXプランなら毎月1,100円、家族5人なら年間66,000円もの節約になります。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              ひかり電話（月額550円）への加入が条件ですが、セット割の割引額の方が大きいため実質プラスです。au・UQモバイルユーザーは、ぜひauスマートバリュー / 自宅セット割を活用して通信費を最適化しましょう。
            </p>
          </div>
        </div>
      </section>

      {/* 申し込み手順 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">auスマートバリューの申し込み手順</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">1</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">対象の光回線を契約する</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">auひかり、ビッグローブ光、eo光などの対象光回線を契約します。ひかり電話（月額550円）も同時に申し込みましょう。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">2</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">auスマートバリューを申し込む</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">光回線の開通後、auショップまたはMy auからauスマートバリューを申し込みます。家族分も含めて手続きが必要です。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">3</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">割引開始</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">申し込み翌月から割引が適用されます。永年割引なので、対象光回線を利用し続ける限り毎月割引されます。</p>
              </div>
            </div>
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
          <p className="text-sm text-emerald-100 mb-6">auひかりを含む主要光回線の月額料金・速度・セット割を比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
