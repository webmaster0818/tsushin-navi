import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "povo×光回線のおすすめ組み合わせ｜セット割なしでも安い";
const pageDescription =
  "povoユーザーにおすすめの光回線を徹底比較。セット割がないpovoでも月額料金の安い光回線を選べばトータルコストを最小限に。GMOとくとくBB光やauひかりなど最適な組み合わせを解説します。";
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
            text: "いいえ、povoにはauスマートバリューを含め光回線とのセット割はありません。auのオンライン専用プランのため、セット割の対象外です。",
          },
        },
        {
          "@type": "Question",
          name: "povoユーザーにおすすめの光回線は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GMOとくとくBB光が最もおすすめです。マンション月額3,773円と業界最安クラスで、povo（基本料0円＋トッピング）と合わせてトータルコストを最小化できます。",
          },
        },
        {
          "@type": "Question",
          name: "povoとauひかりの組み合わせはお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "auスマートバリューが適用されないため、auひかりの月額料金がそのままかかります。速度を重視するなら選択肢になりますが、コスト重視ならGMOとくとくBB光の方がおすすめです。",
          },
        },
        {
          "@type": "Question",
          name: "povoから乗り換えた方がお得になるケースは？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "家族でauを使っている場合、UQモバイルに乗り換えて自宅セット割を使う方がトータルでお得になるケースがあります。特に家族3人以上なら検討の価値ありです。",
          },
        },
        {
          "@type": "Question",
          name: "povo2.0の基本料0円と光回線の組み合わせは最強ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "自宅では光回線のWi-Fiを使い、外出時だけpovoのトッピングを購入する使い方なら、非常にコスパが良いです。月のデータ使用量が少ない方は基本料0円＋光回線で通信費を大幅に節約できます。",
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
    cashback: "最大65,000円",
    point: "月額最安クラス。セット割がないpovoユーザーにとって、純粋な料金の安さが最大のメリット。",
  },
  {
    rank: 2,
    name: "楽天ひかり",
    mansion: "4,180円",
    house: "5,280円",
    speed: "220Mbps",
    cashback: "なし",
    point: "楽天経済圏ユーザーならSPU+2倍でポイント還元が大きい。楽天市場をよく使う方に。",
  },
  {
    rank: 3,
    name: "auひかり",
    mansion: "4,180円〜",
    house: "5,610円",
    speed: "520Mbps",
    cashback: "最大82,000円",
    point: "速度重視ならベストチョイス。キャッシュバックも高額。ただしエリア限定。",
  },
  {
    rank: 4,
    name: "NURO光",
    mansion: "2,090円〜",
    house: "5,200円",
    speed: "580Mbps",
    cashback: "最大45,000円",
    point: "マンションタイプは最安。速度も最速クラス。ただしエリア・建物限定。",
  },
];

const costSimulation = [
  {
    label: "povo（3GB/月） + GMOとくとくBB光",
    mobile: "990円",
    hikari: "3,773円",
    total: "4,763円",
    note: "コスト最小構成",
  },
  {
    label: "povo（20GB/月） + GMOとくとくBB光",
    mobile: "2,700円",
    hikari: "3,773円",
    total: "6,473円",
    note: "外出も動画視聴する方",
  },
  {
    label: "povo（使い放題24h） + GMOとくとくBB光",
    mobile: "330円/日",
    hikari: "3,773円",
    total: "変動",
    note: "必要な日だけトッピング",
  },
  {
    label: "UQモバイル（ミニミニ4GB）+ ビッグローブ光 + 自宅セット割",
    mobile: "1,078円",
    hikari: "4,378円",
    total: "5,456円",
    note: "セット割ありの比較対象",
  },
];

const faqs = [
  {
    q: "povoにセット割はありますか？",
    a: "いいえ、povoにはauスマートバリューを含め光回線とのセット割はありません。auのオンライン専用プランのため、セット割の対象外です。そのため光回線は純粋に月額料金の安さで選ぶのがベストです。",
  },
  {
    q: "povoユーザーにおすすめの光回線は？",
    a: "GMOとくとくBB光が最もおすすめです。マンション月額3,773円・戸建て月額4,818円と業界最安クラスで、セット割がなくてもトータルコストを最小限に抑えられます。IPv6対応で速度も安定しています。",
  },
  {
    q: "povoとauひかりの組み合わせはお得ですか？",
    a: "auスマートバリューが適用されないため料金面でのメリットは薄いですが、速度を重視するなら選択肢になります。キャッシュバック最大82,000円で初期費用を回収しやすいのも利点です。",
  },
  {
    q: "povoから乗り換えた方がお得になるケースは？",
    a: "家族でauやUQモバイルを使っている場合、自分もUQモバイルに乗り換えて自宅セット割を使う方がトータルでお得になるケースがあります。UQモバイルのミニミニプラン（4GB）は自宅セット割適用で月額1,078円です。",
  },
  {
    q: "povo2.0の基本料0円と光回線の組み合わせは最強ですか？",
    a: "自宅では光回線のWi-Fiを使い、外出時は必要な分だけトッピングを購入する使い方は非常にコスパが良いです。月のモバイルデータが3GB以下なら、povo（990円）+ GMOとくとくBB光（3,773円）= 月額4,763円と業界最安水準になります。",
  },
];

