import type { Metadata } from "next";
import { WorkArchive } from "@/components/home/Portfolio";
import { findWork, isCat } from "@/data/work";
import { dict, hasLocale } from "@/i18n/dict";

// ?w=작품 링크를 메신저에 붙이면 그 작품 포스터와 제목으로 미리보기가 뜨게 한다
export async function generateMetadata({ params, searchParams }: PageProps<"/[lang]/work">): Promise<Metadata> {
  const { lang } = await params;
  const { w } = await searchParams;
  const l = hasLocale(lang) ? lang : "ko";
  const work = findWork(typeof w === "string" ? w : undefined);
  const title = work ? work[l].title : dict[l].work.archive.title;
  const description = work ? work[l].description : dict[l].meta.description;
  return {
    title,
    description,
    alternates: { canonical: `/${l}/work`, languages: { ko: "/ko/work", en: "/en/work" } },
    openGraph: {
      type: "website",
      siteName: "Studio HaeTae",
      url: `https://haetae.studio/${l}/work${work ? `?w=${work.slug}` : ""}`,
      title,
      description,
      images: [work ? work.images[0] : "/og-image.png"],
    },
    twitter: { card: "summary_large_image", title, description, images: [work ? work.images[0] : "/og-image.png"] },
  };
}

export default async function WorkPage({ searchParams }: PageProps<"/[lang]/work">) {
  const { c, w } = await searchParams;
  return <WorkArchive cat={isCat(c) ? c : undefined} slug={typeof w === "string" ? w : undefined} />;
}
