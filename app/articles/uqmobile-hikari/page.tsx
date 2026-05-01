import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "UQモバイル×光回線のおすすめ｜自宅セット割で安くする";
const pageDescription =
  "UQモバイルユーザーにおすすめの光回線を徹底比較。自宅セット割が使えるauひかり・ビッグローブ光・So-net光などを比較し、トータルコストを最小限にする最適な組み合わせを紹介します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/uqmobile-hikari/";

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
          name: "UQモバイルの自宅セット割とは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "UQモバイルの月額料金が毎月最大1,100円割引される制度です。対象の光回線（auひかり、ビッグローブ光、So-net光など）と光電話への加入が条件です。家族のUQモバイルも最大10回線まで割引対象になります。",
          },
        },
        {
          "@type": "Question",
          name: "UQモバイルの自宅セット割が使える光回線は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "auひかり、ビッグローブ光、So-net光プラス、@nifty光、eo光（関西）、コミュファ光（東海）などが対応しています。いずれも光電話オプション（月額550円程度）への加入が条件です。",
          },
        },
        {
          "@type": "Question",
          name: "UQモバイルのトクトクプランでセット割を適用するといくらになりますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "トクトクプラン（15GB）は通常月額3,465円。自宅セット割で1,100円引きの月額2,365円になります。1GB以下の月はさらに安い月額990円です。",
          },
        },
        {
          "@type": "Question",
          name: "UQモバイルとauひかりの組み合わせはお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "非常にお得です。UQモバイル（トクトクプラン・セット割後2,365円）+auひかりマンション（4,180円）で合計6,545円。高速回線と格安スマホ料金の両方が手に入ります。",
          },
        },
        {
          "@type": "Question",
          name: "家族でUQモバイルを使っている場合、自宅セット割は何人まで適用できますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "家族最大10回線まで適用可能です。例えば家族4人でUQモバイルを使っている場合、毎月4,400円（1,100円×4回線）の割引になります。離れて住む家族も対象です。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "セット割ガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "UQモバイル×光回線のおすすめ" },
      ],
    },
  ],
};

const hikariComparison = [
  {
    rank: 1,
    name: "auひかり",
    mansion: "4,180円",
    house: "5,610円",
    speed: "520Mbps",
    discount: "1,100円/回線",
    feature: "独自回線で高速・CB最大72,000円",
    recommended: true,
  },
  {
    rank: 2,
    name: "ビッグローブ光",
    mansion: "4,378円",
    house: "5,478円",
    speed: "250Mbps",
    discount: "1,100円/回線",
    feature: "全国対応・CB最大40,000円",
    recommended: true,
  },
  {
    rank: 3,
    name: "So-net光プラス",
    mansion: "4,928円",
    house: "6,138円",
    speed: "240Mbps",
    discount: "1,100円/回線",
    feature: "セキュリティ無料・ルーター無料",
    recommended: false,
  },
  {
    rank: 4,
    name: "eo光（関西）",
    mansion: "3,876円",
    house: "5,448円",
    speed: "480Mbps",
    discount: "1,100円/回線",
    feature: "関西エリア限定・高速・安い",
    recommended: false,
  },
];

const discountTable = [
  { plan: "トクトクプラン（15GB）", normal: "3,465円", discount: "2,365円", save: "1,100円" },
  { plan: "ミニミニプラン（4GB）", normal: "2,365円", discount: "1,265円", save: "1,100円" },
  { plan: "コミコミプラン（20GB）", normal: "3,278円", discount: "対象外", save: "-" },
];

const familySimulation = [
  { members: 1, uqCost: "2,365円", hikariCost: "4,180円", total: "6,545円", savings: "1,100円/月" },
  { members: 2, uqCost: "4,730円", hikariCost: "4,180円", total: "8,910円", savings: "2,200円/月" },
  { members: 3, uqCost: "7,095円", hikariCost: "4,180円", total: "11,275円", savings: "3,300円/月" },
  { members: 4, uqCost: "9,460円", hikariCost: "4,180円", total: "13,640円", savings: "4,400円/月" },
];

const faqs = [
  {
    q: "UQモバイルの自宅セット割とは何ですか？",
    a: "対象の光回線（auひかり、ビッグローブ光、So-net光など）とセットでUQモバイルの月額が毎月最大1,100円割引される制度です。対象プランはトクトクプランとミニミニプラン。コミコミプランは対象外です。光電話（月額550円程度）への加入が条件ですが、割引額の方が大きいので実質お得です。",
  },
  {
    q: "UQモバイルの自宅セット割が使える光回線は？",
    a: "主な対応回線は、auひかり、ビッグローブ光、So-net光プラス、@nifty光、eo光（関西）、コミュファ光（東海）、ピカラ光（四国）、MEGA EGG（中国）、BBIQ（九州）です。いずれも光電話オプションへの加入が必要です。",
  },
  {
    q: "UQモバイルのトクトクプランでセット割を適用するといくらになりますか？",
    a: "トクトクプラン（15GB）は通常月額3,465円。自宅セット割で1,100円引きの月額2,365円になります。さらに1GB以下の月は自動的に1,188円引きが追加され、月額990円まで下がります。15GBの格安SIMとしてはトップクラスの安さです。",
  },
  {
    q: "UQモバイルとauひかりの組み合わせはお得ですか？",
    a: "非常にお得です。auひかりマンション（4,180円）+UQモバイルトクトクプラン（セット割後2,365円）で合計6,545円。auひかりは実測520Mbpsと高速なので、速度と価格のバランスが最高レベルです。auひかりエリア外ならビッグローブ光（マンション4,378円）が代替になります。",
  },
  {
    q: "家族でUQモバイルを使っている場合、自宅セット割は何人まで適用できますか？",
    a: "家族最大10回線まで適用可能です。同居の家族だけでなく、離れて住む家族（50歳以上）も対象になります。家族4人でUQモバイルなら毎月4,400円の割引。年間で52,800円もの節約になります。",
  },
];

