"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionNav } from "@/components/layout/SectionNav";
import { MaskText } from "@/components/motion/MaskText";
import { useT } from "@/i18n/lang";

type Step = { title: string; subtitle: string; desc: string };

function StepCard({ step, idx, last }: { step: Step; idx: number; last: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["0 1", "1.1 1"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

  return (
    <motion.div ref={ref} style={{ opacity, y }} className="group relative flex flex-col gap-6 flex-1 min-w-[260px]">
      <span className="font-display text-6xl md:text-7xl tracking-tighter text-accent/20 group-hover:text-accent/60 transition-colors duration-500">
        0{idx + 1}
      </span>
      {/* 스크롤에 맞춰 그어지는 선 */}
      <motion.div style={{ scaleX: scrollYProgress }} className="w-full h-[1px] bg-accent/40 origin-left" />
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-2xl md:text-3xl uppercase tracking-tighter group-hover:text-accent transition-colors duration-300">{step.title}</h3>
        <span className="font-mono text-xs tracking-widest uppercase text-[#E7E5DF]/40">{step.subtitle}</span>
        <p className="font-sans text-sm md:text-base leading-relaxed text-[#E7E5DF]/70 mt-2">{step.desc}</p>
      </div>
      {!last && (
        <div className="hidden xl:block absolute -right-8 top-1/2 -translate-y-1/2 text-[#E7E5DF]/10">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M1 8H15M15 8L9 2M15 8L9 14" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      )}
    </motion.div>
  );
}

export function Process() {
  const t = useT().process;
  const ref = useRef<HTMLElement>(null);

  return (
    <section ref={ref} id="process" className="w-full min-h-screen bg-[#0a0b0a] text-[#E7E5DF] flex flex-col relative border-t border-[#E7E5DF]/5">
      <SectionNav target={ref} bgClass="bg-[#0a0b0a]/90 backdrop-blur-md border-b border-[#E7E5DF]/5" />
      <div className="flex-1 flex flex-col justify-center py-20 md:py-32 px-4 md:px-12">
        <div className="flex flex-col mb-20 md:mb-28">
          <h2 className="font-display text-[14vw] md:text-[6vw] leading-[0.85] uppercase tracking-tighter text-accent">
            <MaskText lines={t.heading} />
          </h2>
          <p className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-[#E7E5DF]/50 max-w-2xl mt-8">{t.sub}</p>
        </div>
        <div className="flex flex-col xl:flex-row gap-12 xl:gap-16 max-w-7xl mx-auto w-full">
          {t.steps.map((step, idx) => (
            <StepCard key={step.title} step={step} idx={idx} last={idx === t.steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
