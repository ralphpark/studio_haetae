// 실행: node --experimental-strip-types scripts/inquiry.test.mjs
import assert from "node:assert/strict";
import { parseInquiry, buildInquiryEmail, MAX_IMAGES, MAX_IMAGE_B64 } from "../src/utils/inquiry.ts";

const ok = {
  lang: "en",
  summary: { service: "Motion", name: "Kim <b>", email: "kim@example.com", details: "- 30s\n- ref https://youtu.be/x" },
  transcript: [{ role: "user", text: "<script>alert(1)</script>" }, { role: "system", text: "drop me" }],
  images: [{ name: "../../etc/passwd.png", data: "QUJD" }],
};

const q = parseInquiry(ok);
assert.ok(q);
assert.equal(q.transcript.length, 1); // 이상한 role 은 버린다
assert.ok(!q.images[0].name.includes("/") && q.images[0].name.endsWith(".jpg")); // 경로 문자는 지운다

// 막아야 하는 입력
assert.equal(parseInquiry(null), null);
assert.equal(parseInquiry({ ...ok, summary: { ...ok.summary, email: "nope" } }), null);
assert.equal(parseInquiry({ ...ok, summary: { ...ok.summary, details: "" } }), null);
assert.equal(parseInquiry({ ...ok, images: Array(MAX_IMAGES + 1).fill(ok.images[0]) }), null);
assert.equal(parseInquiry({ ...ok, images: [{ name: "a", data: "A".repeat(MAX_IMAGE_B64 + 4) }] }), null);
assert.equal(parseInquiry({ ...ok, images: [{ name: "a", data: "not base64!" }] }), null);

// 메일 본문에 고객 입력이 HTML로 끼어들지 않는다
const { subject, html } = buildInquiryEmail(q);
assert.ok(subject.includes("Motion") && subject.includes("Kim"));
assert.ok(!html.includes("<script>") && html.includes("&lt;script&gt;"));
assert.ok(!html.includes("Kim <b>"));
assert.ok(html.includes('<a href="https://youtu.be/x">'));
console.log("inquiry ok");
