import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "光回線キャッシュバック・キャンペーン比較【2026年最新】";
const pageDescription =
  "2026年最新の光回線キャッシュバック・キャンペーンを徹底比較。GMOとくとくBB光、auひかり、NURO光など主要光回線のキャッシュバック額・受取条件・注意点を解説します。";
const pageUrl = "https://tsushin-navi.pages.dev/articles/campaign-guide/";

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
          name: "光回線のキャッシュバックで最も高額なのはどこですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GMOとくとくBB光が最大72,000円で業界最高クラスです。auひかり（GMOとくとくBB経由）も最大72,000円のキャッシュバックがあります。",
          },
        },
        {
          "@type": "Question",
          name: "キャッシュバックの受け取り方法は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "多くの場合、開通から数ヶ月後にプロバイダのメールアドレスに届く案内メールから手続きします。受取時期は開通から11〜12ヶ月後が一般的です。メールを見逃すと受け取れないので注意が必要です。",
          },
        },
        {
          "@type": "Question",
          name: "キャッシュバックの受け取りで注意すべき点は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "最も多い失敗は「案内メールの見逃し」です。プロバイダ発行のメールアドレスに届くため、普段使わないメールを見逃すケースが多発しています。申込時にカレンダーリマインダーを設定しておくことをおすすめします。",
          },
        },
        {
          "@type": "Question",
          name: "工事費無料キャンペーンは本当に無料ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "多くの場合「実質無料」です。工事費を分割払いにして、同額を月額から割引する仕組みです。契約期間中に解約すると残りの工事費が一括請求されるため、実質的には契約期間の縛りがあります。",
          },
        },
        {
          "@type": "Question",
          name: "代理店と公式サイト、どちらから申し込むべきですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "代理店の方がキャッシュバック額が高い場合がありますが、有料オプション加入が条件だったり、受取条件が複雑な場合があります。公式サイトは条件がシンプルで確実に受け取れるため、初心者には公式サイトがおすすめです。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "お役立ちガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "キャッシュバック・キャンペーン比較" },
      ],
    },
  ],
};

const campaigns = [
  { name: "GMOとくとくBB光", cb: "最大72,000円", timing: "開通11ヶ月目", method: "メール案内→口座登録", construction: "実質無料", other: "Wi-Fiルーター無料レンタル", difficulty: "やや複雑" },
  { name: "auひかり（GMOとくとくBB）", cb: "最大72,000円", timing: "開通11ヶ月目・23ヶ月目", method: "メール案内→口座登録（2回）", construction: "実質無料", other: "違約金還元最大30,000円", difficulty: "複雑（2回手続き）" },
  { name: "NURO光", cb: "最大45,000円", timing: "開通6ヶ月目", method: "マイページから手続き", construction: "実質無料", other: "モバイルWi-Fi無料レンタル", difficulty: "簡単" },
  { name: "ドコモ光（GMOとくとくBB）", cb: "最大65,000円", timing: "開通5ヶ月目", method: "メール案内→口座登録", construction: "無料", other: "dポイント2,000pt", difficulty: "普通" },
  { name: "ソフトバンク光", cb: "最大40,000円", timing: "開通5ヶ月目", method: "普通為替", construction: "実質無料", other: "違約金還元最大10万円", difficulty: "簡単" },
  { name: "ビッグローブ光", cb: "最大40,000円", timing: "開通11ヶ月目", method: "メール案内→口座登録", construction: "実質無料", other: "Wi-Fiルーター1年無料", difficulty: "やや複雑" },
];

const cbTips = [
  { title: "カレンダーにリマインダーを設定する", detail: "申込時に「開通○ヶ月目にキャッシュバック手続き」とスマホのカレンダーに登録。これが最も確実な対策です。" },
  { title: "プロバイダメールを転送設定する", detail: "プロバイダ発行のメールアドレスに届く案内を、普段使うGmailなどに自動転送設定しておきましょう。" },
  { title: "申込時のスクリーンショットを保存する", detail: "キャンペーンの適用条件・キャッシュバック額・受取時期のスクリーンショットを保存しておくと、トラブル時に役立ちます。" },
  { title: "有料オプションの解約を忘れない", detail: "キャッシュバック条件に有料オプション加入がある場合、条件を満たしたらすぐに解約。放置すると月額が加算され続けます。" },
];

