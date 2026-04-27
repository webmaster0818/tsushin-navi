import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "WiFi(ポケット) vs 光回線｜一人暮らしにはどっちがいい？",
  description:
    "ポケットWiFi・ホームルーターと光回線を徹底比較。一人暮らしの方がどちらを選ぶべきか、月額料金・通信速度・データ制限・工事の有無など多角的に比較して解説します。",
};

const comparisonItems = [
  {
    category: "月額料金",
    hikari: "3,773円〜5,720円（マンション）",
    homeRouter: "4,840円〜5,368円",
    pocketWifi: "2,580円〜3,718円",
    winner: "ポケットWiFi",
    detail: "月額料金だけで見ればポケットWiFiが最安ですが、データ容量の制限があります。無制限で使いたい場合は光回線やホームルーターが候補に。光回線はGMOとくとくBB光（マンション3,773円）が最安クラスです。",
  },
  {
    category: "通信速度（実測値）",
    hikari: "210〜590Mbps",
    homeRouter: "50〜250Mbps",
    pocketWifi: "20〜50Mbps",
    winner: "光回線",
    detail: "通信速度では光回線が圧倒的に優位です。特にNURO光（590Mbps）やauひかり（520Mbps）は、ホームルーターの2〜10倍の速度。テレワークやオンラインゲームには光回線がおすすめです。",
  },
  {
    category: "通信の安定性",
    hikari: "非常に安定（有線接続）",
    homeRouter: "やや不安定（電波状況に依存）",
    pocketWifi: "不安定（電波・場所に依存）",
    winner: "光回線",
    detail: "光回線は光ファイバーケーブルで物理的に接続されているため、天候や周囲の環境に左右されません。ホームルーターやポケットWiFiはモバイル回線を使用するため、電波状況によって速度が大きく変動します。",
  },
  {
    category: "データ容量",
    hikari: "完全無制限",
    homeRouter: "実質無制限（大量通信で速度制限あり）",
    pocketWifi: "20GB〜100GB（プラン制）",
    winner: "光回線",
    detail: "光回線はデータ容量が完全に無制限。ホームルーターも基本無制限ですが、短期間に大量通信すると速度制限がかかる場合があります。ポケットWiFiは容量制限があるため、動画視聴が多い方には不向きです。",
  },
  {
    category: "工事の有無",
    hikari: "必要（2週間〜1ヶ月）",
    homeRouter: "不要（コンセントに挿すだけ）",
    pocketWifi: "不要（届いたらすぐ使える）",
    winner: "ホームルーター/ポケットWiFi",
    detail: "ホームルーターとポケットWiFiは工事不要で、届いたその日からインターネットが使えます。光回線は開通工事が必要で、申し込みから2週間〜1ヶ月（繁忙期は2ヶ月以上）かかります。",
  },
  {
    category: "持ち運び",
    hikari: "不可（自宅のみ）",
    homeRouter: "不可（登録住所のみ）",
    pocketWifi: "可能（どこでも使える）",
    winner: "ポケットWiFi",
    detail: "外出先でもインターネットを使いたい場合は、ポケットWiFi一択です。光回線とホームルーターは自宅でのみ利用可能。ただし、スマホのテザリングで代用できるケースも多いです。",
  },
  {
    category: "同時接続台数",
    hikari: "無制限（ルーター性能に依存）",
    homeRouter: "30〜60台程度",
    pocketWifi: "5〜15台程度",
    winner: "光回線",
    detail: "一人暮らしでも、スマホ・PC・タブレット・スマートTV・ゲーム機など、同時に接続するデバイスは意外と多いものです。光回線なら同時接続台数を気にする必要がありません。",
  },
  {
    category: "引越し時の対応",
    hikari: "移転手続き＋再工事が必要",
    homeRouter: "住所変更のみ",
    pocketWifi: "手続き不要",
    winner: "ポケットWiFi",
    detail: "引越しの多い一人暮らしにとって、光回線は移転手続きと再工事が必要なのがデメリット。ホームルーターは住所変更の手続きだけ、ポケットWiFiはそのまま持っていくだけです。",
  },
];

const scenarios = [
  {
    title: "テレワーク・在宅ワークがメイン",
    recommendation: "光回線",
    reason: "ビデオ会議やファイルのアップロード/ダウンロードには安定した高速回線が必須。ホームルーターでは回線が不安定になりやすく、大事なWeb会議中に回線が途切れるリスクがあります。",
  },
  {
    title: "動画視聴・ゲームが日課",
    recommendation: "光回線",
    reason: "4K動画の視聴やオンラインゲームには高速かつ安定した回線が必要。特にFPSなどの対戦ゲームはPing値（応答速度）が重要で、光回線（有線接続）が圧倒的に有利です。",
  },
  {
    title: "SNS・ウェブ閲覧が中心",
    recommendation: "ホームルーター or 光回線",
    reason: "SNSやウェブ閲覧が中心なら、ホームルーターでも十分快適。工事が面倒な場合はホームルーターでOK。ただし、料金はGMOとくとくBB光（マンション3,773円）の方が安いケースも。",
  },
  {
    title: "すぐにネット環境が必要",
    recommendation: "ホームルーター",
    reason: "光回線は開通まで最短でも2週間。すぐにネットが必要な場合はホームルーターが最適。ドコモ home 5Gなら通信品質も高く、光回線に近い使い心地です。",
  },
  {
    title: "1年以内に引越す予定がある",
    recommendation: "ホームルーター or ポケットWiFi",
    reason: "短期間の利用なら、工事不要で解約時のリスクが低いホームルーターまたはポケットWiFiがおすすめ。光回線は工事費の残債や違約金がかかる可能性があります。",
  },
  {
    title: "外出先でも使いたい",
    recommendation: "ポケットWiFi + 光回線（or テザリング）",
    reason: "外出先でもネットを使いたい場合はポケットWiFiが便利。ただし自宅での利用も多いなら、光回線+スマホのテザリングの方がトータルでは快適です。",
  },
  {
    title: "工事ができない物件に住んでいる",
    recommendation: "ホームルーター",
    reason: "管理会社やオーナーの許可が得られない場合は、工事不要のホームルーター一択。ドコモ home 5Gがおすすめです。",
  },
];

