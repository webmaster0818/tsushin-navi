import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "マンション・アパートのWiFiおすすめ｜備え付き回線vs自分で契約";
const pageDescription =
  "マンション・アパートのWiFi・光回線の選び方を解説。備え付き（無料）回線と自分で契約する光回線のメリット・デメリットを比較。速度が遅い場合の対処法やおすすめの光回線も紹介します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/apartment-wifi/";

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
          name: "マンションの備え付きWiFiが遅いのですが、どうすればいいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "まずルーターの再起動、有線接続の確認、5GHz帯への切り替えを試してください。それでも改善しない場合は、管理会社に連絡して回線の状況を確認するか、自分で個別に光回線を契約することを検討しましょう。",
          },
        },
        {
          "@type": "Question",
          name: "マンションで自分で光回線を契約できますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "はい、多くのマンションで個別に光回線を契約できます。ただし管理会社や大家さんの許可が必要な場合があります。また、建物の設備状況によっては工事ができないケースもあります。事前に確認しましょう。",
          },
        },
        {
          "@type": "Question",
          name: "マンションタイプの光回線が遅い原因は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "マンションタイプは1本の光回線を住民で共有するため、利用者が多いと速度が低下します。特にVDSL方式（電話回線を使う方式）の場合は最大100Mbpsに制限されます。光配線方式なら最大1Gbpsです。",
          },
        },
        {
          "@type": "Question",
          name: "アパートでも光回線は使えますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "アパートでも光回線は利用可能です。マンションタイプの設備がある場合はマンション料金、ない場合は戸建てタイプ（光ファイバーを直接引き込み）で契約できます。戸建てタイプは工事に大家さんの許可が必要です。",
          },
        },
        {
          "@type": "Question",
          name: "備え付きWiFiと自分で契約する光回線、どちらがお得？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "コスト面では備え付きWiFi（家賃に含まれる場合0円）が有利です。ただし速度が遅い場合は月額3,500〜4,500円で自分の光回線を契約した方が快適です。テレワークやオンラインゲームをする方は自分で契約がおすすめ。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "お役立ちガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "マンション・アパートのWiFiおすすめ" },
      ],
    },
  ],
};

const comparisonTable = [
  { item: "月額コスト", builtin: "0円（家賃に含まれる場合）", own: "3,500〜5,000円" },
  { item: "通信速度", builtin: "10〜100Mbps（共有回線）", own: "200〜600Mbps（専有回線）" },
  { item: "安定性", builtin: "利用者数に左右される", own: "安定（自分専用）" },
  { item: "工事", builtin: "不要", own: "必要（2〜4週間）" },
  { item: "契約の手間", builtin: "なし", own: "申込・工事日調整が必要" },
  { item: "テレワーク", builtin: "不安定な場合あり", own: "快適" },
  { item: "オンラインゲーム", builtin: "ラグが出やすい", own: "快適（特にauひかり・NURO光）" },
];

const mansionTypes = [
  {
    type: "光配線方式",
    maxSpeed: "最大1Gbps",
    realSpeed: "200〜500Mbps",
    description: "光ファイバーが各部屋まで来ている最も速い方式。新しいマンションに多い。",
    rating: "速い",
  },
  {
    type: "LAN配線方式",
    maxSpeed: "最大1Gbps",
    realSpeed: "100〜300Mbps",
    description: "共有部まで光ファイバー、各部屋まではLANケーブル。中程度の速度。",
    rating: "普通",
  },
  {
    type: "VDSL方式",
    maxSpeed: "最大100Mbps",
    realSpeed: "20〜80Mbps",
    description: "共有部まで光ファイバー、各部屋までは電話回線。古いマンションに多く速度が遅い。",
    rating: "遅い",
  },
];

const recommendedHikari = [
  { name: "GMOとくとくBB光", mansion: "3,773円", speed: "260Mbps", point: "月額最安クラス・CB最大72,000円" },
  { name: "ドコモ光", mansion: "4,400円", speed: "270Mbps", point: "ドコモユーザーはセット割で最大1,100円引き" },
  { name: "auひかり", mansion: "4,180円", speed: "520Mbps", point: "独自回線で高速・au/UQモバイルセット割" },
  { name: "NURO光 for マンション", mansion: "2,090〜2,750円", speed: "620Mbps", point: "最安＆最速だが対応マンションが少ない" },
];

const faqs = [
  {
    q: "マンションの備え付きWiFiが遅いのですが、どうすればいいですか？",
    a: "まず以下を試してください。(1)ルーターの再起動、(2)有線LAN接続に切り替え、(3)Wi-Fiの5GHz帯を使う、(4)利用者が少ない時間帯に速度テスト。それでも改善しない場合は、管理会社に回線状況を確認し、速度改善の見込みがなければ個別に光回線を契約することを検討しましょう。",
  },
  {
    q: "マンションで自分で光回線を契約できますか？",
    a: "はい、多くの場合可能です。マンションタイプの設備がある光回線なら通常は管理会社の許可なく契約できます。設備がない場合は戸建てタイプ（光ファイバー直接引き込み）になり、大家さんや管理会社の許可が必要です。工事の可否は事前に確認しましょう。",
  },
  {
    q: "マンションタイプの光回線が遅い原因は？",
    a: "主な原因は3つ。(1)VDSL方式の場合、最大100Mbpsの制限がある、(2)夜間に住民が一斉にネットを使い回線が混雑する、(3)古いルーターやLANケーブルがボトルネックになっている。IPv6対応のルーターに変えるだけで改善するケースも多いです。",
  },
  {
    q: "アパートでも光回線は使えますか？",
    a: "使えます。マンションタイプの設備がある建物ならマンション料金で利用可能。設備がない場合は戸建てタイプで契約でき、月額は4,500〜5,700円程度。2階建てのアパートなら戸建てタイプで直接引き込みが一般的です。工事前に大家さんの許可を取りましょう。",
  },
  {
    q: "備え付きWiFiと自分で契約する光回線、どちらがお得？",
    a: "コストだけなら備え付きWiFi（0円）が圧倒的です。しかし速度が20Mbps以下で不安定な場合、テレワークの生産性低下やストレスのコストを考えると、月額3,500〜4,500円で自分の光回線を契約した方が結果的にお得。テレワークなし＋ライトユーザーなら備え付きで十分です。",
  },
];

