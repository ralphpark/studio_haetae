import { NextResponse } from "next/server";
import { GoogleGenerativeAI, SchemaType, type ResponseSchema } from "@google/generative-ai";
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
Only after the user confirms, set done=true and fill summary. Otherwise done=false and summary=null.
summary.details: a bullet list (one item per line, starting with "- ") of every requirement collected, including all URLs and photo filenames.`;

const schema: ResponseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    reply: { type: SchemaType.STRING },
    done: { type: SchemaType.BOOLEAN },
    summary: {
      type: SchemaType.OBJECT,
      nullable: true,
      properties: {
        service: { type: SchemaType.STRING },
        name: { type: SchemaType.STRING },
        email: { type: SchemaType.STRING },
        phone: { type: SchemaType.STRING },
        company: { type: SchemaType.STRING },
        details: { type: SchemaType.STRING },
      },
      required: ["service", "name", "email", "details"],
    },
  },
  required: ["reply", "done"],
};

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
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "not configured" }, { status: 500 });

  const body = await req.json().catch(() => null);
  const lang = body?.lang === "en" ? "en" : "ko";
  if (!isMsgs(body?.messages)) return NextResponse.json({ error: "bad request" }, { status: 400 });

  try {
    const model = new GoogleGenerativeAI(apiKey).getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM(lang),
      generationConfig: { responseMimeType: "application/json", responseSchema: schema, temperature: 0.4 },
    });
    const result = await model.generateContent({
      contents: (body.messages as Msg[]).map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
    });
    const out = JSON.parse(result.response.text());
    const done = out.done === true && isEmail(out.summary?.email);
    return NextResponse.json({ reply: String(out.reply ?? ""), done, summary: done ? out.summary : null });
  } catch (e) {
    console.error("[CHAT]", e);
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}
