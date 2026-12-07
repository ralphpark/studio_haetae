import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { isEmail } from "@/utils/inquiry";

const MAX_MESSAGES = 40;
const MAX_CHARS = 2000;

const SYSTEM = (lang: "ko" | "en") => `You are the project intake assistant for Studio HaeTae, a studio that makes:
(1) motion graphics (2D/3D product explainers, brand films, app UI motion, kinetic typography),
(2) short-form video editing (YouTube Shorts, Instagram Reels, TikTok, monthly retainers),
(3) development & automation (company websites, web/app services, AI chatbots, workflow and content automation).

Goal: collect a complete brief so the owner can reply with a quote. Be warm, concise and professional.
Reply in ${lang === "ko" ? "Korean (polite 존댓말)" : "English"}, unless the user clearly writes in another language — then follow the user.
Ask at most 2 questions per turn. Keep each reply under 4 short sentences.

First find out which service they need (it can be more than one). Then collect what that service needs:
- Motion graphics: purpose and where it will be shown, target length (e.g. 15/30/60s), style (2D, 3D, character, kinetic type), narration or voice needed, whether a script/storyboard exists, brand assets (logo, colors), reference videos, deadline, budget range.
- Short-form editing: platforms, how raw footage will be shared (link), number of videos (one-off or monthly volume), length per video, style (captions, effects, music), reference links, deadline, budget range.
- Development & automation: what to build or automate, key features, users, current state (idea/plan/design ready), systems to integrate, reference sites, deadline, budget range.
Always collect: name, email (required), phone (optional), company or brand (optional).

The user may attach photos (shown to you as "[photo: filename]") or paste links. Acknowledge them briefly and keep every URL verbatim.
If the user doesn't know something (budget, length…), accept "undecided" and move on — never push.
Never quote prices, promise schedules, or claim work is accepted. Say the owner will personally reply by email within one business day.

When you have the service, name, a valid email and the core requirements, show a short bullet summary and ask the user to confirm sending.
Only after the user confirms, set done=true. Otherwise done=false.
Always fill summary with what you know so far; use "" for anything unknown.
summary.details: a bullet list (one item per line, starting with "- ") of every requirement collected, including all URLs and photo filenames.`;

const str = { type: "string" } as const;
const schema = {
  type: "object",
  additionalProperties: false,
  properties: {
    reply: str,
    done: { type: "boolean" },
    summary: {
      type: "object",
      additionalProperties: false,
      properties: { service: str, name: str, email: str, phone: str, company: str, details: str },
      required: ["service", "name", "email", "phone", "company", "details"],
    },
  },
  required: ["reply", "done", "summary"],
};

const client = new Anthropic(); // ANTHROPIC_API_KEY

type Msg = { role: "user" | "model"; text: string };

const isMsgs = (v: unknown): v is Msg[] =>
  Array.isArray(v) &&
  v.length > 0 &&
  v.length <= MAX_MESSAGES &&
  v.every((m) => m && (m.role === "user" || m.role === "model") && typeof m.text === "string" && m.text.length <= MAX_CHARS) &&
  v[0].role === "user" &&
  v[v.length - 1].role === "user";

// ponytail: 요청 수 제한 없음. 남용이 보이면 Vercel BotID나 IP별 제한을 붙인다
export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: "not configured" }, { status: 500 });

  const body = await req.json().catch(() => null);
  const lang = body?.lang === "en" ? "en" : "ko";
  if (!isMsgs(body?.messages)) return NextResponse.json({ error: "bad request" }, { status: 400 });

  try {
    const res = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      system: SYSTEM(lang),
      output_config: { effort: "low", format: { type: "json_schema", schema } },
      // 안전 분류기가 거절하면 서버가 다른 모델로 이어서 답한다
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      messages: (body.messages as Msg[]).map((m) => ({ role: m.role === "model" ? "assistant" : "user", content: m.text })),
    });
    const text = res.content.find((b) => b.type === "text");
    if (res.stop_reason === "refusal" || !text || text.type !== "text") throw new Error(`no answer: ${res.stop_reason}`);
    const out = JSON.parse(text.text);
    const done = out.done === true && isEmail(out.summary?.email);
    return NextResponse.json({ reply: String(out.reply ?? ""), done, summary: done ? out.summary : null });
  } catch (e) {
    console.error("[CHAT]", e);
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}
