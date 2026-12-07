import type { Metadata } from "next";
import "../globals.css";
import { fontVars } from "../fonts";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";

// 로그인·포털·관리자·개인정보 페이지용 루트 레이아웃 (홈은 app/[lang])
export const metadata: Metadata = {
  metadataBase: new URL("https://haetae.studio"),
  title: { template: "%s | Studio HaeTae", default: "Studio HaeTae" },
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${fontVars} antialiased dark scroll-smooth`}>
      <body className="flex flex-col font-sans bg-background text-foreground relative">
        <div className="noise-overlay" />
        <SmoothScroll />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
