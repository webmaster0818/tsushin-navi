import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "NURO光の口コミ・評判｜最速2Gbps・料金・エリアを検証";
const pageDescription =
  "NURO光の口コミ・評判を徹底検証。最大2Gbpsの実際の速度、月額料金、提供エリア、開通までの期間など、実際のユーザー評価をもとにメリット・デメリットを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/reviews/nuro-hikari/";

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
          name: "NURO光の月額料金はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "戸建て・マンションミニは月額5,200円（3年契約）、NURO光 for マンションは月額2,090円〜2,750円（建物内の利用人数により変動）です。",
          },
        },
        {
          "@type": "Question",
          name: "NURO光の通信速度は実際どれくらいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "実測平均は下り約620Mbps、上り約610Mbpsで、一般的な光回線の2倍以上の速度が出ます。最大速度は2Gbps（規格値）です。",
          },
        },
        {
          "@type": "Question",
          name: "NURO光の提供エリアはどこですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "北海道、関東（東京・神奈川・千葉・埼玉・群馬・栃木・茨城）、東海（愛知・静岡・岐阜・三重）、関西（大阪・京都・兵庫・滋賀・奈良）、中国（広島・岡山）、九州（福岡・佐賀）の一部エリアです。",
          },
        },
        {
          "@type": "Question",
          name: "NURO光の開通までどれくらいかかりますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "戸建ての場合、宅内工事と屋外工事の2回が必要で、申し込みから開通まで1〜3ヶ月程度かかります。マンションの場合は設備導入済みなら2〜4週間程度です。",
          },
        },
        {
          "@type": "Question",
          name: "NURO光でもおうち割光セットは使えますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、NURO光でもソフトバンクスマホの「おうち割光セット」が適用できます。NURO光でんわ（月額330円〜550円）への加入が条件で、ソフトバンクスマホが毎月最大1,100円割引されます。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "光回線レビュー", item: "https://tsushin-navi.pages.dev/reviews/" },
        { "@type": "ListItem", position: 3, name: "NURO光の口コミ・評判" },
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
        text: "戸建て月額5,200円でこの速度は破格。他社の1Gbps回線と同じ価格帯で2Gbpsが使えるのはすごい。",
        user: "30代男性・戸建て",
      },
      {
        text: "NURO光 for マンションが使える建物なら月額2,090円〜。マンション光回線では最安クラス。ただし対応マンションが少ない。",
        user: "20代女性・マンション",
      },
      {
        text: "ONU（ルーター機能付き）が無料で付いてくるのが地味に嬉しい。他社だと月額550円くらいかかるWi-Fiルーターが不要。",
        user: "40代男性・戸建て",
      },
    ],
  },
  {
    category: "速度",
    rating: 5,
    comments: [
      {
        text: "下り700Mbps以上が常時出ています。4K動画の視聴、大容量ゲームのダウンロード、全くストレスなし。光回線の中で最速だと思う。",
        user: "20代男性・戸建て",
      },
      {
        text: "夜のゴールデンタイムでも500Mbps以上。フレッツ光の時は50Mbpsまで落ちていたので、まさに別次元の速さ。",
        user: "30代男性・マンション",
      },
      {
        text: "Ping値が低くてオンラインゲームに最適。FPSやMOBAのランクマッチでも回線負けしなくなりました。",
        user: "20代男性・戸建て",
      },
    ],
  },
  {
    category: "開通・工事",
    rating: 2,
    comments: [
      {
        text: "申し込みから開通まで2ヶ月半かかりました。宅内工事と屋外工事が別日で、それぞれ予約待ちが長い。",
        user: "30代女性・戸建て",
      },
      {
        text: "開通待ちの間、モバイルWi-Fiを無料で貸してもらえたので、ネットが使えない期間はなかったのが救い。",
        user: "20代男性・戸建て",
      },
      {
        text: "マンション for マンションは既に設備が入っていたので3週間で開通。設備導入済みなら早いです。",
        user: "40代男性・マンション",
      },
    ],
  },
  {
    category: "エリア",
    rating: 2,
    comments: [
      {
        text: "使いたかったけど、エリア外で諦めました。地方はまだまだ対応していないエリアが多い。",
        user: "30代男性・戸建て",
      },
      {
        text: "東京23区内でもピンポイントでエリア外になることがある。住所を入力して確認してから検討すべき。",
        user: "20代女性・マンション",
      },
    ],
  },
];

