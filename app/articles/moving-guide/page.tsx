import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "引っ越し時の光回線手続きガイド｜解約・移転・新規契約の判断";
const pageDescription =
  "引っ越し時の光回線の手続き方法を解説。今の回線を移転するか、解約して新規契約するかの判断基準、手続きのタイミング、違約金を避ける方法など、引っ越しに必要な情報をまとめました。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/moving-guide/";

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
          name: "引っ越し時に光回線は移転と新規契約どちらがお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "新規契約の方がお得な場合が多いです。新規契約ならキャッシュバックや工事費無料キャンペーンが適用されるため。ただし現在の回線の違約金がかかる場合は、移転の方が安くなることもあります。",
          },
        },
        {
          "@type": "Question",
          name: "引っ越しの何日前に光回線の手続きをすべきですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "引っ越しの1〜2ヶ月前に手続きを始めるのがおすすめです。新規工事には2〜4週間かかるため、引っ越し直後からネットが使えるよう余裕を持って申し込みましょう。",
          },
        },
        {
          "@type": "Question",
          name: "光回線の移転手続きはどうすればいいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "現在契約中の光回線の公式サイトまたはサポートに連絡し、移転手続きを申し込みます。移転先でも同じ回線が使えるか、移転工事費はいくらかを確認しましょう。移転工事費は通常9,900円〜19,800円程度です。",
          },
        },
        {
          "@type": "Question",
          name: "違約金を払わずに光回線を乗り換える方法はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "多くの光回線では、他社からの乗り換え時に違約金を負担するキャンペーンがあります。例えばソフトバンク光は最大10万円、auひかりは最大30,000円の違約金還元キャンペーンを実施しています。",
          },
        },
        {
          "@type": "Question",
          name: "引っ越し先でインターネットが使えない期間はどうすればいいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "モバイルWi-Fiのレンタルがおすすめです。1日単位でレンタルできるサービスもあり、光回線が開通するまでの間のつなぎとして使えます。一部の光回線では開通待ちの間、モバイルWi-Fiを無料で貸し出してくれます。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "お役立ちガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "引っ越し時の光回線手続きガイド" },
      ],
    },
  ],
};

const decisionFactors = [
  { factor: "新規契約キャッシュバック", transfer: "なし", newContract: "最大72,000円", winner: "new" },
  { factor: "工事費", transfer: "9,900〜19,800円", newContract: "実質無料（キャンペーン）", winner: "new" },
  { factor: "違約金", transfer: "なし", newContract: "3,000〜16,500円（更新月なら0円）", winner: "transfer" },
  { factor: "手続きの手間", transfer: "少ない（1社に連絡）", newContract: "やや多い（解約+新規申込）", winner: "transfer" },
  { factor: "ネットが使えない期間", transfer: "短い（数日〜1週間）", newContract: "やや長い（2〜4週間）", winner: "transfer" },
  { factor: "回線の見直し機会", transfer: "なし（同じ回線を継続）", newContract: "あり（最適な回線を選べる）", winner: "new" },
];

const timeline = [
  { timing: "2ヶ月前", task: "引っ越し先のエリア確認・光回線の比較検討", detail: "引っ越し先の住所で利用可能な光回線を確認。スマホのセット割を考慮して最適な回線を選びましょう。" },
  { timing: "1〜1.5ヶ月前", task: "新しい光回線に申し込み", detail: "新規契約の場合はこの時期に申し込み。工事日を引っ越し日に合わせて予約しましょう。" },
  { timing: "2〜3週間前", task: "現在の光回線の解約連絡", detail: "解約日を引っ越し日に合わせて設定。日割り計算になるか、月末解約になるかを確認。" },
  { timing: "1週間前", task: "引っ越し先の工事日確定・準備", detail: "工事日の確認、立ち会い者の手配。ルーターやONUの返却方法も確認しておきましょう。" },
  { timing: "引っ越し当日〜", task: "旧居の機器返却・新居の工事・開通", detail: "旧居のONU・ルーターを返却（着払い）。新居で開通工事、設定後すぐに利用開始。" },
];

const cancelPenalties = [
  { provider: "ドコモ光", penalty: "戸建て 5,500円 / マンション 4,180円", renewal: "2年ごと" },
  { provider: "ソフトバンク光", penalty: "戸建て 5,720円 / マンション 4,180円", renewal: "2年ごと" },
  { provider: "auひかり", penalty: "戸建て 4,730円 / マンション 2,290円", renewal: "2年ごと（戸建ては3年も）" },
  { provider: "NURO光", penalty: "3,850円（3年契約）", renewal: "3年ごと" },
  { provider: "GMOとくとくBB光", penalty: "0円（契約期間なし）", renewal: "なし" },
  { provider: "ビッグローブ光", penalty: "戸建て 4,230円 / マンション 3,360円", renewal: "3年ごと" },
];

