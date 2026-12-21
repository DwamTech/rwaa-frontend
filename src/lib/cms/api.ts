const configuredOrigin = process.env.NEXT_PUBLIC_CMS_ORIGIN;

export class CmsError extends Error {
  constructor(public readonly status: number, public readonly fields: Record<string, string[]> = {}) {
    super(`CMS request failed (${status})`);
  }
}

function cmsOrigin() {
  if (!configuredOrigin) throw new Error("NEXT_PUBLIC_CMS_ORIGIN is missing");
  const url = new URL(configuredOrigin);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.href !== url.origin + "/") {
    throw new Error("NEXT_PUBLIC_CMS_ORIGIN must be an HTTP(S) origin");
  }
  return url.origin;
}

export async function cmsRequest<T>(path: `/api/${string}`, options: { signal?: AbortSignal; body?: FormData } = {}): Promise<T> {
  const timeout = AbortSignal.timeout(8000);
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
  const url = new URL(path, cmsOrigin());
  if (url.origin !== cmsOrigin() || !url.pathname.startsWith("/api/")) throw new Error("Invalid CMS path");
  const response = await fetch(url, {
    signal,
    method: options.body ? "POST" : "GET",
    body: options.body,
    headers: { Accept: "application/json" },
    credentials: "omit",
    cache: "no-store",
    referrerPolicy: "no-referrer",
    redirect: "error",
  });
  if (!response.ok) {
    const error = response.status === 422 ? await response.json().catch(() => null) : null;
    const fields = Object.fromEntries(Object.entries(error?.errors ?? {}).filter(([, messages]) =>
      Array.isArray(messages) && messages.every((item) => typeof item === "string")));
    throw new CmsError(response.status, fields as Record<string, string[]>);
  }
  return response.json() as Promise<T>;
}

export function externalLink(input: string | null | undefined) {
  if (!input) return null;
  try {
    const url = new URL(input);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export function cmsMedia(input: string | null | undefined) {
  if (!input) return null;
  try {
    const origin = cmsOrigin();
    const url = new URL(input, origin);
    if (url.origin !== origin) return externalLink(input);
    if (url.username || url.password) return null;
    if (url.pathname.startsWith("/storage/") && !/^\/storage\/(private|public-requests)(?:\/|$)/.test(url.pathname)) return url.href;
    if (/^\/api\/publication-media\/[a-f0-9-]{36}(?:\/file\.[a-z0-9]+)?$/.test(url.pathname)) return url.href;
    if (/^\/api\/scientific-videos\/items\/[^/]+\/(stream|download)$/.test(url.pathname)) return url.href;
    if (/^\/api\/public\/files\/[a-f0-9-]{36}\/(cover|download)$/.test(url.pathname)) return url.href;
    if (/^\/api\/documents\/\d+\/file$/.test(url.pathname)) return url.href;
    return null;
  } catch {
    return null;
  }
}

export function cmsGovernanceCover(input: string | null | undefined) {
  const cover = cmsMedia(input);
  if (!cover) return null;

  const url = new URL(cover);
  if (url.origin === cmsOrigin()) {
    // The public publication endpoint accepts the asset ID without its file name.
    url.pathname = url.pathname.replace(/^(\/api\/publication-media\/[a-f0-9-]{36})\/file\.[a-z0-9]+$/, "$1");
  }
  return url.href;
}