const prosAndCons = {
  pros: [
    "最大2Gbpsの高速回線（実測620Mbps平均）で業界最速クラス",
    "月額5,200円（3年契約）は2Gbps回線としてはコスパ抜群",
    "Wi-Fiルーター機能付きONUが無料（追加機器不要）",
    "ソフトバンクのおうち割光セットが適用可能",
    "for マンションなら月額2,090円〜と最安クラス",
    "セキュリティソフト（カスペルスキー）が無料付帯",
  ],
  cons: [
    "提供エリアが限定的（全国ではない）",
    "開通まで1〜3ヶ月かかることがある（工事2回）",
    "マンションで使えるケースが限られる",
    "3年契約の途中解約で違約金（3,850円）が発生",
    "屋外工事はNTTが担当するため日程調整が難しい場合がある",
  ],
};

const specs = [
  { label: "月額料金（戸建て/マンションミニ）", value: "5,200円（3年契約）/ 5,700円（2年契約）" },
  { label: "月額料金（for マンション）", value: "2,090円〜2,750円（利用人数により変動）" },
  { label: "最大通信速度", value: "2Gbps（10ギガプランあり）" },
  { label: "実測平均速度", value: "下り 620Mbps / 上り 610Mbps" },
  { label: "工事費", value: "実質無料（44,000円を月額割引で相殺）" },
  { label: "契約期間", value: "3年（自動更新）または2年" },
  { label: "違約金", value: "3,850円（3年契約）/ 3,740円（2年契約）" },
  { label: "セット割", value: "おうち割光セット（ソフトバンク最大1,100円/月）" },
  { label: "キャッシュバック", value: "最大45,000円（公式特設サイト）" },
  { label: "提供エリア", value: "北海道・関東・東海・関西・中国・九州の一部" },
];

const faqs = [
  {
    q: "NURO光の月額料金はいくらですか？",
    a: "戸建て・マンションミニは月額5,200円（3年契約）です。NURO光 for マンションは月額2,090円〜2,750円で、建物内のNURO光利用者数が多いほど安くなります。Wi-Fiルーター機能付きONUが無料で付帯するため、追加の機器費用がかかりません。",
  },
  {
    q: "NURO光の通信速度は実際どれくらいですか？",
    a: "実測平均は下り約620Mbps、上り約610Mbpsで、一般的な光回線の2倍以上の速度が出ます。GPON技術と独自のネットワーク設計により、夜間でも速度低下が少ないのが特徴です。オンラインゲームや4K動画配信にも余裕の性能です。",
  },
  {
    q: "NURO光の提供エリアはどこですか？",
    a: "北海道、関東（東京・神奈川・千葉・埼玉・群馬・栃木・茨城）、東海（愛知・静岡・岐阜・三重）、関西（大阪・京都・兵庫・滋賀・奈良）、中国（広島・岡山）、九州（福岡・佐賀）の一部エリアです。同じ都府県内でもエリア外の地域があるため、公式サイトで住所を入力して確認してください。",
  },
  {
    q: "NURO光の開通までどれくらいかかりますか？",
    a: "戸建ての場合、宅内工事と屋外工事の2回が必要で、申し込みから開通まで1〜3ヶ月程度かかります。宅内工事はSo-net、屋外工事はNTTが担当するため日程調整に時間がかかりがちです。開通待ちの間はモバイルWi-Fiルーターの無料レンタルが利用できます。",
  },
  {
    q: "NURO光でもおうち割光セットは使えますか？",
    a: "はい、NURO光でもソフトバンクスマホの「おうち割光セット」が適用できます。NURO光でんわ（北海道・関東: 月額550円、東海・関西・中国・九州: 月額330円）への加入が条件で、ソフトバンクスマホが毎月最大1,100円割引されます。ワイモバイルは対象外です。",
  },
];

