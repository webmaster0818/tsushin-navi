import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

const pageTitle = "光回線キャッシュバック・キャンペーン比較【2026年最新】";
const pageDescription =
  "2026年最新の光回線キャッシュバック・キャンペーン情報を徹底比較。主要光回線のキャッシュバック額、受け取り条件、注意点まで、損しないためのポイントを解説します。";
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
          name: "光回線のキャッシュバックが最も高額なのはどこですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "auひかり（GMOとくとくBB経由）の最大82,000円が最高額です。次いでGMOとくとくBB光の最大65,000円、ドコモ光（GMOとくとくBB経由）の最大65,000円となっています。",
          },
        },
        {
          "@type": "Question",
          name: "キャッシュバックの受け取り忘れを防ぐ方法は？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "スマホのカレンダーに受け取り時期のリマインダーを設定するのが最も確実です。また、受け取り期限が短いプロバイダもあるため、申し込み時に期限を確認しておきましょう。",
          },
        },
        {
          "@type": "Question",
          name: "キャッシュバックにオプション加入は必要ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "プロバイダや代理店によります。GMOとくとくBBの場合、光回線の契約のみでキャッシュバックが受け取れます。不要なオプションに加入させる悪質な代理店もあるので注意が必要です。",
          },
        },
        {
          "@type": "Question",
          name: "工事費無料と実質無料の違いは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "完全無料は工事費自体が0円、実質無料は工事費を分割払いにして同額を毎月割引する方式です。実質無料の場合、途中解約すると工事費の残債が発生します。ドコモ光は完全無料で、他社は実質無料が多いです。",
          },
        },
        {
          "@type": "Question",
          name: "キャンペーンはいつ申し込むのがお得ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "年間を通じてキャンペーンは実施されていますが、引越しシーズン（2〜4月）や年末年始は特典が充実する傾向があります。ただし工事が混み合う時期でもあるため、早めの申し込みがおすすめです。",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsushin-navi.pages.dev/" },
        { "@type": "ListItem", position: 2, name: "お役立ちガイド", item: "https://tsushin-navi.pages.dev/articles/" },
        { "@type": "ListItem", position: 3, name: "光回線キャッシュバック・キャンペーン比較" },
      ],
    },
  ],
};

const cashbackData = [
  { name: "auひかり（GMO経由）", amount: "最大82,000円", timing: "11ヶ月後・23ヶ月後", option: "不要", method: "口座振込" },
  { name: "GMOとくとくBB光", amount: "最大65,000円", timing: "11ヶ月後", option: "不要", method: "口座振込" },
  { name: "ドコモ光（GMO経由）", amount: "最大65,000円", timing: "5ヶ月後", option: "不要", method: "口座振込" },
  { name: "So-net光プラス", amount: "最大50,000円", timing: "6ヶ月後・12ヶ月後", option: "不要", method: "口座振込" },
  { name: "NURO光", amount: "最大45,000円", timing: "6ヶ月後", option: "不要", method: "口座振込" },
  { name: "ビッグローブ光", amount: "最大40,000円", timing: "11ヶ月後", option: "不要", method: "口座振込" },
  { name: "ソフトバンク光", amount: "最大40,000円", timing: "2ヶ月後", option: "不要", method: "普通為替" },
];

const campaignTypes = [
  { type: "キャッシュバック", desc: "現金やポイントで還元される特典。受け取り忘れのリスクがあるが金額は大きい。", merit: "実質的な値引きが最も大きい", demerit: "受け取り手続きが必要・忘れるリスク" },
  { type: "月額割引", desc: "毎月の料金から自動的に割引される。手続き不要で確実に適用される。", merit: "確実に割引される・手間なし", demerit: "総額はキャッシュバックより少ないことも" },
  { type: "工事費無料/実質無料", desc: "新規工事費が無料またはが実質無料に。", merit: "初期費用を抑えられる", demerit: "実質無料は途中解約で残債発生" },
  { type: "違約金負担", desc: "他社からの乗り換え時の違約金を還元。", merit: "乗り換えのハードルが下がる", demerit: "証明書の提出が必要" },
];

const faqs = [
  {
    q: "光回線のキャッシュバックが最も高額なのはどこですか？",
    a: "auひかり（GMOとくとくBB経由）の最大82,000円が最高額です。次いでGMOとくとくBB光とドコモ光（GMOとくとくBB経由）の最大65,000円です。ただし金額だけでなく、受け取り条件や月額料金もトータルで比較することが重要です。",
  },
  {
    q: "キャッシュバックの受け取り忘れを防ぐ方法は？",
    a: "申し込み直後に、スマホのカレンダーアプリで受け取り時期（例：11ヶ月後）にリマインダーを設定しましょう。プロバイダのメールアドレス宛に届く案内を見逃さないよう、転送設定も有効です。",
  },
  {
    q: "キャッシュバックにオプション加入は必要ですか？",
    a: "信頼できるプロバイダ（GMOとくとくBBなど）なら不要なオプション加入なしでキャッシュバックが受け取れます。家電量販店や一部の代理店では多数のオプション加入が条件になることもあるため注意してください。",
  },
  {
    q: "工事費無料と実質無料の違いは何ですか？",
    a: "完全無料は工事費自体が0円です（ドコモ光）。実質無料は工事費を分割払い（例：36回）にして同額を毎月割引する方式です。実質無料の場合、36ヶ月以内に解約すると残りの工事費を一括請求されます。",
  },
  {
    q: "キャンペーンはいつ申し込むのがお得ですか？",
    a: "主要光回線のキャンペーンは年間を通じて大きな変動はありません。ただし引越しシーズン（2〜4月）は工事が混み合うため、12月〜1月の早めの申し込みがおすすめです。「期間限定」を謳う広告に焦らされないようにしましょう。",
  },
];

