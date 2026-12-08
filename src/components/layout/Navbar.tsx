"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { useLang, useT } from "@/i18n/lang";

interface NavbarProps {
  bgClass?: string;
  positionClass?: string;
}

const setLangCookie = (lang: string) => {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
};

export function Navbar({ bgClass = "bg-[#070808]/95 backdrop-blur-md border-b border-[#E7E5DF]/10", positionClass = "relative z-[80]" }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const lang = useLang();
  const t = useT().nav;
  const other = lang === "ko" ? "en" : "ko";
  const path = usePathname();

  const links = [
    { hash: "#portfolio", label: t.work },
    { hash: "#services", label: t.services },
    { hash: "#process", label: t.process },
    { hash: "#contact", label: t.contact },
  ];

  const go = (e: React.MouseEvent, hash: string) => {
    const el = document.querySelector(hash);
    if (!el) return; // 다른 페이지면 링크 기본 동작으로 이동
    e.preventDefault();
    setMobileOpen(false);
    el.scrollIntoView({ behavior: "smooth" });
  };

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center gap-2 font-mono text-xs tracking-widest ${className}`}>
      {(["ko", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span className="text-[#E7E5DF]/30">/</span>}
          {l === lang ? (
            <span className="text-accent">{l.toUpperCase()}</span>
          ) : (
            <Link href={path.replace(/^\/(ko|en)/, `/${l}`)} onClick={() => setLangCookie(l)} className="text-[#E7E5DF]/50 hover:text-[#E7E5DF] transition-colors" hrefLang={l}>
              {l.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </div>
  );

  return (
    <>
      <header className={`${positionClass} w-full px-4 md:px-12 py-6 flex justify-between items-center transition-colors duration-300 ${bgClass}`}>
        <Link href={`/${lang}`} onClick={() => setMobileOpen(false)} className="block transition-transform hover:scale-105 active:scale-95">
          <Image src="/logo-v5.png" alt="Studio HaeTae Logo" width={400} height={400} className="w-auto h-12 md:h-20 object-contain drop-shadow-2xl" priority />
        </Link>

        <nav className="hidden md:flex items-center gap-6 font-mono text-sm tracking-[0.2em] text-[#E7E5DF] mix-blend-difference">
          {links.map((l) => (
            <Link key={l.hash} href={`/${lang}${l.hash}`} onClick={(e) => go(e, l.hash)} className="hover:text-accent transition-colors">
              [ {l.label} ]
            </Link>
          ))}
        </nav>

        <LangSwitch className="hidden md:flex" />

        <button onClick={() => setMobileOpen((p) => !p)} className="md:hidden font-mono text-xs tracking-widest text-[#E7E5DF] hover:text-accent transition-colors">
          [ {mobileOpen ? t.close : t.menu} ]
        </button>
      </header>

      {/* 메뉴는 body로 올린다: 섹션 헤더의 transform/opacity 안에 있으면 fixed 화면 덮기가 깨진다 */}
      {mobileOpen && createPortal(
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] bg-[#070808] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {links.map((l, idx) => (
              <motion.a
                key={l.hash}
                href={`/${lang}${l.hash}`}
                onClick={(e) => go(e, l.hash)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + idx * 0.07 }}
                className="font-display text-5xl uppercase tracking-tighter text-[#E7E5DF] hover:text-accent transition-colors"
              >
                {l.label}
              </motion.a>
            ))}
            <LangSwitch className="mt-6 pt-8 border-t border-[#E7E5DF]/10 text-sm" />
            <button onClick={() => setMobileOpen(false)} className="absolute top-6 right-4 font-mono text-xs tracking-widest text-[#E7E5DF]/50 hover:text-accent transition-colors">
              [ {t.close} ]
            </button>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body)}
    </>
  );
}
