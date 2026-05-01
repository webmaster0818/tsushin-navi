import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "povo×光回線のおすすめ組み合わせ｜セット割なしでも安い";
const pageDescription =
  "povoユーザーにおすすめの光回線を徹底比較。セット割がないpovoでも月額料金の安い光回線を選べばトータルコストを最小限に。GMOとくとくBB光やenひかりなど最適な組み合わせを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/povo-hikari/";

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
          name: "povoにセット割はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "いいえ、povoにはauスマートバリューを含む光回線とのセット割はありません。auのオンライン専用プランのため、セット割の対象外です。",
          },
        },
        {
          "@type": "Question",
          name: "povoユーザーにおすすめの光回線は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GMOとくとくBB光（マンション月額3,773円）が最もおすすめです。セット割がないpovoには、月額料金そのものが安い光回線を選ぶのがベストです。",
          },
        },
        {
          "@type": "Question",
          name: "povo2.0の基本料金0円と光回線の組み合わせはお得？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "povo2.0は基本料金0円でデータトッピングを都度購入する方式。自宅では光回線のWi-Fiを使い、外出時だけトッピングを購入すれば月額を大幅に抑えられます。",
          },
        },
        {
          "@type": "Question",
          name: "povoからUQモバイルに乗り換えた方がお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "UQモバイルならauひかりやビッグローブ光の自宅セット割で毎月最大1,100円割引。月間データ使用量が多い方はUQモバイル+セット割の方がお得になる場合があります。",
          },
        },
        {
          "@type": "Question",
          name: "povoとauひかりの組み合わせはどうですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "auひかりとpovoの組み合わせではセット割が適用されないため、月額料金が割高に感じます。povoユーザーにはGMOとくとくBB光やenひかりなど月額が安い光回線の方がトータルコストを抑えられます。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "セット割ガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "povo×光回線のおすすめ組み合わせ" },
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
    feature: "契約期間縛りなし・違約金0円",
    recommended: true,
  },
  {
    rank: 3,
    name: "エキサイトMEC光",
    mansion: "3,850円",
    house: "4,950円",
    speed: "240Mbps",
    feature: "契約期間縛りなし・工事費無料",
    recommended: false,
  },
  {
    rank: 4,
    name: "auひかり",
    mansion: "4,180円",
    house: "5,610円",
    speed: "520Mbps",
    feature: "高速だがセット割なしで割高",
    recommended: false,
  },
];

const costSimulations = [
  {
    title: "povo2.0（3GB） + GMOとくとくBB光（マンション）",
    items: [
      { label: "povo2.0（データ追加3GB/30日）", cost: "990円" },
      { label: "GMOとくとくBB光（マンション）", cost: "3,773円" },
    ],
    total: "4,763円",
    note: "自宅Wi-Fi利用で外出時のデータ使用を最小限に抑えた場合の最安構成。",
  },
  {
    title: "povo2.0（20GB） + GMOとくとくBB光（戸建て）",
    items: [
      { label: "povo2.0（データ追加20GB/30日）", cost: "2,700円" },
      { label: "GMOとくとくBB光（戸建て）", cost: "4,818円" },
    ],
    total: "7,518円",
    note: "外出時もデータを多く使う場合。UQモバイル+セット割との比較も検討を。",
  },
];

const faqs = [
  {
    q: "povoにセット割はありますか？",
    a: "いいえ、povo2.0にはauスマートバリューやauスマートバリューmineなどの光回線セット割はありません。KDDIのオンライン専用プランのため、セット割の対象外です。光回線は月額料金そのものが安い回線を選ぶのが賢い方法です。",
  },
  {
    q: "povoユーザーにおすすめの光回線は？",
    a: "GMOとくとくBB光がおすすめです。マンション月額3,773円、戸建て月額4,818円と業界最安クラスで、最大72,000円のキャッシュバックもあります。契約の縛りを嫌う方にはenひかり（契約期間なし・違約金0円）も選択肢です。",
  },
  {
    q: "povo2.0の基本料金0円と光回線の組み合わせはお得？",
    a: "非常にお得です。自宅では光回線のWi-Fiを使えば、povo2.0のデータトッピング購入を最小限に抑えられます。3GB/30日（990円）のトッピングで済むなら、光回線+povo2.0の合計で月5,000円以下に収まります。",
  },
  {
    q: "povoからUQモバイルに乗り換えた方がお得ですか？",
    a: "月間データ使用量やセット割の効果によります。UQモバイルのトクトクプラン（月額3,465円）にauひかりの自宅セット割（-1,100円）を適用すると月額2,365円。povo2.0の20GBトッピング（2,700円）より安くなります。ただし自宅Wi-Fi中心なら、povo2.0の3GBトッピング（990円）の方が安いです。",
  },
  {
    q: "povoとauひかりの組み合わせはどうですか？",
    a: "速度は優秀（実測520Mbps）ですが、セット割が適用されないためauひかりの戸建て月額5,610円がそのままかかります。GMOとくとくBB光なら戸建て4,818円で年間約9,500円の差。速度にこだわりがなければGMOとくとくBB光の方がコスパは良いです。",
  },
];