const relatedPages = [
  { href: "/articles/contract-tips/", label: "契約期間・違約金ガイド" },
  { href: "/articles/moving-guide/", label: "引っ越し時の光回線手続き" },
  { href: "/articles/cost-saving/", label: "通信費節約の完全ガイド" },
  { href: "/reviews/gmo-hikari/", label: "GMOとくとくBB光の口コミ" },
  { href: "/ranking/", label: "光回線おすすめランキング" },
];

export default function CampaignGuidePage() {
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
              { label: "キャッシュバック・キャンペーン比較" },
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
            光回線キャッシュバック・キャンペーン比較
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">【2026年最新】</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            主要光回線のキャッシュバック額・受け取り条件・注意点を一覧で比較。受け取り忘れを防ぐコツや、本当にお得なキャンペーンの見分け方を解説します。
          </p>
        </div>
      </section>

      {/* キャッシュバック一覧 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            光回線キャッシュバック額ランキング
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">キャッシュバック</th>
                  <th className="px-3 py-3 text-center font-semibold">受け取り時期</th>
                  <th className="px-3 py-3 text-center font-semibold">オプション</th>
                  <th className="px-3 py-3 text-center font-semibold">受け取り方法</th>
                </tr>
              </thead>
              <tbody>
                {cashbackData.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.name}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.amount}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.timing}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.option}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ キャッシュバック額は時期により変動する場合があります。最新情報は各公式サイトでご確認ください。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* キャンペーンの種類 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            光回線キャンペーンの種類
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {campaignTypes.map((item, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] p-6">
                <h3 className="text-base font-bold text-[var(--color-primary)] mb-2">{item.type}</h3>
                <p className="text-sm text-[var(--color-text)] mb-3 leading-relaxed">{item.desc}</p>
                <div className="space-y-1 text-xs">
                  <p className="text-[var(--color-primary)]">メリット：{item.merit}</p>
                  <p className="text-red-500">注意点：{item.demerit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 受け取り忘れ防止ガイド */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            キャッシュバック受け取り忘れ防止ガイド
          </h2>
          <div className="space-y-4">
            {[
              { step: 1, title: "申し込み直後にリマインダー設定", desc: "受け取り時期（例：11ヶ月後）をスマホのカレンダーに登録。1週間前にもリマインダーを追加しておくと安心です。" },
              { step: 2, title: "プロバイダのメールを転送設定", desc: "キャッシュバック案内はプロバイダのメールアドレスに届くことが多いです。普段使いのメールアドレスに転送設定しましょう。" },
              { step: 3, title: "申請期限を必ず確認", desc: "多くの場合、案内メール受信後45日以内に手続きが必要です。期限を過ぎると権利を失うため、案内が届いたらすぐに手続きしましょう。" },
              { step: 4, title: "申込時の情報をスクショ保存", desc: "申し込み完了画面や確認メールのスクリーンショットを保存しておきましょう。トラブル時の証拠になります。" },
              { step: 5, title: "振込口座を事前に準備", desc: "手続き時に銀行口座情報が必要になります。キャッシュバック専用の口座を決めておくとスムーズです。" },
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

      {/* 注意すべきキャンペーンの特徴 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            注意すべきキャンペーンの特徴
          </h2>
          <div className="bg-white rounded-lg border border-red-200 p-6">
            <ul className="space-y-3">
              {[
                "「最大○○万円」の条件が厳しい（多数のオプション加入が必須）",
                "受け取り時期が24ヶ月後以降と遅い（忘れるリスクが高い）",
                "申請期間が非常に短い（メール受信後14日以内など）",
                "受け取りが現金ではなく使いにくいポイントや商品券",
                "月額料金が相場より高い（キャッシュバックで相殺しても損）",
                "違約金が高額（キャッシュバック分を回収している）",
                "電話での勧誘（正規代理店でも条件が悪いことが多い）",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                  <span className="text-red-500 font-bold mt-0.5 shrink-0">!</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2年間トータルコスト比較 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            2年間のトータルコスト比較（マンションタイプ）
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">光回線</th>
                  <th className="px-3 py-3 text-center font-semibold">月額×24</th>
                  <th className="px-3 py-3 text-center font-semibold">事務手数料</th>
                  <th className="px-3 py-3 text-center font-semibold">CB差引</th>
                  <th className="px-3 py-3 text-center font-semibold">実質2年計</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "GMOとくとくBB光", monthly24: "90,552円", fee: "3,300円", cb: "-65,000円", total: "28,852円" },
                  { name: "ドコモ光", monthly24: "105,600円", fee: "3,300円", cb: "-65,000円", total: "43,900円" },
                  { name: "auひかり", monthly24: "100,320円", fee: "3,300円", cb: "-82,000円", total: "21,620円" },
                  { name: "ソフトバンク光", monthly24: "100,320円", fee: "3,300円", cb: "-40,000円", total: "63,620円" },
                  { name: "ビッグローブ光", monthly24: "105,072円", fee: "3,300円", cb: "-40,000円", total: "68,372円" },
                  { name: "NURO光 for M", monthly24: "50,160円", fee: "3,300円", cb: "-25,000円", total: "28,460円" },
                ].map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-semibold text-[var(--color-text)]">{item.name}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.monthly24}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-text)]">{item.fee}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)]">{item.cb}</td>
                    <td className="px-3 py-3 text-center text-[var(--color-primary)] font-bold">{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 工事費は実質無料として計算。NURO光 for Mは2,090円/月で計算。セット割は含まず。（2026年5月時点）
          </p>
        </div>
      </section>

      {/* 申し込み窓口の比較 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            申し込み窓口による特典の違い
          </h2>
          <div className="space-y-4">
            {[
              { window: "公式サイト", merit: "安心感がある・条件がシンプル", demerit: "キャッシュバック額がやや低いことも", recommend: "初心者・シンプルに申し込みたい方" },
              { window: "プロバイダ経由（GMOとくとくBBなど）", merit: "キャッシュバックが最高額・Wi-Fiルーター無料", demerit: "受け取り手続きが必要", recommend: "最大限お得に申し込みたい方" },
              { window: "家電量販店", merit: "対面で相談できる・即日開通可能な場合も", demerit: "キャッシュバックが低い・オプション勧誘", recommend: "対面サポートが必要な方" },
              { window: "電話営業・訪問販売", merit: "手間がかからない", demerit: "条件が悪いことが多い・悪質業者のリスク", recommend: "おすすめしません" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-lg border border-[var(--color-border)] p-6">
                <h3 className="text-base font-bold text-[var(--color-text)] mb-3">{item.window}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-[var(--color-text-light)] text-xs">メリット</p>
                    <p className="text-[var(--color-primary)]">{item.merit}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-light)] text-xs">デメリット</p>
                    <p className="text-red-500">{item.demerit}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-light)] text-xs">おすすめ</p>
                    <p className="text-[var(--color-text)] font-semibold">{item.recommend}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* キャンペーン選びのポイント */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            失敗しないキャンペーン選びの5つのポイント
          </h2>
          <div className="space-y-4">
            {[
              { num: 1, title: "2年間のトータルコストで比較する", desc: "キャッシュバック額だけでなく、月額料金×24ヶ月＋事務手数料−キャッシュバックの「実質2年コスト」で比較しましょう。月額が安い方が長期的にはお得なケースもあります。" },
              { num: 2, title: "オプション加入条件を確認する", desc: "不要なオプション加入が条件の場合、月額料金が上がります。「オプション不要」のキャッシュバックを選びましょう。" },
              { num: 3, title: "受け取り時期と方法を確認する", desc: "受け取りが早いほど忘れるリスクが低いです。ドコモ光（GMO経由）の5ヶ月後は比較的早い部類。2回に分かれる場合は特に注意。" },
              { num: 4, title: "セット割との組み合わせを考える", desc: "キャッシュバック額が高くてもセット割が使えなければトータルで損することも。スマホキャリアとの相性を最優先に。" },
              { num: 5, title: "信頼できる窓口から申し込む", desc: "公式サイトまたは大手プロバイダ経由での申し込みが安全。口コミで評判の悪い代理店は避けましょう。" },
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-4 bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-4">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold shrink-0">
                  {item.num}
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
            キャッシュバック・キャンペーンのよくある質問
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

      {/* まとめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            キャンペーン比較のまとめ
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] p-6">
            <div className="space-y-4 text-sm text-[var(--color-text)]">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
                <p><strong>キャッシュバック最高額：</strong>auひかり（GMO経由）の最大82,000円。エリア内なら最も実質コストが安くなります。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
                <p><strong>受け取りやすさ：</strong>ソフトバンク光の2ヶ月後が最速。ドコモ光（GMO経由）の5ヶ月後もおすすめです。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
                <p><strong>月額最安：</strong>GMOとくとくBB光はキャッシュバック後も月額3,773円（マンション）と継続的に安く、長期利用に有利です。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
                <p><strong>乗り換え：</strong>違約金負担ならソフトバンク光（最大100,000円還元）が圧倒的。他社からの乗り換えに最適です。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">5</span>
                <p><strong>総合判断：</strong>キャッシュバック額だけでなく、月額料金・セット割・速度を含めたトータルコストで比較することが最も重要です。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 関連記事 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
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
            最新のキャンペーン情報をチェック
          </h2>
          <p className="text-sm text-emerald-100 mb-6">
            各光回線のキャッシュバック・月額料金・速度を総合的に比較できます。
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
