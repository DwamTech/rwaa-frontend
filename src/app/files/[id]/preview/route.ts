import { cmsMedia } from "@/lib/cms/api";
import { fileDetail } from "@/lib/cms/content";
import { fileIdPattern } from "@/lib/file-covers";

export const dynamic = "force-dynamic";

const privateHeaders = { "Cache-Control": "private, no-store" };
const unavailable = (status = 404) => new Response(null, { status, headers: privateHeaders });

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!fileIdPattern.test(id)) return unavailable();
  const state = await fileDetail(id);
  if (state.status !== "ready") return unavailable(state.status === "error" ? 503 : 404);
  const relative = `/api/public/files/${id}/download?preview=1`;
  if (state.data.data.preview_url !== relative) return unavailable();
  const source = cmsMedia(relative);
  if (!source) return unavailable();

  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 12_000);
  try {
    const upstream = await fetch(source, {
      signal: AbortSignal.any([request.signal, controller.signal]),
      cache: "no-store", redirect: "error", credentials: "omit",
    });
    if (!upstream.ok || !upstream.body || upstream.headers.get("Content-Type")?.split(";")[0] !== "application/pdf") {
      await upstream.body?.cancel();
      return unavailable(upstream.status === 403 || upstream.status === 404 ? 404 : 502);
    }
    return new Response(upstream.body, { headers: {
      ...privateHeaders,
      "Content-Type": "application/pdf",
      "Content-Disposition": "inline",
      "Content-Security-Policy": "sandbox; default-src 'none'",
      "X-Content-Type-Options": "nosniff",
    } });
  } catch {
    return unavailable(502);
  } finally {
    clearTimeout(deadline);
  }
}
