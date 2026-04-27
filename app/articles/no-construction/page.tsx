import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "工事不要の光回線・WiFiおすすめ5選｜すぐ使えるインターネット",
  description:
    "工事不要ですぐに使えるインターネット回線を5つ厳選。ホームルーター・モバイルWiFiの月額料金・速度・データ制限を比較し、光回線との違いも解説します。",
};

const services = [
  {
    rank: 1,
    name: "ドコモ home 5G",
    type: "ホームルーター",
    monthlyFee: "4,950円",
    speed: "下り最大4.2Gbps（5G接続時）",
    speedActual: "下り平均: 150〜250Mbps",
    dataLimit: "無制限（直近3日間の大量通信で一時的な速度制限の可能性）",
    contractPeriod: "なし（端末代36ヶ月分割あり）",
    setCampaign: "ドコモスマホ セット割（home 5Gセット割）最大1,100円/月",
    features: [
      "ドコモの5G/4G回線を使用した高品質な通信",
      "コンセントに挿すだけですぐ使える",
      "ドコモスマホとのセット割に対応",
      "端末代実質無料（36ヶ月利用で月々サポート適用）",
    ],
    description:
      "ドコモ home 5Gは、工事不要のホームルーターの中で最もおすすめのサービスです。ドコモの5G/4G回線を使用しており、ホームルーターの中で最も通信品質が安定しています。下り最大4.2Gbps（5Gエリア）で、実測値でも150〜250Mbps程度と光回線に近い速度が出ることも。データ容量は無制限で、光回線の代わりとしても十分に使えます。ドコモスマホとのセット割も適用されるため、ドコモユーザーは特にお得。端末代は71,280円と高額ですが、36ヶ月利用で実質無料になります。ただし、36ヶ月以内に解約すると端末の残債が発生するため注意が必要です。",
  },
  {
    rank: 2,
    name: "WiMAX+5G（GMOとくとくBB）",
    type: "ホームルーター / モバイルルーター",
    monthlyFee: "初月〜35ヶ月: 3,762円〜 / 36ヶ月〜: 4,807円",
    speed: "下り最大4.2Gbps（5G接続時）",
    speedActual: "下り平均: 80〜180Mbps",
    dataLimit: "無制限（一定期間内の大量通信で一時的な速度制限あり）",
    contractPeriod: "2年（自動更新）",
    setCampaign: "auスマートバリュー・UQモバイル自宅セット割対応",
    features: [
      "ホームルーター・モバイルルーターを選べる",
      "au・UQモバイルとのセット割に対応",
      "最大40,000円キャッシュバック",
      "月額料金割引キャンペーン実施中",
    ],
    description:
      "WiMAX+5Gは、UQコミュニケーションズが提供するワイヤレスインターネットサービスです。ホームルーターだけでなく持ち運び可能なモバイルルーターも選べるのが特徴。GMOとくとくBBから申し込むと最大40,000円のキャッシュバックが受けられ、月額料金の割引キャンペーンも適用されます。auスマートバリューやUQモバイルの自宅セット割にも対応しているため、au・UQモバイルユーザーにおすすめ。ただし、通信速度はドコモ home 5Gやソフトバンクエアーと比較してやや不安定になりやすい傾向があります。",
  },
  {
    rank: 3,
    name: "ソフトバンクエアー",
    type: "ホームルーター",
    monthlyFee: "5,368円",
    speed: "下り最大2.1Gbps（5G接続時）",
    speedActual: "下り平均: 80〜150Mbps",
    dataLimit: "無制限（夜間に速度制限がかかる場合あり）",
    contractPeriod: "なし（端末代36ヶ月分割あり）",
    setCampaign: "おうち割 光セット対応（ソフトバンク・ワイモバイル最大1,650円/月割引）",
    features: [
      "コンセントに挿すだけで即日利用可能",
      "ソフトバンク・ワイモバイルとのセット割に対応",
      "25歳以下なら月額料金割引あり",
      "他社違約金負担キャンペーン",
    ],
    description:
      "ソフトバンクエアーは、ソフトバンクが提供するホームルーターです。最大の魅力は、ソフトバンク・ワイモバイルスマホとの「おうち割 光セット」が適用されること。ワイモバイルのシンプル2 M/Lプランなら最大1,650円/月の割引が受けられます。ソフトバンク光と同じセット割が工事なしで使えるのが大きなポイント。ただし、通信速度はドコモ home 5Gと比較してやや遅い傾向があり、特に夜間は速度制限がかかりやすいという口コミもあります。",
  },
  {
    rank: 4,
    name: "楽天ターボ",
    type: "ホームルーター",
    monthlyFee: "4,840円",
    speed: "下り最大2.14Gbps",
    speedActual: "下り平均: 50〜100Mbps",
    dataLimit: "無制限",
    contractPeriod: "なし（端末代48ヶ月分割あり）",
    setCampaign: "楽天モバイルとの併用でSPU+4倍",
    features: [
      "楽天回線を使用したホームルーター",
      "楽天モバイルとの併用でポイント還元アップ",
      "契約期間の縛りなし",
      "20,000ポイント還元キャンペーン",
    ],
    description:
      "楽天ターボは、楽天モバイルが提供するホームルーターサービスです。楽天モバイルとの併用でSPU+4倍になるため、楽天経済圏ユーザーにはメリットがあります。ただし、通信速度は他のホームルーターと比較して遅い傾向があり、実測値は下り50〜100Mbps程度。動画視聴やSNSなど一般的な利用には問題ありませんが、オンラインゲームや大容量ファイルのダウンロードには不向きです。端末代が48ヶ月の分割払いと長期のため、長く使う方向けです。",
  },
  {
    rank: 5,
    name: "ポケットWiFi（クラウドWiFi等）",
    type: "モバイルルーター",
    monthlyFee: "2,580円〜3,718円",
    speed: "下り最大150Mbps",
    speedActual: "下り平均: 20〜50Mbps",
    dataLimit: "20GB〜100GB（プランによる）",
    contractPeriod: "縛りなし（サービスによる）",
    setCampaign: "なし",
    features: [
      "持ち運びできるためどこでも使える",
      "月額料金が安い",
      "縛りなし・解約金なしのサービスも多い",
      "短期利用にも対応",
    ],
    description:
      "ポケットWiFi（モバイルルーター）は、外出先でも使えるのが最大のメリット。月額2,580円〜と料金も安く、短期間の利用にも適しています。ただし、通信速度は光回線やホームルーターと比較して大幅に遅く、データ容量にも制限があります。自宅での利用がメインなら、ホームルーターの方がコスパは良いでしょう。出張や旅行が多い方、外出先でも仕事をする必要がある方に向いています。",
  },
];

