import { cache } from "react";
import type { ActivitySection } from "@/lib/activity-sections";
import { CmsError, cmsRequest } from "./api";
import type { Contact, Identity, ModuleState } from "./site";

export type State<T> = { status: "ready"; data: T } | { status: "missing" | "disabled" | "error" };
export type Block = {
  type: "article" | "image" | "video" | "book" | "section-heading";
  title?: string | null;
  body?: string | null;
  url?: string | null;
  cover_url?: string | null;
  link?: string | null;
  caption?: string | null;
};
export type CmsPage = { id: number; title: string; slug: string; description: string | null };
export type CmsDetail = CmsPage & { blocks: Block[] };
export type PublishedNavigationPage = { path: string; title: string; children?: PublishedNavigationPage[] };
export type News = {
  slug: string; title: string; category: string; excerpt: string;
  featured_image_url: string | null; date_label: string; content?: string;
  media?: { id: number; type: string; url: string; original_name: string | null }[];
};
export type Book = { id: number; slug: string; title: string; author_name?: string | null; description?: string | null; cover_path?: string | null; cover_type?: string | null; source_link?: string | null; download_allowed?: boolean; file_path?: string | null; section?: { id: number; name: string; slug: string } | null };
export type PublishedFile = {
  id: string; title: string; description: string | null; extension: string;
  size: number; published_at: string; cover_url: string | null;
  download_url: string; preview_url: string | null;
};
export type Pagination = { current_page: number; last_page: number };
export type List<T> = { data: T[]; meta?: Pagination; current_page?: number; last_page?: number; filter_options?: { categories: string[] } };
type ActivityList = List<News> & { meta: Pagination & { total: number } };

export const read = cache(async <T,>(path: `/api/${string}`): Promise<State<T>> => {
  try {
    return { status: "ready", data: await cmsRequest<T>(path) };
  } catch (error) {
    if (error instanceof CmsError && error.status === 404) return { status: "missing" };
    if (error instanceof CmsError && error.status === 403) return { status: "disabled" };
    return { status: "error" };
  }
});

export const moduleState = () => read<ModuleState>("/api/dashboard-modules");
export const visibility = () => read<Record<string, boolean>>("/api/support/settings");
export const identity = () => read<{ data: Identity }>("/api/site-identity");
export const contact = () => read<Contact>("/api/site-contact");
export const governance = () => content<List<CmsPage>>("governance", "/api/governance/pages");
export const globalNavigation = () => content<List<PublishedNavigationPage>>("pages", "/api/public/pages/navigation");

export async function content<T>(key: string, path: `/api/${string}`, flag?: string, parent?: string): Promise<State<T>> {
  const [modules, settings] = await Promise.all([moduleState(), flag ? visibility() : null]);
  if (modules.status !== "ready" || (settings && settings.status !== "ready")) return { status: "error" };
  if (modules.data.modules[key] !== true || (parent && modules.data.modules[parent] !== true)
    || (flag && settings?.status === "ready" && settings.data[flag] !== true)) return { status: "disabled" };
  return read<T>(path);
}

export const news = (query = "") => content<List<News>>("articles", `/api/site-articles/items${query}`, "module_articles_enabled");
export const newsHome = () => content<List<News>>("articles", "/api/site-articles/home", "module_articles_enabled");
export const newsDetail = (slug: string) => content<{ data: News; related_articles: News[] }>(
  "articles", `/api/site-articles/items/${encodeURIComponent(slug)}`, "module_articles_enabled");
export const activities = (query = "") => content<ActivityList>("activities", `/api/site-articles/activities/items${query}`, "module_articles_enabled", "articles");
export const activitySections = cache(async (): Promise<State<ActivitySection[]>> => {
  const modules = await moduleState();
  if (modules.status !== "ready") return { status: "error" };
  if (!modules.data.modules.sections) return { status: "disabled" };
  return content<ActivitySection[]>("activities", "/api/sections?module=activities", "module_articles_enabled", "articles");
});
export const activityDetail = (slug: string) => content<{ data: News; related_articles: News[] }>(
  "activities", `/api/site-articles/activities/items/${encodeURIComponent(slug)}`, "module_articles_enabled", "articles");
export const programs = (section: "programs" | "publications" = "programs") =>
  content<List<CmsPage>>("programs", `/api/content/${section}/pages`);
export const filesList = (query = "") =>
  content<List<PublishedFile>>("files", `/api/public/files${query}`, "module_files_enabled");
export const fileDetail = (id: string) =>
  content<{ data: PublishedFile }>("files", `/api/public/files/${encodeURIComponent(id)}`, "module_files_enabled");
