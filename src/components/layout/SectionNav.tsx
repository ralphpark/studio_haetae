"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import type { RefObject } from "react";
import { Navbar } from "./Navbar";

// 섹션에 들어오면 나타나고, 섹션을 벗어나기 시작하면 사라지는 sticky 헤더 (프로젝트 공통 패턴)
export function SectionNav({ target, bgClass }: { target: RefObject<HTMLElement | null>; bgClass: string }) {
  const { scrollYProgress: entry } = useScroll({ target, offset: ["start end", "start start"] });
  const { scrollYProgress: exit } = useScroll({ target, offset: ["start start", "end start"] });

  const entryOpacity = useTransform(entry, [0.8, 1], [0, 1]);
  const exitOpacity = useTransform(exit, [0, 0.1], [1, 0]);
  const opacity = useTransform([entryOpacity, exitOpacity], ([en, ex]) => Math.min(en as number, ex as number));
  const y = useTransform(exitOpacity, [0, 1], ["-100%", "0%"]);

  return (
    <motion.div style={{ y, opacity }} className="sticky top-0 w-full z-[80] pointer-events-none">
      <div className="pointer-events-auto">
        <Navbar bgClass={bgClass} positionClass="relative" />
      </div>
    </motion.div>
  );
}
