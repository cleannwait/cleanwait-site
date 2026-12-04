import { NextResponse, type NextRequest } from "next/server";
import { MEDEWERKER_COOKIE, leesToken } from "@/lib/staff/token";

export async function middleware(request: NextRequest) {
  const pad = request.nextUrl.pathname;
  if (!pad.startsWith("/medewerkers")) return NextResponse.next();

  const geheim = process.env.STAFF_SECRET ?? "";
  const token = request.cookies.get(MEDEWERKER_COOKIE)?.value;
  const sessie = await leesToken(token, geheim);
  const login = pad === "/medewerkers/login";

  if (!login && !sessie) {
    return NextResponse.redirect(new URL("/medewerkers/login", request.url));
  }
  if (login && sessie) {
    return NextResponse.redirect(new URL("/medewerkers", request.url));
  }

  const antwoord = NextResponse.next();
  antwoord.headers.set("X-Robots-Tag", "noindex, nofollow");
  return antwoord;
}

export const config = {
  matcher: ["/medewerkers/:path*"],
};
