import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "家族向け光回線×スマホのセット割最適化｜人数別シミュレーション";
const pageDescription =
  "家族の人数別に光回線×スマホのセット割を最適化する方法を解説。2人・3人・4人家族それぞれのベストな組み合わせをシミュレーション付きで紹介。ドコモ・au・ソフトバンクの比較も。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/family-plan/";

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
          name: "家族でスマホのセット割を使うにはどうすればいいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "まず家族全員のスマホキャリアを統一し、そのキャリアに対応した光回線を契約します。ドコモならドコモ光、auならauひかり、ソフトバンクならソフトバンク光がおすすめです。光電話オプションへの加入が条件の場合もあります。",
          },
        },
        {
          "@type": "Question",
          name: "家族4人の場合、セット割で毎月いくら安くなりますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "キャリアと契約プランによりますが、ドコモ光セット割なら最大4,400円/月（1,100円×4回線）、auスマートバリューも最大4,400円/月、おうち割光セットも最大4,400円/月の割引になります。年間で最大52,800円の節約です。",
          },
        },
        {
          "@type": "Question",
          name: "家族のキャリアがバラバラの場合はどうすればいいですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "セット割が使えないため、光回線の月額料金そのものが安い回線を選ぶのがベスト。GMOとくとくBB光（マンション3,773円）やenひかり（マンション3,520円）がおすすめです。",
          },
        },
        {
          "@type": "Question",
          name: "格安SIM家族にもお得な光回線はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "UQモバイルならauひかりやビッグローブ光の自宅セット割で毎月1,100円/回線の割引。ワイモバイルならソフトバンク光のおうち割光セットで毎月最大1,650円/回線の割引が受けられます。",
          },
        },
        {
          "@type": "Question",
          name: "離れて住む家族もセット割の対象になりますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ドコモは「ファミリー割引」に登録すれば離れて住む家族もセット割対象。auは50歳以上の家族なら別住所でも対象。ソフトバンクは同居家族のみが基本ですが、同居の確認書類があれば可能です。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "お役立ちガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "家族向けセット割最適化" },
      ],
    },
  ],
};

const carrierSets = [
  {
    carrier: "ドコモ",
    hikari: "ドコモ光",
    discount: "最大1,100円/回線",
    maxLines: "20回線",
    condition: "eximoプラン・irumo（0.5GB除く）が対象",
    hikariCost: "戸建て5,720円 / マンション4,400円",
    separate: "ファミリー割引で離れた家族もOK",
  },
  {
    carrier: "au",
    hikari: "auひかり",
    discount: "最大1,100円/回線",
    maxLines: "10回線",
    condition: "使い放題MAX等が対象。光電話（550円/月）加入必須",
    hikariCost: "戸建て5,610円 / マンション4,180円",
    separate: "50歳以上なら別住所でもOK",
  },
  {
    carrier: "ソフトバンク",
    hikari: "ソフトバンク光",
    discount: "最大1,100円/回線",
    maxLines: "10回線",
    condition: "メリハリ無制限+等が対象。光BBユニット等（550円/月）必須",
    hikariCost: "戸建て5,720円 / マンション4,180円",
    separate: "同居家族が基本",
  },
];

const familySim2 = [
  { combo: "ドコモ(eximo)×2 + ドコモ光", mobile: "14,740円", hikari: "4,400円", discount: "-2,200円", total: "16,940円" },
  { combo: "au(使い放題MAX)×2 + auひかり", mobile: "15,400円", hikari: "4,180円", discount: "-2,200円", total: "17,380円" },
  { combo: "UQモバイル(トクトク)×2 + auひかり", mobile: "6,930円", hikari: "4,180円", discount: "-2,200円", total: "8,910円" },
  { combo: "ワイモバイル(S)×2 + ソフトバンク光", mobile: "4,730円", hikari: "4,180円", discount: "-2,200円", total: "6,710円" },
];

const familySim4 = [
  { combo: "ドコモ(eximo)×4 + ドコモ光", mobile: "29,480円", hikari: "4,400円", discount: "-4,400円", total: "29,480円" },
  { combo: "au(使い放題MAX)×4 + auひかり", mobile: "30,800円", hikari: "4,180円", discount: "-4,400円", total: "30,580円" },
  { combo: "UQモバイル(トクトク)×4 + auひかり", mobile: "13,860円", hikari: "4,180円", discount: "-4,400円", total: "13,640円" },
  { combo: "ワイモバイル(S)×4 + ソフトバンク光", mobile: "9,460円", hikari: "4,180円", discount: "-4,400円", total: "9,240円" },
];