const faqs = [
  {
    q: "光回線のキャッシュバックで最も高額なのはどこですか？",
    a: "2026年5月時点では、GMOとくとくBB光とauひかり（GMOとくとくBB経由）がそれぞれ最大72,000円で業界最高クラスです。ただしキャッシュバック額だけでなく、月額料金・受取条件・受取タイミングも含めてトータルで判断することが重要です。",
  },
  {
    q: "キャッシュバックの受け取り方法は？",
    a: "一般的な流れは、(1)開通から数ヶ月後にプロバイダメールに案内が届く、(2)指定された期間内に振込口座を登録、(3)翌月末に振り込まれる。案内メールが届いてから30〜45日以内に手続きしないと失効するケースが多いので注意してください。",
  },
  {
    q: "キャッシュバックの受け取りで注意すべき点は？",
    a: "最大の落とし穴は「案内メールの見逃し」。プロバイダ発行のメールアドレス（普段使わない）に届くため、見逃し率が非常に高いです。対策：(1)カレンダーリマインダーを設定、(2)プロバイダメールをGmailに転送設定、(3)受取時期をメモしておく。",
  },
  {
    q: "工事費無料キャンペーンは本当に無料ですか？",
    a: "「実質無料」と「完全無料」の2種類があります。実質無料は工事費を36回分割し、同額を月額割引する仕組み。途中解約すると残債が請求されます。ドコモ光のように完全無料（解約しても請求なし）の光回線もあります。",
  },
  {
    q: "代理店と公式サイト、どちらから申し込むべきですか？",
    a: "初心者は公式サイトがおすすめ。条件がシンプルで確実にキャッシュバックを受け取れます。代理店はキャッシュバック額が高い場合がありますが、(1)有料オプション加入が条件、(2)受取手続きが複雑、(3)問い合わせ先が増える、というデメリットがあります。",
  },
];

const relatedPages = [
  { href: "/articles/contract-tips/", label: "光回線の契約期間・違約金ガイド" },
  { href: "/articles/moving-guide/", label: "引っ越し時の光回線手続きガイド" },
  { href: "/articles/cost-saving/", label: "通信費節約テクニック" },
  { href: "/articles/smartphone-set/", label: "スマホセット割完全ガイド" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function CampaignGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "お役立ちガイド", href: "/articles/" }, { label: "キャッシュバック・キャンペーン比較" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">2026年5月最新</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            光回線キャッシュバック・キャンペーン比較
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">2026年最新</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            主要光回線のキャッシュバック額・受取条件・受取タイミングを一覧比較。確実に受け取るためのコツと注意点も解説します。
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">光回線キャッシュバック・キャンペーン比較表</h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[800px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">CB額</th>
                  <th className="px-3 py-3 text-center font-semibold">受取時期</th>
                  <th className="px-3 py-3 text-center font-semibold">工事費</th>
                  <th className="px-3 py-3 text-center font-semibold">受取難易度</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{c.name}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{c.cb}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{c.timing}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{c.construction}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{c.difficulty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">※ キャッシュバック額は時期やキャンペーンにより変動します。2026年5月時点の情報です。</p>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">キャッシュバックを確実に受け取る4つのコツ</h2>
          <div className="space-y-4">
            {cbTips.map((tip, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] p-6">
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold shrink-0">{i + 1}</span>
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-text)]">{tip.title}</h3>
                    <p className="text-sm text-[var(--color-text-light)] mt-1 leading-relaxed">{tip.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">「実質無料」工事費のカラクリ</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              「工事費実質無料」は、工事費を36回（または24回）の分割払いにして、毎月同額を月額料金から割引する仕組みです。契約期間中は実質0円ですが、途中解約すると残りの分割代金が一括で請求されます。
            </p>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-4 mb-4">
              <h3 className="text-sm font-bold text-[var(--color-text)] mb-2">例：工事費26,400円を36回分割の場合</h3>
              <ul className="space-y-1 text-sm text-[var(--color-text-light)]">
                <li>毎月の工事費分割：733円/月</li>
                <li>毎月の割引額：-733円/月</li>
                <li>実質負担：0円（36ヶ月継続した場合）</li>
                <li>12ヶ月目で解約した場合の残債：733円×24回 = 17,592円</li>
              </ul>
            </div>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              <strong>ドコモ光は「完全無料」：</strong>ドコモ光の新規工事費は完全無料のため、途中解約しても工事費の請求はありません。これは他社にない大きなメリットです。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">キャッシュバック・キャンペーンのよくある質問</h2>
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
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ：キャッシュバック選びの結論</h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              キャッシュバック額だけで光回線を選ぶのはNG。月額料金・受取条件・受取タイミングを含めたトータルコストで判断しましょう。確実に受け取れることも重要なポイントです。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              最もおすすめなのはGMOとくとくBB光。キャッシュバック最大72,000円＋月額最安クラス＋工事費実質無料の三拍子。NURO光は受取手続きが簡単で6ヶ月目と早いのも魅力です。
            </p>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              カレンダーリマインダーの設定とプロバイダメールの転送設定は、申込直後に必ず行いましょう。この2つで受取忘れのリスクを大幅に減らせます。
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
          <p className="text-sm text-emerald-100 mb-6">キャッシュバック込みの実質月額で光回線を比較できます。</p>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
