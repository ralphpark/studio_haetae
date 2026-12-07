import { NextResponse } from "next/server";
import { Resend } from "resend";
import { buildInquiryEmail, parseInquiry } from "@/utils/inquiry";

// 채팅 상담이 끝나면 정리된 내용과 첨부 사진을 사장님 메일로 보낸다
export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[INQUIRY] RESEND_API_KEY 또는 CONTACT_TO_EMAIL 미설정");
    return NextResponse.json({ error: "not configured" }, { status: 500 });
  }

  const inquiry = parseInquiry(await req.json().catch(() => null));
  if (!inquiry) return NextResponse.json({ error: "bad request" }, { status: 400 });

  const { subject, html } = buildInquiryEmail(inquiry);
  const { error } = await new Resend(apiKey).emails.send({
    from: "Studio HaeTae <hello@haetae.studio>",
    to,
    replyTo: inquiry.summary.email,
    subject,
    html,
    attachments: inquiry.images.map((img) => ({ filename: img.name, content: img.data })),
  });

  if (error) {
    console.error("[INQUIRY] 메일 발송 실패", error);
    return NextResponse.json({ error: "send failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
