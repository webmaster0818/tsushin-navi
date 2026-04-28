import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "ドコモ光セット割完全ガイド｜対象プラン・割引額・条件";
const pageDescription =
  "ドコモ光セット割を徹底解説。対象プラン・割引額・適用条件・家族割との併用方法から、申し込み手順まで。ドコモスマホユーザーが光回線で最大限お得になる方法を紹介します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/docomo-set/";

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
          name: "ドコモ光セット割の割引額はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "eximoプランは月額1,100円割引、irumo 3GB/6GB/9GBは月額1,100円割引、irumo 0.5GBは対象外です。割引は永年適用されます。",
          },
        },
        {
          "@type": "Question",
          name: "ドコモ光セット割は家族にも適用されますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、ファミリー割引グループ内の家族全員（最大20回線）に適用されます。離れて暮らす家族も対象です。",
          },
        },
        {
          "@type": "Question",
          name: "ドコモ光セット割の適用条件は何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ドコモ光の契約と、対象のドコモスマホプラン（eximo・irumo）の利用が条件です。ひかり電話などのオプション加入は不要です。",
          },
        },
        {
          "@type": "Question",
          name: "ahamoはドコモ光セット割の対象ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "いいえ、ahamoはドコモ光セット割の対象外です。ahamoユーザーはGMOとくとくBB光など月額料金の安い光回線を選ぶ方がお得です。",
          },
        },
        {
          "@type": "Question",
          name: "ドコモ光セット割の申し込み方法は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ドコモショップ、ドコモインフォメーションセンター（電話）、My docomoから申し込みできます。ドコモ光の契約とファミリー割引グループの設定が必要です。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "セット割ガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "ドコモ光セット割完全ガイド" },
      ],
    },
  ],
};

const discountTable = [
  { plan: "eximo", data: "1GB〜無制限", discount: "1,100円/月" },
  { plan: "irumo 9GB", data: "9GB", discount: "1,100円/月" },
  { plan: "irumo 6GB", data: "6GB", discount: "1,100円/月" },
  { plan: "irumo 3GB", data: "3GB", discount: "1,100円/月" },
  { plan: "irumo 0.5GB", data: "0.5GB", discount: "対象外" },
  { plan: "ahamo", data: "20GB/100GB", discount: "対象外" },
];

const familySimulations = [
  {
    label: "1人暮らし（eximo 1回線）",
    lines: 1,
    discountPerLine: 1100,
    monthlyTotal: 1100,
    annualTotal: 13200,
  },
  {
    label: "夫婦2人（eximo 2回線）",
    lines: 2,
    discountPerLine: 1100,
    monthlyTotal: 2200,
    annualTotal: 26400,
  },
  {
    label: "家族3人（eximo 3回線）",
    lines: 3,
    discountPerLine: 1100,
    monthlyTotal: 3300,
    annualTotal: 39600,
  },
  {
    label: "家族4人（eximo 4回線）",
    lines: 4,
    discountPerLine: 1100,
    monthlyTotal: 4400,
    annualTotal: 52800,
  },
  {
    label: "二世帯6人（eximo 6回線）",
    lines: 6,
    discountPerLine: 1100,
    monthlyTotal: 6600,
    annualTotal: 79200,
  },
];

const steps = [
  {
    step: 1,
    title: "ドコモ光を契約する",
    description:
      "まずドコモ光を契約します。新規・転用・事業者変更のいずれでもOK。プロバイダはGMOとくとくBB（タイプA）がおすすめで、最大65,000円のキャッシュバックと高性能Wi-Fiルーター無料レンタルが付きます。",
  },
  {
    step: 2,
    title: "ファミリー割引グループを設定する",
    description:
      "セット割を家族全員に適用するには、ファミリー割引グループの設定が必要です。ドコモショップまたは電話で手続きできます。離れて暮らす家族も同じグループに入れられます（最大20回線）。",
  },
  {
    step: 3,
    title: "ドコモ光セット割を申し込む",
    description:
      "ファミリー割引グループ設定後、セット割の申し込みを行います。ドコモショップ、My docomo、またはドコモインフォメーションセンター（151）から手続きできます。",
  },
  {
    step: 4,
    title: "割引が適用される",
    description:
      "申し込み翌月から、グループ内のeximo・irumo（0.5GB除く）ユーザー全員のスマホ料金から毎月割引が適用されます。永年割引なので、契約を続ける限り割引が続きます。",
  },
];

