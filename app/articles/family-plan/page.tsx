import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "家族向け光回線×スマホのセット割最適化｜人数別シミュレーション";
const pageDescription =
  "家族の人数・スマホキャリア別に光回線のセット割を最適化。2人〜5人家族の月額料金シミュレーション、ドコモ・au・ソフトバンク別のおすすめ組み合わせを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/family-plan/";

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
          name: "家族で使うのに最もお得な光回線とスマホの組み合わせは？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "家族の人数とスマホキャリアによります。ドコモ家族ならドコモ光（セット割最大1,100円×家族全員）、au家族ならauひかり（スマートバリュー最大1,100円×家族全員）、ソフトバンク家族ならソフトバンク光（おうち割最大1,100円×家族全員）が基本です。",
          },
        },
        {
          "@type": "Question",
          name: "家族全員バラバラのキャリアの場合はどうすべき？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "セット割が使えないため、月額料金が最も安いGMOとくとくBB光（マンション3,773円）がおすすめです。または家族で同じキャリアに統一してセット割を活用する方がトータルでお得になるケースもあります。",
          },
        },
        {
          "@type": "Question",
          name: "家族何人からセット割がお得になりますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "1人でもセット割はお得ですが、2人以上になると光電話代（月額550円）を差し引いても確実にプラスになります。家族4人以上なら年間5万円以上の節約効果があります。",
          },
        },
        {
          "@type": "Question",
          name: "離れて暮らす家族もセット割の対象ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "多くの場合、離れて暮らす家族も対象になります。ドコモ光セット割は三親等内の家族が対象、auスマートバリューは50歳以上の別住所家族が対象です。各社の条件を確認しましょう。",
          },
        },
        {
          "@type": "Question",
          name: "格安SIMの家族にも光回線のセット割はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "UQモバイル（自宅セット割）とワイモバイル（おうち割 光セット）には光回線とのセット割があります。ahamo・povo・LINEMOなどのオンライン専用プランにはセット割はありません。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "お役立ちガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "家族向け光回線×スマホのセット割最適化" },
      ],
    },
  ],
};

const carrierCombinations = [
  {
    carrier: "ドコモ",
    hikari: "ドコモ光",
    hikariPrice: "M: 4,400円 / H: 5,720円",
    discount: "最大1,100円/人/月",
    condition: "eximo / irumo 3GB以上",
    note: "ファミリー割引グループ内の家族全員に適用（最大20回線）",
  },
  {
    carrier: "au",
    hikari: "auひかり / ビッグローブ光",
    hikariPrice: "M: 4,180円〜 / H: 5,478円〜",
    discount: "最大1,100円/人/月",
    condition: "使い放題MAX 5G/4G",
    note: "光電話（550円/月）の加入が必要。最大10回線。",
  },
  {
    carrier: "ソフトバンク",
    hikari: "ソフトバンク光",
    hikariPrice: "M: 4,180円 / H: 5,720円",
    discount: "最大1,100円/人/月",
    condition: "メリハリ無制限+ / ミニフィットプラン+",
    note: "光BBユニット等のオプション（550円/月）が必要。最大10回線。",
  },
  {
    carrier: "UQモバイル",
    hikari: "auひかり / ビッグローブ光",
    hikariPrice: "M: 4,180円〜 / H: 5,478円〜",
    discount: "最大1,100円/人/月",
    condition: "トクトク / ミニミニ",
    note: "光電話（550円/月）の加入が必要。コミコミプランは対象外。",
  },
  {
    carrier: "ワイモバイル",
    hikari: "ソフトバンク光",
    hikariPrice: "M: 4,180円 / H: 5,720円",
    discount: "最大1,650円/人/月",
    condition: "シンプル2 S/M/L",
    note: "光BBユニット等のオプション（550円/月）が必要。最大10回線。",
  },
];

const familySimulations = [
  {
    size: "2人家族",
    scenarios: [
      { combo: "ドコモ eximo×2 + ドコモ光", monthly: "14,920円", note: "スマホ4,980円×2 + 光4,400円 + セット割-2,200円 + 光電話550円" },
      { combo: "UQミニミニ×2 + ビッグローブ光", monthly: "7,558円", note: "スマホ1,265円×2 + 光4,378円 + 光電話550円 + セット割適用済" },
      { combo: "ahamo×2 + GMO光", monthly: "9,713円", note: "スマホ2,970円×2 + 光3,773円（セット割なし）" },
    ],
  },
  {
    size: "4人家族",
    scenarios: [
      { combo: "ドコモ eximo×4 + ドコモ光", monthly: "24,070円", note: "スマホ4,980円×4 + 光4,400円 + セット割-4,400円 + 光電話550円 + みんなドコモ割-4,400円" },
      { combo: "UQミニミニ×4 + auひかり", monthly: "10,990円", note: "スマホ1,265円×4 + 光4,180円 + 光電話550円 + セット割適用済" },
      { combo: "LINEMO×4 + GMO光", monthly: "7,733円", note: "スマホ990円×4 + 光3,773円（セット割なし）" },
    ],
  },
];

