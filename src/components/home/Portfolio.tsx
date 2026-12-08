"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SectionNav } from "@/components/layout/SectionNav";
import { Navbar } from "@/components/layout/Navbar";
import { MaskText } from "@/components/motion/MaskText";
import { useLang, useT } from "@/i18n/lang";
import { findWork, workLists, type Cat, type Work } from "@/data/work";
import { openChat } from "@/components/chat/ChatWidget";

// 카드 위 원형 배지 (PLAY / VIEW). 화면에 하나만 두고 포인터 좌표를 그 이벤트에서 바로 쓴다.
// 스프링이나 카드 기준 좌표를 쓰면 늦게 따라오고, 스크롤하는 동안 커서를 놓친다.
// 라벨은 커서 아래 요소의 data-cursor 값이고, 스크롤 중에는 elementFromPoint로 다시 고른다.
function CursorBadge() {
  const el = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    let x = -999, y = -999;
    const pick = (t: Element | null) => {
      const l = t?.closest("[data-cursor]")?.getAttribute("data-cursor");
      setOn(!!l);
      if (l) setLabel(l);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (el.current) el.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      pick(e.target as Element);
    };
    const scroll = () => pick(document.elementFromPoint(x, y));
    const leave = () => setOn(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div ref={el} className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block" style={{ transform: "translate3d(-999px,-999px,0)" }}>
      <span className={`flex w-24 h-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-black font-mono text-xs tracking-widest transition-transform duration-200 ${on ? "scale-100" : "scale-0"}`}>
        {label}
      </span>
    </div>
  );
}

function GroupTitle({ index, label, href }: { index: string; label: string; href?: string }) {
  const t = useT().work;
  return (
    <div className="flex items-baseline gap-4 px-4 md:px-12 mb-8 mt-24 first:mt-0">
      <span className="font-mono text-xs tracking-widest text-accent">{index}</span>
      <h3 className="font-display text-3xl md:text-5xl uppercase tracking-tighter">
        <MaskText lines={[label]} />
      </h3>
      <span className="flex-1 h-[1px] bg-[#E7E5DF]/10" />
      {href && (
        <Link href={href} className="shrink-0 font-mono text-[10px] md:text-xs tracking-widest uppercase text-accent hover:text-[#E7E5DF] transition-colors">
          {t.all} →
        </Link>
      )}
    </div>
  );
}