const faqs = [
  {
    q: "ドコモ光セット割の割引額はいくらですか？",
    a: "eximoプランは月額1,100円割引、irumo 3GB/6GB/9GBプランも月額1,100円割引です。irumo 0.5GBプランとahamoは対象外です。割引は永年適用され、契約を続ける限りずっと割引が続きます。",
  },
  {
    q: "ドコモ光セット割は家族にも適用されますか？",
    a: "はい、ファミリー割引グループ内の家族全員（最大20回線）に適用されます。離れて暮らす家族でも、同じファミリー割引グループに入っていれば割引の対象になります。主回線の契約者以外の家族もそれぞれのスマホ料金から割引されます。",
  },
  {
    q: "ドコモ光セット割の適用条件は何ですか？",
    a: "ドコモ光の契約と、対象のドコモスマホプラン（eximo・irumo 3GB以上）の利用が条件です。auスマートバリューやおうち割光セットのようにひかり電話等のオプション加入は不要です。これはドコモ光セット割の大きなメリットです。",
  },
  {
    q: "ahamoはドコモ光セット割の対象ですか？",
    a: "いいえ、ahamoはドコモ光セット割の対象外です。ahamoは元々月額2,970円と安いため、セット割なしでも通信費を抑えられます。光回線はGMOとくとくBB光（月額3,773円）を選ぶと、ahamo + 光回線で月額6,743円と最安クラスになります。",
  },
  {
    q: "ドコモ光セット割の申し込み方法は？",
    a: "ドコモショップ（来店予約推奨）、ドコモインフォメーションセンター（151）、My docomo（Web）から申し込めます。ファミリー割引グループの設定がまだの場合は、先にグループ設定を行ってください。",
  },
];