export default function NoConstructionPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "工事不要のネット回線おすすめ5選" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
            2026年4月最新
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            工事不要の光回線・WiFiおすすめ5選
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">すぐ使えるインターネット</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto">
            工事なし・届いたらすぐ使えるインターネット回線を厳選。ホームルーターとモバイルWiFiの料金・速度・特徴を比較します。
          </p>
        </div>
      </section>

      {/* 工事不要のネット回線とは */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            工事不要のネット回線の種類
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="border border-[var(--color-border)] rounded-lg p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-3">ホームルーター（据え置き型）</h3>
              <p className="text-sm text-[var(--color-text-light)] mb-3">コンセントに挿すだけで自宅にWi-Fi環境を構築。光回線に近い速度が出るモデルもあり、工事ができない物件に最適です。</p>
              <ul className="text-xs text-[var(--color-text-light)] space-y-1">
                <li>- 速度: ○（80〜250Mbps程度）</li>
                <li>- データ: 基本無制限</li>
                <li>- 持ち運び: ×（登録住所のみ）</li>
              </ul>
            </div>
            <div className="border border-[var(--color-border)] rounded-lg p-6">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-3">モバイルルーター（持ち運び型）</h3>
              <p className="text-sm text-[var(--color-text-light)] mb-3">バッテリー内蔵で外出先でも使える小型ルーター。料金が安く、短期利用にも適しています。</p>
              <ul className="text-xs text-[var(--color-text-light)] space-y-1">
                <li>- 速度: △（20〜50Mbps程度）</li>
                <li>- データ: 20GB〜100GB（プラン制）</li>
                <li>- 持ち運び: ○（どこでも使える）</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* おすすめ5選 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            工事不要のおすすめネット回線5選
          </h2>
          <div className="space-y-6">
            {services.map((service) => (
              <div key={service.rank} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-3 bg-[var(--color-primary)]">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[var(--color-primary)] font-bold text-sm">
                    {service.rank}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{service.name}</h3>
                    <span className="text-xs text-emerald-100">{service.type}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">月額料金</span>
                      <p className="text-sm font-bold text-[var(--color-primary)]">{service.monthlyFee}</p>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">実測速度</span>
                      <p className="text-sm font-semibold text-[var(--color-text)]">{service.speedActual}</p>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">データ制限</span>
                      <p className="text-sm text-[var(--color-text)]">{service.dataLimit}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <span className="text-xs text-[var(--color-text-light)]">セット割</span>
                    <p className="text-sm text-[var(--color-text)]">{service.setCampaign}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2 mb-4">
                    {service.features.map((feature, i) => (
                      <li key={i} className="text-xs bg-[var(--color-primary-light)] text-[var(--color-primary-dark)] px-2 py-1 rounded">
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed border-t border-[var(--color-border)] pt-4">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 光回線とホームルーターの比較 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            結局、光回線とホームルーターどちらを選ぶべき？
          </h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg p-6 border border-[var(--color-border)] space-y-4">
            <div>
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-2">光回線がおすすめな人</h3>
              <ul className="text-sm text-[var(--color-text-light)] space-y-1">
                <li>- 在宅ワーク・テレワークをする方</li>
                <li>- オンラインゲームや4K動画をよく視聴する方</li>
                <li>- 家族で複数デバイスを同時に使う方</li>
                <li>- 長期間（2年以上）同じ場所に住む予定の方</li>
              </ul>
            </div>
            <div>
              <h3 className="text-base font-bold text-[var(--color-accent)] mb-2">ホームルーターがおすすめな人</h3>
              <ul className="text-sm text-[var(--color-text-light)] space-y-1">
                <li>- 工事ができない物件に住んでいる方</li>
                <li>- すぐにネット環境が必要な方</li>
                <li>- 引越しが多い方・短期間の利用の方</li>
                <li>- ウェブ閲覧・SNS・動画視聴が中心の方</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            光回線も検討してみませんか？
          </h2>
          <p className="text-sm text-emerald-100 mb-6">
            工事可能な物件なら、光回線の方が速度・安定性ともに優れています。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
              光回線ランキングを見る
            </Link>
            <Link href="/articles/wifi-vs-hikari/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white border border-white hover:bg-white/10 rounded-lg transition-colors">
              WiFi vs 光回線を比較する
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