const faqs = [
  {
    q: "家族で使うのに最もお得な光回線とスマホの組み合わせは？",
    a: "コスパ最優先なら「LINEMOミニプラン（990円）×家族人数 + GMOとくとくBB光（3,773円）」が最安です。ただしデータ容量が3GBと少なめ。バランス重視なら「UQモバイル ミニミニプラン + auひかり or ビッグローブ光」が割引後1,265円/人とコスパ抜群です。",
  },
  {
    q: "家族全員バラバラのキャリアの場合はどうすべき？",
    a: "セット割が使えないため月額料金最安のGMOとくとくBB光（マンション3,773円）がおすすめです。または家族で同じキャリアに統一してセット割を活用する方がトータルでお得になるケースも。4人家族なら年間52,800円の差になることもあります。",
  },
  {
    q: "家族何人からセット割がお得になりますか？",
    a: "光電話代（月額550円）を考慮しても、セット割1,100円/人なら1人でも550円お得。2人以上なら月1,650円以上、4人なら月3,850円以上お得になります。家族が多いほどメリットが大きくなります。",
  },
  {
    q: "離れて暮らす家族もセット割の対象ですか？",
    a: "ドコモは三親等内の家族（同居・別居問わず）が対象。auは同居家族＋50歳以上の別住所家族が対象。ソフトバンクは同居家族＋別住所の家族（確認書類が必要）が対象です。大学生の一人暮らし等でも適用されるケースが多いです。",
  },
  {
    q: "格安SIMの家族にも光回線のセット割はありますか？",
    a: "UQモバイル（自宅セット割：最大1,100円/人）とワイモバイル（おうち割：最大1,650円/人）にはセット割があります。ahamo・povo・LINEMOなどのオンライン専用プランにはセット割はないため、月額が安い光回線を選びましょう。",
  },
];

