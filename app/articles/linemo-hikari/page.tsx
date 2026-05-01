import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "LINEMO×光回線のおすすめ組み合わせ｜3GB/20GBプラン別";
const pageDescription =
  "LINEMOユーザーにおすすめの光回線をプラン別に解説。ミニプラン（3GB）・スマホプラン（20GB）それぞれに最適な光回線を比較し、トータルコストを最小限にする組み合わせを紹介します。";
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
            text: "いいえ、LINEMOにはおうち割光セットなどの光回線セット割はありません。ソフトバンクのオンライン専用プランのため対象外です。",
          },
        },
        {
          "@type": "Question",
          name: "LINEMOミニプラン（3GB）におすすめの光回線は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GMOとくとくBB光がおすすめです。ミニプラン990円+GMOとくとくBB光マンション3,773円で合計月額4,763円。セット割がない分、光回線の月額の安さで勝負します。",
          },
        },
        {
          "@type": "Question",
          name: "LINEMOからワイモバイルに乗り換えた方がお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ワイモバイルならおうち割光セット（毎月最大1,650円割引）が使えます。光回線を契約するなら、ワイモバイル+ソフトバンク光の方がトータルでお得になるケースがあります。",
          },
        },
        {
          "@type": "Question",
          name: "LINEMOとソフトバンク光の組み合わせはお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ソフトバンク光の月額は戸建て5,720円、マンション4,180円。LINEMOにはおうち割光セットが適用されないため、月額が安いGMOとくとくBB光の方がトータルコストは低くなります。",
          },
        },
        {
          "@type": "Question",
          name: "LINEMOのLINEギガフリーは光回線と併用で活きますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、自宅では光回線のWi-Fiを使い、外出先ではLINEギガフリーでLINEのデータ消費を0にすれば、ミニプラン3GBでもデータ量が足りやすくなります。",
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
    feature: "月額最安クラス・CB最大72,000円",
    recommended: true,
  },
  {
    rank: 2,
    name: "enひかり",
    mansion: "3,520円",
    house: "4,620円",
    speed: "230Mbps",
    feature: "契約期間なし・違約金0円",
    recommended: true,
  },
  {
    rank: 3,
    name: "エキサイトMEC光",
    mansion: "3,850円",
    house: "4,950円",
    speed: "240Mbps",
    feature: "契約期間なし・工事費無料",
    recommended: false,
  },
  {
    rank: 4,
    name: "ソフトバンク光",
    mansion: "4,180円",
    house: "5,720円",
    speed: "310Mbps",
    feature: "LINEMOにはセット割なしで割高",
    recommended: false,
  },
];

const costSimulations = [
  {
    title: "LINEMOミニプラン（3GB） + GMOとくとくBB光（マンション）",
    items: [
      { label: "LINEMOミニプラン（3GB）", cost: "990円" },
      { label: "GMOとくとくBB光（マンション）", cost: "3,773円" },
    ],
    total: "4,763円",
    highlight: true,
  },
  {
    title: "LINEMOスマホプラン（20GB） + GMOとくとくBB光（マンション）",
    items: [
      { label: "LINEMOスマホプラン（20GB）", cost: "2,728円" },
      { label: "GMOとくとくBB光（マンション）", cost: "3,773円" },
    ],
    total: "6,501円",
    highlight: false,
  },
  {
    title: "【参考】ワイモバイル（4GB・セット割後） + ソフトバンク光（マンション）",
    items: [
      { label: "ワイモバイル シンプル2 S（4GB）セット割後", cost: "1,078円" },
      { label: "ソフトバンク光（マンション）", cost: "4,180円" },
    ],
    total: "5,258円",
    highlight: false,
  },
];

const faqs = [
  {
    q: "LINEMOにセット割はありますか？",
    a: "LINEMOにはおうち割光セットなどの光回線セット割はありません。ソフトバンクのオンライン専用ブランドのため、セット割の対象外です。光回線を選ぶ際は、月額料金そのものが安い回線を選ぶのがベストな戦略です。",
  },
  {
    q: "LINEMOミニプラン（3GB）におすすめの光回線は？",
    a: "GMOとくとくBB光がおすすめです。マンション月額3,773円と業界最安クラスで、LINEMOミニプラン990円と合わせて月額4,763円。自宅ではWi-Fiを使えば3GBでも余裕で足ります。LINEギガフリーで外出先のLINEも消費ゼロ。",
  },
  {
    q: "LINEMOからワイモバイルに乗り換えた方がお得ですか？",
    a: "ケースバイケースです。ワイモバイルのシンプル2 S（4GB）ならおうち割光セット適用で月額1,078円。ソフトバンク光マンション4,180円と合わせて5,258円。LINEMOミニプラン+GMOとくとくBB光の4,763円の方が約500円安いです。ただしワイモバイルは店頭サポートが使えるメリットがあります。",
  },
  {
    q: "LINEMOとソフトバンク光の組み合わせはお得ですか？",
    a: "おうち割光セットが適用されないため、ソフトバンク光の月額がそのままかかります。マンション4,180円は業界では標準的ですが、GMOとくとくBB光の3,773円と比べると年間約4,900円の差。LINEMOユーザーにはGMOとくとくBB光の方がコスパが良いです。",
  },
  {
    q: "LINEMOのLINEギガフリーは光回線と併用で活きますか？",
    a: "非常に活きます。自宅では光回線のWi-Fi、外出先ではLINEギガフリーでLINE通話・ビデオ通話がデータ消費ゼロ。ミニプランの3GBをLINE以外の用途に全振りできるので、3GBでもデータ不足になりにくくなります。",
  },
];

