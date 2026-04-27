import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";

export const metadata: Metadata = {
  title: "コンテンツポリシー",
  description: "通信費最適化ナビのコンテンツポリシーです。当サイトにおける記事作成・ランキング評価の基準について説明します。",
};

export default function ContentPolicyPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "コンテンツポリシー" }]} />
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-8">コンテンツポリシー</h1>

          <div className="prose prose-sm max-w-none space-y-8 text-[var(--color-text)]">
            <p className="text-sm text-[var(--color-text-light)]">最終更新日: 2026年4月1日</p>

            <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
              通信費最適化ナビ（以下「当サイト」）は、ユーザーの皆さまに信頼性の高い情報を提供するため、以下のコンテンツポリシーに基づいて記事の作成・編集を行っております。
            </p>

            <div>
              <h2 className="text-lg font-bold mb-3">1. 記事作成の基本方針</h2>
              <ul className="text-sm text-[var(--color-text-light)] space-y-2 list-disc list-inside">
                <li>すべての記事は、通信業界の知識を持つ専門ライターおよび編集者が作成・監修しています。</li>
                <li>記事に掲載する料金やサービス内容は、各通信事業者の公式サイトから取得した情報に基づいています。</li>
                <li>記事は定期的に見直しを行い、最新の情報に更新しています。</li>
                <li>ユーザーにとって有益で、わかりやすい記事を作成することを最優先としています。</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">2. ランキング・比較の評価基準</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)] mb-2">
                当サイトで掲載しているランキングや比較記事は、以下の客観的な基準に基づいて評価しています。
              </p>
              <ul className="text-sm text-[var(--color-text-light)] space-y-2 list-disc list-inside">
                <li><strong>月額料金:</strong> 基本料金、オプション料金、実質月額料金を考慮</li>
                <li><strong>通信速度:</strong> 公式の最大速度および、速度計測サイトにおける実測値の平均</li>
                <li><strong>セット割:</strong> スマートフォンとのセット割引の内容・割引額</li>
                <li><strong>キャッシュバック:</strong> キャンペーンの金額、受取条件、受取時期</li>
                <li><strong>工事費:</strong> 初期費用、工事費の無料キャンペーンの有無</li>
                <li><strong>契約期間:</strong> 最低利用期間、解約金の金額</li>
                <li><strong>提供エリア:</strong> 全国対応の範囲、利用可能な地域</li>
                <li><strong>サポート体制:</strong> カスタマーサポートの充実度、口コミ評価</li>
              </ul>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)] mt-2">
                広告報酬の有無がランキングの順位や記事の内容に影響を与えることはありません。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">3. 情報の更新頻度</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトの記事は、原則として月1回以上の頻度で情報の確認・更新を行っています。料金改定やキャンペーンの変更があった場合は、速やかに記事に反映するよう努めています。各記事には「最終更新日」を記載しておりますので、情報の鮮度をご確認いただけます。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">4. 広告・アフィリエイトの取り扱い</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトでは、運営費用を賄うためにアフィリエイトプログラムおよび広告を掲載しています。当サイト経由でサービスに申し込まれた場合、当社が広告主から報酬を受け取る場合があります。ただし、広告報酬の有無や金額が記事の内容やランキングの評価に影響を与えることは一切ありません。当サイトは常にユーザーの利益を最優先に考えてコンテンツを作成しています。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">5. 記事の正確性について</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトは記事の正確性に細心の注意を払っておりますが、通信サービスの料金やキャンペーン内容は頻繁に変更されるため、掲載情報が最新でない場合があります。サービスの申し込みの際は、必ず各通信事業者の公式サイトにて最新の情報をご確認ください。記事の内容に誤りや疑問点がある場合は、お問い合わせフォームよりご連絡ください。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">6. 口コミ・レビューの取り扱い</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトで紹介する口コミやレビューは、実際のユーザーの声を参考にしたものです。個人の感想であり、すべてのユーザーに同じ体験が保証されるものではありません。口コミは編集の都合上、一部を抜粋・要約している場合があります。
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
