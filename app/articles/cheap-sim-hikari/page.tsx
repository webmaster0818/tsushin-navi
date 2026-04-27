import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "格安SIM×光回線の安い組み合わせ10選｜セット割で節約",
  description:
    "格安SIMと光回線の最安の組み合わせ10選を紹介。UQモバイル・ワイモバイル・IIJmio・mineoなどとセット割が使える光回線、セット割なしでも安い組み合わせを解説します。",
};

const combinations = [
  {
    sim: "UQモバイル（ミニミニプラン 4GB）",
    simFee: "2,365円（割引後1,078円）",
    hikari: "auひかり（マンション）",
    hikariFee: "4,180円",
    setDiscount: "1,100円/月＋au PAYカード割187円/月",
    totalFee: "5,258円/月〜",
    description:
      "UQモバイルとauひかりの組み合わせは、格安SIM×光回線の中で最もコスパが良い組み合わせの一つです。自宅セット割で1,100円割引、au PAYカード割で187円割引が適用され、UQモバイルのミニミニプラン（4GB）が月額1,078円で利用可能。auひかりは独自回線で速度も安定しており、通信品質と価格のバランスが優れています。",
  },
  {
    sim: "UQモバイル（トクトクプラン 15GB）",
    simFee: "3,465円（割引後2,178円）",
    hikari: "ビッグローブ光（マンション）",
    hikariFee: "4,378円",
    setDiscount: "1,100円/月＋au PAYカード割187円/月",
    totalFee: "6,556円/月〜",
    description:
      "auひかりが提供エリア外の場合、ビッグローブ光でもUQモバイルの自宅セット割が使えます。ビッグローブ光はNTTフレッツ光回線を使用しているため全国で利用可能。引越し時の移転工事費が無料になるメリットもあり、転勤が多い方にもおすすめです。",
  },
  {
    sim: "ワイモバイル（シンプル2 M 20GB）",
    simFee: "4,015円（割引後2,365円）",
    hikari: "ソフトバンク光（マンション）",
    hikariFee: "4,180円",
    setDiscount: "1,650円/月",
    totalFee: "6,545円/月",
    description:
      "ワイモバイルとソフトバンク光の組み合わせは、20GBの大容量が使えて月額6,545円。おうち割光セット(A)で1,650円割引と、セット割の割引額が最も大きいのが特徴。通信品質もソフトバンク回線で安定しており、コスパと品質のバランスが抜群です。",
  },
  {
    sim: "ワイモバイル（シンプル2 S 4GB）",
    simFee: "2,365円（割引後1,265円）",
    hikari: "ソフトバンク光（マンション）",
    hikariFee: "4,180円",
    setDiscount: "1,100円/月",
    totalFee: "5,445円/月",
    description:
      "データ通信量が少ない方は、ワイモバイルのシンプル2 Sプラン（4GB）がおすすめ。おうち割光セット(A)で1,100円割引が適用され、スマホ+光回線の合計が月額5,445円。光回線の速度でWi-Fiを使えるため、自宅ではデータ容量を節約できます。",
  },
  {
    sim: "ahamo（20GB）",
    simFee: "2,970円",
    hikari: "GMOとくとくBB光（マンション）",
    hikariFee: "3,773円",
    setDiscount: "なし",
    totalFee: "6,743円/月",
    description:
      "ahamoはセット割の対象外ですが、月額2,970円で20GB+5分かけ放題という優れたコスパ。光回線はセット割がないため、月額料金が最安のGMOとくとくBB光を選ぶのがベスト。縛りなし・解約金なしで、トータルコストも抑えられます。",
  },
  {
    sim: "povo2.0（トッピング制）",
    simFee: "0円〜（基本料金）",
    hikari: "GMOとくとくBB光（マンション）",
    hikariFee: "3,773円",
    setDiscount: "なし",
    totalFee: "3,773円/月〜",
    description:
      "povo2.0は基本料金0円でトッピング（データ追加）制。自宅にいる時間が長くWi-Fiメインの方なら、povo2.0+GMOとくとくBB光で月額3,773円から利用可能。外出時に必要な分だけデータをトッピングすれば、圧倒的な低コストを実現できます。",
  },
  {
    sim: "IIJmio（ギガプラン 5GB）",
    simFee: "990円",
    hikari: "IIJmioひかり（マンション）",
    hikariFee: "4,356円",
    setDiscount: "660円/月（mio割）",
    totalFee: "4,686円/月",
    description:
      "IIJmioとIIJmioひかりのセット「mio割」で月額660円割引。IIJmioのギガプラン5GBは月額990円と格安SIMの中でも最安クラス。合計月額4,686円で5GB+光回線が使えるコスパの高い組み合わせです。ただし、IIJmioひかりの月額料金がやや高めなのがネック。",
  },
  {
    sim: "IIJmio（ギガプラン 5GB）",
    simFee: "990円",
    hikari: "GMOとくとくBB光（マンション）",
    hikariFee: "3,773円",
    setDiscount: "なし",
    totalFee: "4,763円/月",
    description:
      "IIJmioをmio割なしで使う場合、光回線を月額の安いGMOとくとくBB光にした方がトータルでは安くなるケースもあります。mio割（660円割引）を適用したIIJmioひかりとの差額はわずか77円で、縛りなしのGMOとくとくBB光の方が自由度が高いです。",
  },
  {
    sim: "mineo（マイピタ 10GB）",
    simFee: "1,958円",
    hikari: "eo光（マンション・関西限定）",
    hikariFee: "3,876円〜",
    setDiscount: "330円/月",
    totalFee: "5,504円/月〜",
    description:
      "mineoとeo光のセットで月額330円割引。関西エリア限定ですが、eo光は独自回線で通信速度が安定しており、月額料金も安め。mineoは10GBで1,958円とコスパが良く、関西在住の方にはおすすめの組み合わせです。",
  },
  {
    sim: "楽天モバイル（3GBまで）",
    simFee: "1,078円",
    hikari: "楽天ひかり（マンション）",
    hikariFee: "4,180円",
    setDiscount: "SPU+4倍（直接割引なし）",
    totalFee: "5,258円/月",
    description:
      "楽天モバイルと楽天ひかりの組み合わせは、直接的な割引はありませんがSPU+4倍でポイント還元が充実。楽天市場でよく買い物をする方は実質的にお得になります。楽天モバイルは3GBまで1,078円と安く、光回線のWi-Fiをメインに使えば通信費を大幅に抑えられます。",
  },
];

