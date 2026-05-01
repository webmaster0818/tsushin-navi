import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "光回線の契約期間・違約金ガイド｜損しない解約タイミング";
const pageDescription =
  "光回線の契約期間の仕組みと違約金の金額を解説。更新月の確認方法、損しない解約タイミング、違約金を0円にする方法など、契約・解約で知っておくべきポイントを網羅します。";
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
          name: "光回線の契約期間はどれくらいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "一般的には2年（24ヶ月）または3年（36ヶ月）の自動更新契約です。契約期間なしのプランもありますが、月額料金が割高になるか、GMOとくとくBB光のように縛りなしでも安い回線もあります。",
          },
        },
        {
          "@type": "Question",
          name: "光回線の違約金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "2022年7月以降の契約は月額料金1ヶ月分が上限です。例えばドコモ光マンションなら4,180円、auひかりマンションなら2,290円です。2022年6月以前の契約は旧ルールが適用され、最大16,500円程度の場合があります。",
          },
        },
        {
          "@type": "Question",
          name: "更新月はいつですか？確認方法は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "更新月は契約満了月とその翌月・翌々月の3ヶ月間が一般的です。各光回線のマイページで確認できます。更新月に解約すれば違約金は0円です。",
          },
        },
        {
          "@type": "Question",
          name: "違約金を払わずに解約する方法はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "方法は3つ。(1)更新月に解約する、(2)違約金負担キャンペーンがある他社に乗り換える、(3)契約期間の縛りがない光回線（GMOとくとくBB光、enひかり）を最初から選ぶ。",
          },
        },
        {
          "@type": "Question",
          name: "工事費の残債がある状態で解約するとどうなりますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "工事費の分割払いが残っている場合、残債が一括で請求されます。例えば工事費26,400円を36回分割で支払い中の12ヶ月目に解約すると、残り24回分の17,600円が請求されます。違約金とは別に発生するので注意が必要です。",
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

const penaltyTable = [
  { provider: "ドコモ光", period: "2年", penalty: "戸建て 5,500円 / マンション 4,180円", renewal: "24〜26ヶ月目", constructionDebt: "なし（工事費完全無料）" },
  { provider: "ソフトバンク光", period: "2年", penalty: "戸建て 5,720円 / マンション 4,180円", renewal: "24〜26ヶ月目", constructionDebt: "最大31,680円（分割残債）" },
  { provider: "auひかり", period: "2年/3年", penalty: "戸建て 4,730円 / マンション 2,290円", renewal: "24〜26ヶ月目", constructionDebt: "最大41,250円（分割残債）" },
  { provider: "NURO光", period: "3年", penalty: "3,850円", renewal: "37〜39ヶ月目", constructionDebt: "最大44,000円（分割残債）" },
  { provider: "GMOとくとくBB光", period: "なし", penalty: "0円", renewal: "いつでも", constructionDebt: "最大26,400円（分割残債）" },
  { provider: "ビッグローブ光", period: "3年", penalty: "戸建て 4,230円 / マンション 3,360円", renewal: "36〜38ヶ月目", constructionDebt: "最大28,600円（分割残債）" },
  { provider: "enひかり", period: "なし", penalty: "0円", renewal: "いつでも", constructionDebt: "なし（初回払い切り）" },
];

const cancelCosts = [
  { timing: "12ヶ月目（更新月外）", penalty: "5,500円", constructionDebt: "14,666円",撤去費: "0円", total: "20,166円" },
  { timing: "24ヶ月目（更新月）", penalty: "0円", constructionDebt: "7,333円", 撤去費: "0円", total: "7,333円" },
  { timing: "36ヶ月目（工事費完済後）", penalty: "5,500円", constructionDebt: "0円", 撤去費: "0円", total: "5,500円" },
  { timing: "48ヶ月目（更新月＋工事費完済）", penalty: "0円", constructionDebt: "0円", 撤去費: "0円", total: "0円" },
];

const faqs = [
  {
    q: "光回線の契約期間はどれくらいですか？",
    a: "2年または3年の自動更新が一般的です。ドコモ光・ソフトバンク光・auひかり（マンション）は2年、NURO光・ビッグローブ光は3年。GMOとくとくBB光やenひかりは契約期間なし（縛りなし）で、いつ解約しても違約金0円です。",
  },
  {
    q: "光回線の違約金はいくらですか？",
    a: "2022年7月の電気通信事業法改正により、違約金は月額料金1ヶ月分が上限になりました。ドコモ光マンションなら4,180円、ソフトバンク光マンションなら4,180円です。2022年6月以前の契約は旧ルール（最大16,500円等）が適用されるため、契約時期の確認が重要です。",
  },
  {
    q: "更新月はいつですか？確認方法は？",
    a: "更新月は契約満了月を含む前後3ヶ月間（2年契約なら24〜26ヶ月目）です。確認方法：ドコモ光はMy docomo、auひかりはMy au、ソフトバンク光はMy SoftBank、NURO光はマイページ。各社のマイページにログインすると契約更新月が確認できます。",
  },
  {
    q: "違約金を払わずに解約する方法はありますか？",
    a: "3つの方法があります。(1)更新月に解約する（違約金0円）、(2)違約金負担キャンペーンがある他社に乗り換える（ソフトバンク光は最大10万円還元）、(3)最初から縛りなし回線を選ぶ（GMOとくとくBB光・enひかり）。引っ越しの多い方は(3)がおすすめです。",
  },
  {
    q: "工事費の残債がある状態で解約するとどうなりますか？",
    a: "工事費の分割残債は一括請求されます。違約金とは別に発生する費用なので要注意。例えばNURO光の場合、工事費44,000円を36回分割で支払い中の12ヶ月目に解約すると、残24回分の約29,333円が請求されます。工事費が「完全無料」のドコモ光なら解約時に残債はありません。",
  },
];

const relatedPages = [
  { href: "/articles/campaign-guide/", label: "キャッシュバック・キャンペーン比較" },
  { href: "/articles/moving-guide/", label: "引っ越し時の光回線手続きガイド" },
  { href: "/articles/cost-saving/", label: "通信費節約テクニック" },
  { href: "/articles/living-alone/", label: "一人暮らし向け光回線の選び方" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function ContractTipsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "お役立ちガイド", href: "/articles/" }, { label: "光回線の契約期間・違約金ガイド" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            光回線の契約期間・違約金ガイド
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">損しない解約タイミング</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            光回線の契約期間・違約金・更新月の仕組みを解説。解約時に損しないための知識と、違約金0円で乗り換える方法を紹介します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">主要光回線の契約期間・違約金一覧</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[800px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">契約期間</th>
                  <th className="px-3 py-3 text-center font-semibold">違約金</th>
                  <th className="px-3 py-3 text-center font-semibold">更新月</th>
                  <th className="px-3 py-3 text-center font-semibold">工事費残債</th>
                </tr>
              </thead>
              <tbody>
                {penaltyTable.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{row.provider}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.period}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.penalty}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.renewal}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.constructionDebt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ 2022年7月以降の新規契約に適用される金額です。それ以前の契約は旧ルール（違約金最大16,500円等）が適用されます。</p>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">解約タイミング別コストシミュレーション</h2>
          <p className="text-sm text-[var(--color-text-light)] mb-4">例：ドコモ光（戸建て・2年契約・工事費22,000円を36回分割の場合）</p>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">解約タイミング</th>
                  <th className="px-3 py-3 text-center font-semibold">違約金</th>
                  <th className="px-3 py-3 text-center font-semibold">工事費残債</th>
                  <th className="px-3 py-3 text-center font-semibold">合計</th>
                </tr>
              </thead>
              <tbody>
                {cancelCosts.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 text-[var(--color-text)]">{row.timing}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.penalty}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.constructionDebt}</td>
                    <td className={`px-3 py-3 text-center font-bold ${row.total === "0円" ? "text-[var(--color-primary)]" : "text-[var(--color-text)]"}`}>{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-white rounded-lg border border-[var(--color-border)] p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>ベストタイミング：</strong>工事費の分割払いが完了した後の更新月（上記例では48ヶ月目）に解約すれば、違約金も工事費残債もゼロで解約できます。ドコモ光は工事費が完全無料なので、更新月（24ヶ月目）に解約すれば0円です。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">2022年7月の法改正で変わったこと</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">違約金の上限が「月額料金1ヶ月分」に</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">以前は10,000〜16,500円だった違約金が、月額料金1ヶ月分（3,000〜6,000円程度）に大幅引き下げ。</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">契約前の説明義務の強化</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">契約期間・違約金・工事費の残債について、契約前に書面で明示する義務が強化されました。</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">初期契約解除制度（8日間クーリングオフ）</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">契約書面を受け取った日から8日以内なら、違約金なしで契約を解除できます。工事前であれば工事費もかかりません。</p>
                </div>
              </div>
            </div>
            <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-700">
                <strong>注意：</strong>2022年6月以前に契約した方は旧ルールが適用されます。更新月を確認し、違約金が高額な場合は違約金負担キャンペーンのある光回線への乗り換えを検討してください。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">光回線の契約・違約金に関するよくある質問</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：損しない解約の結論</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              光回線の解約で損しないためには、(1)更新月を把握する、(2)工事費の残債を確認する、の2つが重要です。ベストなタイミングは「工事費完済後の更新月」で、この時期なら解約費用はゼロです。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              更新月以外に解約する場合は、違約金負担キャンペーンのある光回線に乗り換えれば実質負担ゼロで乗り換えられます。ソフトバンク光（最大10万円）やGMOとくとくBB光（最大60,000円）が対応しています。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              今後引っ越しや乗り換えの可能性がある方は、最初から契約期間の縛りがないGMOとくとくBB光やenひかりを選んでおくと、いつでも違約金0円で解約できます。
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
          <p className="text-sm text-emerald-100 mb-6">契約期間・違約金を含めた光回線の総合比較ができます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
