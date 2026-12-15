import { fileDetail } from "@/lib/cms/content";
import { availableCover, fileIdPattern, loadCover } from "@/lib/file-covers";

export const dynamic = "force-dynamic";

const unavailable = () => new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!fileIdPattern.test(id)) return unavailable();
  const state = await fileDetail(id);
  if (state.status !== "ready") return unavailable();
  const revision = await availableCover(state.data.data);
  if (!revision || new URL(request.url).searchParams.get("v") !== revision) return unavailable();

  const image = await loadCover(id, revision).catch(() => null);
  if (!image) return unavailable();
  const etag = `"${revision}"`;
  const headers = {
    "Cache-Control": "public, max-age=0, must-revalidate",
    "Content-Type": "image/webp",
    "X-Content-Type-Options": "nosniff",
    ETag: etag,
  };
  if (request.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers });
  return new Response(new Uint8Array(image), { headers: { ...headers, "Content-Length": String(image.length) } });
}
