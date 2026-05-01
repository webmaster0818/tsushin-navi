import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "マンション・アパートのWiFiおすすめ｜備え付き回線vs自分で契約";
const pageDescription =
  "マンション・アパートのWiFi環境を徹底解説。備え付きの無料インターネットと自分で光回線を契約する場合の違い、速度・料金・工事の比較、VDSLと光配線の違いまで詳しく解説します。";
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
          name: "マンション備え付きのインターネットは遅いですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "物件によります。全戸共有型の場合、夜間のピーク時に10〜30Mbps程度まで落ちることがあります。各戸に光回線が引かれている場合は100Mbps以上出ることもあります。",
          },
        },
        {
          "@type": "Question",
          name: "マンションで自分で光回線を契約できますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "多くのマンションでは可能ですが、管理組合やオーナーの許可が必要な場合があります。また建物の設備（MDF室の空き）によっては導入できないケースもあります。まずは管理会社に確認しましょう。",
          },
        },
        {
          "@type": "Question",
          name: "VDSLと光配線の違いは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "VDSLは建物の共用部まで光ファイバーで、各戸への配線は電話線（メタル線）を使います。最大100Mbpsです。光配線は各戸まで光ファイバーが届くため最大1Gbpsです。",
          },
        },
        {
          "@type": "Question",
          name: "アパートで光回線は使えますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "アパートでも光回線は利用可能です。マンションタイプ（建物に設備あり）または戸建てタイプ（直接引き込み）のいずれかで契約できます。戸建てタイプの方が速度は速いですが、大家の許可が必要です。",
          },
        },
        {
          "@type": "Question",
          name: "マンションで速度が遅い場合の対処法は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "IPv6（IPoE）接続への切り替え、Wi-Fiルーターの買い替え、有線LAN接続の利用、個別に光回線を契約するなどの方法があります。まずはIPv6対応を確認してみてください。",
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

const connectionTypes = [
  { type: "光配線方式", speed: "最大1Gbps（実測300〜500Mbps）", wiring: "光ファイバー（各戸まで）", advantage: "速度が速い・安定・将来性あり", disadvantage: "設備がないマンションも多い" },
  { type: "VDSL方式", speed: "最大100Mbps（実測30〜80Mbps）", wiring: "電話線（メタル線）", advantage: "既存の電話線を利用可能・工事が簡単", disadvantage: "速度が遅い・距離で減衰・夜間に低下しやすい" },
  { type: "LAN配線方式", speed: "最大100Mbps〜1Gbps", wiring: "LANケーブル（各戸まで）", advantage: "ONUが不要・比較的安定", disadvantage: "対応物件が少ない・規格による速度差あり" },
];

const comparisonData = [
  { item: "月額料金", builtin: "無料（家賃に含む）", self: "3,773円〜4,400円程度" },
  { item: "通信速度", builtin: "遅いことが多い（10〜100Mbps）", self: "速い（200〜500Mbps）" },
  { item: "安定性", builtin: "ピーク時に低下しやすい", self: "安定している" },
  { item: "IPv6対応", builtin: "未対応の場合あり", self: "対応（要確認）" },
  { item: "セキュリティ", builtin: "共有のためリスクあり", self: "個別回線で安全" },
  { item: "工事", builtin: "不要", self: "必要な場合あり" },
  { item: "契約の手間", builtin: "なし", self: "あり" },
  { item: "引越し時", builtin: "手続き不要", self: "移転・解約が必要" },
  { item: "スマホセット割", builtin: "使えない", self: "対応光回線なら利用可能" },
  { item: "速度の改善", builtin: "自分では対応できない", self: "ルーター変更等で対応可能" },
];

const faqs = [
  {
    q: "マンション備え付きのインターネットは遅いですか？",
    a: "物件によります。全戸共有型（マンションの入口で1回線を全世帯で共有）の場合、夜間のピーク時に10〜30Mbps程度まで落ちることがあります。各戸に光回線が引かれている場合は100Mbps以上出ることもあります。入居前に可能であれば速度を確認しましょう。",
  },
  {
    q: "マンションで自分で光回線を契約できますか？",
    a: "多くのマンションでは可能ですが、管理組合やオーナーの許可が必要です。建物のMDF（主配線盤）に空きがあるか、外壁への穴あけが可能かなどの条件もあります。まずは管理会社に「個別に光回線を引けるか」確認しましょう。",
  },
  {
    q: "VDSLと光配線の違いは何ですか？",
    a: "VDSLは建物の共用部まで光ファイバーで各戸への配線は電話線を使います（最大100Mbps）。光配線は各戸まで光ファイバーが届きます（最大1Gbps）。確認方法は、壁のコンセント付近に「光コンセント」があれば光配線、電話線のモジュラージャックのみならVDSLです。",
  },
  {
    q: "アパートで光回線は使えますか？",
    a: "アパートでも光回線は利用可能です。建物に設備があればマンションタイプ（月額が安い）、なければ戸建てタイプ（直接引き込み）で契約できます。戸建てタイプは速度が速い反面、大家の許可と外壁への穴あけが必要になることがあります。",
  },
  {
    q: "マンションで速度が遅い場合の対処法は？",
    a: "まずIPv6（IPoE）接続に切り替え可能か確認してください。プロバイダの設定変更だけで改善する場合があります。Wi-Fiルーターを最新のWi-Fi 6対応モデルに買い替えるのも効果的です。それでも改善しない場合は、個別に光回線を契約することを検討しましょう。",
  },
  {
    q: "インターネット無料マンションのセキュリティは大丈夫ですか？",
    a: "共有回線の場合、同じネットワーク内の他の住人からアクセスされるリスクがあります。ルーターのファイアウォール機能を有効にする、VPNを利用する、個別に光回線を契約するなどの対策をおすすめします。特にリモートワークで機密情報を扱う方は注意が必要です。",
  },
  {
    q: "マンションで戸建てタイプの光回線を契約するメリットは？",
    a: "戸建てタイプは自分専用の回線になるため、他の住人の利用状況に影響されず安定した速度が出ます。月額は戸建て料金（4,818円〜5,720円）になりますが、速度重視の方や在宅ワークの方にはメリットが大きいです。ただし大家の許可と外壁工事が必要です。",
  },
];

const relatedPages = [
  { href: "/articles/no-construction/", label: "工事不要のWiFi比較" },
  { href: "/articles/living-alone/", label: "一人暮らしの光回線選び" },
  { href: "/articles/speed-comparison/", label: "光回線の速度比較" },
  { href: "/articles/ipv6-guide/", label: "IPv6/IPoEとは？" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function ApartmentWifiPage() {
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
              { label: "マンション・アパートのWiFiおすすめ" },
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
            マンション・アパートのWiFiおすすめ
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">備え付き回線vs自分で契約</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            マンションやアパートのWiFi環境は物件によって大きく異なります。備え付きの無料インターネットを使うか、自分で光回線を契約するか、最適な選択肢を見つけましょう。
          </p>
        </div>
      </section>

      {/* マンションの接続方式 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            マンションのインターネット接続方式
          </h2>
          <div className="space-y-4">
            {connectionTypes.map((item, i) => (
              <div key={i} className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
                <h3 className="text-lg font-bold text-[var(--color-primary)] mb-3">{item.type}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[var(--color-text-light)]">最大速度</p>
                    <p className="font-semibold text-[var(--color-text)]">{item.speed}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-light)]">配線</p>
                    <p className="font-semibold text-[var(--color-text)]">{item.wiring}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-light)]">メリット</p>
                    <p className="font-semibold text-[var(--color-primary)]">{item.advantage}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-light)]">デメリット</p>
                    <p className="font-semibold text-red-600">{item.disadvantage}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 備え付き vs 自分で契約 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            備え付き回線 vs 自分で契約の比較
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">比較項目</th>
                  <th className="px-3 py-3 text-center font-semibold">備え付き回線</th>
                  <th className="px-3 py-3 text-center font-semibold">自分で契約</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.item}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.builtin}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.self}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 判断フローチャート */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            あなたに最適なのはどっち？判断ガイド
          </h2>
          <div className="space-y-4">
            <div className="bg-[var(--color-primary-light)] rounded-lg border border-[var(--color-primary)]/20 p-6">
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-3">備え付き回線でOKな方</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                  Webブラウジング・SNS閲覧がメインの方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                  動画は標準画質で十分な方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                  短期間の入居予定の方（1年以内の引越し予定）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                  通信費をとにかく節約したい方
                </li>
              </ul>
            </div>
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
              <h3 className="text-base font-bold text-[#2563eb] mb-3">自分で光回線を契約すべき方</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text)]">
                <li className="flex items-start gap-2">
                  <span className="text-[#2563eb] font-bold mt-0.5 shrink-0">○</span>
                  リモートワーク・オンライン会議を頻繁にする方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2563eb] font-bold mt-0.5 shrink-0">○</span>
                  オンラインゲームをする方（低Ping値が必要）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2563eb] font-bold mt-0.5 shrink-0">○</span>
                  4K動画や大容量ファイルを扱う方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2563eb] font-bold mt-0.5 shrink-0">○</span>
                  備え付き回線の速度に不満がある方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2563eb] font-bold mt-0.5 shrink-0">○</span>
                  スマホのセット割を活用したい方
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* マンションにおすすめの光回線 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            マンション・アパートにおすすめの光回線
          </h2>
          <div className="space-y-4">
            {[
              { name: "GMOとくとくBB光", price: "マンション 3,773円", point: "月額最安クラス。セット割不要で誰にでもおすすめ。IPv6対応で速度も安定。", best: "コスト重視" },
              { name: "ドコモ光", price: "マンション 4,400円", point: "ドコモユーザーはセット割で家族全員最大1,100円/月割引。工事費完全無料。", best: "ドコモユーザー" },
              { name: "auひかり", price: "マンション 4,180円〜", point: "独自回線で速度が速い。au・UQモバイルのセット割対応。エリア限定。", best: "au/UQユーザー" },
              { name: "ソフトバンク光", price: "マンション 4,180円", point: "ソフトバンク・ワイモバイルのおうち割対応。IPv6高速ハイブリッド対応。", best: "SB/Y!ユーザー" },
              { name: "NURO光 for マンション", price: "2,090円〜2,750円", point: "マンション内に利用者がいれば最安。速度も最速クラス。対応物件限定。", best: "対応物件にお住まい" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-base font-bold text-[var(--color-text)]">{item.name}</h3>
                  <span className="text-xs text-white bg-[var(--color-primary)] px-2 py-1 rounded shrink-0 ml-2">{item.best}</span>
                </div>
                <p className="text-sm text-[var(--color-primary)] font-bold mb-2">{item.price}</p>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 速度改善のコツ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            マンションで速度が遅い場合の対処法
          </h2>
          <div className="space-y-4">
            {[
              { step: 1, title: "IPv6（IPoE）接続に切り替える", desc: "プロバイダがIPv6に対応していれば、設定変更だけで速度が改善する可能性があります。PPPoE接続は夜間に混雑しやすいため、IPoE接続への切り替えが最も効果的です。" },
              { step: 2, title: "Wi-Fiルーターを見直す", desc: "古いルーターを使っている場合、Wi-Fi 6（802.11ax）対応の最新モデルに買い替えることで大幅に改善します。デュアルバンド以上のモデルを選びましょう。" },
              { step: 3, title: "有線LAN接続を試す", desc: "Wi-Fiの電波干渉が原因の場合、有線LANケーブルで直接接続すると速度が安定します。特にリモートワークやオンラインゲームには有線がおすすめです。" },
              { step: 4, title: "DNSサーバーを変更する", desc: "Google Public DNS（8.8.8.8）やCloudflare DNS（1.1.1.1）に変更することで、Webサイトの表示が速くなる場合があります。" },
              { step: 5, title: "個別に光回線を契約する", desc: "上記の方法で改善しない場合、管理会社に許可を得て個別に光回線を契約することを検討しましょう。月額3,773円〜で高速な通信環境が手に入ります。" },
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
            マンション・アパートのWiFiよくある質問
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

      {/* 入居前にチェックすべきポイント */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            入居前にチェックすべきインターネット環境
          </h2>
          <div className="space-y-4">
            {[
              { title: "「インターネット完備」と「インターネット対応」の違い", desc: "「完備」は回線が引き込み済みですぐ使える状態、「対応」は建物まで設備はあるが個別契約が必要な状態です。「完備」でも速度が遅いケースがあるため注意が必要です。" },
              { title: "接続方式（光配線・VDSL・LAN）の確認", desc: "不動産会社や管理会社に「光配線方式ですか？VDSL方式ですか？」と確認しましょう。VDSL方式だと最大100Mbpsに制限されます。内見時に壁のコンセント付近を確認するのも有効です。" },
              { title: "個別の光回線導入が可能か確認", desc: "備え付けの速度に不満が出た場合に備え、個別に光回線を契約できるかも事前に確認しておくと安心です。管理組合の規約で禁止されているケースもあります。" },
              { title: "利用可能な光回線のエリア確認", desc: "引越し先でどの光回線が使えるか、各社のエリア検索ツールで事前に確認しましょう。特にNURO光やauひかりはエリア限定のため、使えない地域もあります。" },
              { title: "Wi-Fi環境の確認", desc: "備え付け回線にWi-Fi機能がない場合は自分でルーターを用意する必要があります。部屋の広さに合ったルーターを選びましょう。1LDK以下ならWi-Fi 6対応の標準モデルで十分です。" },
            ].map((item, i) => (
              <div key={i} className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4">
                <h3 className="font-bold text-sm text-[var(--color-text)] mb-1">{item.title}</h3>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wi-Fiルーターの選び方 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            マンション向けWi-Fiルーターの選び方
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">間取り</th>
                  <th className="px-3 py-3 text-center font-semibold">推奨スペック</th>
                  <th className="px-3 py-3 text-center font-semibold">価格帯</th>
                  <th className="px-3 py-3 text-center font-semibold">ポイント</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">1K〜1LDK</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">Wi-Fi 6・2ストリーム</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">5,000〜8,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">コンパクトモデルで十分</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">2LDK〜3LDK</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">Wi-Fi 6・4ストリーム</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">8,000〜15,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">外部アンテナ付きがおすすめ</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">4LDK以上</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">Wi-Fi 6E・メッシュ対応</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">15,000〜30,000円</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text)]">メッシュWi-Fiで全室カバー</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ プロバイダの無料レンタルルーターがIPv6対応であれば、まずはそちらを使ってみるのがおすすめです。
          </p>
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
            マンション対応の光回線をチェック
          </h2>
          <p className="text-sm text-emerald-100 mb-6">
            マンションタイプの月額料金・速度・キャッシュバックを一覧で比較できます。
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
