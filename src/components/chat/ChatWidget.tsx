"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Paperclip, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLang, useT } from "@/i18n/lang";
import { MAX_IMAGES } from "@/utils/inquiry";

const EVENT = "haetae:chat";
export const openChat = () => window.dispatchEvent(new Event(EVENT));

type Msg = { role: "user" | "model"; text: string; photos?: string[] };
type Photo = { name: string; data: string; url: string };

// 사진은 브라우저에서 1600px JPEG로 줄여 보낸다 (Vercel 요청 4.5MB 제한)
async function shrink(file: File): Promise<Photo> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const url = canvas.toDataURL("image/jpeg", 0.82);
  return { name: file.name, data: url.split(",")[1], url };
}

export function ChatWidget() {
  const lang = useLang();
  const t = useT().chat;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [photos, setPhotos] = useState<Photo[]>([]); // 보낼 사진 전체
  const [pending, setPending] = useState<Photo[]>([]); // 다음 메시지에 붙일 사진
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<"chat" | "sent" | "error">("chat");
  const [notice, setNotice] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    // 오토 DM 링크(haetae.studio/ko?chat=open)로 들어오면 채팅창을 바로 연다
    if (new URLSearchParams(location.search).get("chat") === "open") setOpen(true);
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy, status]);

  const reset = () => {
    setMsgs([]);
    setPhotos([]);
    setPending([]);
    setStatus("chat");
    setNotice("");
  };

  const send = async (text: string) => {
    if (busy || status !== "chat" || (!text.trim() && !pending.length)) return;
    const photoNote = pending.map((p) => `[photo: ${p.name}]`).join(" ");
    const userMsg: Msg = { role: "user", text: [text.trim(), photoNote].filter(Boolean).join("\n"), photos: pending.map((p) => p.url) };
    const next = [...msgs, userMsg];
    setMsgs(next);
    setInput("");
    setPending([]);
    setNotice("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: next.slice(-40).map(({ role, text }) => ({ role, text })) }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      const withReply = [...next, { role: "model" as const, text: data.reply }];
      setMsgs(withReply);

      if (data.done && data.summary) {
        const sent = await fetch("/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lang,
            summary: data.summary,
            transcript: withReply.map(({ role, text }) => ({ role, text })),
            images: photos.map(({ name, data }) => ({ name, data })),
          }),
        });
        setStatus(sent.ok ? "sent" : "error");
      }
    } catch {
      setNotice(t.error);
    } finally {
      setBusy(false);
    }
  };

  const addPhotos = async (files: FileList | null) => {
    if (!files) return;
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (photos.length + list.length > MAX_IMAGES) {
      setNotice(t.tooMany);
      return;
    }
    const shrunk = await Promise.all(list.map(shrink));
    setPhotos((p) => [...p, ...shrunk]);
    setPending((p) => [...p, ...shrunk]);
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.08 }}
            onClick={() => setOpen(true)}
            aria-label={t.open}
            className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[95] w-14 h-14 md:w-16 md:h-16 rounded-full bg-accent text-black flex items-center justify-center shadow-2xl"
          >
            <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-30" />
            <MessageCircle className="relative w-6 h-6 md:w-7 md:h-7" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label={t.title}
            className="fixed z-[95] inset-x-2 bottom-2 top-16 md:inset-auto md:bottom-8 md:right-8 md:w-[400px] md:h-[620px] md:max-h-[calc(100svh-4rem)] flex flex-col rounded-2xl border border-[#E7E5DF]/10 bg-[#0f1211] text-[#E7E5DF] shadow-2xl overflow-hidden origin-bottom-right"
          >
            <header className="flex items-center justify-between px-5 py-4 border-b border-[#E7E5DF]/10">
              <div>
                <p className="font-display text-xl tracking-tight">{t.title}</p>
                <p className="font-mono text-[10px] tracking-wider text-[#E7E5DF]/50 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {t.status}
                </p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="close" className="p-2 text-[#E7E5DF]/60 hover:text-accent transition-colors">
                <X className="w-5 h-5" />
              </button>
            </header>

            <div ref={scroller} data-lenis-prevent className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-3 text-sm leading-relaxed">
              <Bubble role="model" text={t.greeting} />
              {msgs.length === 0 && (
                <div className="flex flex-wrap gap-2">
                  {t.quick.map((q) => (
                    <button key={q} onClick={() => send(q)} className="px-3 py-1.5 rounded-full border border-accent/40 text-accent text-xs hover:bg-accent hover:text-black transition-colors">
                      {q}
                    </button>
                  ))}
                </div>
              )}
              {msgs.map((m, i) => (
                <Bubble key={i} role={m.role} text={m.text.replace(/\[photo: [^\]]+\]/g, "").trim()} photos={m.photos} />
              ))}
              {busy && (
                <div className="self-start flex gap-1 px-4 py-3 rounded-2xl bg-white/5">
                  {[0, 1, 2].map((d) => (
                    <motion.span key={d} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: d * 0.2 }} className="w-1.5 h-1.5 rounded-full bg-[#E7E5DF]" />
                  ))}
                </div>
              )}
              {status !== "chat" && (
                <div className={`self-stretch text-center text-xs px-4 py-3 rounded-xl ${status === "sent" ? "bg-accent/15 text-accent" : "bg-red-500/10 text-red-300"}`}>
                  {status === "sent" ? t.sent : t.error}
                  <button onClick={reset} className="block mx-auto mt-2 underline underline-offset-4">
                    {t.restart}
                  </button>
                </div>
              )}
            </div>

            {notice && <p className="px-5 pb-2 text-xs text-red-300">{notice}</p>}
            {pending.length > 0 && (
              <div className="flex gap-2 px-4 pb-2">
                {pending.map((p, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={p.url} alt={p.name} className="w-12 h-12 object-cover rounded-lg border border-white/10" />
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-end gap-2 px-3 py-3 border-t border-[#E7E5DF]/10"
            >
              <input ref={fileInput} type="file" accept="image/*" multiple hidden onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />
              <button type="button" onClick={() => fileInput.current?.click()} disabled={status !== "chat"} aria-label={t.attach} className="p-2.5 text-[#E7E5DF]/60 hover:text-accent disabled:opacity-30 transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                maxLength={2000}
                disabled={status !== "chat"}
                placeholder={t.placeholder}
                className="flex-1 resize-none max-h-32 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-accent/50 placeholder:text-white/30 disabled:opacity-40"
              />
              <button type="submit" disabled={busy || status !== "chat"} aria-label={t.send} className="p-2.5 rounded-xl bg-accent text-black disabled:opacity-30 transition-opacity">
                <Send className="w-5 h-5" />
              </button>
            </form>
            <p className="px-4 pb-3 text-[10px] text-[#E7E5DF]/35 text-center">{t.privacy}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Bubble({ role, text, photos }: { role: "user" | "model"; text: string; photos?: string[] }) {
  const mine = role === "user";
  return (
    <div className={`max-w-[85%] flex flex-col gap-2 ${mine ? "self-end items-end" : "self-start"}`}>
      {photos && photos.length > 0 && (
        <div className="flex flex-wrap gap-1.5 justify-end">
          {photos.map((u, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={u} alt="" className="w-20 h-20 object-cover rounded-lg" />
          ))}
        </div>
      )}
      {text && (
        <p className={`px-4 py-2.5 rounded-2xl whitespace-pre-wrap break-words ${mine ? "bg-accent text-black rounded-br-sm" : "bg-white/5 rounded-bl-sm"}`}>{text}</p>
      )}
    </div>
  );
}
