// 채팅 상담 → 메일 변환. 의존성 없이 둔다: scripts/inquiry.test.mjs 가 node로 바로 불러 검사한다

export const MAX_IMAGES = 4;
export const MAX_IMAGE_B64 = 1_100_000; // 장당 약 800KB (브라우저에서 1600px JPEG로 줄여 보냄)

export type Summary = { service: string; name: string; email: string; phone?: string; company?: string; details: string };
export type Inquiry = {
  lang: "ko" | "en";
  summary: Summary;
  transcript: { role: "user" | "model"; text: string }[];
  images: { name: string; data: string }[];
};

export const isEmail = (s: unknown): s is string =>
  typeof s === "string" && s.length <= 200 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(s);

export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

// 브라우저에서 온 값은 믿지 않는다: 길이·개수·형식을 자르고 거른다
export function parseInquiry(body: unknown): Inquiry | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const s = (b.summary ?? {}) as Record<string, unknown>;
  if (!isEmail(s.email)) return null;

  const summary: Summary = {
    service: str(s.service, 200),
    name: str(s.name, 100),
    email: s.email,
    phone: str(s.phone, 50),
    company: str(s.company, 200),
    details: str(s.details, 6000),
  };
  if (!summary.name || !summary.details) return null;

  const transcript = (Array.isArray(b.transcript) ? b.transcript : [])
    .slice(0, 60)
    .filter((m): m is { role: "user" | "model"; text: string } => !!m && (m.role === "user" || m.role === "model") && typeof m.text === "string")
    .map((m) => ({ role: m.role, text: m.text.slice(0, 2000) }));

  const rawImages = Array.isArray(b.images) ? b.images : [];
  if (rawImages.length > MAX_IMAGES) return null;
  const images = [];
  for (const img of rawImages) {
    const data = img?.data;
    if (typeof data !== "string" || data.length > MAX_IMAGE_B64 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return null;
    const name = (str(img?.name, 80).replace(/[^\w.\-가-힣 ]/g, "_").replace(/\.[^.]*$/, "") || "photo") + ".jpg";
    images.push({ name, data });
  }

  return { lang: b.lang === "en" ? "en" : "ko", summary, transcript, images };
}

export function buildInquiryEmail(q: Inquiry) {
  const s = q.summary;
  const row = (k: string, v?: string) =>
    v ? `<tr><td style="padding:6px 12px;color:#888;white-space:nowrap">${k}</td><td style="padding:6px 12px">${escapeHtml(v)}</td></tr>` : "";
  const details = escapeHtml(s.details).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>').replace(/\n/g, "<br>");
  const transcript = q.transcript
    .map((m) => `<p style="margin:6px 0"><b>${m.role === "user" ? "고객" : "AI"}</b> ${escapeHtml(m.text).replace(/\n/g, "<br>")}</p>`)
    .join("");

  return {
    subject: `[해태 상담] ${s.service} — ${s.name}${s.company ? ` (${s.company})` : ""}`,
    html: `<div style="font-family:sans-serif;font-size:14px;line-height:1.6;color:#111">
<h2 style="margin:0 0 12px">새 상담 문의 (${q.lang === "en" ? "영문" : "국문"} 페이지)</h2>
<table style="border-collapse:collapse;background:#f6f6f4">${row("서비스", s.service)}${row("이름", s.name)}${row("이메일", s.email)}${row("전화", s.phone)}${row("회사", s.company)}</table>
<h3 style="margin:20px 0 8px">요청 내용</h3><div>${details}</div>
${q.images.length ? `<p style="color:#888">첨부 사진 ${q.images.length}장</p>` : ""}
<h3 style="margin:20px 0 8px">대화 전체</h3><div style="color:#444">${transcript}</div>
<p style="color:#888;margin-top:24px">이 메일에 답장하면 고객(${escapeHtml(s.email)})에게 바로 갑니다.</p></div>`,
  };
}
