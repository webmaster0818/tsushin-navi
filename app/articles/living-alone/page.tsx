import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "一人暮らしの光回線おすすめ5選｜マンション・アパート向け",
  description:
    "一人暮らし向けの光回線を5つ厳選して紹介。マンション・アパートの月額料金を比較し、コスパ最強の光回線の選び方を解説。工事不要のホームルーターとの比較も。",
};

const recommendations = [
  {
    rank: 1,
    name: "GMOとくとくBB光",
    monthlyFee: "3,773円",
    speed: "最大1Gbps（実測: 260Mbps）",
    point: "業界最安＆縛りなし",
    description:
      "一人暮らしの方に最もおすすめなのがGMOとくとくBB光です。マンションタイプ月額3,773円は業界最安クラス。しかも契約期間の縛りがなく、いつ解約しても違約金0円。引越しの可能性がある一人暮らしにぴったりです。格安SIM（ahamo、povo、IIJmioなど）を使っている方は、セット割が不要なためこの回線が最もコスパが良くなります。v6プラス対応で速度も安定しており、Wi-Fiルーターも無料でレンタルできるため追加費用がかかりません。",
  },
  {
    rank: 2,
    name: "ドコモ光",
    monthlyFee: "4,400円",
    speed: "最大1Gbps（実測: 270Mbps）",
    point: "ドコモユーザー必須",
    description:
      "ドコモのスマホを使っている一人暮らしの方はドコモ光一択です。セット割でスマホ代から毎月最大1,100円割引されるため、光回線の実質月額は3,300円相当に。さらに工事費が完全無料で、途中解約しても工事費の残債が発生しません。一人暮らしは引越しの可能性もあるため、この「完全無料」は大きなメリットです。GMOとくとくBBプロバイダを選べば最大65,000円のキャッシュバックも受けられます。",
  },
  {
    rank: 3,
    name: "ソフトバンク光",
    monthlyFee: "4,180円",
    speed: "最大1Gbps（実測: 310Mbps）",
    point: "ワイモバイルとの組み合わせがコスパ最強",
    description:
      "ソフトバンクまたはワイモバイルを使っている一人暮らしの方におすすめ。特にワイモバイルのシンプル2 Mプラン（20GB）との組み合わせなら、おうち割光セット(A)で1,650円割引。スマホ+光回線の合計が月額6,545円で済みます。他社からの乗り換えなら違約金を全額負担してもらえるため、現在の回線に不満がある方にも最適。開通前にWi-Fi機器を無料レンタルしてくれるので、ネットが使えない期間がないのも嬉しいポイントです。",
  },
  {
    rank: 4,
    name: "auひかり",
    monthlyFee: "4,180円〜",
    speed: "最大1Gbps（実測: 520Mbps）",
    point: "速度重視のau・UQモバイルユーザー",
    description:
      "通信速度を重視する一人暮らしの方にはauひかりがおすすめ。独自回線のため夜間でも速度が安定しており、実測値は下り平均520Mbpsと他社を圧倒しています。au・UQモバイルユーザーならセット割で毎月最大1,100円割引。ただし、マンションタイプは建物に設備が導入されている必要があり、利用できない場合もあるため事前に確認が必要です。",
  },
  {
    rank: 5,
    name: "NURO光",
    monthlyFee: "5,200円（2ギガ）",
    speed: "最大2Gbps（実測: 590Mbps）",
    point: "最速の光回線を求める方に",
    description:
      "通信速度を最も重視する一人暮らしの方にはNURO光がおすすめ。下り最大2Gbps、実測値590Mbpsは業界トップクラス。月額5,200円でWi-Fiルーターやセキュリティソフトも無料。ただし、マンションタイプの月額料金は戸建てと同じ5,200円（NURO光 for マンション導入済み物件なら2,090円〜）と、他社のマンションタイプより高め。提供エリアも限定的なため、まずはエリア確認が必須です。",
  },
];

