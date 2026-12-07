"use client";

import { motion, useMotionValue, useSpring, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SectionNav } from "@/components/layout/SectionNav";
import { MaskText } from "@/components/motion/MaskText";
import { useLang, useT } from "@/i18n/lang";
import { motionWorks, devWorks, shortformSlots, type Work } from "@/data/work";

// 카드 위에서 커서를 따라다니는 원형 배지 (PLAY / VIEW)
// 위치는 짧은 스프링만 쓴다: CSS transition을 transform에 같이 걸면 매 프레임 0.3초씩 밀려 답답해진다
function useCursorBadge() {
  const x = useSpring(0, { stiffness: 1500, damping: 40, mass: 0.25 });
  const y = useSpring(0, { stiffness: 1500, damping: 40, mass: 0.25 });
  const at = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const [a, b] = at(e);
    x.set(a);
    y.set(b);
  };
  // 들어오는 순간 그 자리로 바로 옮긴다 (이전 위치에서 미끄러져 오지 않게)
  const onMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    const [a, b] = at(e);
    x.jump(a);
    y.jump(b);
  };
  return { x, y, onMouseMove, onMouseEnter };
}

function Badge({ label, x, y }: { label: string; x: ReturnType<typeof useSpring>; y: ReturnType<typeof useSpring> }) {
  return (
    <motion.span style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block">
      <span className="flex w-24 h-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-black font-mono text-xs tracking-widest scale-0 group-hover:scale-100 transition-transform duration-200">
        {label}
      </span>
    </motion.span>
  );
}

function GroupTitle({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-baseline gap-4 px-4 md:px-12 mb-8 mt-24 first:mt-0">
      <span className="font-mono text-xs tracking-widest text-accent">{index}</span>
      <h3 className="font-display text-3xl md:text-5xl uppercase tracking-tighter">
        <MaskText lines={[label]} />
      </h3>
      <span className="flex-1 h-[1px] bg-[#E7E5DF]/10" />
    </div>
  );
}

