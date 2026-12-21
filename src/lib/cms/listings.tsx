import BookShowcase from "@/components/BookShowcase";
import CategoryFilter from "@/components/CategoryFilter";
import filterStyles from "@/components/CategoryFilter.module.css";
import NewsCards from "@/components/NewsCards";
import PreviewVideo from "@/components/PreviewVideo";
import { bookList, bookNavigation, governance, news, pageNumber, programs, videoList, videoPresentation, videoSections, type Book, type CmsPage, type List } from "./content";
import { cmsMedia } from "./api";
import { visualPlayback } from "./video-source";
import { CmsNotice, MorePages } from "./views";

export type Query = Record<string, string | string[] | undefined>;

export function PageLinks({ pages, path }: { pages: CmsPage[]; path: string }) {
  if (!pages.length) return <CmsNotice state="ready" />;
  return <div className="inner-card-grid">{pages.map((page) =>
    <a className="inner-card" key={page.id} href={`${path}${encodeURIComponent(page.slug)}/`}>
      <h2>{page.title}</h2>{page.description && <p>{page.description}</p>}<span>عرض التفاصيل</span>
    </a>)}</div>;
}

export async function GovernanceListing() {
  const state = await governance();
  return state.status === "ready" ? <PageLinks pages={state.data.data} path="/governance/" /> : <CmsNotice state={state.status} />;
}

export function bookCard(book: Book, index: number) {
  const cover = cmsMedia(book.cover_path) ?? (
    book.cover_type === "upload" && book.cover_path?.startsWith("books/") ? cmsMedia("/storage/" + book.cover_path) : null
  );
  return { slug: book.slug || String(book.id), number: index + 1, title: book.title, cover, file: null };
}

function pagination<T>(list: List<T>) {
  return list.meta ?? { current_page: list.current_page ?? 1, last_page: list.last_page ?? 1 };
}

export async function NewsListing({ query }: { query: Query }) {
  const page = pageNumber(query.page);
  const category = typeof query.category === "string" ? query.category.slice(0, 255) : "";
  const qs = new URLSearchParams({ page: String(page), ...(category ? { category } : {}) });
  const state = await news("?" + qs);
  if (state.status !== "ready") return <CmsNotice state={state.status} />;
  const categories = state.data.filter_options?.categories ?? [];
  return <div id="news-results" className={filterStyles.results}>
    <CategoryFilter
      action="/news/#news-results"
      label="تصنيف الأخبار"
      options={categories.map((name) => ({ value: name, label: name }))}
      value={category}
    />
    {state.data.data.length ? <NewsCards items={state.data.data} heading="h2" /> : <CmsNotice state="ready" />}
    <MorePages base="/news/" pagination={pagination(state.data)} category={category} />
  </div>;
}

export async function BooksListing({ query }: { query: Query }) {
  const [navigation, publications] = await Promise.all([bookNavigation(), programs("publications")]);
  const categories = navigation.status === "ready"
    ? navigation.data.data.filter((area) => area.slug !== "governance").flatMap((area) => area.children)
    : [];
  const category = typeof query.section === "string" ? categories.find((row) => String(row.id) === query.section) : undefined;
  const filters = new URLSearchParams({ page: String(pageNumber(query.page)), ...(category ? { section_id: String(category.id) } : {}) });
  const books = await bookList("?" + filters);
  return <div id="books-results" className={filterStyles.results}>
    <CategoryFilter
      action="/books/#books-results"
      label="تصنيف الكتب"
      name="section"
      options={categories.map((row) => ({ value: String(row.id), label: row.name }))}
      value={category ? String(category.id) : ""}
    />
    {books.status === "ready" && books.data.data.length ? <>
      <BookShowcase items={books.data.data.map(bookCard)} limit={books.data.data.length} showTitles />
      <MorePages base="/books/" pagination={pagination(books.data)} category={category ? String(category.id) : undefined} categoryKey="section" />
    </> : <CmsNotice state={books.status} empty="لا توجد كتب منشورة حاليًا." />}
    {publications.status === "ready" && publications.data.data.length > 0 && <PageLinks pages={publications.data.data} path="/publications/" />}
  </div>;
}

export async function VideosListing({ query }: { query: Query }) {
  const sections = await videoSections();
  const categories = sections.status === "ready" ? sections.data : [];
  const category = typeof query.category === "string"
    ? categories.find(({ id, name }) => String(id) === query.category || name === query.category)
    : undefined;
  const selected = category ? String(category.id) : "";
  const published = await videoList({ page: pageNumber(query.videoPage ?? query.page), sectionId: category?.id });
  if (published.status !== "ready") return <CmsNotice state={published.status} />;

  return <div id="videos-results" className={filterStyles.results}>
    <CategoryFilter
      action="/videos/#videos-results"
      label="تصنيف المرئيات"
      options={categories.map(({ id, name }) => ({ value: String(id), label: name }))}
      value={selected}
    />
    {published.data.data.length ? <div className="videos-gallery">{published.data.data.map((video) => {
      const { file, poster } = visualPlayback(video);
      const presentation = videoPresentation(video);
      const href = `/videos/${video.id}/#watch`;
      return <article className="video-item" key={video.id}>
        <a className="video-frame video-preview-link" href={href} aria-label={`عرض فيديو ${presentation.title}`}>
          <PreviewVideo src={file} poster={poster} />
        </a>
        <h3><a href={href}>{presentation.title}</a></h3>
        {presentation.description && <p>{presentation.description}</p>}
      </article>;
    })}</div> : <CmsNotice state="ready" />}
    <MorePages base="/videos/" pagination={pagination(published.data)} category={selected || undefined} pageKey="videoPage" />
  </div>;
}
