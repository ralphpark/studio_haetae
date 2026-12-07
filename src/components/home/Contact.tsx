"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionNav } from "@/components/layout/SectionNav";
import { MaskText } from "@/components/motion/MaskText";
import { openChat } from "@/components/chat/ChatWidget";
import { useT } from "@/i18n/lang";

export function Contact() {
  const t = useT().contact;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  // 들어오면서 흐르는 배경 글자
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section ref={ref} id="contact" className="w-full min-h-screen bg-black text-[#E7E5DF] flex flex-col relative overflow-hidden border-t border-[#E7E5DF]/5">
      <SectionNav target={ref} bgClass="bg-black/90 backdrop-blur-md border-b border-[#E7E5DF]/5" />

      <motion.div
        style={{ x: marqueeX }}
        aria-hidden
        className="absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap font-display text-[30vw] leading-none uppercase text-[#E7E5DF]/[0.03] pointer-events-none select-none"
      >
        Motion · Short-form · Dev · Motion · Short-form · Dev
      </motion.div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-24 relative z-10 text-center gap-10">
        <h2 className="font-display text-[17vw] md:text-[11vw] leading-[0.85] uppercase tracking-tighter text-accent">
          <MaskText lines={t.heading} />
        </h2>
        <p className="font-sans text-base md:text-lg text-[#E7E5DF]/70 max-w-xl leading-relaxed">{t.sub}</p>
        <motion.button
          onClick={openChat}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="px-10 py-4 rounded-full bg-accent text-black font-mono text-sm uppercase tracking-widest"
        >
          {t.button}
        </motion.button>
      </div>
    </section>
  );
}
