import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "UQモバイル×光回線のおすすめ｜自宅セット割で安くする";
const pageDescription =
  "UQモバイルの自宅セット割に対応した光回線を徹底比較。auひかり・ビッグローブ光・So-net光など対象回線と割引額、トクトクプラン・ミニミニプラン別のコストシミュレーションを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/uqmobile-hikari/";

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
          name: "UQモバイルの自宅セット割とは？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "UQモバイルの自宅セット割は、対象の光回線やWiMAXを契約することでUQモバイルの月額料金が割引されるサービスです。トクトクプランで最大1,100円/月、ミニミニプランで1,100円/月の割引が受けられます。",
          },
        },
        {
          "@type": "Question",
          name: "自宅セット割の対象光回線はどれですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "auひかり、ビッグローブ光、So-net光プラス、@nifty光、eo光、コミュファ光、BBIQ光などが対象です。いずれも光電話の加入が条件となります。",
          },
        },
        {
          "@type": "Question",
          name: "UQモバイルのコミコミプランは自宅セット割の対象ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "いいえ、コミコミプラン（20GB）は自宅セット割の対象外です。割引対象はトクトクプラン（15GB）とミニミニプラン（4GB）のみです。",
          },
        },
        {
          "@type": "Question",
          name: "UQモバイルに最もおすすめの光回線は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "auひかりが最もおすすめです。独自回線で速度が速く、キャッシュバックも最大82,000円と高額。エリア外の場合はビッグローブ光が全国対応で次点のおすすめです。",
          },
        },
        {
          "@type": "Question",
          name: "自宅セット割は家族にも適用されますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、家族全員に適用されます。最大10回線まで割引可能で、家族が多いほどトータルの割引額が大きくなります。同居・別居は問いません。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "セット割ガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "UQモバイル×光回線のおすすめ" },
      ],
    },
  ],
};

const hikariOptions = [
  {
    rank: 1,
    name: "auひかり",
    mansion: "4,180円〜",
    house: "5,610円",
    speed: "520Mbps",
    cashback: "最大82,000円",
    point: "独自回線で速度が最速クラス。キャッシュバックも最高額。エリア内なら第一候補。",
    area: "一部エリア限定",
  },
  {
    rank: 2,
    name: "ビッグローブ光",
    mansion: "4,378円",
    house: "5,478円",
    speed: "250Mbps",
    cashback: "最大40,000円",
    point: "全国対応の光コラボ。auひかりエリア外の最有力候補。IPv6も無料対応。",
    area: "全国",
  },
  {
    rank: 3,
    name: "So-net光プラス",
    mansion: "4,928円",
    house: "6,138円",
    speed: "240Mbps",
    cashback: "最大50,000円",
    point: "v6プラス標準対応で速度安定。Wi-Fiルーター永年無料。月額はやや高め。",
    area: "全国",
  },
  {
    rank: 4,
    name: "@nifty光",
    mansion: "4,378円",
    house: "5,720円",
    speed: "220Mbps",
    cashback: "最大30,000円",
    point: "月額料金はビッグローブ光と同等。@niftyの各種サービスとの連携が可能。",
    area: "全国",
  },
];

const discountTable = [
  { plan: "トクトクプラン（15GB）", base: "3,465円", discount: "1,100円", after: "2,365円" },
  { plan: "ミニミニプラン（4GB）", base: "2,365円", discount: "1,100円", after: "1,265円" },
  { plan: "コミコミプラン（20GB）", base: "3,278円", discount: "対象外", after: "3,278円" },
];

const familySimulation = [
  { members: "1人", discount: "1,100円", yearly: "13,200円" },
  { members: "2人", discount: "2,200円", yearly: "26,400円" },
  { members: "3人", discount: "3,300円", yearly: "39,600円" },
  { members: "4人", discount: "4,400円", yearly: "52,800円" },
  { members: "5人", discount: "5,500円", yearly: "66,000円" },
];

const faqs = [
  {
    q: "UQモバイルの自宅セット割とは？",
    a: "対象の光回線やWiMAXを契約することでUQモバイルの月額料金が割引されるサービスです。トクトクプランで1,100円/月、ミニミニプランで1,100円/月の割引が受けられます。家族全員（最大10回線）に適用されます。",
  },
  {
    q: "自宅セット割の対象光回線はどれですか？",
    a: "auひかり、ビッグローブ光、So-net光プラス、@nifty光、eo光（関西）、コミュファ光（東海）、BBIQ光（九州）、メガ・エッグ光（中国）、ピカラ光（四国）など。いずれも光電話（月額550円）の加入が条件です。",
  },
  {
    q: "UQモバイルのコミコミプランは自宅セット割の対象ですか？",
    a: "いいえ、コミコミプラン（20GB/月額3,278円）は自宅セット割の対象外です。コミコミプランは元々10分かけ放題込みの料金設定のため割引対象外となっています。",
  },
  {
    q: "UQモバイルに最もおすすめの光回線は？",
    a: "auひかりが最もおすすめです。独自回線で速度が速く、キャッシュバックも最大82,000円と最高額。auひかりエリア外の場合は全国対応のビッグローブ光が次点のおすすめです。",
  },
  {
    q: "自宅セット割は家族にも適用されますか？",
    a: "はい、家族全員（最大10回線）に適用されます。同居・別居は問いません。50歳以上の方は別住所でも対象、50歳未満で別住所の場合は別途条件があります。",
  },
];