const relatedPages = [
  { href: "/articles/ahamo-hikari/", label: "ahamo×光回線のおすすめ" },
  { href: "/articles/linemo-hikari/", label: "LINEMO×光回線のおすすめ" },
  { href: "/articles/uqmobile-hikari/", label: "UQモバイル×光回線のおすすめ" },
  { href: "/articles/au-set/", label: "auスマートバリュー完全ガイド" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function PovoHikariPage() {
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
              { label: "povo×光回線のおすすめ組み合わせ" },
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
            povo×光回線のおすすめ組み合わせ
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">セット割なしでも安い</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            povo2.0はauのオンライン専用プランのためセット割の対象外。だからこそ月額料金が安い光回線を選ぶことが重要です。トータルコストを最小化する最適な組み合わせを解説します。
          </p>
        </div>
      </section>

      {/* povoの特徴 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            povoの料金体系とセット割の現状
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6 mb-6">
            <h3 className="text-base font-bold text-[var(--color-text)] mb-4">povo2.0の料金プラン</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] border-collapse text-sm">
                <thead>
                  <tr className="bg-[var(--color-primary)] text-white">
                    <th className="px-3 py-2 text-left font-semibold">トッピング</th>
                    <th className="px-3 py-2 text-center font-semibold">データ量</th>
                    <th className="px-3 py-2 text-center font-semibold">料金</th>
                    <th className="px-3 py-2 text-center font-semibold">有効期間</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">基本料</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">-</td>
                    <td className="px-3 py-2 text-center text-[var(--color-primary)] font-bold">0円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">-</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                    <td className="px-3 py-2 text-[var(--color-text)]">データ追加1GB</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">1GB</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">390円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">7日間</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">データ追加3GB</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">3GB</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">990円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">30日間</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                    <td className="px-3 py-2 text-[var(--color-text)]">データ追加20GB</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">20GB</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">2,700円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">30日間</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)] bg-white">
                    <td className="px-3 py-2 text-[var(--color-text)]">データ使い放題</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">無制限</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">330円</td>
                    <td className="px-3 py-2 text-center text-[var(--color-text)]">24時間</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-amber-50 rounded-lg border border-amber-200 p-4">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              <strong>重要：</strong>povo2.0はauスマートバリューの対象外です。auひかりやビッグローブ光などau系光回線と契約してもスマホ料金の割引は受けられません。そのため、光回線は純粋に月額料金と速度で選ぶことが最適な戦略になります。
            </p>
          </div>
        </div>
      </section>

      {/* おすすめ光回線ランキング */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            povoユーザーにおすすめの光回線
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
            月額料金シミュレーション（マンションの場合）
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">組み合わせ</th>
                  <th className="px-3 py-3 text-center font-semibold">スマホ</th>
                  <th className="px-3 py-3 text-center font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">合計</th>
                  <th className="px-3 py-3 text-center font-semibold">備考</th>
                </tr>
              </thead>
              <tbody>
                {costSimulation.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 text-[var(--color-text)] font-semibold">{item.label}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.mobile}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.hikari}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.total}</td>
                    <td className="px-3 py-3 text-center text-xs text-[var(--color-text-light)]">{item.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込表示です。光回線はマンションタイプの料金です。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* povoユーザーの最適戦略 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            povoユーザーの光回線選びの最適戦略
          </h2>
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-3">戦略1：コスト最小化</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-3">
                自宅では光回線のWi-Fiを使い、外出時は最小限のトッピングだけ購入。povo（3GB/990円）+ GMOとくとくBB光（3,773円）= 月額4,763円で通信費を最小化できます。
              </p>
              <p className="text-sm text-[var(--color-text-light)]">
                おすすめ光回線：GMOとくとくBB光、楽天ひかり
              </p>
            </div>
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-3">戦略2：速度重視</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-3">
                オンラインゲームや大容量ファイルの転送が多い方は、独自回線の高速光回線がおすすめ。セット割がない分、純粋に速度で選べるのがpovoの利点です。
              </p>
              <p className="text-sm text-[var(--color-text-light)]">
                おすすめ光回線：NURO光（エリア内）、auひかり（エリア内）
              </p>
            </div>
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-3">戦略3：乗り換え検討</h3>
              <p className="text-sm text-[var(--color-text)] leading-relaxed mb-3">
                家族がauやUQモバイルを使っている場合、自分もUQモバイルに乗り換えてセット割を活用する方がお得になるケースがあります。家族3人以上なら特に検討の価値があります。
              </p>
              <p className="text-sm text-[var(--color-text-light)]">
                おすすめ：UQモバイル + auひかり or ビッグローブ光
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* povo活用のコツ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            光回線と組み合わせたpovoの賢い活用法
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-3">在宅ワーク中心の方</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">1</span>
                  自宅では光回線Wi-Fiを常時利用
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">2</span>
                  外出時はpovo 1GB（390円/7日間）で十分
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">3</span>
                  月のスマホ代は390〜780円程度に抑制
                </li>
              </ul>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-3">外出が多い方</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">1</span>
                  自宅では光回線Wi-Fiで大容量通信
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">2</span>
                  外出時はpovo 20GB（2,700円/30日間）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] font-bold mt-0.5 shrink-0">3</span>
                  出張日だけ「使い放題24h」（330円）追加
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            povo×光回線のよくある質問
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
