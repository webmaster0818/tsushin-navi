import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "光回線の速度比較ランキング｜実測値で選ぶ最速回線",
  description:
    "光回線の通信速度を実測値で比較したランキング。下り速度・上り速度・Ping値を一覧で比較し、オンラインゲームやテレワークに最適な光回線を紹介します。",
};

const speedRanking = [
  {
    rank: 1,
    name: "NURO光",
    maxSpeed: "下り最大2Gbps",
    downloadAvg: "590Mbps",
    uploadAvg: "560Mbps",
    pingAvg: "11ms",
    technology: "G-PON（独自回線）",
    description:
      "NURO光は実測値で下り平均590Mbpsと、光回線の中で最速クラスを誇ります。NTTのダークファイバーを利用した独自技術「G-PON」により、他のフレッツ光系回線とは異なる通信経路を使用。利用者が少ないため、夜間帯でも速度低下が起きにくいのが特徴です。10Gbpsプランも一部エリアで提供されており、さらなる高速通信を求める方にも対応。オンラインゲームのプレイヤーやストリーマーに圧倒的な人気を誇ります。Ping値も11msと低く、FPSなどの対戦ゲームでも快適にプレイできます。",
  },
  {
    rank: 2,
    name: "auひかり",
    maxSpeed: "下り最大1Gbps（10Gbpsプランあり）",
    downloadAvg: "520Mbps",
    uploadAvg: "490Mbps",
    pingAvg: "15ms",
    technology: "独自回線（KDDI）",
    description:
      "auひかりはKDDIの独自光ファイバー網を使用しており、NTTフレッツ光系の回線と比較して速度が安定しています。下り平均520Mbps、上り平均490Mbpsと上下ともに高速。独自回線のため利用者の集中による速度低下が起きにくく、夜間のゴールデンタイムでも安定した速度を維持できます。10Gbpsプランも一部エリアで提供開始されており、4K・8K動画の配信や大容量データの送受信にも対応。マンションタイプは建物内の配線方式によって速度が異なりますが、光ファイバー方式なら戸建てと同等の速度が期待できます。",
  },
  {
    rank: 3,
    name: "ソフトバンク光",
    maxSpeed: "下り最大1Gbps（10Gbpsプランあり）",
    downloadAvg: "310Mbps",
    uploadAvg: "280Mbps",
    pingAvg: "16ms",
    technology: "NTTフレッツ光（光コラボ）",
    description:
      "ソフトバンク光はNTTフレッツ光の回線を使用する光コラボですが、光BBユニットを利用したIPv6高速ハイブリッド接続により、フレッツ光系の中では比較的高速な通信が可能です。下り平均310Mbps、上り平均280Mbps。4K動画視聴やテレワークには十分な速度で、一般的な利用では不満を感じることは少ないでしょう。ただし、光BBユニットをレンタルせずにIPv4接続のみの場合、速度が大幅に低下する可能性があるため、必ず光BBユニットを利用しましょう。10Gbpsプランも対応エリアで提供されています。",
  },
  {
    rank: 4,
    name: "ドコモ光",
    maxSpeed: "下り最大1Gbps（10Gbpsプランあり）",
    downloadAvg: "270Mbps",
    uploadAvg: "250Mbps",
    pingAvg: "19ms",
    technology: "NTTフレッツ光（光コラボ）",
    description:
      "ドコモ光もNTTフレッツ光の回線を使用する光コラボです。プロバイダにGMOとくとくBBを選び、v6プラス接続を利用することで安定した速度が得られます。下り平均270Mbps、上り平均250Mbps。日常的な利用（動画視聴・SNS・テレワーク等）には十分な速度です。プロバイダの選択によって速度に差が出るため、v6プラスに対応したプロバイダ（GMOとくとくBB等）を選ぶことが重要です。",
  },
  {
    rank: 5,
    name: "GMOとくとくBB光",
    maxSpeed: "下り最大1Gbps",
    downloadAvg: "260Mbps",
    uploadAvg: "240Mbps",
    pingAvg: "18ms",
    technology: "NTTフレッツ光（光コラボ）",
    description:
      "GMOとくとくBB光は、v6プラス接続に標準対応しており、混雑時間帯でも安定した速度を維持できます。下り平均260Mbps、上り平均240Mbps。高性能Wi-Fiルーターが無料でレンタルできるため、追加費用なしで快適な通信環境を構築可能。月額料金の安さと速度のバランスが取れた回線で、コスパ重視の方におすすめです。",
  },
  {
    rank: 6,
    name: "So-net光",
    maxSpeed: "下り最大1Gbps",
    downloadAvg: "250Mbps",
    uploadAvg: "230Mbps",
    pingAvg: "17ms",
    technology: "NTTフレッツ光（光コラボ）",
    description:
      "So-net光はv6プラスに標準対応しており、安定した速度で利用できます。下り平均250Mbps。セキュリティソフト「S-SAFE」が無料で付属するため、安全にインターネットを利用したい方に向いています。",
  },
  {
    rank: 7,
    name: "ビッグローブ光",
    maxSpeed: "下り最大1Gbps",
    downloadAvg: "240Mbps",
    uploadAvg: "220Mbps",
    pingAvg: "18ms",
    technology: "NTTフレッツ光（光コラボ）",
    description:
      "ビッグローブ光はIPv6接続（IPoE方式）に対応しており、混雑時間帯でも比較的安定した速度を維持できます。下り平均240Mbps。auスマートバリュー対応の光回線の中では標準的な速度です。",
  },
  {
    rank: 8,
    name: "楽天ひかり",
    maxSpeed: "下り最大1Gbps",
    downloadAvg: "210Mbps",
    uploadAvg: "200Mbps",
    pingAvg: "21ms",
    technology: "NTTフレッツ光（光コラボ）",
    description:
      "楽天ひかりはIPv6（クロスパス）に対応していますが、実測値では他の光コラボと比較してやや遅い傾向があります。下り平均210Mbps。一般的なウェブ閲覧やSNS、動画視聴には問題ない速度ですが、速度を重視する方は他の選択肢も検討しましょう。楽天経済圏のメリット（SPU+4倍）と合わせて総合的に判断するのがおすすめです。",
  },
];

