import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "IPv6/IPoEとは？光回線の速度が遅いときの対処法";
const pageDescription =
  "IPv6/IPoEの仕組みをわかりやすく解説。光回線の速度が遅い原因と対処法、IPv6対応の確認方法、主要プロバイダのIPv6対応状況、v6プラスとクロスパスの違いまで詳しく紹介します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/ipv6-guide/";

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
          name: "IPv6とIPv4の違いは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "IPv4は従来のインターネットプロトコルで、アドレス数に限りがあります。IPv6は次世代プロトコルで、ほぼ無限のアドレス数を持ち、IPoE接続が可能なため混雑を避けて高速通信ができます。",
          },
        },
        {
          "@type": "Question",
          name: "IPoEとPPPoEの違いは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PPPoEは網終端装置を経由するため夜間に混雑しやすいです。IPoEは網終端装置を経由せず直接接続するため、混雑の影響を受けにくく速度が安定します。IPoEを使うにはIPv6対応が必要です。",
          },
        },
        {
          "@type": "Question",
          name: "IPv6に対応しているか確認する方法は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "test-ipv6.com にアクセスすると、現在の接続がIPv6に対応しているか簡単に確認できます。またプロバイダのマイページでIPv6オプションの申し込み状況を確認することもできます。",
          },
        },
        {
          "@type": "Question",
          name: "v6プラスとクロスパスの違いは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "どちらもIPv6 IPoE + IPv4 over IPv6の技術ですが、提供事業者が異なります。v6プラスはJPNE社、クロスパスはアルテリア・ネットワークス社が提供。どちらも同様の高速化効果があります。",
          },
        },
        {
          "@type": "Question",
          name: "IPv6にすると速度はどれくらい改善しますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "夜間のPPPoE接続で10〜50Mbps程度だった速度が、IPv6 IPoE接続に切り替えることで100〜300Mbps以上に改善するケースが多いです。特に夜間の混雑時に大きな効果があります。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "お役立ちガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "IPv6/IPoEとは？" },
      ],
    },
  ],
};

const comparisonData = [
  { item: "プロトコル", pppoe: "IPv4（従来型）", ipoe: "IPv6（次世代型）" },
  { item: "接続方式", pppoe: "PPPoE（認証あり）", ipoe: "IPoE（認証なし）" },
  { item: "網終端装置", pppoe: "経由する（ボトルネック）", ipoe: "経由しない（直接接続）" },
  { item: "混雑の影響", pppoe: "受けやすい（特に夜間）", ipoe: "受けにくい" },
  { item: "実測速度（夜間）", pppoe: "10〜100Mbps", ipoe: "100〜400Mbps" },
  { item: "対応ルーター", pppoe: "ほぼすべて", ipoe: "IPv6対応ルーターが必要" },
];

const providerIpv6 = [
  { name: "GMOとくとくBB光", tech: "v6プラス", status: "標準対応（無料）", router: "無料レンタル" },
  { name: "ドコモ光（GMO）", tech: "v6プラス", status: "標準対応（無料）", router: "無料レンタル" },
  { name: "ソフトバンク光", tech: "IPv6高速ハイブリッド", status: "光BBユニットで対応", router: "レンタル必須（550円/月）" },
  { name: "ビッグローブ光", tech: "IPv6オプション", status: "申込で対応（無料）", router: "1年間無料レンタル" },
  { name: "So-net光プラス", tech: "v6プラス", status: "標準対応（無料）", router: "永年無料レンタル" },
  { name: "楽天ひかり", tech: "クロスパス", status: "標準対応（無料）", router: "自前で用意" },
  { name: "NURO光", tech: "独自方式", status: "標準対応", router: "ONU内蔵" },
  { name: "auひかり", tech: "独自方式", status: "標準対応", router: "ONU内蔵" },
];

const troubleshootingSteps = [
  { step: 1, title: "IPv6の対応状況を確認する", desc: "test-ipv6.com にアクセスして、現在IPv6で接続できているか確認します。「IPv6 アドレスが検出されました」と表示されればIPv6対応済みです。" },
  { step: 2, title: "プロバイダのIPv6オプションを有効にする", desc: "プロバイダのマイページでIPv6オプション（v6プラス等）が有効になっているか確認します。無効の場合は申し込みが必要です（多くのプロバイダで無料）。" },
  { step: 3, title: "IPv6対応ルーターを使用する", desc: "IPv6 IPoE接続にはIPv6対応のWi-Fiルーターが必要です。古いルーターではIPv6に非対応の場合があります。プロバイダからの無料レンタルか、市販のIPv6対応ルーターを購入しましょう。" },
  { step: 4, title: "ルーターの設定を確認する", desc: "ルーターの管理画面でIPv6パススルーやIPv6接続が有効になっているか確認します。自動設定の場合はルーターの再起動で反映されることもあります。" },
  { step: 5, title: "速度テストで効果を確認する", desc: "IPv6有効化後、fast.com やスピードテスト等で速度を測定します。特に夜間（20時〜23時）に測定して、改善効果を確認しましょう。" },
];