const faqs = [
  {
    q: "引っ越し時に光回線は移転と新規契約どちらがお得ですか？",
    a: "多くの場合、新規契約の方がお得です。理由は(1)キャッシュバック（最大72,000円）がもらえる、(2)工事費が実質無料になるキャンペーン、(3)最適な回線に乗り換えるチャンス。ただし、現回線の更新月でない場合は違約金がかかるため、「キャッシュバック額 − 違約金」で計算してから判断しましょう。",
  },
  {
    q: "引っ越しの何日前に光回線の手続きをすべきですか？",
    a: "1〜2ヶ月前がベストです。新規工事は通常2〜4週間かかりますが、引っ越しシーズン（3〜4月）は1ヶ月以上かかることも。早めに申し込めば引っ越し当日に開通工事ができ、ネットが使えない期間をゼロにできます。",
  },
  {
    q: "光回線の移転手続きはどうすればいいですか？",
    a: "契約中の光回線のマイページまたはサポートに連絡し、移転手続きを申し込みます。移転先の住所・希望工事日を伝えると、移転先でのエリア確認と工事日程の調整をしてくれます。移転工事費は9,900円〜19,800円程度ですが、キャンペーンで無料になることもあります。",
  },
  {
    q: "違約金を払わずに光回線を乗り換える方法はありますか？",
    a: "方法は3つ。(1)更新月に解約する（違約金0円）、(2)違約金負担キャンペーンがある光回線に乗り換える（ソフトバンク光は最大10万円、auひかりは最大30,000円）、(3)契約期間の縛りがない光回線（GMOとくとくBB光、enひかり）を選ぶ。引っ越しの予定がある方は縛りなし回線がおすすめです。",
  },
  {
    q: "引っ越し先でインターネットが使えない期間はどうすればいいですか？",
    a: "モバイルWi-Fiレンタルがおすすめ。1日数百円でレンタルできるサービスがあります。また、NURO光やSo-net光など一部の光回線では開通待ちの間にモバイルWi-Fiを無料で貸し出してくれます。スマホのテザリングも短期間なら選択肢です。",
  },
];

const relatedPages = [
  { href: "/articles/apartment-wifi/", label: "マンション・アパートのWiFiおすすめ" },
  { href: "/articles/contract-tips/", label: "光回線の契約期間・違約金ガイド" },
  { href: "/articles/campaign-guide/", label: "キャッシュバック・キャンペーン比較" },
  { href: "/articles/living-alone/", label: "一人暮らし向け光回線の選び方" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function MovingGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "お役立ちガイド", href: "/articles/" }, { label: "引っ越し時の光回線手続きガイド" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            引っ越し時の光回線手続きガイド
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">解約・移転・新規契約の判断</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            引っ越しで光回線をどうするか迷っている方へ。移転・解約・新規契約の判断基準、手続きのスケジュール、違約金を避ける方法を解説します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">移転 vs 新規契約：比較表</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">比較項目</th>
                  <th className="px-4 py-3 text-center font-semibold">移転（継続）</th>
                  <th className="px-4 py-3 text-center font-semibold">解約→新規契約</th>
                </tr>
              </thead>
              <tbody>
                {decisionFactors.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 font-semibold text-[var(--color-text)]">{row.factor}</td>
                    <td className={`px-4 py-3 text-center ${row.winner === "transfer" ? "text-[var(--color-primary)] font-bold" : "text-[var(--color-text)]"}`}>{row.transfer}</td>
                    <td className={`px-4 py-3 text-center ${row.winner === "new" ? "text-[var(--color-primary)] font-bold" : "text-[var(--color-text)]"}`}>{row.newContract}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>判断の目安：</strong>キャッシュバック額（最大72,000円）が違約金＋移転工事費を上回るなら新規契約の方がお得。更新月が近い方、より速い回線に乗り換えたい方は新規契約がおすすめです。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">引っ越し光回線スケジュール</h2>
          <div className="space-y-6">
            {timeline.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-24 shrink-0">
                  <span className="inline-block px-3 py-1 text-xs font-bold text-white bg-[var(--color-primary)] rounded-full">{step.timing}</span>
                </div>
                <div className="bg-white rounded-lg border border-[var(--color-border)] p-4 flex-1">
                  <h3 className="text-base font-bold text-[var(--color-text)]">{step.task}</h3>
                  <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">主要光回線の違約金一覧</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">光回線</th>
                  <th className="px-4 py-3 text-center font-semibold">違約金</th>
                  <th className="px-4 py-3 text-center font-semibold">更新月</th>
                </tr>
              </thead>
              <tbody>
                {cancelPenalties.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 font-semibold text-[var(--color-text)]">{row.provider}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.penalty}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.renewal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ 2022年7月以降の契約は違約金が月額料金1ヶ月分以下に法改正されています。上記は新ルール適用後の金額です。</p>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">違約金負担キャンペーンがある光回線</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]"><strong>ソフトバンク光（あんしん乗り換えキャンペーン）：</strong>他社の違約金・撤去費用を最大10万円還元。業界最大の違約金負担額です。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]"><strong>auひかり（乗りかえスタートサポート）：</strong>他社の違約金を最大30,000円還元。au・UQモバイルユーザーにおすすめ。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]"><strong>GMOとくとくBB光：</strong>他社の違約金負担は最大60,000円。さらに工事費実質無料＋キャッシュバック最大72,000円。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">引っ越し時の光回線に関するよくある質問</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：引っ越し時の光回線選びの結論</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              引っ越しは光回線を見直す絶好のチャンスです。新規契約ならキャッシュバック（最大72,000円）と工事費無料キャンペーンが使えるため、多くの場合は解約→新規契約の方がお得です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              手続きは引っ越しの1〜2ヶ月前に始めるのが理想。違約金が気になる方は、違約金負担キャンペーンがある光回線（ソフトバンク光・auひかり・GMOとくとくBB光）を選べば実質負担なしで乗り換えられます。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              今後も引っ越しの可能性がある方は、契約期間の縛りがないGMOとくとくBB光やenひかりを選んでおくと、次回の引っ越し時に違約金の心配がなくなります。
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
          <p className="text-sm text-emerald-100 mb-6">引っ越し先で使える光回線の月額料金・速度・キャッシュバックを比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
