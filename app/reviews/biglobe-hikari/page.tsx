import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "ビッグローブ光の口コミ・評判｜au系セット割と速度を検証";
const pageDescription =
  "ビッグローブ光の口コミ・評判を徹底検証。au・UQモバイルのセット割、月額料金、通信速度、キャッシュバックなど、実際のユーザー評価をもとにメリット・デメリットを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/reviews/biglobe-hikari/";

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
          name: "ビッグローブ光の月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "マンションタイプは月額4,378円、戸建てタイプは月額5,478円です（3年プランの場合）。",
          },
        },
        {
          "@type": "Question",
          name: "ビッグローブ光でauスマートバリューは使えますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、ビッグローブ光はauスマートバリュー対象です。auスマホ1回線あたり最大1,100円/月の割引が家族全員に適用されます。別途ビッグローブ光電話（月額550円）の加入が必要です。",
          },
        },
        {
          "@type": "Question",
          name: "ビッグローブ光の通信速度は速いですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測平均は下り約250Mbps、上り約230Mbpsです。IPv6オプション（無料）を有効にすることで、夜間の混雑時も安定した速度が期待できます。",
          },
        },
        {
          "@type": "Question",
          name: "ビッグローブ光のキャッシュバックはいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "公式サイトから申し込みで最大40,000円のキャッシュバックが受け取れます。オプション加入不要で、開通から11ヶ月目に届くメールから手続きします。",
          },
        },
        {
          "@type": "Question",
          name: "ビッグローブ光とauひかりの違いは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ビッグローブ光はNTTフレッツ光回線を使う光コラボで全国対応、auひかりはKDDI独自回線で一部エリア限定です。どちらもauスマートバリュー対応ですが、auひかりの方が実測速度は高い傾向にあります。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "光回線レビュー", item: "https://tsushin-navi.pages.dev/reviews/" },
        { "@type": "ListItem", position: 3, name: "ビッグローブ光の口コミ・評判" },
      ],
    },
  ],
};

