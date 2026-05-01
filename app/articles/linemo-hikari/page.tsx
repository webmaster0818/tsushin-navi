import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "LINEMO×光回線のおすすめ組み合わせ｜3GB/20GBプラン別";
const pageDescription =
  "LINEMOユーザーにおすすめの光回線を3GBミニプラン・20GBスマホプラン別に比較。セット割がないLINEMOでも月額料金の安い光回線を選べばトータルコストを最小限に抑えられます。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/linemo-hikari/";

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
          name: "LINEMOにセット割はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "いいえ、LINEMOにはおうち割 光セットを含め光回線とのセット割はありません。ソフトバンクのオンライン専用プランのため、セット割の対象外です。",
          },
        },
        {
          "@type": "Question",
          name: "LINEMOミニプラン（3GB）に合う光回線は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GMOとくとくBB光がおすすめです。LINEMOミニプラン（990円）+ GMOとくとくBB光マンション（3,773円）= 月額4,763円と、通信費を極限まで抑えられます。",
          },
        },
        {
          "@type": "Question",
          name: "LINEMOとソフトバンク光の組み合わせはお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "おうち割 光セットが適用されないため、ソフトバンク光を選ぶ料金面でのメリットは薄いです。月額料金の安さで選ぶならGMOとくとくBB光の方がおすすめです。",
          },
        },
        {
          "@type": "Question",
          name: "LINEMOのLINEギガフリーは光回線があっても意味がありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "外出先でLINE通話やビデオ通話を多用する方にはメリットがあります。光回線のある自宅ではWi-Fi経由になりますが、外出先でのLINE使用量がカウントされないのはLINEMO独自の利点です。",
          },
        },
        {
          "@type": "Question",
          name: "LINEMOからワイモバイルに乗り換えた方がお得？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "家族でソフトバンク光を使っている場合、ワイモバイルに乗り換えておうち割 光セット（最大1,650円/月割引）を適用した方がお得になるケースがあります。特に家族2人以上なら検討の価値ありです。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "セット割ガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "LINEMO×光回線のおすすめ組み合わせ" },
      ],
    },
  ],
};

const hikariComparison = [
  {
    rank: 1,
    name: "GMOとくとくBB光",
    mansion: "3,773円",
    house: "4,818円",
    speed: "260Mbps",
    cashback: "最大65,000円",
    point: "月額最安クラス。LINEMOミニプランと合わせてマンション月額4,763円と驚異のコスパを実現。",
  },
  {
    rank: 2,
    name: "楽天ひかり",
    mansion: "4,180円",
    house: "5,280円",
    speed: "220Mbps",
    cashback: "なし",
    point: "楽天経済圏を活用している方ならSPU+2倍の恩恵あり。LINEMOとの相性は悪くない。",
  },
  {
    rank: 3,
    name: "NURO光",
    mansion: "2,090円〜",
    house: "5,200円",
    speed: "580Mbps",
    cashback: "最大45,000円",
    point: "速度最速クラス。マンションタイプなら最安の可能性も。ただしエリア・建物限定。",
  },
  {
    rank: 4,
    name: "ソフトバンク光",
    mansion: "4,180円",
    house: "5,720円",
    speed: "310Mbps",
    cashback: "最大40,000円",
    point: "LINEMOにはセット割なし。将来ワイモバイルに乗り換える可能性がある方向け。",
  },
];

const costSimulation = [
  {
    plan: "ミニプラン（3GB）",
    mobile: "990円",
    hikari: "3,773円",
    total: "4,763円",
    hikariName: "GMOとくとくBB光",
  },
  {
    plan: "スマホプラン（20GB）",
    mobile: "2,728円",
    hikari: "3,773円",
    total: "6,501円",
    hikariName: "GMOとくとくBB光",
  },
  {
    plan: "ミニプラン（3GB）",
    mobile: "990円",
    hikari: "4,180円",
    total: "5,170円",
    hikariName: "楽天ひかり",
  },
  {
    plan: "ワイモバイル（S/4GB）+ おうち割",
    mobile: "1,078円",
    hikari: "4,180円",
    total: "5,258円",
    hikariName: "ソフトバンク光",
  },
];

