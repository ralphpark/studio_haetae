// 의존성 없이 둔다: scripts/pick-locale.test.mjs 가 node로 바로 불러 검사한다
type Locale = "ko" | "en";

// 직접 고른 언어(쿠키) → 브라우저 Accept-Language 순서로 고르고, 둘 다 없으면 한국어
export function pickLocale(cookie: string | undefined, acceptLanguage: string | null): Locale {
  if (cookie === "ko" || cookie === "en") return cookie;
  const langs = (acceptLanguage ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of langs) {
    if (tag.startsWith("ko")) return "ko";
    if (tag.startsWith("en")) return "en";
  }
  return "ko";
}
