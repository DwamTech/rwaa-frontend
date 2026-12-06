import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { BookModel } from "@/components/BookShowcase";
import BookDownloadButton from "@/components/BookDownloadButton";
import { books } from "@/data/books";
import styles from "./BookDetail.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return books.map((book) => ({ bookSlug: book.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ bookSlug: string }> }): Promise<Metadata> {
  const { bookSlug } = await params;
  const book = books.find((item) => item.slug === bookSlug);
  return book ? { title: `${book.title} | جمعية رواء للتنمية الأسرية`, description: `تفاصيل ${book.title} من إصدارات جمعية رواء للتنمية الأسرية.` } : {};
}

export default async function BookDetailPage({ params }: { params: Promise<{ bookSlug: string }> }) {
  const { bookSlug } = await params;
  const book = books.find((item) => item.slug === bookSlug);
  if (!book) notFound();
  const number = String(book.number).padStart(2, "0");

  return <main className={styles.page}>
    <FloatingHeader />
    <section className={styles.hero} aria-labelledby="book-title">
      <div className={`section-shell ${styles.heroInner}`}>
        <a className={styles.back} href="/books/">الإصدارات <span aria-hidden="true">←</span></a>
        <span className={styles.eyebrow}>من مكتبة رواء <span>{number}</span></span>
        <h1 id="book-title">{book.title}</h1>
        <p>صفحة خاصة بهذا الإصدار من جمعية رواء للتنمية الأسرية.</p>
      </div>
    </section>

    <section className={`section-shell ${styles.content}`} aria-label="تفاصيل الكتاب">
      <div className={styles.model}><BookModel book={book} /></div>
      <div className={styles.details}>
        <span className={styles.kicker}>إصدار {number} / جمعية رواء</span>
        <h2>{book.title}</h2>
        <p>{book.cover ? "ستُضاف بيانات الكتاب ومحتواه النهائي وملف القراءة عند نشره رسميًا." : "هذا الغلاف نموذج تصميمي للإصدار. ستُضاف بيانات الكتاب ومحتواه النهائي وملف القراءة عند نشره رسميًا."}</p>
        <div className={styles.meta}>
          <div><span>الناشر</span><strong>جمعية رواء للتنمية الأسرية</strong></div>
          <div><span>صيغة الملف</span><strong>PDF عند النشر</strong></div>
        </div>
        <BookDownloadButton file={book.file} fileName={`rawaa-${book.slug}.pdf`} />
      </div>
    </section>

    <nav className={`section-shell ${styles.more}`} aria-label="تصفح الإصدارات الأخرى">
      <span>تصفحوا بقية الإصدارات</span>
      <div>{books.filter((item) => item.slug !== book.slug).map((item) => <a href={`/books/${item.slug}/`} key={item.slug}>{item.title} <span aria-hidden="true">←</span></a>)}</div>
    </nav>
    <SiteFooter />
  </main>;
}