export default function WifiVsHikariPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "WiFi vs 光回線の比較" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
            2026年4月最新
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            WiFi(ポケット) vs 光回線
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">一人暮らしにはどっちがいい？</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto">
            ポケットWiFi・ホームルーター・光回線を徹底比較。一人暮らしの使い方に合わせた最適なインターネット回線の選び方を解説します。
          </p>
        </div>
      </section>

      {/* 3つの選択肢 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            インターネット回線の3つの選択肢
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="border-2 border-[var(--color-primary)] rounded-lg p-5 bg-[var(--color-primary-light)]">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-2">光回線</h3>
              <p className="text-sm text-[var(--color-text-light)] mb-3">光ファイバーケーブルを自宅に引き込んで使う固定回線。速度・安定性が最も優れている。</p>
              <p className="text-xs text-[var(--color-text-light)]">代表例: ドコモ光、auひかり、NURO光</p>
            </div>
            <div className="border border-[var(--color-border)] rounded-lg p-5">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-2">ホームルーター</h3>
              <p className="text-sm text-[var(--color-text-light)] mb-3">コンセントに挿すだけで自宅にWi-Fi環境を構築。工事不要で手軽に使える。</p>
              <p className="text-xs text-[var(--color-text-light)]">代表例: ドコモ home 5G、ソフトバンクエアー</p>
            </div>
            <div className="border border-[var(--color-border)] rounded-lg p-5">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-2">ポケットWiFi</h3>
              <p className="text-sm text-[var(--color-text-light)] mb-3">バッテリー内蔵の小型ルーター。外出先でも持ち運んで使える。</p>
              <p className="text-xs text-[var(--color-text-light)]">代表例: WiMAX、クラウドWiFi</p>
            </div>
          </div>
        </div>
      </section>

      {/* 比較表 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            光回線 vs ホームルーター vs ポケットWiFi 比較表
          </h2>
          <div className="space-y-6">
            {comparisonItems.map((item, index) => (
              <div key={index} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="px-6 py-3 bg-gray-50 border-b border-[var(--color-border)] flex items-center justify-between">
                  <h3 className="text-base font-bold text-[var(--color-text)]">{item.category}</h3>
                  <span className="text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] px-2 py-1 rounded">
                    有利: {item.winner}
                  </span>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div className="bg-[var(--color-primary-light)] rounded p-3">
                      <span className="text-xs font-semibold text-[var(--color-primary)]">光回線</span>
                      <p className="text-sm text-[var(--color-text)] mt-1">{item.hikari}</p>
                    </div>
                    <div className="bg-blue-50 rounded p-3">
                      <span className="text-xs font-semibold text-[var(--color-accent)]">ホームルーター</span>
                      <p className="text-sm text-[var(--color-text)] mt-1">{item.homeRouter}</p>
                    </div>
                    <div className="bg-orange-50 rounded p-3">
                      <span className="text-xs font-semibold text-orange-600">ポケットWiFi</span>
                      <p className="text-sm text-[var(--color-text)] mt-1">{item.pocketWifi}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* シーン別おすすめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            シーン別：あなたにおすすめの回線は？
          </h2>
          <div className="space-y-4">
            {scenarios.map((scenario, index) => (
              <div key={index} className="border border-[var(--color-border)] rounded-lg p-5">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-base font-bold text-[var(--color-text)]">{scenario.title}</h3>
                  <span className={`shrink-0 text-xs font-bold px-3 py-1 rounded-full ${
                    scenario.recommendation === "光回線"
                      ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
                      : scenario.recommendation.includes("ホームルーター")
                      ? "bg-blue-50 text-[var(--color-accent)]"
                      : "bg-orange-50 text-orange-600"
                  }`}>
                    {scenario.recommendation}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{scenario.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 結論 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            結論：一人暮らしには光回線がおすすめ
          </h2>
          <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              一人暮らしの方には、基本的に<strong>光回線</strong>をおすすめします。理由は以下の3つです。
            </p>
            <ol className="space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] font-bold shrink-0">1.</span>
                <span><strong>コスパが実は良い：</strong>GMOとくとくBB光はマンション月額3,773円で、ホームルーター（4,950円〜）より安い</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] font-bold shrink-0">2.</span>
                <span><strong>速度・安定性が圧倒的：</strong>テレワーク、動画、ゲームすべてにおいて光回線が最も快適</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] font-bold shrink-0">3.</span>
                <span><strong>セット割でスマホ代も節約：</strong>スマホとのセット割で毎月1,100円〜1,650円の追加節約が可能</span>
              </li>
            </ol>
            <p className="mt-4 text-sm text-[var(--color-text-light)]">
              工事ができない物件に住んでいる方や、すぐにネットが必要な方は、ドコモ home 5Gなどのホームルーターを検討しましょう。
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            光回線の詳細比較はこちら
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
              光回線ランキングを見る
            </Link>
            <Link href="/articles/living-alone/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white border border-white hover:bg-white/10 rounded-lg transition-colors">
              一人暮らし向け光回線5選
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
