import { NextResponse, type NextRequest } from "next/server";
import { cmsRequest } from "@/lib/cms/api";

async function unavailable(closed: boolean) {
  const title = closed ? "الموقع مغلق مؤقتًا" : "تعذّر الاتصال بالموقع";
  const headers = {
    "Cache-Control": "private, no-store",
    "Content-Type": "text/html; charset=utf-8",
    "Retry-After": "60",
    "X-Robots-Tag": "noindex, nofollow",
  };
  const fallback = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>${title}</title><h1>${title}</h1></html>`;
  const internal = process.env.RWAA_FRONTEND_INTERNAL_ORIGIN;
  if (internal) {
    try {
      const path = closed ? "/maintenance/" : "/service-unavailable/";
      const page = await fetch(new URL(path, internal), { cache: "no-store", signal: AbortSignal.timeout(2500) });
      if (page.ok) return new NextResponse(await page.text(), { status: 503, headers });
    } catch {
      return new NextResponse(fallback, { status: 503, headers });
    }
  }
  return new NextResponse(fallback, { status: 503, headers });
}

export async function middleware() {
  try {
    const { status } = await cmsRequest<{ status: string }>("/api/site/status");
    if (status === "open") return NextResponse.next({ headers: { "Cache-Control": "private, no-store" } });
    return unavailable(status === "closed");
  } catch {
    return unavailable(false);
  }
}

export const config = {
  runtime: "nodejs",
  matcher: ["/((?!_next/|maintenance(?:/|$)|service-unavailable(?:/|$)|.*\\.[a-zA-Z0-9]+$).*)"],
};
