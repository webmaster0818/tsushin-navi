import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "通信費の節約方法7選｜スマホ+ネットで月5,000円以上安くする",
  description:
    "スマホと光回線の通信費を月5,000円以上節約する7つの方法を解説。大手キャリアからの乗り換え、セット割の活用、不要オプションの見直しなど具体的な手順を紹介します。",
};

const methods = [
  {
    step: 1,
    title: "大手キャリアから格安SIM・サブブランドに乗り換える",
    saving: "月3,000円〜5,000円の節約",
    description:
      "通信費を最も大きく削減できるのが、スマホの乗り換えです。ドコモ・au・ソフトバンクの大手キャリアの月額料金は7,000円〜8,000円程度。これをサブブランド（UQモバイル・ワイモバイル）や格安SIM（ahamo・povo・IIJmio等）に乗り換えるだけで、月額2,000円〜3,000円程度に抑えられます。通信品質もほぼ変わりません。",
    detail:
      "例えばドコモからahamoに乗り換えると、月額7,315円（eximo）→月額2,970円（ahamo 20GB）で、毎月4,345円の節約になります。年間で52,140円もの差額です。UQモバイルやワイモバイルは、大手キャリアと同じ回線（au回線・ソフトバンク回線）を使用しているため、通信品質はほぼ同等。店舗サポートも受けられるため、格安SIMに不安がある方にもおすすめです。",
    tips: [
      "MNP（番号ポータビリティ）で電話番号はそのまま引き継ぎ可能",
      "現在の契約更新月でなくても違約金は1,000円以下（2022年7月以降は原則0円）",
      "端末の分割払いが残っていても乗り換えは可能（残債は継続支払い）",
    ],
  },
  {
    step: 2,
    title: "スマホと光回線のセット割を活用する",
    saving: "月1,100円〜1,650円の節約（1人あたり）",
    description:
      "スマホと光回線をセットで契約することで、スマホの月額料金が永年割引されます。家族全員に適用されるため、家族が多いほどお得です。",
    detail:
      "ドコモユーザーならドコモ光、au・UQモバイルユーザーならauひかりまたはビッグローブ光、ソフトバンク・ワイモバイルユーザーならソフトバンク光を選ぶのが鉄則です。特にワイモバイルのシンプル2 Mプラン×ソフトバンク光の組み合わせは、セット割1,650円/月と最大の割引額を誇ります。格安SIM（ahamo・povo等）を使っている場合はセット割がないため、月額料金が最安のGMOとくとくBB光を選びましょう。",
    tips: [
      "セット割は申し込みが必要。光回線の契約だけでは自動適用されない場合あり",
      "家族分も含め、ショップまたはWebから申し込みを",
      "格安SIMユーザーはセット割よりも月額料金の安い光回線を優先",
    ],
  },
  {
    step: 3,
    title: "光回線を料金の安いサービスに乗り換える",
    saving: "月500円〜1,500円の節約",
    description:
      "フレッツ光を直接契約している場合や、月額料金の高い光回線を使っている場合は、より安いサービスへの乗り換えで節約できます。",
    detail:
      "フレッツ光（プロバイダ込みで月額6,000円前後）から、光コラボ（ドコモ光、ソフトバンク光など月額4,000〜5,700円程度）への「転用」は工事不要で簡単に切り替えられます。光コラボ同士の「事業者変更」も同様に工事不要。GMOとくとくBB光ならマンション月額3,773円と最安クラスで、契約期間の縛りもありません。",
    tips: [
      "フレッツ光からの「転用」は工事不要・通常1〜2週間で完了",
      "光コラボ同士の「事業者変更」も工事不要",
      "乗り換え先の光回線が違約金を負担してくれるキャンペーンを活用",
    ],
  },
  {
    step: 4,
    title: "不要なオプションを解約する",
    saving: "月300円〜1,000円の節約",
    description:
      "スマホや光回線には、契約時に加入した有料オプションが残っている場合があります。使っていないオプションを見直して解約しましょう。",
    detail:
      "よくある不要オプションの例: 端末保証（月額500円〜1,000円）、有料コンテンツサービス（月額300円〜500円）、固定電話オプション（月額550円）、セキュリティオプション（月額300円〜500円）。スマホのMy pageや光回線の契約者ページで、現在加入中のオプションを確認できます。契約時に「初月無料」で加入したまま解約を忘れているケースが非常に多いです。",
    tips: [
      "スマホのMy page（My docomo、My au等）でオプション一覧を確認",
      "光回線のプロバイダ管理画面でもオプションをチェック",
      "端末保証は購入から1年以上経過していれば不要なケースが多い",
    ],
  },
  {
    step: 5,
    title: "スマホのデータプランを見直す",
    saving: "月500円〜2,000円の節約",
    description:
      "実際の使用量に合ったデータプランに変更するだけで、毎月の料金を節約できます。自宅にWi-Fiがある場合、スマホのデータ使用量は意外と少ないかもしれません。",
    detail:
      "自宅に光回線のWi-Fi環境がある場合、外出時のみモバイルデータを使用するため、実際の使用量は3GB〜5GB程度で収まるケースが多いです。大容量プラン（20GB以上）を契約しているのに毎月5GB程度しか使っていないなら、小容量プラン（3GB〜5GB）に変更するだけで月額1,000円〜2,000円程度の節約になります。スマホの設定画面からデータ使用量を確認してみましょう。",
    tips: [
      "スマホの設定 > モバイルデータ通信 で使用量を確認",
      "自宅Wi-Fiに自動接続する設定にしておく",
      "動画のダウンロードはWi-Fi接続時に行う設定にする",
    ],
  },
  {
    step: 6,
    title: "キャッシュバック・キャンペーンを最大限活用する",
    saving: "実質月額1,000円〜3,000円の節約",
    description:
      "光回線やスマホの乗り換え時のキャッシュバックやキャンペーンを活用すれば、実質的な月額料金を大幅に下げられます。",
    detail:
      "光回線のキャッシュバックは30,000円〜72,000円と高額。例えばauひかりのキャッシュバック72,000円を2年間で割ると、実質的に月額3,000円の割引と同等です。ただし、キャッシュバックの申請時期（多くは開通後数ヶ月後）を忘れないよう、カレンダーにリマインダーを設定しておくことが重要です。また、新規申し込みより乗り換え（MNP）の方がキャンペーンが充実していることが多いです。",
    tips: [
      "キャッシュバックの申請時期をスマホのカレンダーに登録する",
      "有料オプション加入が条件の場合は、最低利用期間後に解約する",
      "代理店経由よりも公式サイト経由の方が条件が明確で安心な場合も",
    ],
  },
  {
    step: 7,
    title: "固定電話を解約する（またはIP電話に切り替える）",
    saving: "月1,500円〜2,000円の節約",
    description:
      "ほとんど使っていない固定電話を解約すれば、毎月の基本料金を節約できます。固定電話が必要な場合はIP電話（ひかり電話 月額550円）に切り替えるのも手です。",
    detail:
      "NTTの一般加入電話の基本料金は月額1,595円〜1,870円。これに加えてユニバーサル料金や通話料がかかるため、実際には月額2,000円前後の出費です。固定電話をほとんど使わないなら、解約して年間24,000円の節約に。どうしても固定電話番号が必要な場合は、光回線のオプション「ひかり電話」（月額550円）に切り替えれば、月額1,000円以上の節約になります。",
    tips: [
      "固定電話番号をひかり電話に引き継げるケースもある（番号ポータビリティ）",
      "FAXが必要な場合はインターネットFAXサービスも検討",
      "固定電話をやめてもスマホがあれば困ることは少ない",
    ],
  },
];