const relatedPages = [
  { href: "/articles/au-set/", label: "au×光回線セット割完全ガイド" },
  { href: "/reviews/au-hikari/", label: "auひかりの口コミ・評判" },
  { href: "/reviews/biglobe-hikari/", label: "ビッグローブ光の口コミ・評判" },
  { href: "/articles/povo-hikari/", label: "povo×光回線のおすすめ組み合わせ" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function UqmobileHikariPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "セット割ガイド", href: "/articles/" }, { label: "UQモバイル×光回線のおすすめ" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            UQモバイル×光回線のおすすめ
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">自宅セット割で安くする</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            UQモバイルの自宅セット割に対応した光回線を比較。毎月最大1,100円割引で、格安SIM＋光回線のトータルコストを最小限に抑える方法を解説します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">UQモバイル自宅セット割の割引額</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">プラン</th>
                  <th className="px-4 py-3 text-center font-semibold">通常月額</th>
                  <th className="px-4 py-3 text-center font-semibold">セット割後</th>
                  <th className="px-4 py-3 text-center font-semibold">割引額</th>
                </tr>
              </thead>
              <tbody>
                {discountTable.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 font-semibold text-[var(--color-text)]">{row.plan}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.normal}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">{row.discount}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.save}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ コミコミプラン（20GB・月額3,278円）は自宅セット割の対象外です。au PAYカードお支払い割（月額187円引き）は併用可能。</p>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">UQモバイルユーザーにおすすめの光回線</h2>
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
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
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
                      <p className="text-xs text-[var(--color-text-light)]">セット割</p>
                      <p className="text-lg font-bold text-[var(--color-primary)]">{item.discount}</p>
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

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">家族人数別：自宅セット割のシミュレーション</h2>
          <p className="text-sm text-[var(--color-text-light)] mb-4">※ UQモバイル トクトクプラン（セット割後2,365円/人）+ auひかり マンション（4,180円）の場合</p>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-center font-semibold">家族人数</th>
                  <th className="px-4 py-3 text-center font-semibold">UQモバイル計</th>
                  <th className="px-4 py-3 text-center font-semibold">auひかり</th>
                  <th className="px-4 py-3 text-center font-semibold">合計月額</th>
                  <th className="px-4 py-3 text-center font-semibold">セット割合計</th>
                </tr>
              </thead>
              <tbody>
                {familySimulation.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 text-center font-bold text-[var(--color-text)]">{row.members}人</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.uqCost}</td>
                    <td className="px-4 py-3 text-center text-[var(--color-text)]">{row.hikariCost}</td>
                    <td className="px-4 py-3 text-center font-bold text-[var(--color-text)]">{row.total}</td>
                    <td className="px-4 py-3 text-center font-bold text-[var(--color-primary)]">{row.savings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>家族4人なら年間52,800円の節約！</strong>自宅セット割は家族10回線まで適用できるため、家族が多いほど恩恵が大きくなります。光電話オプション（月額550円）を差し引いても十分にお得です。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">auひかりエリア外の場合のおすすめ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              auひかりは提供エリアが限定的で、特にマンションでは使えないケースも多いです。エリア外の場合、以下の光回線が代替としておすすめです。
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]"><strong>ビッグローブ光：</strong>全国対応の光コラボ。自宅セット割対応で、キャッシュバック最大40,000円。auひかりエリア外の第一候補。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]"><strong>So-net光プラス：</strong>全国対応でセキュリティソフト・ルーター無料。月額はやや高めだが付帯サービスが充実。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]"><strong>地域電力系光回線：</strong>関西のeo光、東海のコミュファ光など。地域限定だが速度が速く月額も安い。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">UQモバイル×光回線のよくある質問</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：UQモバイルユーザーの光回線選びの結論</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              UQモバイルユーザーは自宅セット割を活用すべきです。対応光回線の中でもauひかり（実測520Mbps・マンション4,180円）が速度・コスパともにベスト。エリア外の方はビッグローブ光（全国対応・マンション4,378円）が有力な代替です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              トクトクプランなら自宅セット割で月額2,365円まで下がり、光回線と合わせてもマンションで月額6,545円。家族で使えば年間52,800円以上の節約が可能です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              コミコミプラン（20GB・3,278円）は自宅セット割の対象外ですが、au PAYカードお支払い割は使えます。データ使用量と割引額のバランスを見て最適なプランを選びましょう。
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
          <p className="text-sm text-emerald-100 mb-6">主要光回線の月額料金・速度・キャッシュバックを一覧比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