const relatedPages = [
  { href: "/reviews/docomo-hikari/", label: "ドコモ光の口コミ・評判" },
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/articles/ahamo-hikari/", label: "ahamo×光回線のおすすめ組み合わせ" },
  { href: "/articles/au-set/", label: "auスマートバリュー完全ガイド" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function DocomoSetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "セット割ガイド", href: "/articles/" }, { label: "ドコモ光セット割完全ガイド" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年4月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            ドコモ光セット割完全ガイド
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">対象プラン・割引額・条件</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            ドコモスマホ×ドコモ光のセット割を徹底解説。プラン別の割引額、家族何人で使うといくらお得になるか、申し込み手順まで詳しく紹介します。
          </p>
        </div>
      </section>

      {/* セット割概要 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ドコモ光セット割とは？</h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-6 mb-8">
            <p className="text-[var(--color-text)] leading-relaxed">
              ドコモ光セット割は、ドコモのスマホとドコモ光をセットで利用することで、<strong>スマホの月額料金から最大1,100円が永年割引</strong>される制度です。
              最大の特徴は、ファミリー割引グループ内の<strong>家族全員（最大20回線）</strong>に割引が適用されること。
              しかもauやソフトバンクのセット割と異なり、<strong>ひかり電話などのオプション加入が不要</strong>です。
            </p>
          </div>

          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">3つの特徴</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">永年割引</div>
              <p className="text-sm text-[var(--color-text-light)]">期間限定ではなく、契約を続ける限りずっと割引が適用されます。</p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">家族全員</div>
              <p className="text-sm text-[var(--color-text-light)]">最大20回線まで。離れて暮らす家族も対象になります。</p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">オプション不要</div>
              <p className="text-sm text-[var(--color-text-light)]">ひかり電話等の追加オプション加入なしで適用されます。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 割引額一覧 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">プラン別のセット割引額</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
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
                    <td className={`px-4 py-3 text-center font-bold ${row.discount === "対象外" ? "text-red-500" : "text-[var(--color-primary)]"}`}>
                      {row.discount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ 2026年4月時点の情報です。旧プラン（ギガホ プレミア等）も対象ですが、新規受付は終了しています。</p>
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
                  <th className="px-4 py-3 text-center font-semibold">回線数</th>
                  <th className="px-4 py-3 text-right font-semibold">月額割引合計</th>
                  <th className="px-4 py-3 text-right font-semibold">年間節約額</th>
                </tr>
              </thead>
              <tbody>
                {familySimulations.map((sim, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 text-[var(--color-text)]">{sim.label}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{sim.lines}回線</td>
                    <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">{sim.monthlyTotal.toLocaleString()}円</td>
                    <td className="px-4 py-3 text-right font-bold text-[var(--color-primary)]">{sim.annualTotal.toLocaleString()}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ 全員eximoプラン（割引額1,100円/月）で計算しています。</p>
        </div>
      </section>

      {/* 適用条件 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">セット割の適用条件</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
              <div>
                <p className="text-sm font-bold text-[var(--color-text)]">ドコモ光の契約</p>
                <p className="text-sm text-[var(--color-text-light)] mt-1">ドコモ光（1ギガ・10ギガどちらでも可）を契約していること。タイプA/B/単独いずれもOKです。</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
              <div>
                <p className="text-sm font-bold text-[var(--color-text)]">対象プランの利用</p>
                <p className="text-sm text-[var(--color-text-light)] mt-1">eximo、irumo（3GB/6GB/9GB）のいずれかを契約していること。irumo 0.5GBとahamoは対象外です。</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
              <div>
                <p className="text-sm font-bold text-[var(--color-text)]">ファミリー割引グループの設定</p>
                <p className="text-sm text-[var(--color-text-light)] mt-1">ドコモ光の契約者と同じファミリー割引グループに入っていること。家族であれば離れて暮らしていても登録可能です。</p>
              </div>
            </div>
          </div>
          <div className="mt-6 bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>ポイント：</strong>auスマートバリューやおうち割光セットのように、ひかり電話やオプションパックの加入は不要です。ドコモ光の契約だけでセット割が適用されるのは、ドコモ光セット割だけの大きなメリットです。
            </p>
          </div>
        </div>
      </section>

      {/* 申し込み手順 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">セット割の申し込み手順</h2>
          <div className="space-y-6">
            {steps.map((s) => (
              <div key={s.step} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">
                  {s.step}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--color-text)]">{s.title}</h3>
                  <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ahamoユーザー向けアドバイス */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ahamoユーザーはどうすべき？</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              ahamoはドコモ光セット割の対象外です。しかし、ahamoは月額2,970円（20GB）と元々安いため、セット割がなくても通信費を抑えられます。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              ahamoユーザーが光回線を選ぶなら、セット割の代わりに<strong>月額料金の安い光回線</strong>を選ぶのがベストです。
            </p>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-4">
              <p className="text-sm font-bold text-[var(--color-text)] mb-2">ahamoユーザーにおすすめの光回線</p>
              <ul className="space-y-2">
                <li className="text-sm text-[var(--color-text-light)]">
                  <strong>GMOとくとくBB光（マンション3,773円）：</strong>業界最安＆縛りなし。ahamo + GMOとくとくBB光 = 月額6,743円。
                </li>
                <li className="text-sm text-[var(--color-text-light)]">
                  <strong>ドコモ光（マンション4,400円）：</strong>セット割はないが、ドコモ経済圏のポイント還元やdカードGOLDのメリットがある方に。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 他社セット割との比較 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">他社セット割との比較</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">ドコモ光セット割</th>
                  <th className="px-3 py-3 text-center font-semibold">auスマートバリュー</th>
                  <th className="px-3 py-3 text-center font-semibold">おうち割光セット</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">最大割引額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">1,100円/月</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">1,100円/月</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">1,650円/月（Y!）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">最大適用回線</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">20回線</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">10回線</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">10回線</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">オプション要否</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">不要</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">ひかり電話（550円/月）</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">オプションパック（550円/月）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">対象光回線</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">ドコモ光のみ</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">複数対応</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">SB光 / NURO光</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>ドコモ光セット割の優位点：</strong>オプション加入不要で適用される点と、最大20回線まで対象になる点が他社セット割にない大きなメリットです。大家族のドコモユーザーにとって最もお得なセット割です。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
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

      {/* まとめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              ドコモ光セット割は、ドコモスマホユーザーにとって最大限活用すべき割引制度です。特に家族でドコモを使っている場合、ファミリー割引グループ内の最大20回線に割引が適用されるため、年間数万円単位の節約が可能です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              他社セット割と異なり、ひかり電話などのオプション加入が不要なのもドコモ光セット割だけのメリット。純粋にドコモ光を契約するだけでセット割が適用されます。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              ahamoユーザーはセット割の対象外ですが、GMOとくとくBB光（マンション3,773円）を選べば、ahamo + 光回線で月額6,743円と十分にお得です。自分のプランに合った最適な組み合わせを選びましょう。
            </p>
          </div>
        </div>
      </section>

      {/* 関連記事 */}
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

      {/* CTA */}
      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">光回線の詳細比較をチェック</h2>
          <p className="text-sm text-emerald-100 mb-6">ドコモ光を含む主要光回線の月額料金・速度・セット割を比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
