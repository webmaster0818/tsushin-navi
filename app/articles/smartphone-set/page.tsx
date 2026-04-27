import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "光回線×スマホセット割完全ガイド｜キャリア別の最安組み合わせ",
  description:
    "ドコモ・au・ソフトバンク・格安SIMなどキャリア別に、光回線とのスマホセット割を徹底解説。最大1,100円/月の割引を家族全員に適用して通信費を大幅に節約する方法を紹介します。",
};

const carrierSets = [
  {
    carrier: "ドコモ",
    hikari: "ドコモ光",
    discount: "最大1,100円/月",
    target: "eximo・irumo（0.5GBプランを除く）",
    scope: "家族全員（離れて暮らす家族も対象）",
    conditions: "ドコモ光の契約 + ドコモのギガプラン利用",
    annualSaving: "最大13,200円/人（家族4人なら年間52,800円）",
    description:
      "ドコモ光セット割は、ドコモのスマホユーザーが光回線をドコモ光にすることで、スマホ料金から毎月最大1,100円が永年割引される制度です。最大の魅力は、主回線だけでなく「ファミリー割引」グループ内の家族全員が対象になること。離れて暮らす家族も含め、最大20回線まで割引が適用されます。eximoプランなら1,100円/月、irumoの3GBプランなら1,100円/月の割引です（irumo 0.5GBプランは対象外）。例えば、家族4人全員がeximoプランを使っている場合、セット割だけで毎月4,400円、年間52,800円もの節約になります。ドコモ光はNTTフレッツ光の回線を使用しているため全国で利用可能。さらに工事費が「完全無料」で、途中解約しても工事費の残債が発生しません。これはドコモ光だけの大きなメリットです。",
  },
  {
    carrier: "au",
    hikari: "auひかり / ビッグローブ光 / So-net光",
    discount: "最大1,100円/月",
    target: "使い放題MAX・スマホミニプラン等",
    scope: "家族最大10回線",
    conditions: "対象の光回線 + auスマホ利用 + 光電話加入（月額550円）",
    annualSaving: "最大13,200円/人（家族4人なら年間52,800円）",
    description:
      "auスマートバリューは、auスマホと対象の光回線をセットで契約することで、auスマホの月額料金から最大1,100円が永年割引される制度です。対象の光回線はauひかりだけでなく、ビッグローブ光、So-net光、eo光、コミュファ光など幅広い選択肢があります。適用にはひかり電話（月額550円）の加入が条件ですが、セット割の割引額（最大1,100円）の方が大きいため実質的にプラスになります。使い放題MAXプランなら1,100円/月、スマホミニプラン5G/4Gなら550円/月の割引。家族最大10回線まで適用されるため、家族でauを使っている世帯ほどお得です。auひかりが提供エリア外でも、ビッグローブ光やSo-net光でauスマートバリューが使えるので安心です。",
  },
  {
    carrier: "UQモバイル",
    hikari: "auひかり / ビッグローブ光 / So-net光",
    discount: "最大1,100円/月",
    target: "トクトクプラン・ミニミニプラン",
    scope: "家族最大10回線",
    conditions: "対象の光回線 + UQモバイル利用 + 光電話加入（月額550円）",
    annualSaving: "最大13,200円/人",
    description:
      "UQモバイルの「自宅セット割 インターネットコース」は、auスマートバリューと同様の仕組みで、UQモバイルのスマホ料金から最大1,100円が割引される制度です。トクトクプランなら1,100円/月、ミニミニプランなら1,100円/月の割引が適用されます。UQモバイルは格安SIM並みの料金でありながら、au回線の安定した通信品質を利用できるのが特徴。セット割を適用すれば、トクトクプラン（1GB以下）は月額990円、ミニミニプラン（4GB）は月額1,078円で利用可能です。光回線とスマホのトータルコストを最小限に抑えたい方には、UQモバイル＋auひかり（またはビッグローブ光）の組み合わせが非常におすすめです。",
  },
  {
    carrier: "ソフトバンク",
    hikari: "ソフトバンク光 / NURO光",
    discount: "最大1,100円/月",
    target: "データプランメリハリ無制限+等",
    scope: "家族最大10回線",
    conditions: "対象の光回線 + ソフトバンクスマホ + オプションパック加入（月額550円）",
    annualSaving: "最大13,200円/人（家族4人なら年間52,800円）",
    description:
      "ソフトバンクの「おうち割 光セット」は、ソフトバンクスマホとソフトバンク光（またはNURO光）をセットで契約することで、スマホ料金から最大1,100円が永年割引される制度です。データプランメリハリ無制限+なら1,100円/月の割引。適用にはオプションパック（月額550円、光BBユニット・Wi-Fiマルチパック・ひかり電話のセット）への加入が必要ですが、光BBユニットはIPv6高速通信に必要な機器なので実質的に必要なものです。NURO光でもおうち割光セットが適用されるため、通信速度を重視するソフトバンクユーザーはNURO光との組み合わせも検討してみてください。",
  },
  {
    carrier: "ワイモバイル",
    hikari: "ソフトバンク光",
    discount: "最大1,650円/月",
    target: "シンプル2 S/M/L",
    scope: "家族最大10回線",
    conditions: "ソフトバンク光 + ワイモバイル + オプションパック加入（月額550円）",
    annualSaving: "最大19,800円/人",
    description:
      "ワイモバイルの「おうち割 光セット(A)」は、ソフトバンク光とセットで契約することで、ワイモバイルの月額料金から最大1,650円が割引される制度です。シンプル2 Sプラン（4GB）なら1,100円/月、シンプル2 M（20GB）・Lプラン（30GB）なら1,650円/月の割引が適用されます。特にシンプル2 Mプランの場合、基本料金4,015円からおうち割1,650円が引かれ、月額2,365円で20GBが使えます。これは格安SIMの中でもトップクラスのコスパです。ワイモバイル×ソフトバンク光の組み合わせは、通信品質を維持しながら通信費を最大限に抑えたい方に最もおすすめできる組み合わせです。",
  },
  {
    carrier: "楽天モバイル",
    hikari: "楽天ひかり",
    discount: "SPU+4倍（直接割引なし）",
    target: "Rakuten最強プラン",
    scope: "契約者本人",
    conditions: "楽天ひかり + 楽天モバイル利用",
    annualSaving: "楽天市場での購入額に応じて変動",
    description:
      "楽天モバイルと楽天ひかりの組み合わせは、直接的なスマホ料金の割引はありませんが、楽天市場でのSPU（スーパーポイントアッププログラム）が+4倍になります。楽天モバイルのRakuten最強プランは3GBまで1,078円、20GBまで2,178円、無制限3,278円と格安。楽天ひかりの月額料金（マンション4,180円・戸建て5,280円）と合わせても、トータルの通信費は抑えられます。楽天市場で毎月3万円買い物する場合、+4倍のポイントで毎月約1,200円分のポイントが追加で貯まり、実質的なセット割と同等の効果があります。楽天経済圏を活用している方には最適な組み合わせです。",
  },
  {
    carrier: "格安SIM（ahamo・povo・LINEMO等）",
    hikari: "GMOとくとくBB光",
    discount: "セット割なし（月額料金で勝負）",
    target: "各格安SIMプラン",
    scope: "-",
    conditions: "-",
    annualSaving: "月額料金の安さでカバー",
    description:
      "ahamo・povo・LINEMOなどの格安プランや、IIJmio・mineo等の格安SIMはほとんどの光回線とのセット割がありません。このような場合は、月額料金自体が安い光回線を選ぶのがベストです。GMOとくとくBB光はマンション月額3,773円・戸建て月額4,818円と業界最安クラスで、契約期間の縛りもなし。セット割がなくてもトータルコストで大手キャリア+セット割と同等かそれ以上に安くなるケースが多いです。例えば、ahamo（月額2,970円）+GMOとくとくBB光（マンション月額3,773円）=月額6,743円で、20GB+光回線が利用可能。これは大手キャリア+光回線+セット割よりも安いケースがほとんどです。",
  },
];

