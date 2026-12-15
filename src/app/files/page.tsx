import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { filesList, pageNumber } from "@/lib/cms/content";
import { CmsNotice } from "@/lib/cms/views";
import { FileCards } from "./file-cards";
import styles from "./files.module.css";

export const metadata: Metadata = {
  title: "ملفات | جمعية رواء للتنمية الأسرية",
  description: "تصفّحوا إصدارات جمعية رواء ومستنداتها المنشورة.",
};

export default async function FilesPage({ searchParams }: { searchParams: Promise<{ page?: string | string[]; q?: string | string[] }> }) {
  const query = await searchParams;
  const page = Math.min(pageNumber(query.page), 100000);
  const term = typeof query.q === "string" ? query.q.trim().slice(0, 100) : "";
  const params = new URLSearchParams({ page: String(page) });
  if (term) params.set("q", term);
  const state = await filesList(`?${params}`);
  if (state.status === "disabled" || state.status === "missing") notFound();
  const current = state.status === "ready" ? state.data.meta?.current_page ?? 1 : 1;
  const last = state.status === "ready" ? state.data.meta?.last_page ?? 1 : 1;
  const link = (number: number) => `/files/?${new URLSearchParams({ ...(term ? { q: term } : {}), page: String(number) })}`;

  return <main className="inner-page">
    <FloatingHeader />
    <header className="inner-hero books-inner-hero">
      <div className="section-shell inner-hero-content">
        <span className="inner-eyebrow">إصدارات رواء</span>
        <h1>ملفات</h1>
        <p>تصفّحوا مستندات الجمعية وإصداراتها المنشورة.</p>
      </div>
    </header>
    <section className="inner-content">
      <div className={`section-shell ${styles.collection}`}>
        <form action="/files/" className={styles.search} role="search">
          <label htmlFor="files-q">البحث في الملفات</label>
          <input id="files-q" name="q" type="search" defaultValue={term} maxLength={100} placeholder="ابحث بعنوان الملف…" />
          <button className={styles.actionButton} type="submit">بحث</button>
        </form>
        {state.status === "ready" && state.data.data.length
          ? <FileCards files={state.data.data} />
          : <CmsNotice state={state.status} empty={term ? "لا توجد ملفات تطابق البحث." : "لا توجد ملفات منشورة حاليًا."} />}
        {(current > 1 || current < last) && <nav className={styles.pagination} aria-label="صفحات الملفات">
          {current > 1 && <a href={link(current - 1)}>السابق</a>}
          <span>{current} / {last}</span>
          {current < last && <a href={link(current + 1)}>التالي</a>}
        </nav>}
      </div>
    </section>
    <SiteFooter />
  </main>;
}
