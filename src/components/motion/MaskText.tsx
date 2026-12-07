"use client";

import { motion } from "framer-motion";

// 줄마다 가려진 틀 아래에서 올라오는 제목 효과.
// 화면 진입 감지는 바깥(가려지지 않은) 요소가 맡는다: 가려진 안쪽 요소는 IntersectionObserver가 "안 보임"으로 판단한다.
export function MaskText({ lines, className = "", delay = 0 }: { lines: string[]; className?: string; delay?: number }) {
  return (
    <motion.span
      className={`block ${className}`}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      transition={{ staggerChildren: 0.12, delayChildren: delay }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            variants={{ hide: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