const relatedPages = [
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/reviews/au-hikari/", label: "auひかりの口コミ・評判" },
  { href: "/reviews/gmo-hikari/", label: "GMOとくとくBB光の口コミ・評判" },
  { href: "/articles/speed-comparison/", label: "光回線の速度比較" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-500 text-lg" aria-label={`${rating}点（5点満点）`}>
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}

export default function NuroHikariReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "光回線レビュー", href: "/reviews/" }, { label: "NURO光の口コミ・評判" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年4月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            NURO光の口コミ・評判
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">最速2Gbps・料金・エリアを検証</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            NURO光の実際のユーザー口コミをもとに、最大2Gbpsの速度実力・月額料金・提供エリア・開通までの期間を徹底検証します。
          </p>
          <p className="mt-3 text-xs text-[var(--color-text-light)]">※掲載している口コミは、価格.com・みん評等の投稿を参考に要約・再構成したものです。</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">NURO光の基本情報</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">NURO光の口コミ・評判</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">NURO光のメリット・デメリット</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">NURO光はこんな人におすすめ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]"><strong>通信速度を最重視する方：</strong>実測620Mbps平均は業界トップ。4K動画・大容量ゲームダウンロード・テレワークのビデオ会議も余裕です。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]"><strong>オンラインゲーマー：</strong>低Ping値で対戦ゲームのラグが少なく、快適にプレイできます。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]"><strong>ソフトバンクスマホユーザー：</strong>おうち割光セットでスマホ代が毎月最大1,100円割引。速度重視のソフトバンクユーザーに最適。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]"><strong>コスパ重視の戸建てユーザー：</strong>2Gbps回線が月額5,200円。Wi-Fiルーター無料で追加コストもかかりません。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">NURO光と他社高速回線の比較</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">NURO光</th>
                  <th className="px-3 py-3 text-center font-semibold">auひかり</th>
                  <th className="px-3 py-3 text-center font-semibold">ドコモ光</th>
                  <th className="px-3 py-3 text-center font-semibold">GMOとくとくBB光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">最大速度</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">2Gbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">1Gbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">1Gbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">1Gbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">実測速度</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">620Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">520Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">270Mbps</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">260Mbps</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">戸建て月額</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">5,200円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,610円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,720円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">4,818円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">Wi-Fiルーター</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">ONU内蔵（無料）</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">別途必要</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">プロバイダで無料</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">無料レンタル</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">提供エリア</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">一部地域</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">一部地域</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">全国</td>
                  <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">全国</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ 料金は税込表示です。実測速度はみんなのネット回線速度の平均値です。（2026年4月時点）</p>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">NURO光のよくある質問</h2>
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

      {/* 開通までの流れ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            NURO光の開通までの流れ
          </h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">1</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">公式サイトからエリア確認・申し込み</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">まず提供エリアを確認します。住所を入力して利用可能であれば、そのまま申し込みに進めます。公式特設サイト経由で45,000円のキャッシュバックが受けられます。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">2</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">宅内工事（1回目）</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">So-netの工事業者が宅内に光キャビネットとONUを設置します。所要時間は1〜2時間程度。立ち会いが必要です。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">3</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">屋外工事（2回目）</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">NTTの工事業者が電柱から宅内までの光ファイバーを引き込みます。こちらも立ち会いが必要です。この工事が完了すれば開通です。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">4</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">利用開始</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">ONUの電源を入れるだけでインターネット接続が可能。Wi-Fiルーター機能も内蔵されているため、追加の機器は不要です。</p>
              </div>
            </div>
          </div>
          <div className="mt-6 bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>開通待ちの間：</strong>申し込みからモバイルWi-Fiルーターを無料でレンタルできるため、インターネットが使えない期間はありません。初月は無料、2ヶ月目以降も月額最大46円〜です。
            </p>
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：NURO光の総合評価</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              NURO光は、最大2Gbpsという圧倒的な速度スペックと、実測620Mbps平均という実力を持つ業界最速クラスの光回線です。月額5,200円で2Gbps回線が使え、Wi-Fiルーター内蔵ONUも無料で付帯するため、コスパも優秀です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              一方、提供エリアが限定的で開通まで時間がかかるという弱点もあります。エリア内にお住まいで、速度を最重視する方、ソフトバンクスマホとのセット割を活用したい方に最もおすすめできる光回線です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              エリア外の方は、同じく独自回線で高速なauひかり（実測520Mbps）や、全国対応のドコモ光・GMOとくとくBB光を検討してみてください。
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
          <p className="text-sm text-emerald-100 mb-6">NURO光を含む主要光回線の月額料金・速度・キャッシュバックを比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