const faqs = [
  {
    q: "IPv6とIPv4の違いは何ですか？",
    a: "IPv4は1980年代から使われている従来のプロトコルで、約43億個のアドレスしかありません。IPv6は次世代プロトコルで、340澗（340兆の1兆倍の1兆倍）のアドレスを持ちます。光回線においてはIPv6対応によりIPoE接続が可能になり、混雑を避けて高速通信ができるのが最大のメリットです。",
  },
  {
    q: "IPoEとPPPoEの違いは何ですか？",
    a: "PPPoEは「Point-to-Point Protocol over Ethernet」の略で、プロバイダの認証サーバー（網終端装置）を経由してインターネットに接続します。利用者が増えると網終端装置がボトルネックになり、特に夜間に速度低下します。IPoEは「IP over Ethernet」の略で、網終端装置を経由せず直接接続するため混雑の影響を受けにくいです。",
  },
  {
    q: "IPv6に対応しているか確認する方法は？",
    a: "test-ipv6.com にアクセスすると、現在の接続がIPv6に対応しているか確認できます。スコアが10/10なら完全対応です。またプロバイダのマイページで「IPv6オプション」や「v6プラス」の申し込み状況を確認することもできます。",
  },
  {
    q: "v6プラスとクロスパスの違いは何ですか？",
    a: "どちらもIPv6 IPoE + IPv4 over IPv6の技術で、速度改善の効果は同等です。v6プラスはJPNE（日本ネットワークイネイブラー）社が提供し、GMOとくとくBBやSo-netなどが採用。クロスパスはアルテリア・ネットワークス社が提供し、楽天ひかりなどが採用しています。",
  },
  {
    q: "IPv6にすると速度はどれくらい改善しますか？",
    a: "環境によりますが、夜間のPPPoE接続で10〜50Mbps程度だった速度が、IPv6 IPoE接続で100〜300Mbps以上に改善するケースが多いです。昼間はPPPoEでも速度が出ている場合は改善幅が小さいこともあります。最も効果を感じやすいのは夜間の混雑時間帯（20時〜23時）です。",
  },
];

