import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVars } from "../fonts";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { LangProvider } from "@/i18n/lang";
import { dict, hasLocale, locales } from "@/i18n/dict";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const t = dict[hasLocale(lang) ? lang : "ko"].meta;
  return {
    metadataBase: new URL("https://haetae.studio"),
    title: { template: "%s | Studio HaeTae", default: t.title },
    description: t.description,
    keywords: ["모션그래픽", "숏폼 영상 편집", "motion graphics", "short-form video", "웹 개발", "AI 자동화", "Studio HaeTae"],
    alternates: { canonical: `/${lang}`, languages: { ko: "/ko", en: "/en" } },
    openGraph: {
      type: "website",
      locale: lang === "ko" ? "ko_KR" : "en_US",
      url: `https://haetae.studio/${lang}`,
      title: t.title,
      description: t.description,
      siteName: "Studio HaeTae",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Studio HaeTae" }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: ["/og-image.png"] },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${fontVars} antialiased dark`}>
      <body className="flex flex-col font-sans bg-background text-foreground relative">
        <div className="noise-overlay" />
        <SmoothScroll />
        <LangProvider lang={lang}>
          <main className="flex-grow">{children}</main>
          <Footer />
          <ChatWidget />
        </LangProvider>
      </body>
    </html>
  );
}