export const bookList = (query = "") => content<List<Book>>("library", `/api/library/books${query}`, "module_library_enabled");
export const bookDetail = (slug: string) => content<{ book: Book; related_books?: Book[] }>("library", `/api/library/books/${encodeURIComponent(slug)}`, "module_library_enabled");

export function pageNumber(input: string | string[] | undefined) {
  if (typeof input !== "string" || !/^\d{1,6}$/.test(input)) return 1;
  return Math.max(1, Number(input));
}

type PublicPage = {
  title: string;
  seo: { title?: string; description?: string };
  content: { sections: { id: string; type: string; data: Record<string, unknown> }[] };
  media: Record<string, { url: string; name: string; type: string }>;
};
export const publicPage = (path: string) => content<{ data: PublicPage }>(
  "pages", `/api/public/pages/resolve?${new URLSearchParams({ path: path.replace(/^\//, "") })}`);
export type PublishedPage = PublicPage;

export async function sectionDetail(
  kind: "governance" | "programs" | "publications",
  slug: string,
): Promise<State<{ data: CmsDetail }>> {
  if (kind !== "governance") {
    return content("programs", `/api/content/${kind}/pages/${encodeURIComponent(slug)}`);
  }

  // Next may supply a route segment with its percent-encoding still intact.
  // Decode once, then encode the normalized slug as a single API path segment.
  let segment: string;
  try {
    const decoded = decodeURIComponent(slug);
    if (!decoded || decoded === "." || decoded === ".." || /[/\\]/.test(decoded)) {
      return { status: "missing" };
    }
    segment = encodeURIComponent(decoded);
  } catch (error) {
    if (error instanceof URIError) return { status: "missing" };
    throw error;
  }

  return content("governance", `/api/governance/pages/${segment}`);
}

export type Video = {
  id: number;
  title: string;
  description: string | null;
  section_id: number | null;
  type: "upload" | "link";
  media_type: "video" | "image" | null;
  media_url: string | null;
  thumbnail: string | null;
};

const currentVideoCopy: Record<number, { title: string; description: string }> = {
  1: {
    title: "لقاء توعوي لأبناء رواء",
    description: "لقاء تفاعلي يقدّم للأبناء رسائل تربوية وأنشطة تساعدهم على التعلم والمشاركة.",
  },
  2: {
    title: "نشاط رياضي في الملعب",
    description: "لقطات من نشاط رياضي جماعي يعزّز الحركة والتعاون والروح الرياضية لدى الأبناء.",
  },
  3: {
    title: "منافسات كرة القدم للصغار",
    description: "أجواء حماسية من منافسات كرة القدم ضمن برامج رواء الترفيهية والرياضية.",
  },
  4: {
    title: "رحلة تراكس بولينج للصفوف العليا",
    description: "رحلة ترفيهية تجمع أبناء رواء في تجربة بولينج مليئة بالحماس والتحدي.",
  },
  5: {
    title: "يوم ترفيهي في الألعاب المائية",
    description: "يوم مليء بالمرح واللعب في الألعاب المائية ضمن الأنشطة الترفيهية لأبناء رواء.",
  },
};

export function videoPresentation(video: Video) {
  const fallback = currentVideoCopy[video.id];
  const hasDashboardTitle = video.title.trim() && !/^\d+$/.test(video.title.trim());
  return {
    title: hasDashboardTitle ? video.title : fallback?.title ?? video.title,
    description: video.description?.trim() || fallback?.description || null,
  };
}

export function videoList({ page = 1, perPage = 12, sectionId, random = false }: {
  page?: number; perPage?: number; sectionId?: number; random?: boolean;
} = {}) {
  const query = new URLSearchParams({ media_type: "video", page: String(page), per_page: String(perPage) });
  if (sectionId !== undefined) query.set("section_id", String(sectionId));
  if (random) query.set("random", "1");
  return content<List<Video>>("legacyVisuals", `/api/visuals?${query}`, "module_visuals_enabled");
}

export async function videoDetail(id: string): Promise<State<Video>> {
  if (!/^[1-9]\d{0,19}$/.test(id)) return { status: "missing" };
  const result = await content<Video>("legacyVisuals", `/api/visuals/${id}`, "module_visuals_enabled");
  return result.status === "ready" && result.data.media_type !== "video" ? { status: "missing" } : result;
}

export const videoSections = () => content<{ id: number; name: string }[]>(
  "legacyVisuals", "/api/sections?module=visuals", "module_visuals_enabled",
);

export const facilityStatistics = () => read<{ data: { partnerships: number } }>("/api/site-statistics");

export const bookNavigation = () => content<{ data: { slug: string; name: string; children: { id: number; slug: string; name: string }[] }[] }>(
  "library", "/api/library/navigation", "module_library_enabled");
