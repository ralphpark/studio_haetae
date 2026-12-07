"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SectionNav } from "@/components/layout/SectionNav";
import { MaskText } from "@/components/motion/MaskText";
import { useT } from "@/i18n/lang";

// 서비스별 대표 화면: 모션은 가로 영상, 숏폼은 세로 프레임, 개발은 실제 화면
const media = [
  <video key="m" src="/motion/viralquest.mp4" poster="/motion/viralquest.jpg" autoPlay muted loop playsInline className="w-full h-full object-cover" />,
  <div key="s" className="h-full aspect-[9/16] mx-auto rounded-[2rem] border-4 border-[#E7E5DF]/15 overflow-hidden">
    <video src="/motion/simda.mp4" poster="/motion/simda.jpg" autoPlay muted loop playsInline className="w-full h-full object-cover" />
  </div>,
  <video key="d" src="/work/simda-home/preview.mp4" poster="/work/simda-home/1.jpg" autoPlay muted loop playsInline className="w-full h-full object-cover" />,
];

export function Services() {
  const t = useT().services;
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section ref={ref} id="services" style={{ height: `calc(100vh + ${distance}px)` }} className="relative w-full bg-[#070808] text-[#E7E5DF] border-t border-[#E7E5DF]/10">
      {/* 헤더도 화면 고정 틀 안에 둬야 가로 스크롤 거리와 세로 스크롤 거리가 정확히 맞는다 */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        <SectionNav target={ref} bgClass="bg-[#070808]/90 backdrop-blur-md border-b border-[#E7E5DF]/10" />
        <div className="flex-1 min-h-0 flex items-center">
        <motion.div ref={track} style={{ x }} className="flex items-stretch gap-6 md:gap-10 px-4 md:px-12 h-full max-h-[72vh]">
          <div className="w-[85vw] md:w-[38vw] shrink-0 flex flex-col justify-end gap-8 pb-4">
            <h2 className="font-display text-[18vw] md:text-[8vw] leading-[0.85] uppercase tracking-tighter text-accent">
              <MaskText lines={t.heading} />
            </h2>
            <p className="font-sans text-base md:text-lg leading-relaxed text-[#E7E5DF]/75 max-w-md">{t.intro}</p>
          </div>

          {t.items.map((item, i) => (
            <article key={item.title} className="group w-[85vw] md:w-[62vw] shrink-0 flex flex-col md:flex-row gap-6 md:gap-10 border border-[#E7E5DF]/10 bg-[#0f1211] p-6 md:p-10">
              <div className="flex flex-col justify-between md:w-[42%] gap-6">
                <div>
                  <span className="font-display text-6xl md:text-8xl text-accent/30 group-hover:text-accent transition-colors duration-500">0{i + 1}</span>
                  <h3 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mt-2">{item.title}</h3>
                  <span className="font-mono text-xs tracking-widest uppercase text-[#E7E5DF]/40">{item.label}</span>
                </div>
                <p className="font-sans text-sm md:text-base leading-relaxed text-[#E7E5DF]/75">{item.desc}</p>
                <ul className="flex flex-wrap gap-2">
                  {item.list.map((d) => (
                    <li key={d} className="font-mono text-[10px] md:text-xs uppercase tracking-wider px-3 py-1.5 border border-[#E7E5DF]/20 rounded-full text-[#E7E5DF]/70">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative flex-1 min-h-0 md:min-h-[30vh] overflow-hidden bg-black/40">{media[i]}</div>
            </article>
          ))}
        </motion.div>
        </div>
      </div>
    </section>
  );
}