export default function LivingAlonePage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "一人暮らしの光回線おすすめ5選" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
            2026年4月最新
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            一人暮らしの光回線おすすめ5選
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">マンション・アパート向け</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto">
            一人暮らしのマンション・アパートに最適な光回線を厳選。月額料金・速度・セット割を比較して、あなたに合った最安の光回線を見つけましょう。
          </p>
        </div>
      </section>

      {/* 選び方のポイント */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            一人暮らしの光回線を選ぶ3つのポイント
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">1. マンションの対応状況</h3>
              <p className="text-sm text-[var(--color-text-light)]">
                マンション・アパートでは、建物に光回線の設備が導入されている必要があります。入居前に管理会社に確認しましょう。NTTフレッツ光系（ドコモ光・ソフトバンク光等）は多くのマンションで利用可能です。
              </p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">2. スマホとのセット割</h3>
              <p className="text-sm text-[var(--color-text-light)]">
                一人暮らしでも、スマホのセット割は効果的です。月額1,100円の割引は年間13,200円に。格安SIMユーザーは月額料金が安い回線を選ぶのがベスト。
              </p>
            </div>
            <div className="bg-[var(--color-section-bg)] rounded-lg p-5 border border-[var(--color-border)]">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">3. 契約期間の縛り</h3>
              <p className="text-sm text-[var(--color-text-light)]">
                引越しの可能性がある一人暮らしは、契約期間の縛りと解約金を要チェック。GMOとくとくBB光は縛りなし・解約金0円で、引越し時のリスクが最も低いです。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* おすすめ5選 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            一人暮らしにおすすめの光回線5選
          </h2>
          <div className="space-y-6">
            {recommendations.map((rec) => (
              <div key={rec.rank} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="flex items-center gap-3 bg-[var(--color-primary)] px-6 py-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[var(--color-primary)] font-bold text-sm">
                    {rec.rank}
                  </span>
                  <h3 className="text-lg font-bold text-white">{rec.name}</h3>
                  <span className="ml-auto text-xs bg-white/20 text-white px-2 py-1 rounded">{rec.point}</span>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">月額料金（マンション）</span>
                      <p className="text-lg font-bold text-[var(--color-primary)]">{rec.monthlyFee}</p>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">通信速度</span>
                      <p className="text-sm font-bold text-[var(--color-text)]">{rec.speed}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                    {rec.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 光回線 vs ホームルーター */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            一人暮らし：光回線 vs ホームルーター
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left">比較項目</th>
                  <th className="px-4 py-3 text-left">光回線</th>
                  <th className="px-4 py-3 text-left">ホームルーター</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)]">
                  <td className="px-4 py-3 font-semibold">月額料金</td>
                  <td className="px-4 py-3">3,773円〜5,200円</td>
                  <td className="px-4 py-3">4,950円〜5,368円</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold">通信速度</td>
                  <td className="px-4 py-3 text-[var(--color-primary)] font-bold">安定して高速（200〜600Mbps）</td>
                  <td className="px-4 py-3">時間帯により変動（30〜200Mbps）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)]">
                  <td className="px-4 py-3 font-semibold">データ制限</td>
                  <td className="px-4 py-3 text-[var(--color-primary)] font-bold">完全無制限</td>
                  <td className="px-4 py-3">実質無制限（大量通信時に速度制限の可能性）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-section-bg)]">
                  <td className="px-4 py-3 font-semibold">工事</td>
                  <td className="px-4 py-3">必要（2週間〜1ヶ月）</td>
                  <td className="px-4 py-3 text-[var(--color-primary)] font-bold">不要（届いたらすぐ使える）</td>
                </tr>
                <tr className="border-b border-[var(--color-border)]">
                  <td className="px-4 py-3 font-semibold">引越し時</td>
                  <td className="px-4 py-3">移転手続き・再工事が必要</td>
                  <td className="px-4 py-3 text-[var(--color-primary)] font-bold">住所変更のみ</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">おすすめな人</td>
                  <td className="px-4 py-3">動画・ゲームをよく使う/在宅ワーク</td>
                  <td className="px-4 py-3">すぐネットが必要/短期間の利用</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-[var(--color-text-light)] leading-relaxed">
            結論として、自宅で頻繁にインターネットを使う一人暮らしの方は<strong>光回線</strong>がおすすめです。通信速度が安定しており、データ容量も完全無制限。テレワークやオンラインゲーム、4K動画の視聴も快適です。一方、すぐにネット環境が必要な方や、工事ができない物件に住んでいる方はホームルーターが便利です。
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            光回線の詳細比較をチェック
          </h2>
          <p className="text-sm text-emerald-100 mb-6">
            8社の光回線を月額料金・速度・キャッシュバックで徹底比較しています。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
              光回線ランキングを見る
            </Link>
            <Link href="/articles/no-construction/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white border border-white hover:bg-white/10 rounded-lg transition-colors">
              工事不要の回線を見る
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