const relatedPages = [
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/articles/docomo-set/", label: "ドコモ光セット割ガイド" },
  { href: "/articles/au-set/", label: "auスマートバリューガイド" },
  { href: "/articles/softbank-set/", label: "おうち割 光セットガイド" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function FamilyPlanPage() {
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
              { label: "お役立ちガイド", href: "/articles/" },
              { label: "家族向け光回線×スマホのセット割最適化" },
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
            家族向け光回線×スマホのセット割最適化
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">人数別シミュレーション</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            家族の人数・スマホキャリアに合わせて光回線のセット割を最適化。2人〜5人家族のリアルな月額料金シミュレーションで最もお得な組み合わせが見つかります。
          </p>
        </div>
      </section>

      {/* キャリア別セット割一覧 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            キャリア別セット割対応表
          </h2>
          <div className="space-y-4">
            {carrierCombinations.map((item, i) => (
              <div key={i} className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-lg font-bold text-[var(--color-primary)]">{item.carrier}</h3>
                  <span className="text-xs bg-[var(--color-primary)] text-white px-2 py-0.5 rounded">割引 {item.discount}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-[var(--color-text-light)]">対応光回線</p>
                    <p className="font-semibold text-[var(--color-text)]">{item.hikari}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-light)]">光回線月額</p>
                    <p className="font-semibold text-[var(--color-text)]">{item.hikariPrice}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-light)]">対象プラン</p>
                    <p className="font-semibold text-[var(--color-text)]">{item.condition}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-light)]">備考</p>
                    <p className="font-semibold text-[var(--color-text)]">{item.note}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 人数別シミュレーション */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            家族人数別コストシミュレーション（マンションの場合）
          </h2>
          <div className="space-y-8">
            {familySimulations.map((group, gi) => (
              <div key={gi}>
                <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">{group.size}</h3>
                <div className="overflow-x-auto -mx-4 sm:mx-0">
                  <table className="w-full min-w-[600px] border-collapse text-sm">
                    <thead>
                      <tr className="bg-[var(--color-primary)] text-white">
                        <th className="px-3 py-3 text-left font-semibold">組み合わせ</th>
                        <th className="px-3 py-3 text-center font-semibold">月額合計</th>
                        <th className="px-3 py-3 text-left font-semibold">内訳</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.scenarios.map((s, si) => (
                        <tr key={si} className={`border-b border-[var(--color-border)] ${si % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                          <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{s.combo}</td>
                          <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{s.monthly}</td>
                          <td className="px-3 py-3 text-xs text-[var(--color-text-light)]">{s.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込表示。マンションタイプの光回線料金で計算。実際の料金はプランや割引条件により異なります。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* 家族構成別おすすめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            家族構成別のおすすめ戦略
          </h2>
          <div className="space-y-4">
            <div className="bg-[var(--color-primary-light)] rounded-lg border border-[var(--color-primary)]/20 p-6">
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-3">コスト最優先の家族</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-2">
                全員をUQモバイル ミニミニプラン（4GB）に統一し、auひかり or ビッグローブ光で自宅セット割を適用。1人あたり月額1,265円という破格の料金に。
              </p>
              <p className="text-sm text-[var(--color-primary)] font-bold">
                4人家族の場合：月額10,990円（光回線込み）
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
              <h3 className="text-base font-bold text-[#2563eb] mb-3">データ容量も重視する家族</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-2">
                ドコモ eximoプラン + ドコモ光の組み合わせ。無制限プランでセット割1,100円/人＋みんなドコモ割1,100円/人の二重割引。データを気にせず使えます。
              </p>
              <p className="text-sm text-[#2563eb] font-bold">
                4人家族の場合：月額24,070円（光回線込み・無制限）
              </p>
            </div>
            <div className="bg-amber-50 rounded-lg border border-amber-200 p-6">
              <h3 className="text-base font-bold text-amber-700 mb-3">キャリアがバラバラの家族</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-2">
                セット割が使えないため、月額最安のGMOとくとくBB光を選択。各自が好きなキャリア・プランを使いつつ、光回線のコストを最小化。
              </p>
              <p className="text-sm text-amber-700 font-bold">
                光回線のみ：月額3,773円（マンション）
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* セット割を最大化するコツ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            セット割を最大化する5つのコツ
          </h2>
          <div className="space-y-4">
            {[
              { num: 1, title: "家族全員のキャリアを統一する", desc: "セット割は家族全員に適用されるため、全員が同じキャリアグループ（ドコモ/au・UQ/ソフトバンク・ワイモバイル）に揃えるのが最も効果的です。" },
              { num: 2, title: "離れて暮らす家族も登録する", desc: "別居の家族（大学生の子ども、両親など）もセット割の対象になるケースが多いです。忘れずに家族割引グループに登録しましょう。" },
              { num: 3, title: "光電話は必須と考える", desc: "au・ソフトバンク系のセット割は光電話（月額550円）が条件。家族2人以上なら割引額が光電話代を大きく上回ります。" },
              { num: 4, title: "格安SIMへの乗り換えも検討", desc: "大手キャリアのままセット割を使うより、UQモバイルやワイモバイルに乗り換えた方がトータルで安くなるケースが多いです。" },
              { num: 5, title: "定期的にプランを見直す", desc: "家族構成の変化（子どもの独立など）やキャリアの新プラン登場時に見直しを。より有利な組み合わせが見つかることがあります。" },
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-4 bg-white rounded-lg border border-[var(--color-border)] p-4">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold shrink-0">
                  {item.num}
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
            家族向け光回線のよくある質問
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

      {/* 子供のスマホとセット割 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            子供のスマホデビューとセット割の活用
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6 mb-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              子供がスマホデビューする際、親と同じキャリアグループに揃えることでセット割の恩恵を最大化できます。格安SIMでも十分な場合が多いため、以下を参考にしてください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-sm">
                <thead>
                  <tr className="bg-[var(--color-primary)] text-white">
                    <th className="px-3 py-2 text-left font-semibold">親の光回線</th>
                    <th className="px-3 py-2 text-center font-semibold">子供におすすめ</th>
                    <th className="px-3 py-2 text-center font-semibold">月額（割引後）</th>
                    <th className="px-3 py-2 text-center font-semibold">データ容量</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">ドコモ光</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">irumo 3GB</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">980円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">3GB</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                    <td className="px-3 py-2 text-[var(--color-text)]">auひかり</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">UQモバイル ミニミニ</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">1,265円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">4GB</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">ソフトバンク光</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">ワイモバイル S</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">1,078円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">4GB</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-[var(--color-text-light)]">
              ※ 子供のスマホ代も1,000円前後に抑えつつ、家族全体でセット割を最大化できます。
            </p>
          </div>
          <div className="bg-amber-50 rounded-lg border border-amber-200 p-4">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              <strong>注意：</strong>キッズ携帯はセット割の対象外の場合があります。スマホプランに加入していることがセット割適用の条件です。各キャリアの条件を事前に確認しましょう。
            </p>
          </div>
        </div>
      </section>

      {/* 見直しのタイミング */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            通信費を見直すべきタイミング
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { timing: "子供のスマホデビュー時", desc: "家族回線を追加するチャンス。セット割の対象回線にまとめることでトータルコストを最適化。" },
              { timing: "子供の独立・進学時", desc: "家族の人数が減るとセット割のメリットが小さくなる場合も。プランの見直しを検討。" },
              { timing: "光回線の更新月", desc: "違約金なしで乗り換えられるタイミング。より条件の良い光回線がないか確認。" },
              { timing: "新しい料金プラン発表時", desc: "各キャリアの新プラン発表時は見直しの好機。特に格安SIMの値下げは要チェック。" },
              { timing: "引越し時", desc: "光回線を新規契約するチャンス。キャッシュバックを活用して初期費用を回収。" },
              { timing: "年に1回の定期見直し", desc: "毎年同じ月に通信費全体を見直す習慣をつけると、無駄な出費を防げます。" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] p-4">
                <h3 className="font-bold text-sm text-[var(--color-primary)] mb-1">{item.timing}</h3>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.desc}</p>
              </div>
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
            家族に最適な光回線を見つけよう
          </h2>
          <p className="text-sm text-emerald-100 mb-6">
            主要光回線の月額料金・セット割・キャッシュバックを比較して最適な一社を見つけましょう。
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
