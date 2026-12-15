import type { Metadata } from "next";
import Link from "next/link";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { activityCategory, programsCatalogueHref } from "@/lib/activity-sections";
import { cmsMedia } from "@/lib/cms/api";
import { activities, activitySections, pageNumber, programs } from "@/lib/cms/content";
import { type Query } from "@/lib/cms/listings";
import { CmsNotice, MorePages } from "@/lib/cms/views";
import styles from "./ProgramsPage.module.css";

export const metadata: Metadata = { title: "البرامج والأنشطة | جمعية رواء للتنمية الأسرية" };

export default async function ProgramsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const category = typeof query.category === "string" ? query.category.slice(0, 255) : "";
  const filters = new URLSearchParams({ page: String(pageNumber(query.page)), ...(category ? { category } : {}) });
  const [programList, activityList, unfilteredActivityList, sectionList] = await Promise.all([
    programs(), activities("?" + filters), category ? activities("?per_page=1") : null, activitySections(),
  ]);
  const programRows = programList.status === "ready" ? programList.data.data.map((row) =>
    ({ title: row.title, description: row.description, href: `/programs/${encodeURIComponent(row.slug)}/`, cover: null, type: "برنامج" })) : [];
  const activityRows = activityList.status === "ready" ? activityList.data.data.map((row) =>
    ({ title: row.title, description: row.excerpt, href: `/activities/${encodeURIComponent(row.slug)}/`, cover: cmsMedia(row.featured_image_url), type: "نشاط" })) : [];
  const rows = category ? activityRows : [...programRows, ...activityRows];
  const activityCountSource = unfilteredActivityList ?? activityList;
  const activityTotal = activityCountSource.status === "ready"
    ? activityCountSource.data.meta?.total ?? null
    : activityCountSource.status === "disabled" ? 0 : null;
  const programTotal = programList.status === "ready"
    ? programList.data.data.length
    : programList.status === "disabled" ? 0 : null;
  const catalogueTotal = programTotal === null || activityTotal === null ? null : programTotal + activityTotal;
  const sections = sectionList.status === "ready" ? sectionList.data : [];
  const publishedCategories = activityList.status === "ready" ? activityList.data.filter_options?.categories ?? [] : [];
  const sectionNames = new Set(sections.map(({ name }) => name));
  const categories = [
    ...sections.map((section) => ({ value: activityCategory(section), label: section.name })),
    ...publishedCategories.filter((name) => !sectionNames.has(name))
      .map((name) => ({ value: name, label: name })),
  ];
  const selectedSection = sections.find((section) => activityCategory(section) === category || section.name === category);
  const selectedCategory = selectedSection ? activityCategory(selectedSection) : category;
  const noMatchingActivities = Boolean(category) && activityList.status === "ready" && !activityRows.length;
  return <main className={styles.page}>
    <FloatingHeader selectedActivityCategory={selectedCategory} />
    <section className={styles.hero} aria-labelledby="programs-title"><div className={styles.heroInner}>
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>الملف التعريفي</span>
        <h1 id="programs-title">البرامج<br /><span>والأنشطة</span></h1>
        <span className={styles.heroRule} aria-hidden="true" />
        <p>جمعية رواء للتنمية الأسرية</p>
      </div>
      {catalogueTotal !== null && <div className={styles.heroFigure} aria-hidden="true"><span>{catalogueTotal}</span><span>البرامج والأنشطة</span></div>}
    </div></section>
    <section id="programs-list" className={styles.catalogue} aria-labelledby="programs-list-title">
      <div className={styles.shell}>
        <div className={styles.catalogueHeader}>
          <h2 id="programs-list-title">البرامج والأنشطة</h2>
          {activityList.status !== "disabled" && categories.length > 0 && (
            <nav className={styles.sectionFilter} aria-label="أقسام الأنشطة">
              <Link prefetch={false} href={programsCatalogueHref()} aria-current={!category ? "page" : undefined}>الكل</Link>
              {categories.map(({ value, label }) => (
                <Link
                  key={value}
                  href={programsCatalogueHref(value)}
                  prefetch={false}
                  aria-current={selectedCategory === value ? "page" : undefined}
                ><bdi>{label}</bdi></Link>
              ))}
            </nav>
          )}
        </div>
        {noMatchingActivities && <p className={styles.filterNotice} role="status">
          {selectedSection ? <>لا توجد أنشطة منشورة في <strong><bdi>{selectedSection.name}</bdi></strong> بعد.</> : "لا توجد أنشطة منشورة في هذا القسم."}
        </p>}
        {!rows.length && !noMatchingActivities && <CmsNotice state={programList.status === "error" || activityList.status === "error" ? "error" : programList.status === "disabled" && activityList.status === "disabled" ? "disabled" : "ready"} />}
        {rows.length > 0 && <div className={styles.grid}>{rows.map((row) => <article className={styles.card} key={row.href}>
          <a className={styles.cardLink} href={row.href} aria-label={row.title}>
            {row.cover && <img className={styles.cardCover} loading="lazy" src={row.cover} alt="" />}
            <div className={styles.cardContent}>
              <span className={styles.cardType}>{row.type}</span>
              <h3><bdi>{row.title}</bdi></h3>
              {row.description && <p>{row.description}</p>}
              <span className={styles.cardAction} aria-hidden="true">عرض التفاصيل <span>←</span></span>
            </div>
          </a>
        </article>)}</div>}
        {activityList.status === "ready" && <MorePages base="/programs/" pagination={activityList.data.meta} category={selectedCategory} fragment="#programs-list" />}
      </div>
    </section>
    <SiteFooter />
  </main>;
}