const totalCostComparison = [
  {
    pattern: "ドコモ eximo + ドコモ光（マンション）",
    smartphoneFee: "7,315円",
    hikariFeee: "4,400円",
    setDiscount: "-1,100円",
    total: "10,615円/月",
  },
  {
    pattern: "au 使い放題MAX + auひかり（マンション）",
    smartphoneFee: "7,238円",
    hikariFeee: "4,180円",
    setDiscount: "-1,100円",
    total: "10,318円/月",
  },
  {
    pattern: "ワイモバイル シンプル2 M + ソフトバンク光（マンション）",
    smartphoneFee: "4,015円",
    hikariFeee: "4,180円",
    setDiscount: "-1,650円",
    total: "6,545円/月",
  },
  {
    pattern: "UQモバイル ミニミニ + auひかり（マンション）",
    smartphoneFee: "2,365円",
    hikariFeee: "4,180円",
    setDiscount: "-1,100円",
    total: "5,445円/月",
  },
  {
    pattern: "ahamo 20GB + GMOとくとくBB光（マンション）",
    smartphoneFee: "2,970円",
    hikariFeee: "3,773円",
    setDiscount: "なし",
    total: "6,743円/月",
  },
  {
    pattern: "楽天モバイル 3GB + 楽天ひかり（マンション）",
    smartphoneFee: "1,078円",
    hikariFeee: "4,180円",
    setDiscount: "SPU+4倍",
    total: "5,258円/月",
  },
];