const relatedPages = [
  { href: "/articles/ahamo-hikari/", label: "ahamo×光回線のおすすめ組み合わせ" },
  { href: "/articles/linemo-hikari/", label: "LINEMO×光回線のおすすめ組み合わせ" },
  { href: "/articles/uqmobile-hikari/", label: "UQモバイル×光回線のおすすめ" },
  { href: "/articles/cheap-sim-hikari/", label: "格安SIM×光回線の最安組み合わせ" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function PovoHikariPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "セット割ガイド", href: "/articles/" }, { label: "povo×光回線のおすすめ組み合わせ" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            povo×光回線のおすすめ組み合わせ
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">セット割なしでも安い</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            povoにはセット割がないため、月額料金そのものが安い光回線を選ぶのがベスト。povo2.0の基本料0円を活かしたトータルコスト最安の組み合わせを紹介します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-4">povoユーザーが光回線を選ぶポイント</h2>
          <div className="bg-[var(--color-primary-light)] rounded-lg border border-[var(--color-primary)]/20 p-6 mb-8">
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">1.</span>
                <span><strong>セット割は使えない</strong>ので、光回線の月額料金そのものが安い回線を選ぶ</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">2.</span>
                <span><strong>povo2.0は基本料0円</strong>なので、自宅Wi-Fiメインならトッピング費用を最小限に抑えられる</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">3.</span>
                <span><strong>キャッシュバック・工事費無料</strong>など、初期費用の負担が少ない回線を優先</span>
              </li>
            </ul>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">povoユーザーにおすすめの光回線ランキング</h2>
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
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">povo2.0×光回線の月額シミュレーション</h2>
          <div className="space-y-6">
            {costSimulations.map((sim, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] p-6">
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
                <p className="text-xs text-[var(--color-text-light)]">{sim.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">povoから乗り換えた方がお得になるケース</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)] mb-2">UQモバイル + auひかり（自宅セット割適用）</h3>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-3">
                  月間データ使用量が多い方（20GB以上）は、UQモバイルのトクトクプランに乗り換えて自宅セット割を適用した方がお得になる場合があります。
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[var(--color-border)]">
                        <th className="px-3 py-2 text-left font-semibold text-[var(--color-text)]">組み合わせ</th>
                        <th className="px-3 py-2 text-right font-semibold text-[var(--color-text)]">月額合計</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-[var(--color-border)]">
                        <td className="px-3 py-2 text-[var(--color-text)]">povo2.0（20GB）+ GMOとくとくBB光（マンション）</td>
                        <td className="px-3 py-2 text-right text-[var(--color-text)]">6,473円</td>
                      </tr>
                      <tr className="border-b border-[var(--color-border)] bg-[var(--color-primary-light)]">
                        <td className="px-3 py-2 text-[var(--color-primary)] font-bold">UQモバイル（トクトクプラン・セット割後）+ auひかり（マンション）</td>
                        <td className="px-3 py-2 text-right text-[var(--color-primary)] font-bold">6,545円</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-xs text-[var(--color-text-light)]">※ ほぼ同額ですが、auひかりの方が速度が速い（実測520Mbps）ので、速度重視ならUQモバイル+auひかりの方がおすすめです。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">povo×光回線のよくある質問</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：povoユーザーの光回線選びの結論</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              povo2.0にはセット割がないため、光回線は月額料金そのものが安い回線を選ぶのが正解です。おすすめはGMOとくとくBB光（マンション3,773円・戸建て4,818円）で、povo2.0の3GBトッピング（990円）と合わせて月額4,763円〜に抑えられます。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              契約の縛りを嫌う方にはenひかり（違約金0円）、速度を重視する方はUQモバイルに乗り換えてauひかり+自宅セット割も検討してみてください。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              povo2.0は自宅にWi-Fi環境があれば最強の節約スマホ。光回線とのコンビネーションで通信費を最小限に抑えましょう。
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