function MotionCard({ work, wide, onOpen }: { work: Work; wide?: boolean; onOpen: () => void }) {
  const lang = useLang();
  const t = useT().work;
  const video = useRef<HTMLVideoElement>(null);

  return (
    <motion.button
      onClick={onOpen}
      onMouseEnter={() => video.current?.play().catch(() => {})}
      onMouseLeave={() => video.current?.pause()}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      className={`group relative text-left ${wide ? "md:col-span-2" : ""}`}
    >
      {/* clip-path는 안쪽에만: 바깥 버튼이 잘려 있으면 화면 진입 감지가 안 된다 */}
      <motion.div
        variants={{ hide: { clipPath: "inset(100% 0 0 0)" }, show: { clipPath: "inset(0% 0 0 0)" } }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        data-cursor={t.play}
        className="relative aspect-video overflow-hidden bg-black"
      >
        {/* 세로 영상은 16:9 카드 가운데에 두고, 같은 포스터를 흐리게 깔아 빈 양옆을 채운다 */}
        {work.vertical && <Image src={work.images[0]} alt="" aria-hidden fill sizes="50vw" className="object-cover blur-2xl scale-110 opacity-50" />}
        <div className={work.vertical ? "absolute inset-y-0 left-1/2 -translate-x-1/2 h-full aspect-[9/16]" : "absolute inset-0"}>
          <Image src={work.images[0]} alt={work[lang].title} fill sizes={work.vertical ? "25vw" : wide ? "100vw" : "(max-width: 768px) 100vw, 50vw"} className="object-cover" />
          <video ref={video} src={work.video} muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </motion.div>
      <div className="flex justify-between items-baseline mt-4 gap-4">
        <h4 className="font-display text-2xl md:text-4xl uppercase tracking-tighter group-hover:text-accent transition-colors">{work[lang].title}</h4>
        <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-[#E7E5DF]/50 shrink-0">{work[lang].category}</span>
      </div>
    </motion.button>
  );
}

const rise = (i: number) => ({
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay: (i % 5) * 0.08, ease: [0.16, 1, 0.3, 1] as const },
});

// 세로 숏폼 카드: 썸네일 위에 마우스를 올리면 소리 없이 미리 재생, 누르면 모달에서 소리와 함께
function ShortCard({ work, i, onOpen }: { work: Work; i: number; onOpen: () => void }) {
  const lang = useLang();
  const t = useT().work;
  const video = useRef<HTMLVideoElement>(null);
  const text = work[lang];

  return (
    <motion.button
      {...rise(i)}
      onClick={onOpen}
      onMouseEnter={() => video.current?.play().catch(() => {})}
      onMouseLeave={() => video.current?.pause()}
      className="group text-left"
    >
      <div data-cursor={t.play} className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-[#E7E5DF]/10 bg-black">
        <Image src={work.images[0]} alt={text.title} fill sizes="(max-width: 768px) 50vw, 20vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
        <video ref={video} src={work.video} muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <span className="block mt-3 font-mono text-[10px] tracking-widest uppercase text-[#E7E5DF]/40">
        {String(i + 1).padStart(2, "0")} — {text.category}
      </span>
      <h4 className="mt-1 font-sans text-sm md:text-base font-medium group-hover:text-accent transition-colors">{text.title}</h4>
    </motion.button>
  );
}

// 마지막 칸은 상담 유도: 누르면 우하단 채팅이 열린다
function ShortNext({ i }: { i: number }) {
  const t = useT().work;
  return (
    <motion.button {...rise(i)} onClick={openChat} className="group text-left">
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-dashed border-accent/40 bg-[#0a0b0a] group-hover:border-accent transition-colors">
        <motion.div
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="absolute inset-0 opacity-40"
          style={{ backgroundImage: "linear-gradient(135deg, transparent 30%, rgba(204,187,135,0.25) 50%, transparent 70%)", backgroundSize: "300% 300%" }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4 text-center">
          <span className="font-display text-3xl md:text-4xl leading-none tracking-tighter text-accent">{t.soon}</span>
          <span className="font-sans text-xs text-[#E7E5DF]/60 leading-relaxed break-keep">{t.soonDesc}</span>
        </div>
      </div>
      <span className="block mt-3 font-mono text-[10px] tracking-widest uppercase text-[#E7E5DF]/40">{String(i + 1).padStart(2, "0")} — NEXT</span>
      <h4 className="mt-1 font-sans text-sm md:text-base font-medium text-accent">{t.soonCta} →</h4>
    </motion.button>
  );
}

function DevRow({ work, idx, onOpen }: { work: Work; idx: number; onOpen: () => void }) {
  const lang = useLang();
  const t = useT().work;
  const ref = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["0 1", "1.1 1"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const yIn = useTransform(scrollYProgress, [0, 1], [120, 0]);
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
      <div data-cursor={t.view} className="w-full md:w-1/2 aspect-video relative overflow-hidden bg-white/5">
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
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <span className="font-mono text-xs md:text-sm text-[#E7E5DF]/50 mb-4 tracking-widest uppercase">
          [ {String(idx + 1).padStart(2, "0")} — {text.category} ]
        </span>
        <h4 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mb-6 group-hover:text-accent transition-colors duration-300">{text.title}</h4>
        <p className="break-keep font-sans text-[#E7E5DF]/80 text-sm md:text-base leading-relaxed max-w-lg mb-8">{text.description}</p>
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
        className={`relative w-full ${work.vertical ? "max-w-5xl" : "max-w-7xl"} bg-[#0f1211] border border-white/10 p-6 md:p-14 flex flex-col ${work.vertical ? "md" : "xl"}:flex-row gap-10 xl:gap-16`}
      >
        <button onClick={onClose} className="absolute top-5 right-5 font-mono text-xs tracking-widest uppercase text-[#E7E5DF]/50 hover:text-accent transition-colors flex items-center gap-2 group">
          <span className="w-6 h-[1px] bg-current transition-all group-hover:w-8" />
          {t.close}
        </button>

        <div className={`w-full ${work.vertical ? "md:w-auto md:shrink-0 pt-8 md:pt-0" : "xl:w-[58%] pt-8 xl:pt-0"} flex flex-col gap-6`}>
          {work.vertical ? (
            <video src={work.video} poster={work.images[0]} controls autoPlay playsInline className="w-full aspect-[9/16] md:w-auto md:h-[min(72vh,760px)] mx-auto bg-black rounded-xl" />
          ) : work.video ? (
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

        <div className={`w-full ${work.vertical ? "md:flex-1" : "xl:w-[42%]"} flex flex-col`}>
          <span className="font-mono text-xs xl:text-sm text-accent mb-4 tracking-widest uppercase flex items-center gap-3">
            <span className="w-8 h-[1px] bg-accent" />
            {text.category}
          </span>
          <h3 className="font-display text-5xl xl:text-7xl uppercase tracking-tighter mb-8">{text.title}</h3>
          <p className="break-keep font-sans text-sm xl:text-base leading-loose text-[#E7E5DF]/80 mb-10">{text.description}</p>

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

// 분야별 작품 묶음. 홈(대표작)과 /work(작업 전체)가 같이 쓴다.
// linkAll이면 홈에 안 나온 작품이 있는 분야에만 "전체 보기" 링크를 단다.
function Groups({ lists, onOpen, linkAll }: { lists: Partial<Record<Cat, Work[]>>; onOpen: (w: Work) => void; linkAll?: boolean }) {
  const lang = useLang();
  const t = useT().work;
  const href = (c: Cat) => (linkAll && (lists[c]?.length ?? 0) < workLists[c].length ? `/${lang}/work?c=${c}` : undefined);
  const { motion: mw, shortform: sw, dev: dw } = lists;

  return (
    <>
      {mw && (
        <>
          <GroupTitle index="01" label={t.groups.motion} href={href("motion")} />
          <div className="grid md:grid-cols-2 gap-10 md:gap-8 px-4 md:px-12">
            {/* 작품 수가 홀수면 첫 카드를 두 칸 너비로 키워 빈칸을 없앤다 */}
            {mw.map((w, i) => (
              <MotionCard key={w.slug} work={w} wide={i === 0 && mw.length % 2 === 1} onOpen={() => onOpen(w)} />
            ))}
          </div>
        </>
      )}

      {sw && (
        <>
          <GroupTitle index="02" label={t.groups.shortform} href={href("shortform")} />
          <p className="px-4 md:px-12 -mt-4 mb-10 max-w-4xl break-keep font-mono text-[10px] md:text-xs leading-relaxed tracking-wide text-[#E7E5DF]/40">{t.aiNote}</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14 px-4 md:px-12">
            {sw.map((w, i) => (
              <ShortCard key={w.slug} work={w} i={i} onOpen={() => onOpen(w)} />
            ))}
            <ShortNext i={sw.length} />
          </div>
        </>
      )}

      {dw && (
        <>
          <GroupTitle index="03" label={t.groups.dev} href={href("dev")} />
          <div className="flex flex-col border-t border-[#E7E5DF]/10 overflow-hidden">
            {dw.map((w, i) => (
              <DevRow key={w.slug} work={w} idx={i} onOpen={() => onOpen(w)} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

const featured = (w: Work) => w.featured;
const homeLists = {
  motion: workLists.motion.filter(featured),
  shortform: workLists.shortform.filter(featured),
  dev: workLists.dev.filter(featured),
};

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
        <Groups lists={homeLists} onOpen={setOpen} linkAll />
      </div>

      <CursorBadge />
      <AnimatePresence>{open && <WorkModal work={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

const CATS: Cat[] = ["motion", "shortform", "dev"];

// 작업 전체 페이지(/ko/work). ?c=분야 로 탭을, ?w=작품 으로 모달을 바로 연다 (제안서에 붙일 링크용)
export function WorkArchive({ cat, slug }: { cat?: Cat; slug?: string }) {
  const t = useT().work;
  const [tab, setTab] = useState(cat);
  const [open, setOpen] = useState<Work | null>(() => findWork(slug) ?? null);

  // 지금 보는 분야와 작품을 주소에 남겨, 주소를 복사하면 같은 화면이 열리게 한다
  useEffect(() => {
    const q = new URLSearchParams();
    if (tab) q.set("c", tab);
    if (open) q.set("w", open.slug);
    const qs = q.toString();
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  }, [tab, open]);

  return (
    <section className="w-full min-h-screen bg-[#0f1211] text-[#E7E5DF]">
      <Navbar positionClass="sticky top-0 z-[80]" />
      <div className="w-full py-12 md:py-20 pb-40">
        <div className="flex flex-col mb-12 px-4 md:px-12">
          <h1 className="font-display text-[16vw] md:text-[10vw] leading-[0.85] uppercase tracking-tighter text-accent">
            <MaskText lines={t.archive.heading} />
          </h1>
          <p className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-[#E7E5DF]/50 max-w-2xl mt-8 break-keep">{t.archive.sub}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 px-4 md:px-12 font-mono text-xs md:text-sm tracking-[0.2em] uppercase">
          {[undefined, ...CATS].map((c) => (
            <button key={c ?? "all"} onClick={() => setTab(c)} className={`uppercase tracking-[0.2em] transition-colors ${c === tab ? "text-accent" : "text-[#E7E5DF]/50 hover:text-[#E7E5DF]"}`}>
              [ {c ? t.groups[c] : t.archive.all} <span className="opacity-50">{c ? workLists[c].length : CATS.reduce((n, k) => n + workLists[k].length, 0)}</span> ]
            </button>
          ))}
        </div>
        <Groups key={tab ?? "all"} lists={tab ? { [tab]: workLists[tab] } : workLists} onOpen={setOpen} />
      </div>

      <CursorBadge />
      <AnimatePresence>{open && <WorkModal work={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