export default function SmartphoneSetPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "光回線×スマホセット割完全ガイド" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
              2026年4月最新
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
              光回線×スマホセット割完全ガイド
              <br className="hidden sm:block" />
              <span className="text-[var(--color-primary)]">キャリア別の最安組み合わせ</span>
            </h1>
            <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
              スマホと光回線のセット割を活用すれば、毎月のスマホ代が最大1,650円割引。キャリア別の最安の組み合わせと、セット割の適用条件を詳しく解説します。
            </p>
          </div>
        </div>
      </section>

      {/* セット割とは */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            スマホセット割とは？
          </h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-6 mb-8">
            <p className="text-[var(--color-text)] leading-relaxed">
              スマホセット割とは、特定のスマホキャリアと光回線をセットで契約することで、スマホの月額料金が割引される制度です。
              例えば、ドコモのスマホを使っている方がドコモ光を契約すると、スマホ料金から毎月最大1,100円が割引されます。
              この割引は<strong>家族全員</strong>に適用されるため、家族4人なら毎月最大4,400円、年間52,800円もの節約になります。
            </p>
          </div>

          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">セット割の3つのメリット</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">永年割引</div>
              <p className="text-sm text-[var(--color-text-light)]">一度適用されれば、契約を続ける限りずっと割引が続きます。期間限定ではありません。</p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">家族全員</div>
              <p className="text-sm text-[var(--color-text-light)]">同じキャリアを使っている家族全員に割引が適用されます。離れて暮らす家族もOK。</p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <div className="text-2xl font-bold text-[var(--color-primary)] mb-2">最大1,650円</div>
              <p className="text-sm text-[var(--color-text-light)]">ワイモバイル×ソフトバンク光なら最大1,650円/月の割引。年間で約2万円の節約に。</p>
            </div>
          </div>
        </div>
      </section>

      {/* キャリア別セット割詳細 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            キャリア別セット割の詳細
          </h2>
          <div className="space-y-8">
            {carrierSets.map((set, index) => (
              <div key={index} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="bg-[var(--color-primary)] px-6 py-3">
                  <h3 className="text-lg font-bold text-white">{set.carrier}のセット割</h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">対象光回線</span>
                      <p className="text-sm font-bold text-[var(--color-text)]">{set.hikari}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">割引額</span>
                      <p className="text-sm font-bold text-[var(--color-primary)]">{set.discount}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">対象プラン</span>
                      <p className="text-sm text-[var(--color-text)]">{set.target}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">適用範囲</span>
                      <p className="text-sm text-[var(--color-text)]">{set.scope}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">適用条件</span>
                      <p className="text-sm text-[var(--color-text)]">{set.conditions}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[var(--color-text-light)]">年間節約額</span>
                      <p className="text-sm font-bold text-[var(--color-primary)]">{set.annualSaving}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed border-t border-[var(--color-border)] pt-4">
                    {set.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* トータルコスト比較表 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            キャリア別トータルコスト比較（マンション・1人分）
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">組み合わせ</th>
                  <th className="px-3 py-3 text-right font-semibold">スマホ</th>
                  <th className="px-3 py-3 text-right font-semibold">光回線</th>
                  <th className="px-3 py-3 text-right font-semibold">セット割</th>
                  <th className="px-3 py-3 text-right font-semibold">合計</th>
                </tr>
              </thead>
              <tbody>
                {totalCostComparison.map((row, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 text-[var(--color-text)]">{row.pattern}</td>
                    <td className="px-3 py-3 text-right text-[var(--color-text)]">{row.smartphoneFee}</td>
                    <td className="px-3 py-3 text-right text-[var(--color-text)]">{row.hikariFeee}</td>
                    <td className="px-3 py-3 text-right text-[var(--color-primary)] font-bold">{row.setDiscount}</td>
                    <td className="px-3 py-3 text-right font-bold text-[var(--color-text)]">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込表示です。光電話やオプション料金は含まれていない場合があります。（2026年4月時点）
          </p>
        </div>
      </section>

      {/* まとめ・結論 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            まとめ：キャリア別おすすめの組み合わせ
          </h2>
          <div className="bg-white rounded-lg border border-[var(--color-border)] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">1</span>
              <p className="text-sm text-[var(--color-text)]"><strong>コスパ最強:</strong> ワイモバイル × ソフトバンク光（月額合計6,545円で20GB+光回線）</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">2</span>
              <p className="text-sm text-[var(--color-text)]"><strong>最安:</strong> UQモバイル × auひかり（月額合計5,445円で4GB+光回線）</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">3</span>
              <p className="text-sm text-[var(--color-text)]"><strong>楽天経済圏:</strong> 楽天モバイル × 楽天ひかり（月額合計5,258円+ポイント還元）</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">4</span>
              <p className="text-sm text-[var(--color-text)]"><strong>格安SIM派:</strong> ahamo × GMOとくとくBB光（月額合計6,743円で20GB+光回線・縛りなし）</p>
            </div>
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
            各光回線の月額料金・速度・キャッシュバックを詳しく比較できます。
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
