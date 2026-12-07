import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/utils/supabase/middleware";
import { hasLocale } from "@/i18n/dict";
import { pickLocale } from "@/i18n/pick-locale";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = `/${pickLocale(request.cookies.get("lang")?.value, request.headers.get("accept-language"))}`;
    return NextResponse.redirect(url);
  }

  // 홈(/ko, /en)은 로그인과 무관하니 세션 갱신을 건너뛴다
  const first = pathname.split("/")[1];
  if (hasLocale(first)) return NextResponse.next();

  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|motion/|work/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4)$).*)",
  ],
};
