import Link from "next/link";

const footerLinks = [
  {
    title: "光回線を比較する",
    links: [
      { label: "光回線おすすめランキング", href: "/ranking/" },
      { label: "速度比較ランキング", href: "/articles/speed-comparison/" },
      { label: "一人暮らし向け光回線", href: "/articles/living-alone/" },
      { label: "工事不要のネット回線", href: "/articles/no-construction/" },
    ],
  },
  {
    title: "セット割・節約",
    links: [
      { label: "スマホセット割ガイド", href: "/articles/smartphone-set/" },
      { label: "格安SIM×光回線", href: "/articles/cheap-sim-hikari/" },
      { label: "通信費の節約方法", href: "/articles/cost-saving/" },
      { label: "WiFi vs 光回線", href: "/articles/wifi-vs-hikari/" },
    ],
  },
  {
    title: "サイト情報",
    links: [
      { label: "利用規約", href: "/terms/" },
      { label: "プライバシーポリシー", href: "/privacy-policy/" },
      { label: "コンテンツポリシー", href: "/content-policy/" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--color-footer)] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-bold text-white">
              通信費最適化ナビ
            </Link>
            <p className="mt-3 text-sm text-gray-400 leading-relaxed">
              光回線とスマホの最適な組み合わせを提案し、毎月の通信費を削減するお手伝いをします。
            </p>
          </div>

          {/* Link sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              運営: 株式会社MediaX
            </p>
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} 通信費最適化ナビ All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