function MotionCard({ work, onOpen }: { work: Work; onOpen: () => void }) {
  const lang = useLang();
  const t = useT().work;
  const video = useRef<HTMLVideoElement>(null);
  const { x, y, onMouseMove, onMouseEnter } = useCursorBadge();

  return (
    <motion.button
      onClick={onOpen}
      onMouseMove={onMouseMove}
      onMouseEnter={(e) => {
        onMouseEnter(e);
        video.current?.play().catch(() => {});
      }}
      onMouseLeave={() => video.current?.pause()}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      className="group relative text-left md:cursor-none"
    >
      {/* clip-path는 안쪽에만: 바깥 버튼이 잘려 있으면 화면 진입 감지가 안 된다 */}
      <motion.div
        variants={{ hide: { clipPath: "inset(100% 0 0 0)" }, show: { clipPath: "inset(0% 0 0 0)" } }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        className="relative aspect-video overflow-hidden bg-black"
      >
        <Image src={work.images[0]} alt={work[lang].title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        <video ref={video} src={work.video} muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <Badge label={t.play} x={x} y={y} />
      </motion.div>
      <div className="flex justify-between items-baseline mt-4 gap-4">
        <h4 className="font-display text-2xl md:text-4xl uppercase tracking-tighter group-hover:text-accent transition-colors">{work[lang].title}</h4>
        <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-[#E7E5DF]/50 shrink-0">{work[lang].category}</span>
      </div>
    </motion.button>
  );
}

function ShortformSlot({ i }: { i: number }) {
  const t = useT().work;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-[#E7E5DF]/10 bg-[#0a0b0a]"
    >
      <motion.div
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        className="absolute inset-0 opacity-40"
        style={{ backgroundImage: "linear-gradient(135deg, transparent 30%, rgba(204,187,135,0.25) 50%, transparent 70%)", backgroundSize: "300% 300%" }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
        <span className="font-display text-2xl md:text-3xl tracking-tighter text-[#E7E5DF]/80">{t.soon}</span>
        <span className="font-sans text-xs text-[#E7E5DF]/40">{t.soonDesc}</span>
      </div>
    </motion.div>
  );
}

function DevRow({ work, idx, onOpen }: { work: Work; idx: number; onOpen: () => void }) {
  const lang = useLang();
  const t = useT().work;
  const ref = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["0 1", "1.1 1"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const yIn = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const { x, y, onMouseMove, onMouseEnter } = useCursorBadge();
  const video = useRef<HTMLVideoElement>(null);
  const text = work[lang];

  return (
    <motion.button
      ref={ref}
      style={{ opacity, y: yIn }}
      onClick={onOpen}
      onMouseEnter={() => video.current?.play().catch(() => {})}
      onMouseLeave={() => video.current?.pause()}
      className={`group relative flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-16 items-center w-full py-16 md:py-20 px-4 md:px-12 border-b border-[#E7E5DF]/10 text-left`}
    >
      <div onMouseMove={onMouseMove} onMouseEnter={onMouseEnter} className="w-full md:w-1/2 aspect-video relative overflow-hidden bg-white/5 md:cursor-none">
        <Image
          src={work.images[0]}
          alt={text.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] scale-105 group-hover:scale-100 opacity-60 group-hover:opacity-100"
        />
        {work.preview && (
          <video ref={video} src={work.preview} muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        )}
        <Badge label={t.view} x={x} y={y} />
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <span className="font-mono text-xs md:text-sm text-[#E7E5DF]/50 mb-4 tracking-widest uppercase">
          [ {String(idx + 1).padStart(2, "0")} — {text.category} ]
        </span>
        <h4 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mb-6 group-hover:text-accent transition-colors duration-300">{text.title}</h4>
        <p className="font-sans text-[#E7E5DF]/80 text-sm md:text-base leading-relaxed max-w-lg mb-8">{text.description}</p>
        <div className="flex flex-wrap gap-2">
          {work.features.map((f) => (
            <span key={f} className="font-mono text-[10px] md:text-xs uppercase tracking-wider px-3 py-1.5 border border-[#E7E5DF]/20 rounded-full text-[#E7E5DF]/70 group-hover:border-accent/50 group-hover:text-accent transition-colors duration-300">
              {f}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

function WorkModal({ work, onClose }: { work: Work; onClose: () => void }) {
  const lang = useLang();
  const t = useT().work;
  const [img, setImg] = useState(0);
  const text = work[lang];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={text.title}
      className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-4 md:p-12 overflow-y-auto bg-black/85 backdrop-blur-md"
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-7xl bg-[#0f1211] border border-white/10 p-6 md:p-14 flex flex-col xl:flex-row gap-10 xl:gap-16"
      >
        <button onClick={onClose} className="absolute top-5 right-5 font-mono text-xs tracking-widest uppercase text-[#E7E5DF]/50 hover:text-accent transition-colors flex items-center gap-2 group">
          <span className="w-6 h-[1px] bg-current transition-all group-hover:w-8" />
          {t.close}
        </button>

        <div className="w-full xl:w-[58%] flex flex-col gap-6 pt-8 xl:pt-0">
          {work.video ? (
            <video src={work.video} poster={work.images[0]} controls autoPlay playsInline className="w-full aspect-video bg-black" />
          ) : (
            <>
              <button
                onClick={() => setImg((i) => (i + 1) % work.images.length)}
                aria-label={t.next}
                className="w-full aspect-video relative overflow-hidden bg-white/5 border border-white/10"
              >
                <AnimatePresence mode="wait">
                  <motion.div key={img} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0">
                    <Image src={work.images[img]} alt={`${text.title} ${img + 1}`} fill sizes="(max-width: 1280px) 100vw, 58vw" className="object-contain bg-black/20" />
                  </motion.div>
                </AnimatePresence>
              </button>
              <div className="flex gap-3 justify-center items-center h-6">
                {work.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImg(i)}
                    aria-label={`${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-[400ms] ${img === i ? "w-12 bg-accent" : "w-6 bg-white/20 hover:w-10 hover:bg-white/50"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="w-full xl:w-[42%] flex flex-col">
          <span className="font-mono text-xs xl:text-sm text-accent mb-4 tracking-widest uppercase flex items-center gap-3">
            <span className="w-8 h-[1px] bg-accent" />
            {text.category}
          </span>
          <h3 className="font-display text-5xl xl:text-7xl uppercase tracking-tighter mb-8">{text.title}</h3>
          <p className="font-sans text-sm xl:text-base leading-loose text-[#E7E5DF]/80 mb-10">{text.description}</p>

          {text.challenge && text.solution && (
            <div className="flex flex-col gap-8 mb-10 border-t border-white/10 pt-8">
              <div className="flex flex-col gap-3">
                <h4 className="font-mono text-xs tracking-widest uppercase text-white/40">{t.challenge}</h4>
                <p className="font-sans text-sm xl:text-base leading-loose text-[#E7E5DF]/80">{text.challenge}</p>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="font-mono text-xs tracking-widest uppercase text-accent/80">{t.solution}</h4>
                <p className="font-sans text-sm xl:text-base leading-loose text-[#E7E5DF]/80">{text.solution}</p>
              </div>
            </div>
          )}

          <div className="mt-auto">
            <h4 className="font-mono text-xs tracking-widest uppercase text-white/30 mb-4 border-b border-white/5 pb-2">{t.stack}</h4>
            <div className="flex flex-wrap gap-2">
              {work.features.map((f) => (
                <span key={f} className="font-mono text-[10px] xl:text-xs uppercase tracking-wider px-4 py-2 bg-white/5 rounded-full text-[#E7E5DF]/70 border border-white/10">
                  {f}
                </span>
              ))}
            </div>
            {work.url && (
              <a href={work.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-8 font-mono text-xs tracking-widest uppercase text-accent border-b border-accent/50 hover:border-accent pb-1">
                {t.visit} ↗
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  const t = useT().work;
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Work | null>(null);

  return (
    <section ref={ref} id="portfolio" className="w-full min-h-screen bg-[#0f1211] text-[#E7E5DF] flex flex-col relative border-t border-[#E7E5DF]/5">
      <SectionNav target={ref} bgClass="bg-[#0f1211]/90 backdrop-blur-md border-b border-[#E7E5DF]/5" />
      <div className="w-full flex-1 py-12 md:py-20 pb-40">
        <div className="flex flex-col mb-20 px-4 md:px-12">
          <h2 className="font-display text-[16vw] md:text-[10vw] leading-[0.85] uppercase tracking-tighter text-accent">
            <MaskText lines={t.heading} />
          </h2>
          <p className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-[#E7E5DF]/50 max-w-2xl mt-8">{t.sub}</p>
        </div>

        <GroupTitle index="01" label={t.groups.motion} />
        <div className="grid md:grid-cols-2 gap-10 md:gap-8 px-4 md:px-12">
          {motionWorks.map((w) => (
            <MotionCard key={w.slug} work={w} onOpen={() => setOpen(w)} />
          ))}
        </div>

        <GroupTitle index="02" label={t.groups.shortform} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-4 md:px-12">
          {Array.from({ length: shortformSlots }, (_, i) => (
            <ShortformSlot key={i} i={i} />
          ))}
        </div>

        <GroupTitle index="03" label={t.groups.dev} />
        <div className="flex flex-col border-t border-[#E7E5DF]/10 overflow-hidden">
          {devWorks.map((w, i) => (
            <DevRow key={w.slug} work={w} idx={i} onOpen={() => setOpen(w)} />
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <WorkModal work={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