const usageSpeeds = [
  { usage: "メール・LINE", required: "1Mbps", comment: "どの回線でも快適" },
  { usage: "ウェブ閲覧・SNS", required: "10Mbps", comment: "どの回線でも快適" },
  { usage: "YouTube（1080p HD）", required: "5Mbps", comment: "どの回線でも快適" },
  { usage: "YouTube（4K）", required: "20Mbps", comment: "どの回線でも快適" },
  { usage: "Netflix（4K UHD）", required: "25Mbps", comment: "どの回線でも快適" },
  { usage: "Zoom（HD画質）", required: "3.8Mbps", comment: "どの回線でも快適" },
  { usage: "オンラインゲーム（FPS）", required: "100Mbps＋低Ping", comment: "NURO光・auひかりが最適" },
  { usage: "ゲーム配信", required: "上り50Mbps以上", comment: "NURO光・auひかりが最適" },
  { usage: "大容量ファイルのアップロード", required: "上り100Mbps以上", comment: "NURO光・auひかりが最適" },
];

export default function SpeedComparisonPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "光回線の速度比較ランキング" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
            2026年4月最新
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            光回線の速度比較ランキング
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">実測値で選ぶ最速回線</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto">
            光回線の通信速度を実測値（ユーザーの計測データ平均）で比較。下り・上り速度、Ping値をランキング形式で紹介します。
          </p>
        </div>
      </section>

      {/* 速度比較表 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            光回線 速度比較一覧表（実測値）
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold">順位</th>
                  <th className="px-3 py-3 text-left font-semibold">光回線</th>
                  <th className="px-3 py-3 text-right font-semibold">下り平均</th>
                  <th className="px-3 py-3 text-right font-semibold">上り平均</th>
                  <th className="px-3 py-3 text-right font-semibold">Ping値</th>
                  <th className="px-3 py-3 text-left font-semibold">回線種別</th>
                </tr>
              </thead>
              <tbody>
                {speedRanking.map((item, i) => (
                  <tr key={item.rank} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-3 py-3 font-bold text-[var(--color-primary)]">{item.rank}位</td>
                    <td className="px-3 py-3 font-bold">{item.name}</td>
                    <td className="px-3 py-3 text-right font-semibold text-[var(--color-primary)]">{item.downloadAvg}</td>
                    <td className="px-3 py-3 text-right">{item.uploadAvg}</td>
                    <td className="px-3 py-3 text-right">{item.pingAvg}</td>
                    <td className="px-3 py-3 text-xs">{item.technology}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 実測値は各種速度計測サイトのユーザーデータを参考にした目安値です。時間帯・地域・環境により変動します。（2026年4月時点）
          </p>
        </div>
      </section>

      {/* 各回線の詳細 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            各光回線の速度詳細
          </h2>
          <div className="space-y-6">
            {speedRanking.map((item) => (
              <div key={item.rank} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-3 bg-[var(--color-primary)]">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[var(--color-primary)] font-bold text-sm">
                    {item.rank}
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <span className="ml-auto text-sm font-bold text-white">下り{item.downloadAvg}</span>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">下り平均</span>
                      <p className="text-lg font-bold text-[var(--color-primary)]">{item.downloadAvg}</p>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">上り平均</span>
                      <p className="text-lg font-bold text-[var(--color-text)]">{item.uploadAvg}</p>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">Ping値</span>
                      <p className="text-lg font-bold text-[var(--color-text)]">{item.pingAvg}</p>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">最大速度</span>
                      <p className="text-sm font-semibold text-[var(--color-text)]">{item.maxSpeed}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 用途別必要速度 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            用途別に必要な通信速度の目安
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-4 py-3 text-left font-semibold">用途</th>
                  <th className="px-4 py-3 text-left font-semibold">必要速度</th>
                  <th className="px-4 py-3 text-left font-semibold">対応状況</th>
                </tr>
              </thead>
              <tbody>
                {usageSpeeds.map((item, i) => (
                  <tr key={i} className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}>
                    <td className="px-4 py-3 font-semibold">{item.usage}</td>
                    <td className="px-4 py-3">{item.required}</td>
                    <td className="px-4 py-3 text-[var(--color-text-light)]">{item.comment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-[var(--color-text-light)] leading-relaxed">
            ほとんどの用途で、下り100Mbps程度あれば快適に利用できます。200Mbps以上出ていれば、4K動画の視聴やテレワークも問題ありません。オンラインゲーム（特にFPS）は速度だけでなくPing値（応答速度）も重要で、20ms以下が理想です。
          </p>
        </div>
      </section>

      {/* 速度を上げるコツ */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            光回線の速度を改善する5つの方法
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "IPv6（IPoE方式）接続を利用する",
                detail: "従来のIPv4（PPPoE）は混雑しやすく速度低下の原因に。IPv6（IPoE方式）に切り替えると、混雑を回避して安定した速度で利用可能です。",
              },
              {
                title: "Wi-Fiルーターを最新のものにする",
                detail: "古いWi-Fiルーター（Wi-Fi 5以前）を使っていると速度のボトルネックに。Wi-Fi 6対応の最新ルーターに買い替えると、速度が大幅に改善するケースがあります。",
              },
              {
                title: "LANケーブルをCAT6以上にする",
                detail: "LANケーブルの規格がCAT5以下だと1Gbps対応していません。CAT6またはCAT6Aのケーブルに交換しましょう。",
              },
              {
                title: "ルーターの設置場所を最適化する",
                detail: "Wi-Fiルーターは部屋の中央付近、高い位置に設置するのが理想。壁や床に置くと電波が弱くなります。電子レンジなどの電波干渉を受ける機器から離しましょう。",
              },
              {
                title: "有線接続を利用する",
                detail: "速度を最大限に引き出したい場合は、LANケーブルでの有線接続がおすすめ。Wi-Fiより安定して高速な通信が可能です。特にオンラインゲームでは有線接続が推奨されます。",
              },
            ].map((tip, i) => (
              <div key={i} className="bg-white rounded-lg p-5 border border-[var(--color-border)]">
                <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold mr-2">
                    {i + 1}
                  </span>
                  {tip.title}
                </h3>
                <p className="text-sm text-[var(--color-text-light)] pl-8">{tip.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            料金とセット割も含めて比較するなら
          </h2>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
