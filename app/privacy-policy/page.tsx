import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "通信費最適化ナビのプライバシーポリシーです。当サイトにおける個人情報の取り扱いについて説明します。",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "プライバシーポリシー" }]} />
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-8">プライバシーポリシー</h1>

          <div className="prose prose-sm max-w-none space-y-8 text-[var(--color-text)]">
            <p className="text-sm text-[var(--color-text-light)]">最終更新日: 2026年4月1日</p>

            <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
              株式会社MediaX（以下「当社」）は、当社が運営するウェブサイト「通信費最適化ナビ」（https://tsushin-navi.pages.dev、以下「当サイト」）における個人情報の取り扱いについて、以下のとおりプライバシーポリシーを定めます。
            </p>

            <div>
              <h2 className="text-lg font-bold mb-3">1. 収集する情報</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)] mb-2">
                当サイトでは、以下の情報を収集する場合があります。
              </p>
              <ul className="text-sm text-[var(--color-text-light)] space-y-1 list-disc list-inside">
                <li>アクセス情報（IPアドレス、ブラウザの種類、参照元URL、アクセス日時等）</li>
                <li>Cookie（クッキー）情報</li>
                <li>お問い合わせフォームに入力された情報（氏名、メールアドレス等）</li>
                <li>その他、当サイトの利用に関連して取得される情報</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">2. 情報の利用目的</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)] mb-2">
                収集した情報は、以下の目的で利用します。
              </p>
              <ul className="text-sm text-[var(--color-text-light)] space-y-1 list-disc list-inside">
                <li>当サイトのサービス提供・改善のため</li>
                <li>アクセス解析によるコンテンツの最適化のため</li>
                <li>お問い合わせへの対応のため</li>
                <li>広告配信の最適化のため</li>
                <li>不正利用の防止のため</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">3. Cookie（クッキー）の使用</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトでは、ユーザーの利便性向上やアクセス解析のためにCookieを使用しています。Cookieとは、ウェブサイトがユーザーのコンピュータに保存する小さなテキストファイルです。ユーザーはブラウザの設定によりCookieの受け入れを拒否することができますが、その場合、当サイトの一部機能が利用できなくなる可能性があります。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">4. アクセス解析ツール</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトでは、Googleが提供するアクセス解析ツール「Google Analytics」を使用しています。Google Analyticsは、Cookieを使用してユーザーのアクセス情報を収集します。このデータは匿名で収集されており、個人を特定するものではありません。Google Analyticsの利用規約およびプライバシーポリシーについては、Google社のウェブサイトをご確認ください。ユーザーはブラウザのアドオンを使用してGoogle Analyticsによるデータ収集を無効にすることができます。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">5. 広告配信について</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当サイトでは、第三者配信の広告サービスやアフィリエイトプログラムを利用しています。これらのサービスは、ユーザーの興味に基づいた広告を表示するためにCookieを使用する場合があります。ユーザーは各広告配信サービスのオプトアウトページにアクセスすることで、パーソナライズ広告の配信を停止することができます。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">6. 個人情報の第三者提供</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)] mb-2">
                当社は、以下の場合を除き、収集した個人情報を第三者に提供することはありません。
              </p>
              <ul className="text-sm text-[var(--color-text-light)] space-y-1 list-disc list-inside">
                <li>ユーザーの同意がある場合</li>
                <li>法令に基づく場合</li>
                <li>人の生命、身体または財産の保護のために必要がある場合</li>
                <li>国の機関等が法令の定める事務を遂行することに対して協力する場合</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">7. 個人情報の安全管理</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当社は、個人情報の漏洩、滅失、毀損の防止その他個人情報の安全管理のために必要かつ適切な措置を講じます。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">8. プライバシーポリシーの変更</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                当社は、必要に応じて本プライバシーポリシーを変更することがあります。変更後のプライバシーポリシーは、当サイトに掲載した時点から効力を生じるものとします。
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold mb-3">9. お問い合わせ</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                本プライバシーポリシーに関するお問い合わせは、以下の連絡先までお願いいたします。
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