const faqs = [
  {
    q: "LINEMOにセット割はありますか？",
    a: "いいえ、LINEMOにはおうち割 光セットを含め光回線とのセット割はありません。ソフトバンクのオンライン専用プランのため対象外です。そのため光回線は月額料金の安さで選ぶのがベストです。",
  },
  {
    q: "LINEMOミニプラン（3GB）に合う光回線は？",
    a: "GMOとくとくBB光が最もおすすめです。LINEMOミニプラン（990円）+ GMOとくとくBB光マンション（3,773円）= 月額4,763円で、スマホと光回線を合わせても5,000円以下に収まります。",
  },
  {
    q: "LINEMOとソフトバンク光の組み合わせはお得ですか？",
    a: "おうち割 光セットが適用されないため料金面のメリットは薄いです。ただし将来ワイモバイルに乗り換える可能性がある場合は、ソフトバンク光を先に契約しておくと乗り換え時にスムーズにセット割を適用できます。",
  },
  {
    q: "LINEMOのLINEギガフリーは光回線があっても意味がありますか？",
    a: "自宅ではWi-Fi経由になるため影響はありませんが、外出先でLINE通話やビデオ通話を多用する方には大きなメリットがあります。ミニプラン3GBでもLINE利用分はカウントされないため、実質的な利用可能データ量が増えます。",
  },
  {
    q: "LINEMOからワイモバイルに乗り換えた方がお得？",
    a: "ソフトバンク光やSoftBank Air契約者なら、ワイモバイルのおうち割 光セット（最大1,650円/月割引）が適用されます。シンプル2 Sプラン（4GB）なら月額1,078円（割引後）。家族2人以上でソフトバンク光を使うなら検討の価値ありです。",
  },
];

