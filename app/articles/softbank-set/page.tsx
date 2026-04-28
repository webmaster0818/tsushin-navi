import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "おうち割光セット完全ガイド｜ソフトバンク光×スマホの割引";
const pageDescription =
  "おうち割光セットを徹底解説。ソフトバンク光×ソフトバンク/ワイモバイルの割引額・対象プラン・適用条件・必要なオプションまで。最大1,650円の割引を最大限活用する方法を紹介します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/softbank-set/";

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
          name: "おうち割光セットの割引額はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ソフトバンクのデータプランメリハリ無制限+なら月額1,100円割引。ワイモバイルのシンプル2 M/Lなら月額1,650円割引、シンプル2 Sなら月額1,100円割引です。",
          },
        },
        {
          "@type": "Question",
          name: "おうち割光セットに必要なオプションは？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "光BBユニット・Wi-Fiマルチパック・ひかり電話のオプションパック（月額550円）への加入が必要です。光BBユニットはIPv6高速通信に必要な機器です。",
          },
        },
        {
          "@type": "Question",
          name: "ワイモバイルでもおうち割は使えますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、ワイモバイルには「おうち割 光セット(A)」が適用されます。シンプル2 M/Lで月額1,650円、シンプル2 Sで月額1,100円の割引です。",
          },
        },
        {
          "@type": "Question",
          name: "NURO光でもおうち割は使えますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、NURO光でもソフトバンクの「おうち割光セット」が使えます。ただしNURO光でんわへの加入が条件です。ワイモバイルのおうち割光セット(A)はNURO光では適用できません。",
          },
        },
        {
          "@type": "Question",
          name: "LINEMOはおうち割の対象ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "いいえ、LINEMOはおうち割光セットの対象外です。LINEMOユーザーはGMOとくとくBB光など月額料金の安い光回線を選ぶのがおすすめです。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "セット割ガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "おうち割光セット完全ガイド" },
      ],
    },
  ],
};

const sbDiscountTable = [
  { plan: "データプランメリハリ無制限+", data: "無制限", discount: "1,100円/月" },
  { plan: "データプランミニフィット+", data: "〜3GB", discount: "1,100円/月" },
  { plan: "LINEMO", data: "3GB/20GB", discount: "対象外" },
];

const ymDiscountTable = [
  { plan: "シンプル2 L", data: "30GB", discount: "1,650円/月", afterPrice: "3,465円/月" },
  { plan: "シンプル2 M", data: "20GB", discount: "1,650円/月", afterPrice: "2,365円/月" },
  { plan: "シンプル2 S", data: "4GB", discount: "1,100円/月", afterPrice: "1,078円/月" },
];

const optionPack = [
  { name: "光BBユニット", normalPrice: "513円/月", description: "IPv6高速ハイブリッド接続に必要な専用ルーター。速度向上に必須。" },
  { name: "Wi-Fiマルチパック", normalPrice: "1,089円/月", description: "光BBユニットのWi-Fi機能を有効にするオプション。" },
  { name: "ひかり電話", normalPrice: "550円/月", description: "光回線を利用した固定電話サービス。" },
];

const faqs = [
  {
    q: "おうち割光セットの割引額はいくらですか？",
    a: "ソフトバンクのデータプランメリハリ無制限+なら月額1,100円割引です。ワイモバイルのシンプル2 M/Lプランなら月額1,650円割引、シンプル2 Sなら月額1,100円割引です。家族最大10回線まで適用されるため、家族3人ワイモバイル（シンプル2 M）なら毎月4,950円の割引になります。",
  },
  {
    q: "おうち割光セットに必要なオプションは？",
    a: "光BBユニット・Wi-Fiマルチパック・ひかり電話の3つが含まれる「オプションパック」（月額550円）への加入が必要です。個別に契約すると月額2,000円以上ですが、パックなら550円で利用できます。光BBユニットはIPv6高速通信に必須の機器なので、実質的に速度向上のためにも必要なものです。",
  },
  {
    q: "ワイモバイルでもおうち割は使えますか？",
    a: "はい、ワイモバイルには「おうち割 光セット(A)」が適用されます。シンプル2 M/Lで月額1,650円、シンプル2 Sで月額1,100円の割引で、ソフトバンクのおうち割よりも割引額が大きいのが特徴です。ワイモバイル×ソフトバンク光はコスパ最強の組み合わせです。",
  },
  {
    q: "NURO光でもおうち割は使えますか？",
    a: "はい、NURO光でもソフトバンクの「おうち割光セット」が使えます。ただしNURO光でんわ（月額330〜550円）への加入が条件です。なお、ワイモバイルの「おうち割光セット(A)」はNURO光では適用できません。ワイモバイルユーザーはソフトバンク光を選んでください。",
  },
  {
    q: "LINEMOはおうち割の対象ですか？",
    a: "いいえ、LINEMOはおうち割光セットの対象外です。LINEMOはミニプラン月額990円（3GB）、スマホプラン月額2,728円（20GB）と元々安いので、セット割なしでも十分お得です。光回線はGMOとくとくBB光（月額3,773円）を選ぶとトータルコストを最小限にできます。",
  },
];

