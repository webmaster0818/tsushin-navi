import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "ahamo×光回線のおすすめ組み合わせ｜セット割なしでも安い選択肢";
const pageDescription =
  "ahamoユーザーにおすすめの光回線を徹底比較。セット割がないahamoでも、月額料金の安い光回線を選べばトータルコストを最小限に。GMOとくとくBB光やドコモ光など最適な組み合わせを解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/ahamo-hikari/";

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
          name: "ahamoにセット割はありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "いいえ、ahamoにはドコモ光セット割を含め、光回線とのセット割はありません。ドコモのオンライン専用プランのため、セット割の対象外となっています。",
          },
        },
        {
          "@type": "Question",
          name: "ahamoユーザーにおすすめの光回線は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GMOとくとくBB光が最もおすすめです。マンション月額3,773円と業界最安クラスで、ahamo（月額2,970円）と合わせて月額6,743円に抑えられます。",
          },
        },
        {
          "@type": "Question",
          name: "ahamoとドコモ光の組み合わせはお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "セット割がないためドコモ光の月額料金がそのままかかります。ただしdカードGOLDの10%ポイント還元やドコモ経済圏のメリットがある方には選択肢になります。",
          },
        },
        {
          "@type": "Question",
          name: "ahamo大盛りと光回線は両方必要ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ahamo大盛り（100GB・月額4,950円）はテザリングで自宅のネット代わりにもなりますが、光回線の方が速度・安定性に優れます。自宅でのデータ利用が多い方は光回線の併用がおすすめです。",
          },
        },
        {
          "@type": "Question",
          name: "ahamoから乗り換えた方がお得になるケースはありますか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "家族でドコモを使っている場合、eximo + ドコモ光セット割の方がお得になることがあります。特に家族4人以上の場合、セット割の合計金額がahamoの安さを上回るケースがあります。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "セット割ガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "ahamo×光回線のおすすめ組み合わせ" },
      ],
    },
  ],
};

const hikariComparison = [
  {
    rank: 1,
    name: "GMOとくとくBB光",
    mansionFee: "3,773円",
    houseFee: "4,818円",
    totalMansion: "6,743円",
    totalHouse: "7,788円",
    features: "業界最安・縛りなし・v6プラス対応",
    recommendation: "迷ったらコレ。セット割なしでもトータル最安。",
  },
  {
    rank: 2,
    name: "ドコモ光",
    mansionFee: "4,400円",
    houseFee: "5,720円",
    totalMansion: "7,370円",
    totalHouse: "8,690円",
    features: "工事費完全無料・dカードGOLD 10%還元",
    recommendation: "ドコモ経済圏を活用する方・dカードGOLD保有者に。",
  },
  {
    rank: 3,
    name: "auひかり",
    mansionFee: "4,180円〜",
    houseFee: "5,610円",
    totalMansion: "7,150円〜",
    totalHouse: "8,580円",
    features: "独自回線で高速・キャッシュバック大",
    recommendation: "速度を最重視する方に。キャッシュバックで実質月額が下がる。",
  },
  {
    rank: 4,
    name: "NURO光",
    mansionFee: "2,090円〜",
    houseFee: "5,200円",
    totalMansion: "5,060円〜",
    totalHouse: "8,170円",
    features: "最大2Gbps・Wi-Fiルーター内蔵",
    recommendation: "エリア内ならマンションが最安。速度も最速クラス。",
  },
];

