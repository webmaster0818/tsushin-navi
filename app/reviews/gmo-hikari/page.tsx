import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "GMOとくとくBB光の口コミ・評判｜セット割なしでも最安？";
const pageDescription =
  "GMOとくとくBB光の口コミ・評判を徹底検証。セット割なしでも業界最安級の月額料金、縛りなしの契約、v6プラスの速度実力まで、実際のユーザー評価をもとにメリット・デメリットを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/reviews/gmo-hikari/";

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
          name: "GMOとくとくBB光の月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "マンションタイプは月額3,773円、戸建てタイプは月額4,818円です。契約期間の縛りがなく、いつ解約しても違約金0円です。",
          },
        },
        {
          "@type": "Question",
          name: "GMOとくとくBB光にセット割はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GMOとくとくBB光にはスマホとのセット割はありません。しかし月額料金自体が業界最安クラスのため、セット割がなくてもトータルコストで優位になるケースが多いです。",
          },
        },
        {
          "@type": "Question",
          name: "GMOとくとくBB光の通信速度は実際どれくらいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測平均は下り約260Mbps、上り約300Mbpsです。v6プラスに標準対応しているため、夜間の混雑時でも安定した速度が出ます。",
          },
        },
        {
          "@type": "Question",
          name: "GMOとくとくBB光は契約期間の縛りがありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "いいえ、契約期間の縛りはありません。いつ解約しても違約金0円です。引越しの多い方や、とりあえず試してみたい方にも安心です。",
          },
        },
        {
          "@type": "Question",
          name: "GMOとくとくBB光はどんな人におすすめですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ahamo・povo・LINEMO・IIJmioなどセット割のない格安SIMを使っている方に最もおすすめです。また、契約期間の縛りがないため、引越しの可能性がある一人暮らしの方にも向いています。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "光回線レビュー", item: "https://tsushin-navi.pages.dev/reviews/" },
        { "@type": "ListItem", position: 3, name: "GMOとくとくBB光の口コミ・評判" },
      ],
    },
  ],
};