const relatedPages = [
  { href: "/articles/au-set/", label: "auスマートバリュー完全ガイド" },
  { href: "/reviews/au-hikari/", label: "auひかりの口コミ・評判" },
  { href: "/reviews/biglobe-hikari/", label: "ビッグローブ光の口コミ・評判" },
  { href: "/articles/povo-hikari/", label: "povo×光回線のおすすめ" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function UqmobileHikariPage() {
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
              { label: "セット割ガイド", href: "/articles/" },
              { label: "UQモバイル×光回線のおすすめ" },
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
            UQモバイル×光回線のおすすめ
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">自宅セット割で安くする</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            UQモバイルの自宅セット割で月額最大1,100円割引。対応光回線の比較と、トクトクプラン・ミニミニプラン別のコストシミュレーションで最適な組み合わせを見つけましょう。
          </p>
        </div>
      </section>

      {/* 自宅セット割の仕組み */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            UQモバイル自宅セット割の仕組み
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0 mb-6">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">プラン</th>
                  <th className="px-3 py-3 text-center font-semibold">通常月額</th>
                  <th className="px-3 py-3 text-center font-semibold">割引額/月</th>
                  <th className="px-3 py-3 text-center font-semibold">割引後月額</th>
                </tr>
              </thead>
              <tbody>
                {discountTable.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.plan}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.base}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.discount}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50 rounded-lg border border-amber-200 p-4">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              <strong>適用条件：</strong>対象の光回線 + 光電話（月額550円）の加入が必要です。光電話代を差し引いても、家族2人以上なら確実にお得になります。コミコミプランは対象外なのでご注意ください。
            </p>
          </div>
        </div>
      </section>

      {/* 家族人数別シミュレーション */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            家族人数別の割引額シミュレーション
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">家族人数</th>
                  <th className="px-3 py-3 text-center font-semibold">月額割引合計</th>
                  <th className="px-3 py-3 text-center font-semibold">年間割引合計</th>
                </tr>
              </thead>
              <tbody>
                {familySimulation.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.members}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.discount}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.yearly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 全員がトクトクプランまたはミニミニプランの場合。光電話代550円/月を差し引くと、実質的な割引は「割引合計 - 550円」になります。
          </p>
        </div>
      </section>

      {/* おすすめ光回線 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            UQモバイルの自宅セット割対象おすすめ光回線
          </h2>
          <div className="space-y-6">
            {hikariOptions.map((item) => (
              <div key={item.rank} className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="bg-[var(--color-primary)] px-6 py-3 flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[var(--color-primary)] text-sm font-bold">
                    {item.rank}
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <span className="ml-auto text-xs text-emerald-100 bg-white/20 px-2 py-1 rounded">{item.area}</span>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">マンション月額</p>
                      <p className="text-sm font-bold text-[var(--color-text)]">{item.mansion}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">戸建て月額</p>
                      <p className="text-sm font-bold text-[var(--color-text)]">{item.house}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">実測速度</p>
                      <p className="text-sm font-bold text-[var(--color-text)]">{item.speed}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">キャッシュバック</p>
                      <p className="text-sm font-bold text-[var(--color-text)]">{item.cashback}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.point}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* コストシミュレーション */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            UQモバイル + 光回線のトータルコスト比較
          </h2>
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-4">ミニミニプラン（4GB）の場合</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--color-section-bg)]">
                      <th className="px-3 py-2 text-left font-semibold text-[var(--color-text)]">光回線</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">スマホ（割引後）</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">光回線+電話</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">合計</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">auひかり</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">1,265円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">4,730円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">5,995円</td>
                    </tr>
                    <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">ビッグローブ光</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">1,265円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">4,928円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">6,193円</td>
                    </tr>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">GMOとくとくBB光（割引なし）</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">2,365円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">3,773円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">6,138円</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-[var(--color-text-light)]">
                ※ マンションタイプの場合。自宅セット割ありの方がセット割なしのGMO光と比べてもコスパが良い。
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-4">トクトクプラン（15GB）の場合</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--color-section-bg)]">
                      <th className="px-3 py-2 text-left font-semibold text-[var(--color-text)]">光回線</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">スマホ（割引後）</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">光回線+電話</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">合計</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">auひかり</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">2,365円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">4,730円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">7,095円</td>
                    </tr>
                    <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">ビッグローブ光</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">2,365円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">4,928円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">7,293円</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* セット割の申し込み手順 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            自宅セット割の申し込み手順
          </h2>
          <div className="space-y-4">
            {[
              { step: 1, title: "対象の光回線を契約", desc: "auひかり、ビッグローブ光などの対象光回線と光電話を契約します。既に契約済みの場合はこのステップは不要です。" },
              { step: 2, title: "UQモバイルの契約情報を確認", desc: "自分と家族のUQモバイル契約情報（電話番号・契約者名）を確認します。プランがトクトクまたはミニミニであることを確認してください。" },
              { step: 3, title: "自宅セット割を申し込み", desc: "UQスポット・au Style・auショップ、またはMy UQ mobileから自宅セット割の申し込みが可能です。家族分も同時に申し込めます。" },
              { step: 4, title: "割引適用開始", desc: "申し込みの翌月から割引が適用されます。毎月のUQモバイル料金から自動的に割引されます。" },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-4 bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4">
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
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            UQモバイル×光回線のよくある質問
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden group"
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
                className="block bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4 hover:bg-[#f8fafb] transition-colors"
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
            UQモバイルの自宅セット割対応光回線を含む主要回線を比較できます。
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
