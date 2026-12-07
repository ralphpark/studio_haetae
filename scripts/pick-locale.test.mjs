// 실행: node --experimental-strip-types scripts/pick-locale.test.mjs
import assert from "node:assert/strict";
import { pickLocale } from "../src/i18n/pick-locale.ts";

assert.equal(pickLocale(undefined, "ko-KR,ko;q=0.9,en-US;q=0.8"), "ko");
assert.equal(pickLocale(undefined, "en-US,en;q=0.9,ko;q=0.8"), "en");
assert.equal(pickLocale(undefined, "ja-JP,en;q=0.5,ko;q=0.9"), "ko"); // q 순서대로
assert.equal(pickLocale(undefined, "fr-FR"), "ko"); // 지원 안 하는 언어 → 기본값
assert.equal(pickLocale(undefined, null), "ko");
assert.equal(pickLocale("en", "ko-KR"), "en"); // 직접 고른 언어가 우선
assert.equal(pickLocale("xx", "en-GB"), "en"); // 이상한 쿠키는 무시
console.log("pick-locale ok");