const faqs = [
  {
    q: "ahamoにセット割はありますか？",
    a: "いいえ、ahamoにはドコモ光セット割を含め、光回線とのセット割はありません。ahamoはドコモのオンライン専用プランで、月額2,970円（20GB）と元々安いため、セット割なしでも十分お得な料金設計です。光回線は月額料金の安さで選ぶのがベストです。",
  },
  {
    q: "ahamoユーザーにおすすめの光回線は？",
    a: "最もおすすめはGMOとくとくBB光です。マンション月額3,773円と業界最安クラスで、ahamo（月額2,970円）と合わせて月額6,743円に抑えられます。縛りなし・違約金0円なので引越しの際も安心です。v6プラス対応で速度も安定しています。",
  },
  {
    q: "ahamoとドコモ光の組み合わせはお得ですか？",
    a: "セット割が適用されないため、ドコモ光の月額料金（マンション4,400円）がそのままかかります。GMOとくとくBB光（3,773円）と比較すると月627円高くなります。ただし、dカードGOLDを持っている方はドコモ光の利用料金の10%がdポイントで還元されるため、実質的な差は縮まります。",
  },
  {
    q: "ahamo大盛りと光回線は両方必要ですか？",
    a: "ahamo大盛り（100GB・月額4,950円）はテザリングで自宅のネット代わりにもなりますが、光回線と比較すると速度・安定性で劣ります。光回線の実測値は200〜500Mbps、ahamoのテザリングは20〜50Mbps程度です。自宅での動画視聴やテレワークが多い方は光回線の併用をおすすめします。",
  },
  {
    q: "ahamoから乗り換えた方がお得になるケースはありますか？",
    a: "家族でドコモを使っている場合、irumoやeximoに乗り換えてドコモ光セット割を適用した方がお得になるケースがあります。例えば、家族4人全員eximoなら毎月4,400円の割引。ただし1人暮らしならahamoの方が安いため、家族構成に応じて判断しましょう。",
  },
];