const relatedPages = [
  { href: "/articles/speed-comparison/", label: "光回線の速度比較" },
  { href: "/articles/apartment-wifi/", label: "マンションのWiFiおすすめ" },
  { href: "/reviews/gmo-hikari/", label: "GMOとくとくBB光の口コミ" },
  { href: "/articles/cost-saving/", label: "通信費節約の完全ガイド" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function Ipv6GuidePage() {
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
              { label: "IPv6/IPoEとは？" },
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
            IPv6/IPoEとは？
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">光回線の速度が遅いときの対処法</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            光回線なのに速度が遅い原因は「接続方式」にあるかもしれません。IPv6/IPoEの仕組みと、速度を改善する具体的な方法をわかりやすく解説します。
          </p>
        </div>
      </section>

      {/* なぜ光回線は遅くなるのか */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            なぜ光回線なのに速度が遅くなるのか？
          </h2>
          <div className="space-y-6">
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-3">原因：PPPoE接続の「網終端装置」がボトルネック</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
                従来のPPPoE接続では、すべてのインターネット通信がプロバイダの「網終端装置」を経由します。この装置の処理能力には限界があるため、夜間など利用者が集中する時間帯に速度が低下します。
              </p>
              <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                <p className="text-sm text-[var(--color-text)] font-mono">
                  PPPoE: あなたのPC → ルーター → ONU → <span className="text-red-500 font-bold">網終端装置（混雑）</span> → インターネット
                </p>
                <p className="text-sm text-[var(--color-primary)] font-mono mt-2">
                  IPoE: あなたのPC → ルーター → ONU → <span className="text-[var(--color-primary)] font-bold">直接接続（スムーズ）</span> → インターネット
                </p>
              </div>
            </div>
            <div className="bg-[var(--color-primary-light)] rounded-lg border border-[var(--color-primary)]/20 p-6">
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-3">解決策：IPv6 IPoE接続に切り替える</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed">
                IPv6 IPoE接続は網終端装置を経由しないため、混雑の影響を受けにくく、夜間でも安定した高速通信が可能です。多くのプロバイダでは無料でIPv6オプションを提供しています。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PPPoE vs IPoE比較 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            PPPoE接続 vs IPoE接続の比較
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">項目</th>
                  <th className="px-3 py-3 text-center font-semibold">PPPoE（従来型）</th>
                  <th className="px-3 py-3 text-center font-semibold">IPoE（IPv6）</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.item}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.pppoe}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.ipoe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* IPv4 over IPv6の仕組み */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            IPv4 over IPv6とは？（v6プラス等の仕組み）
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              インターネット上のWebサイトの多くはまだIPv4にしか対応していません。「IPv4 over IPv6」は、IPv4の通信をIPv6のトンネルの中に通す技術です。これにより、IPv4のサイトへのアクセスもIPv6 IPoE経由で高速に行えます。
            </p>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                <p className="text-sm font-bold text-[var(--color-text)] mb-1">v6プラス（JPNE社）</p>
                <p className="text-xs text-[var(--color-text-light)]">採用プロバイダ：GMOとくとくBB、So-net、@nifty など</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                <p className="text-sm font-bold text-[var(--color-text)] mb-1">クロスパス（アルテリア・ネットワークス社）</p>
                <p className="text-xs text-[var(--color-text-light)]">採用プロバイダ：楽天ひかり など</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                <p className="text-sm font-bold text-[var(--color-text)] mb-1">transix（インターネットマルチフィード社）</p>
                <p className="text-xs text-[var(--color-text-light)]">採用プロバイダ：IIJmioひかり など</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[var(--color-border)]">
                <p className="text-sm font-bold text-[var(--color-text)] mb-1">IPv6高速ハイブリッド（ソフトバンク独自）</p>
                <p className="text-xs text-[var(--color-text-light)]">採用プロバイダ：ソフトバンク光（光BBユニット必須）</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-[var(--color-text-light)]">
              ※ どの技術も「IPv6 IPoE + IPv4 over IPv6」の仕組みは同じで、速度改善の効果に大きな差はありません。
            </p>
          </div>
        </div>
      </section>

      {/* プロバイダ別IPv6対応状況 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            主要プロバイダのIPv6対応状況
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">プロバイダ</th>
                  <th className="px-3 py-3 text-center font-semibold">IPv6技術</th>
                  <th className="px-3 py-3 text-center font-semibold">対応状況</th>
                  <th className="px-3 py-3 text-center font-semibold">Wi-Fiルーター</th>
                </tr>
              </thead>
              <tbody>
                {providerIpv6.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.name}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.tech}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.status}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.router}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ NURO光とauひかりは独自回線のため光コラボとは方式が異なります。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* 速度改善の手順 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            IPv6を有効にして速度を改善する手順
          </h2>
          <div className="space-y-4">
            {troubleshootingSteps.map((item) => (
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

      {/* IPv6でも速度が出ない場合 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            IPv6にしても速度が出ない場合の対処法
          </h2>
          <div className="space-y-4">
            {[
              { title: "Wi-Fiルーターの性能を確認", desc: "古いルーターやスペックの低いルーターではIPv6の恩恵を十分に受けられません。Wi-Fi 6（802.11ax）対応のルーターへの買い替えを検討しましょう。" },
              { title: "有線LAN接続を試す", desc: "Wi-Fiの電波干渉が原因の可能性があります。LANケーブル（CAT6以上推奨）で直接接続して速度を測定してみましょう。有線で速度が出ればWi-Fi環境の改善が必要です。" },
              { title: "LANケーブルの規格を確認", desc: "古いLANケーブル（CAT5以下）は100Mbpsまでしか対応していません。CAT5e以上（できればCAT6）のケーブルに交換しましょう。" },
              { title: "ONUの再起動", desc: "ONU（光回線終端装置）を再起動することで速度が改善する場合があります。電源を抜いて30秒待ってから再度入れてください。" },
              { title: "プロバイダの乗り換え", desc: "プロバイダ自体の回線品質が低い場合は、GMOとくとくBB光やSo-net光など速度に定評のあるプロバイダへの乗り換えを検討しましょう。" },
              { title: "独自回線への乗り換え", desc: "フレッツ光回線（光コラボ）の混雑が根本原因の場合、NURO光やauひかりなどの独自回線に乗り換えることで大幅に改善する可能性があります。" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] p-4">
                <h3 className="font-bold text-sm text-[var(--color-text)] mb-1">{item.title}</h3>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IPv6対応ルーターの選び方 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            IPv6対応Wi-Fiルーターの選び方
          </h2>
          <div className="space-y-4">
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-3">IPv6対応ルーターを選ぶポイント</h3>
              <ul className="space-y-3 text-sm text-[var(--color-text)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">1</span>
                  <span><strong>対応するIPv6技術の確認：</strong>v6プラス、クロスパス、transixなど、契約プロバイダの技術に対応しているか確認。対応技術が記載されていないルーターでは使えません。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">2</span>
                  <span><strong>Wi-Fi規格：</strong>Wi-Fi 6（802.11ax）以上がおすすめ。Wi-Fi 5以前のルーターではIPv6の速度メリットを十分に活かせないことがあります。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">3</span>
                  <span><strong>ストリーム数：</strong>同時に多くのデバイスを接続する場合は4ストリーム以上がおすすめ。1〜2人なら2ストリームで十分です。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">4</span>
                  <span><strong>プロバイダ無料レンタルの検討：</strong>GMOとくとくBBやSo-netなど、IPv6対応ルーターを無料レンタルしているプロバイダも多いです。まずは無料レンタルを試してみましょう。</span>
                </li>
              </ul>
            </div>
            <div className="bg-amber-50 rounded-lg border border-amber-200 p-4">
              <p className="text-sm text-[var(--color-text)] leading-relaxed">
                <strong>注意：</strong>市販ルーターを購入する場合、IPv6 IPoEに「対応」と記載されていても、特定のプロバイダのIPv4 over IPv6技術に対応していない場合があります。購入前にプロバイダのサポートページで推奨ルーターを確認してください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 速度テストの方法 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            正確な速度テストの方法
          </h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              {[
                { title: "有線LAN接続で測定する", desc: "Wi-Fiの影響を排除するため、LANケーブルで直接接続して測定するのが最も正確です。Wi-Fiで測定すると、回線速度ではなくWi-Fi環境のボトルネックを測定してしまう可能性があります。" },
                { title: "複数の速度テストサイトで測定する", desc: "fast.com（Netflix提供）、speedtest.net、みんなのネット回線速度など、複数のサイトで測定して平均値を参考にしましょう。サイトによって測定結果に差が出ることがあります。" },
                { title: "時間帯を変えて複数回測定する", desc: "朝・昼・夜（20時〜23時）の3回以上測定しましょう。夜間に速度が大幅に落ちる場合はPPPoE接続の混雑が原因の可能性が高いです。" },
                { title: "他のアプリを終了してから測定する", desc: "動画のストリーミングやファイルのダウンロード中は正確な測定ができません。すべてのアプリを閉じてから測定してください。" },
              ].map((item, i) => (
                <div key={i} className="border-b border-[var(--color-border)] last:border-b-0 pb-4 last:pb-0">
                  <h3 className="font-bold text-sm text-[var(--color-text)] mb-1">{item.title}</h3>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            IPv6/IPoEのよくある質問
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] overflow-hidden group"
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

      {/* まとめ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            IPv6/IPoEのまとめ
          </h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-3 text-sm text-[var(--color-text)]">
              <p>
                <strong className="text-[var(--color-primary)]">光回線が遅い最大の原因は接続方式。</strong>
                PPPoE（IPv4）からIPoE（IPv6）に切り替えるだけで、夜間の速度が劇的に改善するケースが多いです。
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">ほとんどのプロバイダでIPv6は無料。</strong>
                GMOとくとくBB光やSo-net光は標準対応、ビッグローブ光は無料オプションです。費用をかけずに速度改善できます。
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">IPv6対応ルーターが必要。</strong>
                プロバイダの無料レンタルルーターが使えればベスト。市販品を購入する場合はプロバイダの推奨機種を確認しましょう。
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">それでも遅い場合は回線自体の乗り換えを検討。</strong>
                NURO光やauひかりなど独自回線への乗り換えが最終手段です。
              </p>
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
                className="block bg-white rounded-lg border border-[var(--color-border)] p-4 hover:bg-[#f8fafb] transition-colors"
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
            IPv6対応の高速光回線をチェック
          </h2>
          <p className="text-sm text-emerald-100 mb-6">
            IPv6標準対応の光回線を比較して、速度と料金のバランスが良い一社を見つけましょう。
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