const reviews = [
  {
    category: "料金",
    rating: 5,
    comments: [
      {
        text: "マンション月額3,773円は本当に安い。ahamoを使っていてセット割がないので、月額料金が最安のGMOとくとくBB光を選びました。大正解。",
        user: "20代男性・マンション",
      },
      {
        text: "縛りなしでこの料金はすごい。以前は2年縛りの光回線で月5,000円以上払っていたので、毎月1,000円以上の節約になっています。",
        user: "30代女性・マンション",
      },
      {
        text: "戸建て月額4,818円。ドコモ光やソフトバンク光より900円安い。セット割なしの格安SIMユーザーにはベストチョイス。",
        user: "40代男性・戸建て",
      },
    ],
  },
  {
    category: "速度",
    rating: 4,
    comments: [
      {
        text: "v6プラス対応で夜でも下り250Mbps以上出ています。以前のプロバイダでは夜30Mbpsだったので大幅に改善。",
        user: "20代男性・マンション",
      },
      {
        text: "GMOはプロバイダとしての実力が高い。ドコモ光のプロバイダとしても評判がいいだけあって、速度は安定しています。",
        user: "30代男性・戸建て",
      },
      {
        text: "Wi-Fiルーターも無料でレンタルできるし、速度も十分。コスパで選ぶならここが一番だと思います。",
        user: "20代女性・マンション",
      },
    ],
  },
  {
    category: "契約・サポート",
    rating: 4,
    comments: [
      {
        text: "縛りなし・違約金なしなので気軽に契約できた。引越しの予定があったので、縛りがないのは本当にありがたい。",
        user: "20代女性・マンション",
      },
      {
        text: "Webからの申し込みがスムーズで、フレッツ光からの転用は2週間で完了。特に難しいことはなかった。",
        user: "30代男性・マンション",
      },
      {
        text: "キャッシュバックの受け取りに11ヶ月後にメールが届くので忘れないように要注意。カレンダーにメモしておいた方がいい。",
        user: "40代男性・戸建て",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "マンション月額3,773円・戸建て月額4,818円は業界最安クラス",
    "契約期間の縛りなし・違約金0円",
    "v6プラス標準対応で夜間も安定した速度",
    "Wi-Fiルーター無料レンタル",
    "全国対応（NTTフレッツ光エリア）",
    "フレッツ光からの転用・他社光コラボからの事業者変更が工事不要",
    "最大126,000円相当の特典（キャッシュバック+Wi-Fiルーター）",
  ],
  cons: [
    "スマホとのセット割がない",
    "独自回線（auひかり・NURO光）と比べると速度は劣る",
    "キャッシュバックの受け取り手続きが11ヶ月後",
    "電話サポートの待ち時間が長いことがある",
    "工事費は実質無料（36回の分割割引）のため、36ヶ月以内の解約で残債発生",
  ],
};

const specs = [
  { label: "月額料金（マンション）", value: "3,773円" },
  { label: "月額料金（戸建て）", value: "4,818円" },
  { label: "最大通信速度", value: "1Gbps" },
  { label: "実測平均速度", value: "下り 260Mbps / 上り 300Mbps" },
  { label: "工事費", value: "実質無料（26,400円を36回の月額割引で相殺）" },
  { label: "契約期間", value: "なし（縛りなし）" },
  { label: "違約金", value: "0円" },
  { label: "セット割", value: "なし" },
  { label: "キャッシュバック", value: "最大126,000円相当（現金+Wi-Fiルーター）" },
  { label: "提供エリア", value: "全国（NTTフレッツ光エリア）" },
];

const faqs = [
  {
    q: "GMOとくとくBB光の月額料金はいくらですか？",
    a: "マンションタイプは月額3,773円、戸建てタイプは月額4,818円です。この料金は業界最安クラスで、しかも契約期間の縛りがありません。オプション料金なしでこの価格なのが魅力です。",
  },
  {
    q: "GMOとくとくBB光にセット割はありますか？",
    a: "GMOとくとくBB光にはスマホとのセット割はありません。しかし、月額料金自体が非常に安いため、格安SIM（ahamo・povo・LINEMO・IIJmioなど）と組み合わせれば、大手キャリア+セット割と同等かそれ以上にお得です。",
  },
  {
    q: "GMOとくとくBB光の通信速度は実際どれくらいですか？",
    a: "実測平均は下り約260Mbps、上り約300Mbpsです。v6プラスに標準対応しており、IPv6 IPoE + IPv4 over IPv6方式で通信するため、夜間の混雑時間帯でも速度が安定します。動画視聴やテレワークには十分な速度です。",
  },
  {
    q: "GMOとくとくBB光は契約期間の縛りがありますか？",
    a: "いいえ、契約期間の縛りは一切ありません。いつ解約しても違約金0円です。ただし工事費は36回の分割割引で実質無料になるため、36ヶ月以内に解約すると工事費の残債が発生する点には注意してください。",
  },
  {
    q: "GMOとくとくBB光はどんな人におすすめですか？",
    a: "ahamo・povo・LINEMO・IIJmioなどセット割のない格安SIMを使っている方に最もおすすめです。セット割がなくても月額料金の安さでトータルコストが下がります。また、契約期間の縛りがないため、引越しの可能性がある一人暮らしの方にも最適です。",
  },
];

const relatedPages = [
  { href: "/articles/ahamo-hikari/", label: "ahamo×光回線のおすすめ組み合わせ" },
  { href: "/articles/cheap-sim-hikari/", label: "格安SIM×光回線の最安組み合わせ" },
  { href: "/articles/living-alone/", label: "一人暮らしの光回線おすすめ5選" },
  { href: "/reviews/docomo-hikari/", label: "ドコモ光の口コミ・評判" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-500 text-lg" aria-label={`${rating}点（5点満点）`}>
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}

export default function GmoHikariReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "光回線レビュー", href: "/reviews/" }, { label: "GMOとくとくBB光の口コミ・評判" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年4月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            GMOとくとくBB光の口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">セット割なしでも最安？</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            GMOとくとくBB光の実際のユーザー口コミをもとに、業界最安級の月額料金・縛りなし契約・v6プラスの速度実力を徹底検証します。
          </p>
          <p className="mt-3 text-xs text-[var(--color-text-light)]">※掲載している口コミは、価格.com・みん評等の投稿を参考に要約・再構成したものです。</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">GMOとくとくBB光の基本情報</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <tbody>
                {specs.map((spec, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)] w-1/3">{spec.label}</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">GMOとくとくBB光の口コミ・評判</h2>
          <div className="space-y-8">
            {reviews.map((section, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="bg-[var(--color-primary)] px-6 py-3 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{section.category}の評判</h3>
                  <StarRating rating={section.rating} />
                </div>
                <div className="p-6 space-y-4">
                  {section.comments.map((c, ci) => (
                    <div key={ci} className="border-b border-[var(--color-border)] last:border-b-0 pb-4 last:pb-0">
                      <p className="text-sm text-[var(--color-text)] leading-relaxed">{c.text}</p>
                      <p className="text-xs text-[var(--color-text-light)] mt-2">-- {c.user}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">GMOとくとくBB光のメリット・デメリット</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--color-primary-light)] rounded-lg p-6 border border-[var(--color-primary)]/20">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-4">メリット</h3>
              <ul className="space-y-3">
                {prosAndCons.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>{pro}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 rounded-lg p-6 border border-red-200">
              <h3 className="text-lg font-bold text-red-600 mb-4">デメリット</h3>
              <ul className="space-y-3">
                {prosAndCons.cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-red-500 font-bold mt-0.5 shrink-0">×</span>{con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">GMOとくとくBB光はこんな人におすすめ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]"><strong>格安SIM（ahamo・povo・LINEMO等）ユーザー：</strong>セット割がなくても月額料金が最安クラスなので、トータルコストが一番安くなります。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]"><strong>引越しの可能性がある一人暮らしの方：</strong>縛りなし・違約金0円なので、気軽に契約・解約ができます。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]"><strong>シンプルに月額料金を安くしたい方：</strong>セット割の条件を気にせず、純粋に安い光回線を使いたい方に最適です。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]"><strong>フレッツ光から乗り換えたい方：</strong>転用で工事不要。月額料金が下がり、v6プラスで速度も向上する可能性が高いです。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* セット割なしでも安い理由 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            セット割なしでもGMOとくとくBB光が安い理由
          </h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-6 mb-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              大手キャリアの光回線はセット割を前提とした料金設計になっています。セット割の対象外（ahamo・povo等）の場合、月額料金が割高になりがちです。
              GMOとくとくBB光は、セット割の代わりに<strong>月額料金自体を最安クラス</strong>に設定しているため、格安SIMユーザーのトータルコストが最も安くなるケースが多いのです。
            </p>
          </div>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">組み合わせ</th>
                  <th className="px-3 py-3 text-right font-semibold">スマホ月額</th>
                  <th className="px-3 py-3 text-right font-semibold">光回線月額</th>
                  <th className="px-3 py-3 text-right font-semibold">合計</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 text-[var(--color-text)] font-bold">ahamo + GMOとくとくBB光</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">2,970円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">3,773円</td>
                  <td className="px-3 py-3 text-right font-bold text-[var(--color-primary)]">6,743円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 text-[var(--color-text)]">ahamo + ドコモ光（セット割なし）</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">2,970円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">4,400円</td>
                  <td className="px-3 py-3 text-right font-bold text-[var(--color-text)]">7,370円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 text-[var(--color-text)]">ドコモ eximo + ドコモ光（セット割あり）</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">6,215円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">4,400円</td>
                  <td className="px-3 py-3 text-right font-bold text-[var(--color-text)]">10,615円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込・マンションタイプの場合。ドコモ eximoはセット割1,100円適用後の金額です。（2026年4月時点）
          </p>
        </div>
      </section>

      {/* 申し込み手順 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            GMOとくとくBB光の申し込みから開通までの流れ
          </h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">1</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">公式サイトから申し込み</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">GMOとくとくBB光の公式サイトから申し込みます。新規・転用・事業者変更のいずれにも対応。転用の場合はNTTで事前に「転用承諾番号」を取得してください。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">2</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">工事日の調整・Wi-Fiルーターの配送</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">新規の場合は工事日を調整します。無料レンタルのWi-Fiルーターも開通前に届きます。転用・事業者変更なら工事不要で2週間程度で切り替わります。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">3</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">開通・利用開始</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">工事完了後（または切替完了後）、Wi-Fiルーターを接続するだけでv6プラスの高速通信が利用可能になります。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">4</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">キャッシュバック申請（11ヶ月後）</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">開通から11ヶ月後にGMOから届くメールからキャッシュバックの受け取り手続きを行います。忘れないようにカレンダーに登録しておきましょう。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：GMOとくとくBB光の総合評価</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              GMOとくとくBB光は、セット割のない格安SIMユーザーにとって最もお得な光回線です。マンション月額3,773円は業界最安クラスで、しかも契約期間の縛りがないため、引越しの可能性がある方でも安心して契約できます。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              v6プラスに標準対応しているため速度も安定しており、Wi-Fiルーターの無料レンタルで追加コストもかかりません。全国で利用可能なフレッツ光回線を使用しているため、エリアの心配も不要です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              ahamo・povo・LINEMO・IIJmioなどの格安SIMを使っている方、シンプルに月額料金を安くしたい方に自信を持っておすすめできます。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">GMOとくとくBB光のよくある質問</h2>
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

      {/* 転用・事業者変更の解説 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">フレッツ光・他社光コラボからの乗り換え</h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-6 mb-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              現在フレッツ光を利用中の方は「転用」、他社光コラボ（ドコモ光・ソフトバンク光等）を利用中の方は「事業者変更」で、<strong>工事不要・回線そのまま</strong>でGMOとくとくBB光に乗り換えられます。
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-5">
              <h3 className="font-bold text-[var(--color-text)] mb-2">転用（フレッツ光から）</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-light)]">
                <li>NTT東日本/西日本で転用承諾番号を取得</li>
                <li>GMOとくとくBB光に申し込み</li>
                <li>約2週間で自動切替（工事不要）</li>
                <li>月額料金が下がるケースが多い</li>
              </ul>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-5">
              <h3 className="font-bold text-[var(--color-text)] mb-2">事業者変更（他社光コラボから）</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-light)]">
                <li>現在の事業者で事業者変更承諾番号を取得</li>
                <li>GMOとくとくBB光に申し込み</li>
                <li>約2週間で自動切替（工事不要）</li>
                <li>v6プラスで速度が改善する可能性大</li>
              </ul>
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
          <p className="text-sm text-emerald-100 mb-6">GMOとくとくBB光を含む主要光回線の月額料金・速度・キャッシュバックを比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