const faqs = [
  {
    q: "家族でスマホのセット割を使うにはどうすればいいですか？",
    a: "ステップは3つ。(1)家族のスマホキャリアを統一する、(2)対応する光回線を契約する、(3)各キャリアのマイページまたは店舗でセット割を申し込む。光電話オプション（月額550円程度）が条件の場合もありますが、割引額の方が大きいので実質お得です。",
  },
  {
    q: "家族4人の場合、セット割で毎月いくら安くなりますか？",
    a: "大手3キャリアなら最大4,400円/月（1,100円×4回線）の割引。年間52,800円の節約です。UQモバイル×auひかりでも同額の4,400円/月。ワイモバイル×ソフトバンク光なら最大6,600円/月（1,650円×4回線）で、年間79,200円もの節約になります。",
  },
  {
    q: "家族のキャリアがバラバラの場合はどうすればいいですか？",
    a: "セット割のメリットを活かすには家族でキャリアを揃えるのが理想ですが、揃えない場合はGMOとくとくBB光（マンション3,773円）など月額が安い光回線を選びましょう。セット割なしでも光回線単体の安さでトータルコストを抑えられます。",
  },
  {
    q: "格安SIM家族にもお得な光回線はありますか？",
    a: "セット割がある格安SIMは主に2つ。UQモバイル（auひかり等で自宅セット割1,100円/回線）とワイモバイル（ソフトバンク光でおうち割光セット最大1,650円/回線）。家族4人ならワイモバイル×ソフトバンク光が最もコスパが良いです。",
  },
  {
    q: "離れて住む家族もセット割の対象になりますか？",
    a: "ドコモは「ファミリー割引」に登録すれば離れた家族も対象（三親等以内）。auは50歳以上なら別住所でもauスマートバリュー対象。ソフトバンクは基本同居ですが、戸籍謄本等で家族関係を証明すれば別住所でも可能です。",
  },
];

const relatedPages = [
  { href: "/articles/smartphone-set/", label: "光回線×スマホセット割完全ガイド" },
  { href: "/articles/docomo-set/", label: "ドコモ×光回線セット割ガイド" },
  { href: "/articles/au-set/", label: "au×光回線セット割ガイド" },
  { href: "/articles/softbank-set/", label: "ソフトバンク×光回線セット割ガイド" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function FamilyPlanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "お役立ちガイド", href: "/articles/" }, { label: "家族向けセット割最適化" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            家族向け光回線×スマホのセット割最適化
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">人数別シミュレーション</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            家族の人数とキャリアに応じた最適な光回線×スマホの組み合わせを、具体的な月額シミュレーション付きで解説します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">キャリア別：セット割対応の光回線一覧</h2>
          <div className="space-y-6">
            {carrierSets.map((cs, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="bg-[var(--color-primary)] px-6 py-3">
                  <h3 className="text-lg font-bold text-white">{cs.carrier}スマホ × {cs.hikari}</h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">セット割引額</p>
                      <p className="text-lg font-bold text-[var(--color-primary)]">{cs.discount}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">最大適用回線数</p>
                      <p className="text-lg font-bold text-[var(--color-text)]">{cs.maxLines}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">光回線月額</p>
                      <p className="text-sm text-[var(--color-text)]">{cs.hikariCost}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-text-light)]">別居家族の対応</p>
                      <p className="text-sm text-[var(--color-text)]">{cs.separate}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-[var(--color-text-light)]">条件：{cs.condition}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">2人家族の月額シミュレーション（マンション）</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">組み合わせ</th>
                  <th className="px-3 py-3 text-center font-semibold">スマホ計</th>
                  <th className="px-3 py-3 text-center font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">セット割</th>
                  <th className="px-3 py-3 text-center font-semibold">合計</th>
                </tr>
              </thead>
              <tbody>
                {familySim2.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 text-[var(--color-text)] text-xs">{row.combo}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.mobile}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.hikari}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{row.discount}</td>
                    <td className="px-3 py-3 text-center font-bold text-[var(--color-text)]">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ 税込表示。スマホ料金は基本料金でオプション等は含みません。</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">4人家族の月額シミュレーション（マンション）</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">組み合わせ</th>
                  <th className="px-3 py-3 text-center font-semibold">スマホ計</th>
                  <th className="px-3 py-3 text-center font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">セット割</th>
                  <th className="px-3 py-3 text-center font-semibold">合計</th>
                </tr>
              </thead>
              <tbody>
                {familySim4.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 text-[var(--color-text)] text-xs">{row.combo}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.mobile}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{row.hikari}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{row.discount}</td>
                    <td className="px-3 py-3 text-center font-bold text-[var(--color-text)]">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>最安の組み合わせ：</strong>ワイモバイル（シンプル2 S）×4人＋ソフトバンク光が月額9,240円で最安。大手キャリアの半額以下で家族4人のスマホ＋光回線が揃います。データ容量が足りない方はUQモバイル×auひかり（月額13,640円）がバランス良好。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">家族向け光回線のよくある質問</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：家族の通信費最適化の結論</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              家族の通信費を最適化する鍵は「スマホのキャリアを揃えてセット割を活用する」ことです。家族4人なら年間52,800円以上の節約が可能。大手キャリアから格安SIMへの乗り換えも含めると、年間20万円以上の節約になるケースも。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              最もコスパが良い組み合わせは「ワイモバイル×ソフトバンク光」。家族4人でスマホ＋光回線が月額9,240円。データ容量が必要なら「UQモバイル×auひかり」で月額13,640円がバランス◎です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              大手キャリアの大容量プランが必要な方は、ドコモ光・auひかり・ソフトバンク光のセット割でスマホ代を節約しましょう。家族が多いほどセット割の効果は大きくなります。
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
          <p className="text-sm text-emerald-100 mb-6">家族向け光回線の月額料金・速度・セット割を一覧比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
