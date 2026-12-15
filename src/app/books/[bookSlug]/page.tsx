import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { BookModel } from "@/components/BookShowcase";
import BookDownloadButton from "@/components/BookDownloadButton";
import { bookDetail } from "@/lib/cms/content";
import { bookCard } from "@/lib/cms/listings";
import { cmsMedia, externalLink } from "@/lib/cms/api";
import { CmsNotice } from "@/lib/cms/views";
import styles from "./BookDetail.module.css";

export async function generateMetadata({ params }: { params: Promise<{ bookSlug: string }> }): Promise<Metadata> {
  const { bookSlug } = await params;
  const result = await bookDetail(bookSlug);
  const book = result.status === "ready" ? result.data.book : null;
  return book ? { title: `${book.title} | جمعية رواء للتنمية الأسرية`, description: `تفاصيل ${book.title} من إصدارات جمعية رواء للتنمية الأسرية.` } : {};
}

export default async function BookDetailPage({ params }: { params: Promise<{ bookSlug: string }> }) {
  const { bookSlug } = await params;
  const result = await bookDetail(bookSlug);
  if (result.status === "missing" || result.status === "disabled") notFound();
  if (result.status !== "ready") return <main className="inner-content"><CmsNotice state={result.status} /></main>;
  const source = result.data.book;
  const book = bookCard(source, Math.max(0, source.id - 1));
  const filename = source.file_path;
  const file = filename && /^books\/files\/[a-z0-9._-]+$/i.test(filename) ? cmsMedia("/storage/" + filename) : null;
  const sourceLink = externalLink(source.source_link);
  const books = (result.data.related_books ?? []).map(bookCard);
  const number = String(book.number).padStart(2, "0");

  return <main className={styles.page}>
    <FloatingHeader />
    <section className={styles.hero} aria-labelledby="book-title">
      <div className={`section-shell ${styles.heroInner}`}>
        <a className={styles.back} href="/books/">الإصدارات <span aria-hidden="true">←</span></a>
        <span className={styles.eyebrow}>من مكتبة رواء <span>{number}</span></span>
        <h1 id="book-title">{book.title}</h1>
        {source.description && <p>{source.description}</p>}
      </div>
    </section>

    <section className={`section-shell ${styles.content}`} aria-label="تفاصيل الكتاب">
      <div className={styles.model}><BookModel book={book} /></div>
      <div className={styles.details}>
        <span className={styles.kicker}>إصدار {number} / جمعية رواء</span>
        <h2>{book.title}</h2>
        {source.author_name && <p>{source.author_name}</p>}
        {sourceLink && <a className="text-link" href={sourceLink} rel="noreferrer" target="_blank">عرض المصدر</a>}
        {file && source.download_allowed && <BookDownloadButton file={file} fileName={filename!.split("/").at(-1)!} />}
        {!file && !sourceLink && <p>لا يوجد ملف منشور لهذا الإصدار.</p>}
      </div>
    </section>

    <nav className={`section-shell ${styles.more}`} aria-label="تصفح الإصدارات الأخرى">
      <span>تصفحوا بقية الإصدارات</span>
      <div>{books.filter((item) => item.slug !== book.slug).map((item) => <a href={`/books/${encodeURIComponent(item.slug)}/`} key={item.slug}>{item.title} <span aria-hidden="true">←</span></a>)}</div>
    </nav>
    <SiteFooter />
  </main>;
}
