import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "通信費最適化ナビ｜光回線×スマホのベストな組み合わせを見つける",
    template: "%s｜通信費最適化ナビ",
  },
  description:
    "光回線とスマホのセット割を活用して毎月の通信費を最適化。一人暮らし向けの光回線比較、格安SIMとの組み合わせ、キャッシュバック情報を徹底解説します。",
  metadataBase: new URL("https://tsushin-navi.pages.dev"),
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "通信費最適化ナビ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={notoSansJP.className}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
