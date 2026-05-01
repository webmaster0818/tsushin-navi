import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "光回線の契約期間・違約金ガイド｜損しない解約タイミング";
const pageDescription =
  "光回線の契約期間と違約金を徹底解説。主要光回線の更新月・解約金一覧、損しない解約タイミングの見極め方、違約金を0円にする方法まで詳しく紹介します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/contract-tips/";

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
          name: "光回線の違約金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "2022年7月の法改正以降、違約金の上限は月額料金1ヶ月分相当になりました。例えばドコモ光マンションなら4,180円、戸建てなら5,500円です。",
          },
        },
        {
          "@type": "Question",
          name: "光回線の更新月はいつですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "多くの光回線は2年契約で、24ヶ月目〜26ヶ月目が更新月です。この3ヶ月間は違約金なしで解約できます。My ページやサポートで確認できます。",
          },
        },
        {
          "@type": "Question",
          name: "違約金を0円にする方法はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "更新月に解約する、縛りなしの光回線に乗り換える、違約金負担キャンペーンのある光回線に乗り換える、の3つの方法があります。",
          },
        },
        {
          "@type": "Question",
          name: "工事費の残債とは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実質無料の工事費は36回分割で毎月割引されます。36ヶ月以内に解約すると、残りの未割引分を一括で支払う必要があります。これが工事費の残債です。",
          },
        },
        {
          "@type": "Question",
          name: "契約期間の縛りがない光回線はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GMOとくとくBB光は契約期間の縛りなし・違約金0円です。enひかりも同様に縛りなしです。ただし工事費の実質無料の適用条件は確認が必要です。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "お役立ちガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "光回線の契約期間・違約金ガイド" },
      ],
    },
  ],
};

const penaltyData = [
  { name: "ドコモ光", contract: "2年", renewal: "24〜26ヶ月目", penaltyM: "4,180円", penaltyH: "5,500円", constructionDebt: "なし（完全無料）" },
  { name: "ソフトバンク光", contract: "2年", renewal: "24〜26ヶ月目", penaltyM: "4,180円", penaltyH: "5,720円", constructionDebt: "最大31,680円" },
  { name: "auひかり", contract: "2年/3年", renewal: "24〜26/36〜38ヶ月目", penaltyM: "2,730円", penaltyH: "4,730円", constructionDebt: "最大41,250円" },
  { name: "NURO光", contract: "2年/3年", renewal: "24〜26/36〜38ヶ月目", penaltyM: "3,850円", penaltyH: "3,850円", constructionDebt: "最大44,000円" },
  { name: "ビッグローブ光", contract: "2年/3年", renewal: "24〜26/36〜38ヶ月目", penaltyM: "3,360円", penaltyH: "4,230円", constructionDebt: "最大28,600円" },
  { name: "So-net光", contract: "2年", renewal: "24〜26ヶ月目", penaltyM: "3,480円", penaltyH: "4,580円", constructionDebt: "最大26,400円" },
  { name: "GMOとくとくBB光", contract: "なし", renewal: "いつでも", penaltyM: "0円", penaltyH: "0円", constructionDebt: "最大26,400円" },
  { name: "楽天ひかり", contract: "2年", renewal: "24〜26ヶ月目", penaltyM: "4,180円", penaltyH: "5,280円", constructionDebt: "最大22,000円" },
];

const faqs = [
  {
    q: "光回線の違約金はいくらですか？",
    a: "2022年7月の電気通信事業法改正以降、違約金の上限は月額料金1ヶ月分相当に制限されました。ドコモ光マンションなら4,180円、auひかりマンションなら2,730円です。以前は10,000円以上かかることもありましたが、現在は大幅に安くなっています。",
  },
  {
    q: "光回線の更新月はいつですか？",
    a: "2年契約の場合、利用開始月を1ヶ月目として24〜26ヶ月目の3ヶ月間が更新月です。この期間内に解約すれば違約金はかかりません。各光回線のマイページや電話サポートで正確な更新月を確認できます。",
  },
  {
    q: "違約金を0円にする方法はありますか？",
    a: "3つの方法があります。(1)更新月に解約する (2)GMOとくとくBB光など縛りなしの光回線に乗り換える (3)ソフトバンク光の「あんしん乗り換えキャンペーン」など違約金負担キャンペーンのある光回線に乗り換える。",
  },
  {
    q: "工事費の残債とは何ですか？",
    a: "「実質無料」の工事費は分割払い（36回など）にして同額を毎月割引する仕組みです。36ヶ月以内に解約すると、残りの未割引分を一括請求されます。例えば工事費26,400円で12ヶ月目に解約した場合、残り24ヶ月分の17,600円が残債として請求されます。",
  },
  {
    q: "契約期間の縛りがない光回線はありますか？",
    a: "GMOとくとくBB光（マンション3,773円・戸建て4,818円）は契約期間の縛りなし・違約金0円です。月額料金も業界最安クラスなので、縛りが嫌な方に最もおすすめです。ただし工事費の実質無料は36ヶ月利用が条件です。",
  },
];

