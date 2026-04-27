import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "通信費最適化ナビ｜光回線×スマホのベストな組み合わせを見つける",
  description:
    "光回線とスマホのセット割を活用して毎月の通信費を最適化。一人暮らし向けの光回線比較、格安SIMとの組み合わせ、キャッシュバック情報を徹底解説します。",
};

const features = [
  {
    title: "光回線8社を徹底比較",
    description:
      "月額料金・速度・キャッシュバックなど、主要8社の光回線を多角的に比較。あなたに最適な回線が見つかります。",
    href: "/ranking/",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      </svg>
    ),
  },
  {
    title: "スマホセット割で最大割引",
    description:
      "ドコモ・au・ソフトバンク・格安SIM、お使いのスマホに合わせた最安の光回線×スマホの組み合わせを提案します。",
    href: "/articles/smartphone-set/",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "月5,000円以上の節約術",
    description:
      "通信費の見直しポイントを7つのステップで解説。スマホとネットで毎月5,000円以上の節約を実現する方法をご紹介。",
    href: "/articles/cost-saving/",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const faqs = [
  {
    question: "光回線の選び方で一番重要なポイントは？",
    answer:
      "最も重要なのは「スマホとのセット割」です。例えばドコモユーザーならドコモ光、auユーザーならauひかりを選ぶことで、スマホ料金が毎月最大1,100円割引されます。家族全員分に適用されるため、年間で数万円の節約になります。",
  },
  {
    question: "一人暮らしにおすすめの光回線は？",
    answer:
      "一人暮らしの場合、マンションタイプなら月額4,000円前後で利用できます。格安SIMを使っているなら、セット割にこだわらずGMOとくとくBB光やenひかりなど月額料金が安い回線がおすすめです。短期間なら工事不要のホームルーターも検討しましょう。",
  },
  {
    question: "光回線の工事にはどのくらい時間がかかる？",
    answer:
      "申し込みから開通まで通常2週間〜1ヶ月程度かかります。繁忙期（3月〜4月）は2ヶ月以上かかることもあるため、引っ越しシーズンは早めの申し込みがおすすめです。マンションで既に設備が導入されている場合は1〜2週間で開通可能です。",
  },
  {
    question: "格安SIMでもセット割は使える？",
    answer:
      "一部の光回線では格安SIMとのセット割が適用されます。例えばUQモバイルはauひかり、ワイモバイルはソフトバンク光とのセット割（最大1,100円/月割引）が利用可能です。IIJmioやmineoなど一部のMVNOも対応の光回線があります。",
  },
];

const articles = [
  {
    title: "一人暮らしの光回線おすすめ5選",
    description: "マンション・アパート向けの光回線を厳選",
    href: "/articles/living-alone/",
  },
  {
    title: "格安SIM×光回線の安い組み合わせ",
    description: "セット割で通信費をさらに節約",
    href: "/articles/cheap-sim-hikari/",
  },
  {
    title: "工事不要のネット回線おすすめ5選",
    description: "すぐ使えるインターネット環境",
    href: "/articles/no-construction/",
  },
  {
    title: "光回線の速度比較ランキング",
    description: "実測値で選ぶ最速回線",
    href: "/articles/speed-comparison/",
  },
  {
    title: "WiFi vs 光回線の選び方",
    description: "一人暮らしにはどっちがいい？",
    href: "/articles/wifi-vs-hikari/",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[var(--color-primary-light)] via-white to-blue-50 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-text)] leading-tight">
            通信費、もっと安くできる。
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
            光回線×スマホの最適組み合わせを見つけて、
            <br className="hidden sm:block" />
            毎月の通信費を賢く節約しましょう。
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/ranking/"
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] rounded-lg transition-colors shadow-sm"
            >
              光回線ランキングを見る
            </Link>
            <Link
              href="/articles/smartphone-set/"
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-[var(--color-primary)] bg-white hover:bg-[var(--color-primary-light)] border border-[var(--color-primary)] rounded-lg transition-colors"
            >
              セット割を調べる
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[var(--color-text)] mb-12">
            通信費最適化ナビの特徴
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Link
                key={feature.href}
                href={feature.href}
                className="group block p-6 bg-[var(--color-section-bg)] border border-[var(--color-border)] rounded-xl hover:border-[var(--color-primary)] hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-light)] leading-relaxed">
                  {feature.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-16 bg-[var(--color-section-bg)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[var(--color-text)] mb-12">
            人気の記事
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                className="group block p-5 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] hover:shadow-md transition-all"
              >
                <h3 className="text-base font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                  {article.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--color-text-light)]">
                  {article.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[var(--color-text)] mb-12">
            よくある質問
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-[var(--color-border)] rounded-lg p-6"
              >
                <h3 className="text-base font-bold text-[var(--color-text)] flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold shrink-0 mt-0.5">
                    Q
                  </span>
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm text-[var(--color-text-light)] leading-relaxed pl-9">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            今すぐ通信費を見直しませんか？
          </h2>
          <p className="text-base text-emerald-100 mb-8 leading-relaxed">
            あなたのスマホに合った最適な光回線を見つけて、
            <br className="hidden sm:block" />
            毎月の通信費を大幅に節約しましょう。
          </p>
          <Link
            href="/ranking/"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors shadow-sm"
          >
            光回線おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
