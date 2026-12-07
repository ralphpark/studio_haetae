"use client";

import { motion, transform, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { openChat } from "@/components/chat/ChatWidget";
import { useT } from "@/i18n/lang";

// framer-motion 12.38은 target 있는 useScroll → opacity를 ViewTimeline으로 가속하는데, 이 sticky 구조에선 값이 1에 멈춘다.
// 함수형 변환은 가속 대상이 아니라 JS로 계산된다.
const useOpacity = (p: MotionValue<number>, inp: number[], out: number[]) => useTransform(p, (v) => transform(v, inp, out));

export function Hero() {
  const t = useT().hero;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // 글자 모양 창으로만 보이던 쇼릴이, 스크롤하면 글자가 커지며 화면 전체로 열린다
  const scale = useTransform(p, [0, 0.6], [1, reduce ? 1 : 7]);
  const maskOpacity = useOpacity(p, [0.2, 0.55], [1, 0]);
  const introOpacity = useOpacity(p, [0, 0.12], [1, 0]);
  const outroOpacity = useOpacity(p, [0.5, 0.8], [0, 1]);
  const outroY = useTransform(p, [0.5, 0.8], [60, 0]);
  const outroEvents = useTransform(p, (v) => (v > 0.6 ? "auto" : "none"));
  const introEvents = useTransform(p, (v) => (v < 0.1 ? "auto" : "none"));

  return (
    <section ref={ref} className="relative w-full h-[230vh] bg-[#070808]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/motion/showreel.mp4"
          poster="/motion/showreel.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />

        {/* 검은 막 + 흰 글자를 multiply로 겹치면 글자 자리만 영상이 비친다 */}
        <motion.div style={{ opacity: maskOpacity }} className="absolute inset-0 bg-black mix-blend-multiply flex items-center justify-center">
          <motion.h1
            style={{ scale }}
            className="font-display text-white text-[30vw] md:text-[23vw] leading-[0.78] tracking-tight text-center select-none will-change-transform"
          >
            {["STUDIO", "HAETAE"].map((w, i) => (
              <span key={w} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.h1>
        </motion.div>

        <motion.div style={{ opacity: introOpacity, pointerEvents: introEvents }} className="absolute top-0 left-0 w-full z-[80]">
          <Navbar bgClass="bg-transparent" positionClass="relative" />
        </motion.div>

        <motion.div
          style={{ opacity: introOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-24 md:bottom-8 left-0 w-full px-4 md:px-12 flex justify-between items-end font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-accent"
        >
          <span>{t.eyebrow}</span>
          <span className="hidden md:flex items-center gap-3">
            {t.scroll}
            <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="block w-[1px] h-8 bg-accent" />
          </span>
        </motion.div>

        {/* 영상이 다 열린 뒤 올라오는 문구 */}
        <motion.div style={{ opacity: outroOpacity }} className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
        <motion.div
          style={{ opacity: outroOpacity, y: outroY, pointerEvents: outroEvents }}
          className="absolute bottom-0 left-0 w-full px-4 md:px-12 pb-24 md:pb-20 flex flex-col gap-6 text-[#E7E5DF]"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-accent">{t.eyebrow}</span>
          <p className="font-sans font-bold text-4xl md:text-7xl tracking-tight leading-[1.05] max-w-5xl">{t.tagline}</p>
          <p className="font-sans text-sm md:text-lg text-[#E7E5DF]/75 max-w-2xl">{t.sub}</p>
          <div className="flex flex-wrap gap-3 mt-2">
            <button
              onClick={openChat}
              className="px-8 py-3 rounded-full bg-accent text-black font-mono text-xs uppercase tracking-widest hover:bg-[#E7E5DF] transition-colors"
            >
              {t.cta}
            </button>
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3 rounded-full border border-[#E7E5DF]/40 font-mono text-xs uppercase tracking-widest hover:border-accent hover:text-accent transition-colors"
            >
              {t.work}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