const reviews = [
  {
    category: "料金",
    rating: 4,
    comments: [
      {
        text: "マンションタイプで月額4,378円。auスマートバリューで家族3人分3,300円引かれるので、実質の通信費がかなり安くなりました。",
        user: "40代男性・マンション",
      },
      {
        text: "戸建て5,478円は標準的な価格帯。キャッシュバック40,000円があるので初年度のコスパは良い。ただし2年目以降は普通の料金になる。",
        user: "30代男性・戸建て",
      },
      {
        text: "BIGLOBEモバイルとのセット割もあるけど割引額は小さい。auかUQモバイルとの組み合わせが一番お得。",
        user: "20代女性・マンション",
      },
    ],
  },
  {
    category: "速度",
    rating: 3,
    comments: [
      {
        text: "IPv6オプションを有効にしてから安定しました。以前はPPPoE接続で夜間に10Mbpsまで落ちていましたが、今は200Mbps以上出ます。",
        user: "30代男性・マンション",
      },
      {
        text: "戸建てで下り350Mbps程度。可もなく不可もなくですが、動画視聴やリモートワークには十分な速度です。",
        user: "40代女性・戸建て",
      },
      {
        text: "フレッツ光回線なので正直auひかりほどの速度は出ません。ただしIPv6を使えば普段使いで不満は感じない程度です。",
        user: "20代男性・マンション",
      },
    ],
  },
  {
    category: "セット割",
    rating: 5,
    comments: [
      {
        text: "auスマートバリューで家族5人全員に1,100円引き。光電話550円を足しても毎月4,950円のプラス。ビッグローブ光を選ぶ一番の理由はこれ。",
        user: "50代男性・戸建て",
      },
      {
        text: "UQモバイルの自宅セット割も対応しているのが助かる。トクトクプランで1,100円引き、ミニミニプランでも1,100円引き。",
        user: "30代女性・マンション",
      },
    ],
  },
  {
    category: "サポート・手続き",
    rating: 3,
    comments: [
      {
        text: "電話サポートは繋がりにくい時間帯がある。平日午前中なら比較的スムーズ。チャットサポートは返答が早くて便利。",
        user: "40代女性・マンション",
      },
      {
        text: "キャッシュバックの申請が11ヶ月目にメール通知という仕組みで、忘れそうになった。リマインダー設定は必須。",
        user: "20代男性・戸建て",
      },
      {
        text: "Webからの申し込みは簡単だった。工事日の調整もスムーズで、申し込みから2週間で開通できました。",
        user: "30代男性・マンション",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "au・UQモバイルのセット割対応（最大1,100円/月×家族全員）",
    "最大40,000円の高額キャッシュバック",
    "NTTフレッツ光回線で全国どこでも利用可能",
    "IPv6オプション（IPoE）が無料で利用可能",
    "フレッツ光や他社光コラボからの乗り換えが工事不要",
    "3年プランの月額料金はコラボ光の中で標準的",
    "BIGLOBEモバイルとのセット割もあり",
  ],
  cons: [
    "キャッシュバックの受け取りが11ヶ月後で忘れやすい",
    "独自回線のauひかりと比べると実測速度はやや劣る",
    "3年プランの違約金が戸建て4,230円・マンション3,360円かかる",
    "光電話（月額550円）に加入しないとauスマートバリューが適用されない",
    "電話サポートの待ち時間が長い時間帯がある",
  ],
};

const specs = [
  { label: "月額料金（マンション）", value: "4,378円（3年プラン）" },
  { label: "月額料金（戸建て）", value: "5,478円（3年プラン）" },
  { label: "最大通信速度", value: "1Gbps（10ギガプランは10Gbps）" },
  { label: "実測平均速度", value: "下り 250Mbps / 上り 230Mbps" },
  { label: "工事費", value: "実質無料（28,600円を分割割引）" },
  { label: "契約期間", value: "3年（自動更新）/ 2年プランもあり" },
  { label: "違約金", value: "マンション 3,360円 / 戸建て 4,230円" },
  { label: "セット割", value: "auスマートバリュー / 自宅セット割（UQ）" },
  { label: "キャッシュバック", value: "最大40,000円（公式サイト経由）" },
  { label: "提供エリア", value: "全国（NTTフレッツ光エリア）" },
  { label: "IPv6対応", value: "IPv6オプション（IPoE）無料" },
  { label: "Wi-Fiルーター", value: "1年間無料レンタル" },
];

const faqs = [
  {
    q: "ビッグローブ光の月額料金はいくらですか？",
    a: "マンションタイプは月額4,378円、戸建てタイプは月額5,478円です（3年プランの場合）。2年プランの場合はそれぞれ4,488円・5,698円と少し高くなります。初期費用として契約事務手数料3,300円がかかりますが、工事費は実質無料です。",
  },
  {
    q: "ビッグローブ光でauスマートバリューは使えますか？",
    a: "はい、ビッグローブ光はauスマートバリュー対象です。auスマホ1回線あたり最大1,100円/月の割引が家族全員に適用されます。ただしビッグローブ光電話（月額550円）への加入が条件です。家族2人以上なら電話代を差し引いてもお得です。",
  },
  {
    q: "ビッグローブ光の通信速度は速いですか？",
    a: "実測平均は下り約250Mbps、上り約230Mbpsです。NTTフレッツ光回線を使用するため独自回線ほどの速度は出にくいですが、IPv6オプション（無料）を有効にすることで夜間の混雑時でも安定した速度が期待できます。",
  },
  {
    q: "ビッグローブ光のキャッシュバックはいくらですか？",
    a: "公式サイトから申し込みで最大40,000円のキャッシュバックが受け取れます。オプション加入は不要で、開通から11ヶ月目に届くメールから手続きします。申請期限は45日間なので、リマインダーの設定をおすすめします。",
  },
  {
    q: "ビッグローブ光とauひかりの違いは何ですか？",
    a: "ビッグローブ光はNTTフレッツ光回線を使う光コラボで全国対応、auひかりはKDDI独自回線で一部エリア限定です。どちらもauスマートバリュー対応ですが、auひかりの方が実測速度は高い傾向にあります。auひかりエリア外の方はビッグローブ光が最有力候補です。",
  },
];

const relatedPages = [
  { href: "/reviews/au-hikari/", label: "auひかりの口コミ・評判" },
  { href: "/articles/au-set/", label: "auスマートバリュー完全ガイド" },
  { href: "/articles/uqmobile-hikari/", label: "UQモバイル×光回線のおすすめ" },
  { href: "/reviews/so-net-hikari/", label: "So-net光の口コミ・評判" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-500 text-lg" aria-label={`${rating}点（5点満点）`}>
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </span>
  );
}

export default function BiglobeHikariReviewPage() {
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
              { label: "光回線レビュー", href: "/reviews/" },
              { label: "ビッグローブ光の口コミ・評判" },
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
            ビッグローブ光の口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">au系セット割と速度を検証</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            ビッグローブ光の実際のユーザー口コミをもとに、月額料金・通信速度・au系セット割のリアルな評判を徹底検証。auひかりとの違いも含めてメリット・デメリットを正直にまとめました。
          </p>
          <p className="mt-3 text-xs text-[var(--color-text-light)]">
            ※掲載している口コミは、価格.com・みん評等の投稿を参考に要約・再構成したものです。
          </p>
        </div>
      </section>

      {/* 基本スペック */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ビッグローブ光の基本情報
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <tbody>
                {specs.map((spec, i) => (
                  <tr
                    key={i}
                    className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}
                  >
                    <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)] w-1/3">
                      {spec.label}
                    </th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 口コミ・評判 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            ビッグローブ光の口コミ・評判
          </h2>
          <div className="space-y-8">
            {reviews.map((section, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden"
              >
                <div className="bg-[var(--color-primary)] px-6 py-3 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">
                    {section.category}の評判
                  </h3>
                  <StarRating rating={section.rating} />
                </div>
                <div className="p-6 space-y-4">
                  {section.comments.map((c, ci) => (
                    <div
                      key={ci}
                      className="border-b border-[var(--color-border)] last:border-b-0 pb-4 last:pb-0"
                    >
                      <p className="text-sm text-[var(--color-text)] leading-relaxed">
                        {c.text}
                      </p>
                      <p className="text-xs text-[var(--color-text-light)] mt-2">
                        -- {c.user}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* メリット・デメリット */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ビッグローブ光のメリット・デメリット
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--color-primary-light)] rounded-lg p-6 border border-[var(--color-primary)]/20">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-4">
                メリット
              </h3>
              <ul className="space-y-3">
                {prosAndCons.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">
                      ○
                    </span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 rounded-lg p-6 border border-red-200">
              <h3 className="text-lg font-bold text-red-600 mb-4">デメリット</h3>
              <ul className="space-y-3">
                {prosAndCons.cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-red-500 font-bold mt-0.5 shrink-0">
                      ×
                    </span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* こんな人におすすめ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ビッグローブ光はこんな人におすすめ
          </h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>auスマホユーザー（auひかりエリア外）：</strong>
                  auひかりが使えないエリアでもauスマートバリューが適用される最有力候補。家族全員のスマホ代が割引になります。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>UQモバイルユーザー：</strong>
                  自宅セット割でUQモバイルの月額料金が最大1,100円割引。格安SIMと光回線のコスパを両立できます。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>高額キャッシュバックを重視する方：</strong>
                  最大40,000円のキャッシュバックは光コラボの中でもトップクラス。初期費用を回収したい方に。
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]">
                  <strong>フレッツ光からの転用を考えている方：</strong>
                  NTT回線をそのまま使えるため、工事不要・番号そのままで乗り換えられます。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* auひかりとの比較 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ビッグローブ光とauひかりの比較
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">ビッグローブ光</th>
                  <th className="px-3 py-3 text-center font-semibold">auひかり</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">回線種別</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">光コラボ（NTT回線）</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">KDDI独自回線</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">提供エリア</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">全国</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">一部エリア限定</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">マンション月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,378円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,180円〜</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">戸建て月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,478円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,610円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">実測速度</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">250Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">520Mbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">auスマートバリュー</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">対応</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">対応</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">キャッシュバック</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">最大40,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">最大82,000円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">転用・事業者変更</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">可能（工事不要）</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">不可（新規工事必要）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込表示です。実測速度はみんなのネット回線速度の平均値です。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* セット割の詳細 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ビッグローブ光のセット割詳細
          </h2>
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">auスマートバリュー</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[400px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--color-section-bg)]">
                      <th className="px-3 py-2 text-left font-semibold text-[var(--color-text)]">対象プラン</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">割引額/月</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">使い放題MAX 5G / 4G</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">1,100円</td>
                    </tr>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">スマホミニプラン 5G / 4G</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">550円</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-[var(--color-text-light)]">
                ※ 別途ビッグローブ光電話（月額550円）の加入が必要です。家族全員（最大10回線）に適用されます。
              </p>
            </div>
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">UQモバイル自宅セット割</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[400px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--color-section-bg)]">
                      <th className="px-3 py-2 text-left font-semibold text-[var(--color-text)]">対象プラン</th>
                      <th className="px-3 py-2 text-center font-semibold text-[var(--color-text)]">割引額/月</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">トクトクプラン（15GB）</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">1,100円</td>
                    </tr>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">ミニミニプラン（4GB）</td>
                      <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">1,100円</td>
                    </tr>
                    <tr className="border-b border-[var(--color-border)]">
                      <td className="px-3 py-2 text-[var(--color-text)]">コミコミプラン（20GB）</td>
                      <td className="px-3 py-2 text-center text-[var(--color-text)]">対象外</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-[var(--color-text-light)]">
                ※ 別途ビッグローブ光電話（月額550円）の加入が必要です。家族全員（最大10回線）に適用されます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 申し込みの流れ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ビッグローブ光の申し込みから開通までの流れ
          </h2>
          <div className="space-y-4">
            {[
              { step: 1, title: "Webから申し込み", desc: "公式サイトから申し込みフォームに必要事項を入力。キャッシュバック対象になるためWebからの申し込みがおすすめです。" },
              { step: 2, title: "工事日の調整", desc: "申し込みから数日以内にBIGLOBEから連絡が入り、工事日を調整します。転用・事業者変更の場合は工事不要です。" },
              { step: 3, title: "開通工事", desc: "立ち会い工事（約1〜2時間）を行います。マンションで設備導入済みの場合は無派遣工事となることもあります。" },
              { step: 4, title: "初期設定・利用開始", desc: "ONUとWi-Fiルーターを接続し、IPv6オプションを有効にして利用開始。Wi-Fiルーターは1年間無料レンタルできます。" },
              { step: 5, title: "キャッシュバック申請（11ヶ月後）", desc: "開通月を1ヶ月目として11ヶ月目にBIGLOBEのメールアドレス宛に案内が届きます。45日以内に手続きを完了してください。" },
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
            ビッグローブ光のよくある質問
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden group"
              >
                <summary className="px-6 py-4 cursor-pointer font-semibold text-sm text-[var(--color-text)] hover:bg-[var(--color-section-bg)] transition-colors list-none flex items-center justify-between">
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
            ビッグローブ光を含む主要光回線の月額料金・速度・キャッシュバックを比較できます。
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