const relatedPages = [
  { href: "/articles/living-alone/", label: "一人暮らし向け光回線の選び方" },
  { href: "/articles/no-construction/", label: "工事不要のWiFiおすすめ" },
  { href: "/articles/speed-comparison/", label: "光回線の速度比較" },
  { href: "/articles/ipv6-guide/", label: "IPv6/IPoEとは？速度改善の対処法" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function ApartmentWifiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "お役立ちガイド", href: "/articles/" }, { label: "マンション・アパートのWiFiおすすめ" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            マンション・アパートのWiFiおすすめ
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">備え付き回線vs自分で契約</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            マンション備え付きWiFiの速度に不満がある方へ。備え付き回線と自分で契約する光回線の違い、配線方式の見分け方、おすすめの光回線を徹底解説します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">備え付きWiFi vs 自分で契約する光回線</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">比較項目</th>
                  <th className="px-4 py-3 text-center font-semibold">備え付きWiFi</th>
                  <th className="px-4 py-3 text-center font-semibold">自分で契約</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 font-semibold text-[var(--color-text)]">{row.item}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.builtin}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.own}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">マンションの光回線：3つの配線方式</h2>
          <p className="text-sm text-[var(--color-text-light)] mb-6">マンションの光回線の速度は「配線方式」で大きく変わります。自分のマンションがどの方式か確認しましょう。</p>
          <div className="space-y-4">
            {mansionTypes.map((type, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-[var(--color-text)]">{type.type}</h3>
                  <span className={`px-3 py-1 text-xs font-bold rounded-full ${type.rating === "速い" ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]" : type.rating === "普通" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-600"}`}>
                    {type.rating}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-[var(--color-text-light)]">最大速度</p>
                    <p className="text-sm font-bold text-[var(--color-text)]">{type.maxSpeed}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--color-text-light)]">実測目安</p>
                    <p className="text-sm font-bold text-[var(--color-text)]">{type.realSpeed}</p>
                  </div>
                </div>
                <p className="text-sm text-[var(--color-text-light)]">{type.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-white rounded-lg border border-[var(--color-border)] p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>配線方式の確認方法：</strong>部屋の壁にある端子を確認してください。光コンセント（光アウトレット）があれば光配線方式、LANジャック（RJ-45）ならLAN配線方式、電話ジャック（モジュラージャック）のみならVDSL方式の可能性が高いです。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">自分で契約する場合のおすすめ光回線</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">マンション月額</th>
                  <th className="px-3 py-3 text-center font-semibold">実測速度</th>
                  <th className="px-3 py-3 text-left font-semibold">特徴</th>
                </tr>
              </thead>
              <tbody>
                {recommendedHikari.map((h, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{h.name}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{h.mansion}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{h.speed}</td>
                    <td className="px-3 py-3 text-[var(--color-text)]">{h.point}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">備え付きWiFiが遅いときの対処法</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">1</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">ルーターの再起動</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">ルーターの電源を抜いて30秒待ってから再接続。一時的な不具合の大半はこれで解決します。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">2</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">5GHz帯に接続を切り替える</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">Wi-FiのSSID名に「5G」や「a」が含まれるネットワークに接続。2.4GHz帯より干渉が少なく速度が出やすいです。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">3</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">有線LAN接続を試す</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">LANケーブルで直接接続すれば、Wi-Fiの問題か回線自体の問題かを切り分けられます。有線で速ければWi-Fiルーターの問題です。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">4</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">管理会社に連絡する</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">回線自体の問題であれば管理会社に速度改善を依頼。他の住民からも不満が出ていれば回線増強が検討されることもあります。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">5</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">自分で光回線を個別契約する</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">改善の見込みがなければ、自分で光回線を契約するのが確実な解決策。管理会社に工事の可否を確認してから申し込みましょう。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">マンション・アパートのWiFiに関するよくある質問</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：マンション・アパートのWiFi選びの結論</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              備え付きWiFiは無料で使える手軽さが魅力ですが、速度が遅い場合はテレワークや動画視聴に支障をきたします。まずは配線方式を確認し、VDSL方式の場合は速度改善が難しいため、自分で光回線を契約することを検討しましょう。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              自分で契約するならGMOとくとくBB光（マンション月額3,773円）がコスパ最強。速度重視ならauひかり（実測520Mbps）、NURO光 for マンション対応なら月額2,090円〜で最安＆最速です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              備え付きWiFiで十分な速度が出ている場合（100Mbps以上）は、わざわざ追加契約する必要はありません。速度テストで現状を確認してから判断してください。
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
          <p className="text-sm text-emerald-100 mb-6">マンション向け光回線の月額料金・速度・キャッシュバックを一覧比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