const relatedPages = [
  { href: "/articles/ahamo-hikari/", label: "ahamo×光回線のおすすめ" },
  { href: "/articles/povo-hikari/", label: "povo×光回線のおすすめ" },
  { href: "/articles/softbank-set/", label: "おうち割 光セット完全ガイド" },
  { href: "/reviews/softbank-hikari/", label: "ソフトバンク光の口コミ・評判" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function LinemoHikariPage() {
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
              { label: "LINEMO×光回線のおすすめ組み合わせ" },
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
            LINEMO×光回線のおすすめ組み合わせ
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">3GB/20GBプラン別</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            LINEMOはソフトバンクのオンライン専用プランのためセット割の対象外。ミニプラン（3GB）・スマホプラン（20GB）それぞれに最適な光回線の組み合わせを解説します。
          </p>
        </div>
      </section>

      {/* LINEMOの特徴 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            LINEMOの料金プランとセット割の現状
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-3">ミニプラン</h3>
              <p className="text-3xl font-bold text-[var(--color-text)] mb-2">月額990円</p>
              <ul className="space-y-2 text-sm text-[var(--color-text)]">
                <li>データ容量：3GB/月</li>
                <li>LINEギガフリー対応</li>
                <li>5G対応</li>
                <li>eSIM対応</li>
              </ul>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-3">スマホプラン</h3>
              <p className="text-3xl font-bold text-[var(--color-text)] mb-2">月額2,728円</p>
              <ul className="space-y-2 text-sm text-[var(--color-text)]">
                <li>データ容量：20GB/月</li>
                <li>LINEギガフリー対応</li>
                <li>5G対応</li>
                <li>eSIM対応</li>
              </ul>
            </div>
          </div>
          <div className="bg-amber-50 rounded-lg border border-amber-200 p-4">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              <strong>重要：</strong>LINEMOはおうち割 光セットの対象外です。ソフトバンク光やSoftBank Airと契約してもスマホ料金の割引は受けられません。光回線は純粋に月額料金と速度で選ぶのが最適です。
            </p>
          </div>
        </div>
      </section>

      {/* おすすめ光回線 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            LINEMOユーザーにおすすめの光回線
          </h2>
          <div className="space-y-6">
            {hikariComparison.map((item) => (
              <div key={item.rank} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="bg-[var(--color-primary)] px-6 py-3 flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[var(--color-primary)] text-sm font-bold">
                    {item.rank}
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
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
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            プラン別コストシミュレーション（マンションの場合）
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">スマホプラン</th>
                  <th className="px-3 py-3 text-center font-semibold">スマホ月額</th>
                  <th className="px-3 py-3 text-center font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">光回線月額</th>
                  <th className="px-3 py-3 text-center font-semibold">合計</th>
                </tr>
              </thead>
              <tbody>
                {costSimulation.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 text-[var(--color-text)] font-semibold">{item.plan}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.mobile}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.hikariName}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.hikari}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込表示です。光回線はマンションタイプの料金です。ワイモバイルはおうち割 光セット適用後。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* プラン別おすすめ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            LINEMOプラン別の最適な光回線選び
          </h2>
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-4">ミニプラン（3GB/990円）の場合</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
                自宅では光回線のWi-Fiをメインで使い、外出先ではLINEギガフリーを活かしてLINE通話・ビデオ通話を利用。3GBで十分足りる使い方になります。
              </p>
              <div className="bg-[var(--color-section-bg)] rounded-lg p-4">
                <p className="text-sm font-bold text-[var(--color-text)] mb-2">ベストな組み合わせ</p>
                <p className="text-sm text-[var(--color-text)]">
                  LINEMOミニプラン（990円）+ GMOとくとくBB光マンション（3,773円）=
                  <span className="text-[var(--color-primary)] font-bold"> 月額4,763円</span>
                </p>
                <p className="text-xs text-[var(--color-text-light)] mt-2">年間コスト：57,156円（スマホ＋光回線）</p>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-4">スマホプラン（20GB/2,728円）の場合</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
                外出先でも動画視聴やSNSを多用する方向け。20GBあれば外出先でも安心。自宅では光回線を使うので20GBが余る可能性も。使い方を見直してミニプランへの変更も検討を。
              </p>
              <div className="bg-[var(--color-section-bg)] rounded-lg p-4">
                <p className="text-sm font-bold text-[var(--color-text)] mb-2">ベストな組み合わせ</p>
                <p className="text-sm text-[var(--color-text)]">
                  LINEMOスマホプラン（2,728円）+ GMOとくとくBB光マンション（3,773円）=
                  <span className="text-[var(--color-primary)] font-bold"> 月額6,501円</span>
                </p>
                <p className="text-xs text-[var(--color-text-light)] mt-2">年間コスト：78,012円（スマホ＋光回線）</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ワイモバイル乗り換え比較 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            ワイモバイルに乗り換えた場合との比較
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6 mb-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              家族でソフトバンク光を使っている場合、LINEMOからワイモバイルに乗り換えておうち割 光セットを適用した方がお得になるケースがあります。以下で比較してみましょう。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-sm">
                <thead>
                  <tr className="bg-[var(--color-primary)] text-white">
                    <th className="px-3 py-2 text-left font-semibold">項目</th>
                    <th className="px-3 py-2 text-center font-semibold">LINEMO + GMO光</th>
                    <th className="px-3 py-2 text-center font-semibold">ワイモバイル + SB光</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">スマホ月額</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">990円（3GB）</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">1,078円（4GB・割引後）</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                    <td className="px-3 py-2 text-[var(--color-text)]">光回線月額</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">3,773円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">4,180円</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">合計（1人）</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">4,763円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">5,258円</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                    <td className="px-3 py-2 text-[var(--color-text)]">合計（家族3人）</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">6,743円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">7,414円</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">LINEギガフリー</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">あり</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">なし</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-[var(--color-text-light)]">
              ※ 1人利用ならLINEMO + GMO光の方が安く、家族利用でもコスト差は小さい。LINEギガフリーの付加価値を考えるとLINEMOのままGMO光を選ぶのが合理的です。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            LINEMO×光回線のよくある質問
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
            主要光回線の月額料金・速度・キャッシュバックを一覧で比較できます。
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
