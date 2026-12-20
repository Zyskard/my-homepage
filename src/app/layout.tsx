import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "손두경 ☀️ Always Sunshine · 언제나 맑음";
const description = "손두경 · 양방향 척추내시경 수술 · Sub-3을 꿈꾸는 러너 · 아마추어 여행 전문가 · 부동산 투자법인 대표";

export const metadata: Metadata = {
  metadataBase: new URL("https://ddokbaro.co.kr"),
  title,
  description,
  alternates: { canonical: "/" },
  // 링크 공유 미리보기 (이미지는 opengraph-image.tsx에서 만듦)
  openGraph: {
    type: "website",
    url: "/",
    siteName: "손두경",
    locale: "ko_KR",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
