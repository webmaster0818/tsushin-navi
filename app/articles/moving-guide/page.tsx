import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "引っ越し時の光回線手続きガイド｜解約・移転・新規契約の判断";
const pageDescription =
  "引っ越し時の光回線の手続きを徹底解説。移転・解約・新規契約の判断基準、解約違約金を避けるコツ、引越し先で使えるおすすめ光回線の選び方まで、必要な手続きをステップごとに紹介します。";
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
          name: "引っ越し時の光回線は移転と解約+新規どちらがお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "多くの場合、解約+新規契約の方がお得です。新規契約のキャッシュバックで違約金を相殺でき、より安い光回線に乗り換えるチャンスにもなります。ただし工事費の残債がある場合は注意が必要です。",
          },
        },
        {
          "@type": "Question",
          name: "引っ越しの何日前に手続きすべきですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "移転の場合は引越しの1〜2ヶ月前、新規契約の場合は2〜3週間前に申し込むのがおすすめです。繁忙期（3〜4月）は工事の予約が取りにくいため、さらに早めの手続きが必要です。",
          },
        },
        {
          "@type": "Question",
          name: "光回線の撤去工事は必要ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "光コラボ（ドコモ光・ソフトバンク光など）の場合、通常は撤去工事不要です。auひかりの場合は撤去工事が必要になるケースがあり、撤去費用がかかる場合があります。NURO光も原則撤去が必要です。",
          },
        },
        {
          "@type": "Question",
          name: "引っ越し先で光回線が使えない場合はどうすればいいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ホームルーター（SoftBank Air、ドコモ home 5Gなど）やモバイルWi-Fiが代替手段になります。特にドコモ home 5Gは工事不要で下り最大4.2Gbpsの高速通信が可能です。",
          },
        },
        {
          "@type": "Question",
          name: "違約金を負担してくれる光回線はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ソフトバンク光の「あんしん乗り換えキャンペーン」では他社の違約金を最大100,000円まで還元してくれます。auひかりも乗り換えスタートサポートで最大30,000円の還元があります。",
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

const timelineData = [
  { period: "2ヶ月前", tasks: ["引越し先のエリア確認（光回線が使えるか）", "現在の契約内容を確認（契約期間・違約金・工事費残債）", "移転 or 解約+新規の判断"] },
  { period: "1ヶ月前", tasks: ["移転手続き or 新規光回線の申し込み", "引越し先の管理会社に工事可否を確認", "工事日の予約"] },
  { period: "2週間前", tasks: ["Wi-Fiルーターの返却準備（レンタルの場合）", "プロバイダのメールデータバックアップ", "引越し後すぐネットが必要ならモバイルWi-Fiのレンタルも検討"] },
  { period: "引越し当日", tasks: ["ONU・ルーターの梱包（移転の場合は持参）", "旧居の回線終端装置を取り外し"] },
  { period: "引越し後", tasks: ["新居で開通工事の立ち会い", "機器の接続・設定", "速度テストで正常に動作するか確認"] },
];

const judgmentTable = [
  { condition: "同じエリア内の引越し", recommendation: "移転", reason: "手続きが簡単。ただし移転工事費がかかる場合あり。" },
  { condition: "エリアをまたぐ引越し", recommendation: "解約+新規", reason: "移転できないケースが多い。新規キャッシュバックを活用。" },
  { condition: "更新月（違約金0円）", recommendation: "解約+新規", reason: "違約金なしで解約できるチャンス。より良い回線に乗り換え。" },
  { condition: "工事費の残債あり", recommendation: "要計算", reason: "残債額とキャッシュバック額を比較して判断。" },
  { condition: "スマホを変えた", recommendation: "解約+新規", reason: "新しいスマホに合ったセット割対応回線に変更すべき。" },
  { condition: "速度に不満なし", recommendation: "移転", reason: "現在の回線に満足なら移転が手軽。" },
];

const faqs = [
  {
    q: "引っ越し時の光回線は移転と解約+新規どちらがお得ですか？",
    a: "多くの場合、解約+新規契約の方がお得です。新規契約のキャッシュバック（最大65,000〜82,000円）で違約金や工事費残債を相殺でき、より安い光回線に乗り換えるチャンスにもなります。ただし手続きの手間が増えるため、手軽さを重視するなら移転も良い選択です。",
  },
  {
    q: "引っ越しの何日前に手続きすべきですか？",
    a: "移転の場合は引越しの1〜2ヶ月前、新規契約の場合は2〜3週間前に申し込むのがおすすめです。3月〜4月の繁忙期は工事が1〜2ヶ月待ちになることもあるため、年末年始までに手続きを開始すると安心です。",
  },
  {
    q: "光回線の撤去工事は必要ですか？",
    a: "光コラボ（ドコモ光・ソフトバンク光など）は通常撤去工事不要でONUの返却のみです。auひかりは撤去工事が必要な場合があり撤去費用（31,680円）がかかるケースがあります。NURO光も原則撤去が必要です。賃貸の場合は大家に確認しましょう。",
  },
  {
    q: "引っ越し先で光回線が使えない場合はどうすれば？",
    a: "ドコモ home 5G（月額4,950円・工事不要）やSoftBank Air（月額5,368円・工事不要）などのホームルーターが代替手段になります。光回線ほどの速度は出ませんが、工事不要でコンセントに挿すだけで使えます。",
  },
  {
    q: "違約金を負担してくれる光回線はありますか？",
    a: "ソフトバンク光の「あんしん乗り換えキャンペーン」は他社の違約金・撤去工事費を最大100,000円還元。auひかりの「乗り換えスタートサポート」は最大30,000円還元。これらを活用すれば違約金を実質0円にできます。",
  },
];

const relatedPages = [
  { href: "/articles/contract-tips/", label: "契約期間・違約金ガイド" },
  { href: "/articles/apartment-wifi/", label: "マンションのWiFiおすすめ" },
  { href: "/articles/campaign-guide/", label: "キャッシュバック・キャンペーン比較" },
  { href: "/articles/no-construction/", label: "工事不要のWiFi比較" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function MovingGuidePage() {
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
              { label: "引っ越し時の光回線手続きガイド" },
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
            引っ越し時の光回線手続きガイド
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">解約・移転・新規契約の判断</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            引っ越しが決まったら、光回線の手続きは早めに。移転・解約・新規契約のどれが最もお得か、手続きのタイムラインと判断基準をステップごとに解説します。
          </p>
        </div>
      </section>

      {/* タイムライン */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            引っ越し手続きのタイムライン
          </h2>
          <div className="space-y-4">
            {timelineData.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-24 shrink-0">
                  <span className="inline-block px-3 py-1 text-xs font-bold text-white bg-[var(--color-primary)] rounded-full">
                    {item.period}
                  </span>
                </div>
                <div className="flex-1 bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4">
                  <ul className="space-y-2">
                    {item.tasks.map((task, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                        <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">-</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 移転 vs 解約+新規の判断 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            移転 vs 解約+新規契約の判断基準
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">状況</th>
                  <th className="px-3 py-3 text-center font-semibold">おすすめ</th>
                  <th className="px-3 py-3 text-left font-semibold">理由</th>
                </tr>
              </thead>
              <tbody>
                {judgmentTable.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.condition}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.recommendation}</td>
                    <td className="px-3 py-3 text-[var(--color-text-light)]">{item.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 各社の移転・解約費用 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            主要光回線の移転・解約費用一覧
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">移転工事費</th>
                  <th className="px-3 py-3 text-center font-semibold">違約金</th>
                  <th className="px-3 py-3 text-center font-semibold">撤去費用</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "ドコモ光", move: "無料", penalty: "M: 4,180円 / H: 5,500円", remove: "不要" },
                  { name: "ソフトバンク光", move: "無料（キャンペーン）", penalty: "M: 4,180円 / H: 5,720円", remove: "不要" },
                  { name: "auひかり", move: "不可（解約+新規）", penalty: "M: 2,730円 / H: 4,730円", remove: "31,680円（要確認）" },
                  { name: "NURO光", move: "不可（解約+新規）", penalty: "3,850円", remove: "11,000円" },
                  { name: "GMOとくとくBB光", move: "無料", penalty: "なし（縛りなし）", remove: "不要" },
                  { name: "ビッグローブ光", move: "無料", penalty: "M: 3,360円 / H: 4,230円", remove: "不要" },
                ].map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.name}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.move}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.penalty}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.remove}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ M=マンション、H=戸建て。料金は税込。違約金は更新月以外の解約時。GMOとくとくBB光は契約期間の縛りなし。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* 違約金負担キャンペーン */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            違約金を負担してくれる光回線
          </h2>
          <div className="space-y-4">
            {[
              { name: "ソフトバンク光", campaign: "あんしん乗り換えキャンペーン", amount: "最大100,000円", detail: "他社の違約金・撤去工事費・端末残債を最大100,000円まで還元。普通為替で受け取り。" },
              { name: "auひかり", campaign: "乗り換えスタートサポート", amount: "最大30,000円", detail: "他社の違約金を最大30,000円まで還元。au PAY残高またはauウォレットで受け取り。" },
              { name: "NURO光", campaign: "解約金還元キャンペーン", amount: "最大60,000円", detail: "他社の違約金・工事費残債を最大60,000円まで還元。開通6ヶ月後にキャッシュバック。" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-base font-bold text-[var(--color-text)]">{item.name}</h3>
                  <span className="text-[var(--color-primary)] font-bold text-sm">{item.amount}</span>
                </div>
                <p className="text-xs text-[var(--color-primary)] font-semibold mb-2">{item.campaign}</p>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 引越し時のチェックリスト */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            引っ越し時の光回線チェックリスト
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-3">
              {[
                "現在の光回線の契約期間・更新月を確認した",
                "違約金・工事費残債の金額を把握した",
                "引越し先のエリアで使える光回線を調べた",
                "引越し先の管理会社に工事可否を確認した",
                "移転 or 解約+新規のどちらがお得か計算した",
                "新規契約の場合、キャッシュバック条件を確認した",
                "レンタル機器（ONU・ルーター）の返却方法を確認した",
                "プロバイダメールのデータをバックアップした",
                "引越し後のネット空白期間の対策を考えた（モバイルWi-Fiなど）",
                "工事の予約を入れた（繁忙期は早めに）",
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
            引っ越し時の光回線よくある質問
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

      {/* 引越しシーズンの注意点 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            引越しシーズン（3月〜4月）の注意点
          </h2>
          <div className="bg-amber-50 rounded-lg border border-amber-200 p-6 mb-6">
            <h3 className="text-base font-bold text-amber-700 mb-3">繁忙期は工事が1〜2ヶ月待ちになることも</h3>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              3月〜4月は引越しが集中するため、光回線の工事予約が非常に取りにくくなります。引越し後すぐにネット環境が必要な場合は、以下の対策を検討しましょう。
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex items-start gap-2">
                <span className="text-amber-700 font-bold mt-0.5 shrink-0">1</span>
                12月〜1月のうちに申し込みと工事予約を完了しておく
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-700 font-bold mt-0.5 shrink-0">2</span>
                工事完了まではモバイルWi-Fiのレンタル（日額500円程度〜）を活用する
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-700 font-bold mt-0.5 shrink-0">3</span>
                スマホのテザリングで一時的にしのぐ（大容量プランの場合）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-700 font-bold mt-0.5 shrink-0">4</span>
                ホームルーター（コンセントに挿すだけ）を緊急で契約する
              </li>
            </ul>
          </div>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
            <h3 className="text-base font-bold text-[var(--color-text)] mb-3">引越し時に光回線を乗り換えるメリット</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                <p className="text-sm font-bold text-[var(--color-primary)] mb-1">キャッシュバックを活用</p>
                <p className="text-xs text-[var(--color-text-light)]">新規契約で最大82,000円のキャッシュバック。違約金を相殺してお釣りが来ます。</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                <p className="text-sm font-bold text-[var(--color-primary)] mb-1">スマホに合わせた最適化</p>
                <p className="text-xs text-[var(--color-text-light)]">スマホを乗り換えた方は、新しいキャリアのセット割対応回線に変更するチャンスです。</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                <p className="text-sm font-bold text-[var(--color-primary)] mb-1">月額料金の見直し</p>
                <p className="text-xs text-[var(--color-text-light)]">GMOとくとくBB光など月額最安の回線に乗り換えれば、年間で数万円の節約に。</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                <p className="text-sm font-bold text-[var(--color-primary)] mb-1">速度の改善</p>
                <p className="text-xs text-[var(--color-text-light)]">独自回線（NURO光・auひかり）のエリアに引っ越す場合、速度の大幅アップが期待できます。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 引越し後のネット環境構築 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            引越し後のネット環境を素早く構築する方法
          </h2>
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-3">即日利用可能な選択肢</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--color-section-bg)]">
                      <th className="px-3 py-2 text-left font-semibold text-[var(--color-text)]">方法</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">月額目安</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">速度目安</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">工事</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">スマホテザリング</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">0円（プラン内）</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">20〜50Mbps</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)]">不要</td>
                    </tr>
                    <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">モバイルWi-Fiレンタル</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">3,000〜5,000円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">30〜100Mbps</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)]">不要</td>
                    </tr>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">ホームルーター</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">4,950〜5,368円</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">50〜200Mbps</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)]">不要</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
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
            引越し先で使える光回線をチェック
          </h2>
          <p className="text-sm text-emerald-100 mb-6">
            主要光回線の料金・速度・キャッシュバックを比較して最適な一社を見つけましょう。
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