const relatedPages = [
  { href: "/articles/ahamo-hikari/", label: "ahamo×光回線のおすすめ組み合わせ" },
  { href: "/articles/povo-hikari/", label: "povo×光回線のおすすめ組み合わせ" },
  { href: "/articles/softbank-set/", label: "ソフトバンク×光回線セット割ガイド" },
  { href: "/articles/cheap-sim-hikari/", label: "格安SIM×光回線の最安組み合わせ" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function LinemoHikariPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "セット割ガイド", href: "/articles/" }, { label: "LINEMO×光回線のおすすめ組み合わせ" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            LINEMO×光回線のおすすめ組み合わせ
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">3GB/20GBプラン別</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            LINEMOにはセット割がないため、月額料金の安い光回線を選ぶのが鉄則。ミニプラン・スマホプランそれぞれの最適な組み合わせを解説します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-4">LINEMOユーザーが光回線を選ぶポイント</h2>
          <div className="bg-[var(--color-primary-light)] rounded-lg border border-[var(--color-primary)]/20 p-6 mb-8">
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">1.</span>
                <span><strong>おうち割光セットは対象外</strong>のため、光回線の月額が安い回線を選ぶのが正解</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">2.</span>
                <span><strong>LINEギガフリーを活用</strong>して、自宅Wi-Fi＋外出先LINE無制限で3GBプランでも快適に</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">3.</span>
                <span><strong>ワイモバイルへの乗り換え</strong>も選択肢に入れてトータルコストを比較する</span>
              </li>
            </ul>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">LINEMOユーザーにおすすめの光回線</h2>
          <div className="space-y-6">
            {hikariComparison.map((item) => (
              <div key={item.rank} className={`bg-white rounded-lg border ${item.recommended ? "border-[var(--color-primary)]" : "border-[var(--color-border)]"} overflow-hidden`}>
                <div className={`px-6 py-3 flex items-center justify-between ${item.recommended ? "bg-[var(--color-primary)]" : "bg-gray-100"}`}>
                  <h3 className={`text-lg font-bold ${item.recommended ? "text-white" : "text-[var(--color-text)]"}`}>
                    第{item.rank}位：{item.name}
                  </h3>
                  {item.recommended && <span className="text-xs bg-white text-[var(--color-primary)] px-2 py-1 rounded font-bold">おすすめ</span>}
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">マンション月額</p>
                      <p className="text-lg font-bold text-[var(--color-text)]">{item.mansion}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">戸建て月額</p>
                      <p className="text-lg font-bold text-[var(--color-text)]">{item.house}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">実測速度</p>
                      <p className="text-lg font-bold text-[var(--color-text)]">{item.speed}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">特徴</p>
                      <p className="text-sm text-[var(--color-text)]">{item.feature}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">プラン別：月額シミュレーション比較</h2>
          <div className="space-y-6">
            {costSimulations.map((sim, i) => (
              <div key={i} className={`bg-white rounded-lg border ${sim.highlight ? "border-[var(--color-primary)]" : "border-[var(--color-border)]"} p-6`}>
                <h3 className="text-base font-bold text-[var(--color-text)] mb-4">{sim.title}</h3>
                <div className="space-y-2 mb-4">
                  {sim.items.map((item, j) => (
                    <div key={j} className="flex justify-between items-center text-sm">
                      <span className="text-[var(--color-text)]">{item.label}</span>
                      <span className="text-[var(--color-text)] font-semibold">{item.cost}</span>
                    </div>
                  ))}
                  <div className="border-t border-[var(--color-border)] pt-2 flex justify-between items-center">
                    <span className="text-[var(--color-primary)] font-bold">合計月額</span>
                    <span className="text-xl font-bold text-[var(--color-primary)]">{sim.total}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-white rounded-lg border border-[var(--color-border)] p-4">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              <strong>結論：</strong>LINEMOミニプラン＋GMOとくとくBB光の組み合わせが月額4,763円で最安。ワイモバイル＋ソフトバンク光（5,258円）より約500円安く、年間で約6,000円の差になります。店頭サポートが不要なら、LINEMOを維持する方がお得です。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">LINEMOとワイモバイルの乗り換え判断チャート</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0">Q1</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">店頭サポートは必要ですか？</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">必要 → ワイモバイルを検討 ／ 不要 → LINEMOのままでOK</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0">Q2</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">家族でソフトバンク・ワイモバイルユーザーはいますか？</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">家族がいる → おうち割光セットで家族全員お得に ／ 自分だけ → LINEMOの方がお得</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0">Q3</span>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">月額の安さとポイントの還元率、どちらを重視しますか？</p>
                  <p className="text-sm text-[var(--color-text-light)] mt-1">月額の安さ → LINEMOミニプラン＋GMOとくとくBB光 ／ PayPayポイント → ワイモバイル＋ソフトバンク光</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">LINEMO×光回線のよくある質問</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：LINEMOユーザーの光回線選びの結論</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              LINEMOにはセット割がないため、光回線は月額料金そのものが安い回線を選ぶのが正解です。GMOとくとくBB光（マンション3,773円）とLINEMOミニプラン（990円）の組み合わせなら、月額4,763円でスマホ＋光回線が揃います。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              自宅で光回線のWi-Fiを使えば、LINEギガフリーと合わせてミニプラン3GBでもデータ不足になりにくいのがLINEMOの強みです。外出先での利用が多い方は20GBのスマホプランも検討してください。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              家族でソフトバンク・ワイモバイルユーザーがいる場合は、ワイモバイルに乗り換えておうち割光セットを使う選択肢もあります。一人暮らしならLINEMOのままが最もお得です。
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
          <p className="text-sm text-emerald-100 mb-6">主要光回線の月額料金・速度・キャッシュバックを一覧比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