export default function CheapSimHikariPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "格安SIM×光回線の安い組み合わせ10選" }]} />
        </div>
      </div>

      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
            2026年4月最新
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            格安SIM×光回線の安い組み合わせ10選
            <br className="hidden sm:block" />
            <span className="text-[var(--color-primary)]">セット割で節約</span>
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto">
            格安SIMと光回線の最安の組み合わせを厳選。セット割が使える組み合わせから、セット割なしでも安いパターンまで幅広く紹介します。
          </p>
        </div>
      </section>

      {/* ポイント解説 */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">
            格安SIMユーザーの光回線の選び方
          </h2>
          <div className="bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20 rounded-lg p-6 mb-6">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              格安SIMユーザーが光回線を選ぶ際は、<strong>「セット割あり」と「月額料金の安さ」</strong>の2つの軸で比較することが重要です。
              UQモバイルやワイモバイルなどサブブランド系はセット割が充実しているため、対象の光回線を選ぶのがお得。
              ahamo・povo・IIJmio・mineoなどはセット割がない（または少額）ため、月額料金が安いGMOとくとくBB光がおすすめです。
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-[var(--color-border)] rounded-lg p-5">
              <h3 className="text-base font-bold text-[var(--color-primary)] mb-2">セット割が使える格安SIM</h3>
              <ul className="space-y-1 text-sm text-[var(--color-text-light)]">
                <li>UQモバイル → auひかり / ビッグローブ光</li>
                <li>ワイモバイル → ソフトバンク光</li>
                <li>IIJmio → IIJmioひかり</li>
                <li>mineo → eo光（関西）</li>
                <li>BIGLOBEモバイル → ビッグローブ光</li>
              </ul>
            </div>
            <div className="border border-[var(--color-border)] rounded-lg p-5">
              <h3 className="text-base font-bold text-[var(--color-accent)] mb-2">セット割がない格安SIM</h3>
              <ul className="space-y-1 text-sm text-[var(--color-text-light)]">
                <li>ahamo → GMOとくとくBB光がおすすめ</li>
                <li>povo → GMOとくとくBB光がおすすめ</li>
                <li>LINEMO → GMOとくとくBB光がおすすめ</li>
                <li>日本通信SIM → GMOとくとくBB光がおすすめ</li>
                <li>nuroモバイル → NURO光 / GMOとくとくBB光</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 組み合わせ10選 */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            格安SIM×光回線の安い組み合わせ10選
          </h2>
          <div className="space-y-6">
            {combinations.map((combo, index) => (
              <div key={index} className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-3 bg-[var(--color-primary)]">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-[var(--color-primary)] font-bold text-sm">
                    {index + 1}
                  </span>
                  <h3 className="text-base font-bold text-white">{combo.sim} + {combo.hikari}</h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">格安SIM月額</span>
                      <p className="text-sm font-semibold text-[var(--color-text)]">{combo.simFee}</p>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">光回線月額</span>
                      <p className="text-sm font-semibold text-[var(--color-text)]">{combo.hikariFee}</p>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">セット割</span>
                      <p className="text-sm font-semibold text-[var(--color-primary)]">{combo.setDiscount}</p>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--color-text-light)]">合計月額</span>
                      <p className="text-lg font-bold text-[var(--color-primary)]">{combo.totalFee}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed border-t border-[var(--color-border)] pt-4">
                    {combo.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-6">まとめ</h2>
          <div className="bg-[var(--color-section-bg)] rounded-lg p-6 border border-[var(--color-border)]">
            <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
              格安SIM×光回線の組み合わせでは、月額5,000円〜7,000円程度でスマホ+光回線が利用可能です。大手キャリア＋光回線では10,000円以上かかることを考えると、年間で6万円以上の節約になるケースもあります。
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] shrink-0">&#10003;</span>
                <strong>最安を目指すなら:</strong> povo2.0 + GMOとくとくBB光（月額3,773円〜）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] shrink-0">&#10003;</span>
                <strong>コスパ重視なら:</strong> UQモバイル + auひかり（月額5,258円〜）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-primary)] shrink-0">&#10003;</span>
                <strong>20GB使いたいなら:</strong> ワイモバイル + ソフトバンク光（月額6,545円）
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            光回線の詳しい比較はこちら
          </h2>
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors">
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