const relatedPages = [
  { href: "/reviews/softbank-hikari/", label: "ソフトバンク光の口コミ・評判" },
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/articles/docomo-set/", label: "ドコモ光セット割完全ガイド" },
  { href: "/reviews/nuro-hikari/", label: "NURO光の口コミ・評判" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function SoftbankSetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "セット割ガイド", href: "/articles/" }, { label: "おうち割光セット完全ガイド" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年4月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            おうち割光セット完全ガイド
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">ソフトバンク光×スマホの割引</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            おうち割光セットの仕組みを徹底解説。ソフトバンク・ワイモバイルの割引額、必要なオプション、NURO光での適用可否まで詳しく紹介します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">おうち割光セットとは？</h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-6 mb-8">
            <p className="text-[var(--color-text)] leading-relaxed">
              おうち割光セットは、ソフトバンク光（またはNURO光）とソフトバンクスマホをセットで利用することで、<strong>スマホの月額料金から最大1,100円が永年割引</strong>される制度です。
              ワイモバイルには「おうち割光セット(A)」があり、<strong>最大1,650円/月</strong>とさらに大きな割引が受けられます。
              家族最大10回線まで適用され、<strong>ワイモバイル×ソフトバンク光は通信費を最も安く抑えられる組み合わせの一つ</strong>です。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">最大1,650円</div>
              <p className="text-sm text-[var(--color-text-light)]">ワイモバイル シンプル2 M/Lなら業界最大の1,650円/月割引。</p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">家族10回線</div>
              <p className="text-sm text-[var(--color-text-light)]">離れて暮らす家族も含め最大10回線まで割引が適用されます。</p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">2キャリア対応</div>
              <p className="text-sm text-[var(--color-text-light)]">ソフトバンクとワイモバイルの両方で割引が使えます。</p>
            </div>
          </div>
        </div>
      </section>

      {/* ソフトバンク割引額 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ソフトバンクプラン別の割引額</h2>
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
                {sbDiscountTable.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 font-semibold text-[var(--color-text)]">{row.plan}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.data}</td>
                    <td className={`px-4 py-3 text-center font-bold ${row.discount === "対象外" ? "text-red-500" : "text-[var(--color-primary)]"}`}>{row.discount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">ワイモバイル おうち割光セット(A)の割引額</h3>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-accent)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">プラン名</th>
                  <th className="px-4 py-3 text-center font-semibold">データ容量</th>
                  <th className="px-4 py-3 text-center font-semibold">割引額（税込/月）</th>
                  <th className="px-4 py-3 text-center font-semibold">割引後月額</th>
                </tr>
              </thead>
              <tbody>
                {ymDiscountTable.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 font-semibold text-[var(--color-text)]">{row.plan}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.data}</td>
                    <td className="px-4 py-3 text-center font-bold text-[var(--color-primary)]">{row.discount}</td>
                    <td className="px-4 py-3 text-center font-bold text-[var(--color-primary)]">{row.afterPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ 2026年4月時点の情報です。PayPayカード割（187円/月）は含んでいません。</p>
        </div>
      </section>

      {/* オプションパック */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">必要なオプションパック（月額550円）</h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4 mb-6">
            <p className="text-sm text-[var(--color-text)]">
              おうち割光セットの適用には、以下3つのオプションがセットになった「オプションパック」（月額550円）への加入が必要です。個別契約だと月額2,000円以上ですが、パックなら月額550円です。
            </p>
          </div>
          <div className="space-y-4">
            {optionPack.map((opt, i) => (
              <div key={i} className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-[var(--color-text)]">{opt.name}</h3>
                  <span className="text-xs text-[var(--color-text-light)]">単体: {opt.normalPrice}</span>
                </div>
                <p className="text-sm text-[var(--color-text-light)]">{opt.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-white rounded-lg border border-[var(--color-border)] p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>実質的な負担：</strong>オプションパック月額550円に対し、おうち割の割引は最大1,650円。差額の<strong>最大1,100円が純粋な節約分</strong>です。しかも光BBユニットはIPv6高速通信に必須の機器なので、速度面でもメリットがあります。
            </p>
          </div>
        </div>
      </section>

      {/* コスパシミュレーション */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ワイモバイル×ソフトバンク光のコスパ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <h3 className="text-base font-bold text-[var(--color-text)] mb-4">シンプル2 M（20GB）の場合</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-[var(--color-border)]">
                <span className="text-[var(--color-text)]">ワイモバイル シンプル2 M</span>
                <span className="text-[var(--color-text)] font-bold">4,015円/月</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[var(--color-border)]">
                <span className="text-[var(--color-text)]">ソフトバンク光（マンション）</span>
                <span className="text-[var(--color-text)] font-bold">4,180円/月</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[var(--color-border)]">
                <span className="text-[var(--color-text)]">オプションパック</span>
                <span className="text-[var(--color-text)] font-bold">+550円/月</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[var(--color-border)]">
                <span className="text-[var(--color-primary)] font-bold">おうち割光セット(A)</span>
                <span className="text-[var(--color-primary)] font-bold">-1,650円/月</span>
              </div>
              <div className="flex justify-between items-center py-2 bg-[var(--color-primary-light)] rounded px-3">
                <span className="text-[var(--color-text)] font-bold">合計</span>
                <span className="text-[var(--color-primary)] font-bold text-lg">7,095円/月</span>
              </div>
            </div>
            <p className="text-xs text-[var(--color-text-light)] mt-4">
              ※ 20GBのスマホ + 光回線がわずか月額7,095円。大手キャリア（eximo + ドコモ光 = 約10,600円）と比較して毎月3,500円以上お得です。
            </p>
          </div>
        </div>
      </section>

      {/* 家族シミュレーション */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">家族人数別の節約シミュレーション</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">家族構成</th>
                  <th className="px-4 py-3 text-right font-semibold">月額割引合計</th>
                  <th className="px-4 py-3 text-right font-semibold">年間節約額</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 text-[var(--color-text)]">1人（Y! シンプル2 M）</td>
                  <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">1,650円</td>
                  <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">19,800円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 text-[var(--color-text)]">夫婦2人（Y! シンプル2 M×2）</td>
                  <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">3,300円</td>
                  <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">39,600円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 text-[var(--color-text)]">家族3人（Y! シンプル2 M×3）</td>
                  <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">4,950円</td>
                  <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">59,400円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 text-[var(--color-text)]">家族4人（SB メリハリ×2 + Y! M×2）</td>
                  <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">5,500円</td>
                  <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">66,000円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ オプションパック（月額550円）の料金は含まれていません。</p>
        </div>
      </section>

      {/* NURO光での適用 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">NURO光でのおうち割適用について</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                <p className="text-sm text-[var(--color-text)]"><strong>ソフトバンクスマホ：</strong>NURO光でもおうち割光セットが適用可能。NURO光でんわ（月額330〜550円）への加入が条件。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-500 font-bold mt-0.5 shrink-0">×</span>
                <p className="text-sm text-[var(--color-text)]"><strong>ワイモバイル：</strong>NURO光ではおうち割光セット(A)は適用不可。ワイモバイルユーザーはソフトバンク光を選んでください。</p>
              </div>
            </div>
            <p className="text-sm text-[var(--color-text-light)] mt-4 leading-relaxed">
              速度を重視するソフトバンクユーザーならNURO光がおすすめですが、ワイモバイルユーザーはソフトバンク光一択です。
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

      {/* 申し込み手順 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">おうち割光セットの申し込み手順</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">1</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">ソフトバンク光を契約する</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">新規・転用・事業者変更のいずれでも申し込み可能。代理店経由なら最大37,000円のキャッシュバックも受けられます。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">2</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">オプションパックに加入する</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">光BBユニット・Wi-Fiマルチパック・ひかり電話のセット（月額550円）に加入します。ソフトバンク光の契約時に同時申し込みも可能です。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">3</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">おうち割光セットを申し込む</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">ソフトバンクショップまたはMy SoftBankから申し込みます。家族分も含めて手続きが必要です。ワイモバイルの場合はワイモバイルショップまたはMy Y!mobileから。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">4</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">割引開始</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">申し込み翌月から割引が適用されます。永年割引なので、ソフトバンク光を解約するまで毎月割引が続きます。</p>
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
              おうち割光セットは、ソフトバンク・ワイモバイルユーザーにとって最大限活用すべきセット割です。特にワイモバイルのシンプル2 M/Lプランで受けられる月額1,650円の割引は、3キャリアのセット割の中で最大金額です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              オプションパック（月額550円）が必要な点は他社にない負担ですが、光BBユニットはIPv6高速通信に必須の機器であり、速度面のメリットも大きいため実質的に損はしません。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              ワイモバイル シンプル2 M（20GB）+ ソフトバンク光（マンション）+ おうち割で月額7,095円は、20GB+光回線としてはトップクラスのコスパ。家族でワイモバイルを使えばさらにお得です。
            </p>
          </div>
        </div>
      </section>

      {/* 他社セット割との比較 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">他社セット割との比較</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">おうち割（SB）</th>
                  <th className="px-3 py-3 text-center font-semibold">おうち割(A)（Y!）</th>
                  <th className="px-3 py-3 text-center font-semibold">ドコモセット割</th>
                  <th className="px-3 py-3 text-center font-semibold">auスマバリ</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">最大割引</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">1,100円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">1,650円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">1,100円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">1,100円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">オプション</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">550円/月</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">550円/月</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">不要</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">550円/月</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">最大回線数</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">10回線</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">10回線</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">20回線</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">10回線</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ ワイモバイルのおうち割光セット(A)は、1人あたりの割引額が業界最大です。（2026年4月時点）</p>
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
          <p className="text-sm text-emerald-100 mb-6">ソフトバンク光を含む主要光回線の月額料金・速度・セット割を比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