const relatedPages = [
  { href: "/reviews/gmo-hikari/", label: "GMOとくとくBB光の口コミ・評判" },
  { href: "/reviews/docomo-hikari/", label: "ドコモ光の口コミ・評判" },
  { href: "/articles/docomo-set/", label: "ドコモ光セット割完全ガイド" },
  { href: "/articles/cheap-sim-hikari/", label: "格安SIM×光回線の最安組み合わせ" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function AhamoHikariPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "セット割ガイド", href: "/articles/" }, { label: "ahamo×光回線のおすすめ組み合わせ" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年4月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            ahamo×光回線のおすすめ組み合わせ
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">セット割なしでも安い選択肢</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            ahamoにはセット割がありませんが、月額料金の安い光回線を選べばトータルコストを最小限に抑えられます。最適な組み合わせを詳しく解説します。
          </p>
        </div>
      </section>

      {/* ahamoとセット割の関係 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ahamoにセット割がない理由</h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-6 mb-6">
            <p className="text-[var(--color-text)] leading-relaxed">
              ahamoはドコモのオンライン専用プランで、月額2,970円（20GB）という<strong>最初から安い料金設計</strong>になっています。
              その代わり、ドコモ光セット割やファミリー割引の割引対象外です。
              しかし、ahamoの安さ + 月額料金の安い光回線を選ぶことで、<strong>大手キャリア+セット割よりもトータルで安くなる</strong>ケースがほとんどです。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <h3 className="font-bold text-[var(--color-text)] mb-2">ahamo + GMOとくとくBB光</h3>
              <p className="text-2xl font-bold text-[var(--color-primary)]">月額6,743円</p>
              <p className="text-xs text-[var(--color-text-light)] mt-1">20GB + 光回線（マンション）</p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <h3 className="font-bold text-[var(--color-text)] mb-2">eximo + ドコモ光（セット割あり）</h3>
              <p className="text-2xl font-bold text-[var(--color-text)]">月額10,615円</p>
              <p className="text-xs text-[var(--color-text-light)] mt-1">無制限 + 光回線（マンション）セット割1,100円適用後</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-[var(--color-primary)] font-bold">
            ahamoの方が毎月3,872円、年間46,464円お得！
          </p>
        </div>
      </section>

      {/* 光回線比較 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ahamoユーザーにおすすめの光回線ランキング</h2>
          <div className="space-y-6">
            {hikariComparison.map((h) => (
              <div key={h.rank} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="bg-[var(--color-primary)] px-6 py-3 flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[var(--color-primary)] text-lg font-bold">{h.rank}</span>
                  <h3 className="text-lg font-bold text-white">{h.name}</h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">マンション月額</span>
                      <p className="text-sm font-bold text-[var(--color-text)]">{h.mansionFee}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">戸建て月額</span>
                      <p className="text-sm font-bold text-[var(--color-text)]">{h.houseFee}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">ahamo込み合計（マンション）</span>
                      <p className="text-sm font-bold text-[var(--color-primary)]">{h.totalMansion}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">ahamo込み合計（戸建て）</span>
                      <p className="text-sm font-bold text-[var(--color-primary)]">{h.totalHouse}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--color-text-light)] mb-2">{h.features}</p>
                  <p className="text-sm text-[var(--color-text)] font-semibold">{h.recommendation}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ ahamoの月額料金2,970円（20GB）を加算した合計です。（2026年4月時点）</p>
        </div>
      </section>

      {/* トータルコスト比較表 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ahamo×各光回線のトータルコスト比較（マンション）</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">光回線</th>
                  <th className="px-3 py-3 text-right font-semibold">光回線月額</th>
                  <th className="px-3 py-3 text-right font-semibold">ahamo月額</th>
                  <th className="px-3 py-3 text-right font-semibold">合計</th>
                  <th className="px-3 py-3 text-right font-semibold">年間コスト</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">GMOとくとくBB光</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">3,773円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">2,970円</td>
                  <td className="px-3 py-3 text-right font-bold text-[var(--color-primary)]">6,743円</td>
                  <td className="px-3 py-3 text-right font-bold text-[var(--color-primary)]">80,916円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">楽天ひかり</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">4,180円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">2,970円</td>
                  <td className="px-3 py-3 text-right font-bold text-[var(--color-text)]">7,150円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">85,800円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">ソフトバンク光</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">4,180円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">2,970円</td>
                  <td className="px-3 py-3 text-right font-bold text-[var(--color-text)]">7,150円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">85,800円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-3 py-3 font-semibold text-[var(--color-text)]">ドコモ光</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">4,400円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">2,970円</td>
                  <td className="px-3 py-3 text-right font-bold text-[var(--color-text)]">7,370円</td>
                  <td className="px-3 py-3 text-right text-[var(--color-text)]">88,440円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ ahamo 20GBプラン（月額2,970円）の場合。キャッシュバックや工事費は含んでいません。（2026年4月時点）</p>
        </div>
      </section>

      {/* ahamo大盛り vs 光回線 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ahamo大盛り（100GB）vs 光回線の併用</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">比較項目</th>
                  <th className="px-4 py-3 text-center font-semibold">ahamo大盛りのみ</th>
                  <th className="px-4 py-3 text-center font-semibold">ahamo + GMOとくとくBB光</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">月額料金</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">4,950円</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">6,743円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">自宅の通信速度</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">20〜50Mbps（テザリング）</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">260Mbps（光回線）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">データ容量</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">100GB（制限あり）</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">20GB + 無制限（光）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">安定性</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">場所・時間帯で変動</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">安定（有線接続）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-white">
                  <td className="px-4 py-3 font-semibold text-[var(--color-text)]">複数台同時接続</td>
                  <td className="px-4 py-3 text-center text-[var(--color-text)]">制限あり</td>
                  <td className="px-4 py-3 text-center text-[var(--color-primary)] font-bold">無制限</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-4">
            <p className="text-sm text-[var(--color-text)]">
              <strong>結論：</strong>月額料金だけならahamo大盛りの方が安いですが、自宅での快適なネット環境を重視するなら光回線の併用がおすすめです。特にテレワークや動画配信、オンラインゲームをする方は光回線が必須です。
            </p>
          </div>
        </div>
      </section>

      {/* dカードGOLDの活用 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">dカードGOLDでさらにお得に</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              ahamoユーザーでもdカードGOLD（年会費11,000円）を持っている方は、ドコモ光の利用料金の<strong>10%がdポイントで還元</strong>されます。
            </p>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-4">
              <p className="text-sm text-[var(--color-text)] mb-2"><strong>ドコモ光（マンション4,400円）の場合：</strong></p>
              <ul className="space-y-1 text-sm text-[var(--color-text-light)]">
                <li>毎月440pt還元（年間5,280pt）</li>
                <li>ahamoの利用料金からも毎月100pt還元</li>
                <li>年会費11,000円を差し引いても、他の決済利用と合わせればお得に</li>
              </ul>
            </div>
            <p className="text-sm text-[var(--color-text-light)] mt-4">
              ただし、dカードGOLDを持っていない場合は、GMOとくとくBB光の方がシンプルに安くなります。
            </p>
          </div>
        </div>
      </section>

      {/* povo・LINEMOユーザーへの参考情報 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">povo・LINEMOユーザーも同様の考え方でOK</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              ahamo以外のオンライン専用プラン（povo・LINEMO）も同様にセット割がありません。これらのユーザーも、月額料金の安い光回線を選ぶのがベストです。
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                <p className="text-sm text-[var(--color-text)]"><strong>povo（基本料0円〜）+ GMOとくとくBB光（3,773円）：</strong>必要な時だけトッピングする使い方で、月額3,773円〜と最安。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                <p className="text-sm text-[var(--color-text)]"><strong>LINEMO ミニプラン（990円）+ GMOとくとくBB光（3,773円）：</strong>月額4,763円で3GB+光回線。最低限のプランで最安を追求。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">○</span>
                <p className="text-sm text-[var(--color-text)]"><strong>IIJmio 2ギガ（850円）+ GMOとくとくBB光（3,773円）：</strong>月額4,623円と格安SIMの中でも最安クラス。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：ahamoユーザーの光回線選びのポイント</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p className="text-sm text-[var(--color-text)]"><strong>基本はGMOとくとくBB光：</strong>セット割なしの場合、月額料金の安さが最重要。GMOとくとくBB光は業界最安＆縛りなしで最適。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p className="text-sm text-[var(--color-text)]"><strong>dカードGOLD保有者：</strong>ドコモ光の10%ポイント還元が活かせるなら、ドコモ光も選択肢に。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p className="text-sm text-[var(--color-text)]"><strong>速度重視：</strong>auひかり（実測520Mbps）やNURO光（実測620Mbps）が候補。キャッシュバックで実質月額を下げる。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p className="text-sm text-[var(--color-text)]"><strong>家族がドコモなら再検討：</strong>家族4人以上でドコモを使っている場合、eximo+ドコモ光セット割の方がお得になるケースもあります。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">よくある質問</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] overflow-hidden group">
                <summary className="px-6 py-4 cursor-pointer font-semibold text-sm text-[var(--color-text)] hover:bg-[#f8fafb] transition-colors list-none flex items-center justify-between">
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

      {/* 申し込みの流れ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">ahamo×GMOとくとくBB光の申し込み手順</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">1</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">GMOとくとくBB光に申し込む</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">公式サイトから新規・転用・事業者変更を選んで申し込み。フレッツ光利用中なら転用承諾番号を事前に取得してください。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">2</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">開通工事・利用開始</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">新規なら工事日を調整、転用なら約2週間で切替。Wi-Fiルーターは無料で届きます。v6プラスで高速通信がすぐに使えます。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-lg font-bold shrink-0">3</div>
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)]">ahamoはそのまま継続</h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">ahamoの契約は変更不要。光回線とスマホは独立しているため、特に手続きは必要ありません。月額合計6,743円（マンション）で利用開始です。</p>
              </div>
            </div>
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
          <p className="text-sm text-emerald-100 mb-6">ahamoと相性の良い光回線の月額料金・速度・キャッシュバックを比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