export default function CostSavingPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "通信費の節約方法7選" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
            2026年4月最新
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            通信費の節約方法7選
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">スマホ+ネットで月5,000円以上安くする</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto">
            スマホとインターネットの通信費を見直して、毎月5,000円以上の節約を実現する具体的な7つの方法を、効果が大きい順に解説します。
          </p>
        </div>
      </section>

      {/* 節約前後の比較 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            通信費の節約シミュレーション
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border-2 border-red-200 rounded-lg p-6 bg-red-50">
              <h3 className="text-lg font-bold text-red-600 mb-4">節約前（典型的なパターン）</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between"><span>大手キャリアスマホ</span><span className="font-bold">7,315円</span></li>
                <li className="flex justify-between"><span>フレッツ光+プロバイダ</span><span className="font-bold">6,050円</span></li>
                <li className="flex justify-between"><span>固定電話</span><span className="font-bold">1,870円</span></li>
                <li className="flex justify-between"><span>不要オプション</span><span className="font-bold">800円</span></li>
                <li className="flex justify-between border-t border-red-200 pt-3"><span className="font-bold">合計</span><span className="text-lg font-bold text-red-600">16,035円/月</span></li>
              </ul>
            </div>
            <div className="border-2 border-[var(--color-primary)] rounded-lg p-6 bg-[var(--color-primary-light)]">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-4">節約後（最適化パターン）</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between"><span>ワイモバイル（シンプル2 M）</span><span className="font-bold">2,365円</span></li>
                <li className="flex justify-between"><span>ソフトバンク光（マンション）</span><span className="font-bold">4,180円</span></li>
                <li className="flex justify-between"><span>おうち割光セット(A)</span><span className="font-bold text-[var(--color-primary)]">-1,650円</span></li>
                <li className="flex justify-between"><span>ひかり電話（必要な場合）</span><span className="font-bold">550円</span></li>
                <li className="flex justify-between border-t border-emerald-300 pt-3"><span className="font-bold">合計</span><span className="text-lg font-bold text-[var(--color-primary)]">5,445円/月</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
            <p className="text-sm text-[var(--color-text)]">
              毎月の節約額: <span className="text-2xl font-bold text-[var(--color-primary)]">10,590円</span>
              （年間 <span className="font-bold text-[var(--color-primary)]">127,080円</span> の節約）
            </p>
          </div>
        </div>
      </section>

      {/* 節約方法7選 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            通信費の節約方法7選
          </h2>
          <div className="space-y-8">
            {methods.map((method) => (
              <div key={method.step} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-4 bg-[var(--color-primary)]">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[var(--color-primary)] font-bold text-lg">
                    {method.step}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">{method.title}</h3>
                    <p className="text-xs text-emerald-100">{method.saving}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
                    {method.description}
                  </p>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-4">
                    {method.detail}
                  </p>
                  <div className="bg-[var(--color-section-bg)] rounded-lg p-4">
                    <h4 className="text-sm font-bold text-[var(--color-text)] mb-2">ポイント</h4>
                    <ul className="space-y-1">
                      {method.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[var(--color-text-light)]">
                          <span className="text-[var(--color-primary)] shrink-0 mt-0.5">&#10003;</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            まとめ：通信費節約のロードマップ
          </h2>
          <div className="bg-[var(--color-primary-light)] rounded-lg p-6 border border-[var(--color-primary)]/20">
            <ol className="space-y-3 text-sm text-[var(--color-text)]">
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0">1</span>
                <span>まずはスマホを格安SIM・サブブランドに乗り換える（効果最大）</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0">2</span>
                <span>光回線をスマホに合ったセット割対応の回線に乗り換える</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0">3</span>
                <span>不要なオプションを解約し、データプランを見直す</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0">4</span>
                <span>キャッシュバック・キャンペーンを活用して初期費用を回収する</span>
              </li>
            </ol>
            <p className="mt-4 text-sm text-[var(--color-text-light)]">
              この4ステップで、毎月5,000円〜10,000円の通信費削減が実現可能です。年間で6万円〜12万円の節約になります。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            最適な光回線を見つけましょう
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
              光回線ランキングを見る
            </Link>
            <Link href="/articles/smartphone-set/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white border border-white hover:bg-white/10 rounded-lg transition-colors">
              セット割ガイドを見る
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
