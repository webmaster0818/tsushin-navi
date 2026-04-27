import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";

export const metadata: Metadata = {
  title: "利用規約",
  description: "通信費最適化ナビの利用規約です。当サイトをご利用いただく前に、以下の利用規約をお読みください。",
};

export default function TermsPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "利用規約" }]} />
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-8">利用規約</h1>

          <div className="prose prose-sm max-w-none space-y-8 text-[var(--color-text)]">
            <p className="text-sm text-[var(--color-text-light)]">最終更新日: 2026年4月1日</p>

            <div>
              <h2 className="text-lg font-bold mb-3">第1条（適用）</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                本利用規約（以下「本規約」）は、株式会社MediaX（以下「当社」）が運営するウェブサイト「通信費最適化ナビ」（https://tsushin-navi.pages.dev、以下「当サイト」）の利用に関する条件を定めるものです。当サイトをご利用いただくすべてのユーザー（以下「ユーザー」）に適用されます。ユーザーは、当サイトを利用することにより、本規約に同意したものとみなされます。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">第2条（サービスの内容）</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトは、光回線やスマートフォンなどの通信サービスに関する情報を提供するメディアサイトです。当サイトで提供する情報は、通信サービスの比較、解説、おすすめ情報等であり、特定の通信サービスの契約を勧誘するものではありません。実際の契約にあたっては、各通信事業者の公式サイトにて最新の情報をご確認ください。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">第3条（情報の正確性）</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当社は、当サイトに掲載する情報の正確性、完全性、有用性について、細心の注意を払っておりますが、これらを保証するものではありません。料金やサービス内容は各通信事業者により随時変更される可能性があり、当サイトの情報が最新でない場合があります。当サイトの情報に基づいて行われたいかなる行為についても、当社は一切の責任を負いません。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">第4条（広告・アフィリエイトについて）</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトでは、アフィリエイトプログラムを利用した広告を掲載しています。ユーザーが当サイト経由でサービスを申し込んだ場合、当社が広告主から報酬を受け取る場合があります。ただし、広告報酬の有無が記事の内容やランキングの評価に影響を与えることはありません。当サイトの評価は、料金、速度、サービス品質などの客観的な基準に基づいて行っております。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">第5条（禁止事項）</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)] mb-2">
                ユーザーは、当サイトの利用にあたり、以下の行為を禁止します。
              </p>
              <ul className="text-sm text-[var(--color-text-light)] space-y-1 list-disc list-inside">
                <li>当サイトのコンテンツを無断で複製、転載、改変する行為</li>
                <li>当サイトの運営を妨害する行為</li>
                <li>他のユーザーまたは第三者の権利を侵害する行為</li>
                <li>法令または公序良俗に反する行為</li>
                <li>当サイトに不正にアクセスする行為</li>
                <li>その他、当社が不適切と判断する行為</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">第6条（著作権）</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトに掲載されている文章、画像、デザイン、ロゴ等のコンテンツに関する著作権は、当社または正当な権利を有する第三者に帰属します。ユーザーは、私的使用の範囲を超えて、当サイトのコンテンツを複製、転載、改変、配布等することはできません。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">第7条（免責事項）</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当社は、当サイトの利用によりユーザーに生じたいかなる損害についても、一切の責任を負いません。当サイトからリンクされている外部サイトについても、その内容について当社は一切の責任を負いません。通信サービスの契約に関するトラブルについては、各通信事業者にお問い合わせください。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">第8条（規約の変更）</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当社は、必要に応じて本規約を変更することができます。変更後の利用規約は、当サイトに掲載した時点から効力を生じるものとします。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">第9条（準拠法・管轄裁判所）</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                本規約の解釈にあたっては、日本法を準拠法とします。当サイトに関して紛争が生じた場合には、東京地方裁判所を第一審の専属的合意管轄裁判所とします。
              </p>
            </div>

            <div className="border-t border-[var(--color-border)] pt-6">
              <p className="text-sm text-[var(--color-text-light)]">
                運営会社: 株式会社MediaX<br />
                お問い合わせ: info@tsushin-navi.pages.dev
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