const relatedPages = [
  { href: "/articles/campaign-guide/", label: "キャッシュバック・キャンペーン比較" },
  { href: "/articles/moving-guide/", label: "引っ越し時の光回線手続き" },
  { href: "/articles/cost-saving/", label: "通信費節約の完全ガイド" },
  { href: "/reviews/gmo-hikari/", label: "GMOとくとくBB光の口コミ" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function ContractTipsPage() {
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
              { label: "契約期間・違約金ガイド" },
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
            光回線の契約期間・違約金ガイド
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">損しない解約タイミング</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            光回線の契約期間・違約金・工事費残債の仕組みを分かりやすく解説。更新月の確認方法から、違約金を0円にする方法まで、損しないためのポイントをまとめました。
          </p>
        </div>
      </section>

      {/* 2022年法改正のポイント */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            法改正で違約金が大幅に安くなった
          </h2>
          <div className="bg-[var(--color-primary-light)] rounded-lg border border-[var(--color-primary)]/20 p-6 mb-6">
            <h3 className="text-base font-bold text-[var(--color-primary)] mb-3">2022年7月 電気通信事業法改正のポイント</h3>
            <ul className="space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">1</span>
                違約金の上限が<strong>月額料金1ヶ月分相当</strong>に制限
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">2</span>
                初期契約解除制度（8日間のクーリングオフ的制度）の維持
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">3</span>
                契約前の説明義務の強化
              </li>
            </ul>
            <p className="mt-3 text-xs text-[var(--color-text-light)]">
              ※ 2022年6月30日以前に契約した場合は旧規定（違約金10,000円以上）が適用されるケースがあります。
            </p>
          </div>
        </div>
      </section>

      {/* 違約金一覧 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            主要光回線の契約期間・違約金一覧
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[800px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">契約期間</th>
                  <th className="px-3 py-3 text-center font-semibold">更新月</th>
                  <th className="px-3 py-3 text-center font-semibold">違約金（M）</th>
                  <th className="px-3 py-3 text-center font-semibold">違約金（H）</th>
                  <th className="px-3 py-3 text-center font-semibold">工事費残債</th>
                </tr>
              </thead>
              <tbody>
                {penaltyData.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.name}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.contract}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.renewal}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.penaltyM}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.penaltyH}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.constructionDebt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ M=マンション、H=戸建て。工事費残債は36ヶ月以内の解約時に発生する最大額。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* 解約時の費用の考え方 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            解約時にかかる費用の全体像
          </h2>
          <div className="space-y-4">
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-3">解約時の費用 = 違約金 + 工事費残債 + 撤去費用</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                  <p className="text-xs text-[var(--color-text-light)]">違約金</p>
                  <p className="text-lg font-bold text-[var(--color-text)]">0円〜5,720円</p>
                  <p className="text-xs text-[var(--color-text-light)] mt-1">更新月なら0円</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                  <p className="text-xs text-[var(--color-text-light)]">工事費残債</p>
                  <p className="text-lg font-bold text-[var(--color-text)]">0円〜44,000円</p>
                  <p className="text-xs text-[var(--color-text-light)] mt-1">36ヶ月利用で0円</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                  <p className="text-xs text-[var(--color-text-light)]">撤去費用</p>
                  <p className="text-lg font-bold text-[var(--color-text)]">0円〜31,680円</p>
                  <p className="text-xs text-[var(--color-text-light)] mt-1">光コラボは通常不要</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 違約金を0円にする方法 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            違約金を0円にする3つの方法
          </h2>
          <div className="space-y-4">
            {[
              { num: 1, title: "更新月に解約する", desc: "最もシンプルな方法。2年契約なら24〜26ヶ月目の3ヶ月間が更新月です。マイページやサポートで更新月を確認し、カレンダーにリマインダーを設定しましょう。", cost: "0円" },
              { num: 2, title: "縛りなしの光回線に乗り換える", desc: "GMOとくとくBB光は契約期間の縛りなし・違約金0円。乗り換え先として最有力です。次回以降の更新月を気にする必要がなくなります。", cost: "0円（乗り換え先）" },
              { num: 3, title: "違約金負担キャンペーンを活用する", desc: "ソフトバンク光「あんしん乗り換えキャンペーン」（最大100,000円還元）やauひかり「乗り換えスタートサポート」（最大30,000円還元）を利用して、違約金を実質0円にできます。", cost: "実質0円" },
            ].map((item) => (
              <div key={item.num} className="bg-white rounded-lg border border-[var(--color-border)] p-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold shrink-0">
                    {item.num}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-sm text-[var(--color-text)]">{item.title}</h3>
                      <span className="text-xs text-[var(--color-primary)] font-bold bg-[var(--color-primary-light)] px-2 py-0.5 rounded">{item.cost}</span>
                    </div>
                    <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 更新月の確認方法 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            更新月の確認方法
          </h2>
          <div className="space-y-4">
            {[
              { provider: "ドコモ光", method: "My docomo > 契約内容・手続き > 契約プランの確認" },
              { provider: "ソフトバンク光", method: "My SoftBank > 契約内容の確認 > 更新月の確認" },
              { provider: "auひかり", method: "My au > 契約内容 > 契約更新月" },
              { provider: "ビッグローブ光", method: "BIGLOBE マイページ > 契約情報 > 契約期間" },
              { provider: "So-net光", method: "So-net マイページ > 契約情報" },
              { provider: "NURO光", method: "マイページ > 契約情報 > 契約更新月" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4">
                <span className="font-bold text-sm text-[var(--color-primary)] shrink-0 w-32">{item.provider}</span>
                <p className="text-sm text-[var(--color-text)]">{item.method}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-[var(--color-text-light)]">
            ※ 電話サポートでも確認できます。各社の問い合わせ窓口に「更新月を確認したい」と伝えてください。
          </p>
        </div>
      </section>

      {/* 初期契約解除制度 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            初期契約解除制度（8日間キャンセル）
          </h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6 mb-6">
            <h3 className="text-base font-bold text-[var(--color-primary)] mb-3">契約書面を受け取ってから8日以内なら無条件で解約可能</h3>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              電気通信事業法に基づく「初期契約解除制度」により、契約書面の受領日を含めて8日以内であれば、違約金なしで契約を解除できます。クーリングオフに似た制度です。
            </p>
            <div className="space-y-2 text-sm text-[var(--color-text)]">
              <div className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                違約金は発生しない
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                書面（ハガキ等）で通知するだけでOK
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-500 font-bold mt-0.5 shrink-0">!</span>
                工事費や事務手数料は請求される場合がある
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-500 font-bold mt-0.5 shrink-0">!</span>
                8日を過ぎると通常の解約扱いになる
              </div>
            </div>
          </div>
          <div className="bg-amber-50 rounded-lg border border-amber-200 p-4">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              <strong>活用シーン：</strong>開通後に速度が想定より遅い、サービス内容が説明と異なる、冷静に考えて別の光回線の方が良いと判断した場合などに利用できます。
            </p>
          </div>
        </div>
      </section>

      {/* 契約前の確認チェックリスト */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            光回線契約前の確認チェックリスト
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-3">
              {[
                "月額料金（マンション/戸建て）を確認した",
                "契約期間（2年/3年/なし）を確認した",
                "更新月以外の違約金額を確認した",
                "工事費の支払い方法（完全無料/実質無料）を確認した",
                "実質無料の場合、何ヶ月で完済になるか確認した",
                "キャッシュバックの金額と受け取り条件を確認した",
                "不要なオプション加入が条件に含まれていないか確認した",
                "スマホのセット割が適用されるか確認した",
                "IPv6（IPoE）に対応しているか確認した",
                "解約時の撤去費用が必要か確認した",
              ].map((item, i) => (
                <label key={i} className="flex items-start gap-3 text-sm text-[var(--color-text)] cursor-pointer">
                  <span className="w-5 h-5 border-2 border-[var(--color-border)] rounded mt-0.5 shrink-0 flex items-center justify-center text-xs">
                  </span>
                  {item}
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            契約期間・違約金のよくある質問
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

      {/* まとめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            損しないための契約・解約のポイントまとめ
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4 text-sm text-[var(--color-text)]">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p>法改正により違約金は月額料金1ヶ月分相当に制限。以前より気軽に乗り換え可能に。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p>工事費の残債が最大の注意点。「実質無料」の仕組みを理解して、36ヶ月未満での解約時は残債額を確認。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p>更新月（24〜26ヶ月目）はカレンダーに必ず記録。違約金0円で解約・乗り換えのチャンス。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p>縛りなしの光回線（GMOとくとくBB光）なら、いつでも違約金0円で解約可能。更新月を気にする必要なし。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">5</span>
                <p>違約金負担キャンペーン（ソフトバンク光最大100,000円）を活用すれば、実質負担0円で乗り換え可能。</p>
              </div>
            </div>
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
            縛りなし・違約金なしの光回線もあります
          </h2>
          <p className="text-sm text-emerald-100 mb-6">
            主要光回線の契約条件・料金・速度を比較して最適な一社を見つけましょう。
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
