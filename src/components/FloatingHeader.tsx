"use client";

import { useCmsSite } from "@/lib/cms/provider";
import { cmsMedia } from "@/lib/cms/api";
import { rwaaLogo, rwaaName } from "@/lib/cms/site";
import { activityCategory, programsCatalogueHref } from "@/lib/activity-sections";
import type { PublishedNavigationPage } from "@/lib/cms/content";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type IconName = "home" | "family" | "programs" | "governance" | "news" | "contact" | "editions" | "video" | "files" | "join" | "member" | "volunteer" | "careers" | "track";

function NavIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></>,
    family: <><circle cx="8" cy="7" r="2" /><circle cx="16" cy="7" r="2" /><path d="M3 19v-3a5 5 0 0 1 10 0v3H3Zm10 0h8v-3a5 5 0 0 0-8-4" /></>,
    programs: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4m8-4v4M8 14h3m-3 3h6" /></>,
    governance: <><path d="M12 2 4 6v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6l-8-4Z" /><path d="m8.5 12 2.3 2.3 4.7-4.8" /></>,
    news: <><path d="M4 4h13a2 2 0 0 1 2 2v13H6a2 2 0 0 1-2-2V4Z" /><path d="M19 8h1a1 1 0 0 1 1 1v9a1 1 0 0 1-2 0M8 9h7M8 13h7M8 17h4" /></>,
    contact: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3-.6L4 20l1.6-5.2a8 8 0 0 1-.6-3.3 7.5 7.5 0 0 1 15 0Z" /><path d="M9 11.5h7m-7 3h4" /></>,
    editions: <><path d="M12 6c-2.5-1.5-5-2-9-1v14c4-1 6.5-.5 9 1 2.5-1.5 5-2 9-1V5c-4-1-6.5-.5-9 1Zm0 0v14" /></>,
    video: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m10 9 5 3-5 3V9Z" /></>,
    files: <><path d="M7 3h7l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v5h4M9 13h6m-6 4h6" /></>,
    join: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2H3Zm15-12v8m-4-4h8" /></>,
    member: <><circle cx="12" cy="8" r="3" /><path d="M5 20v-2a7 7 0 0 1 14 0v2H5Z" /></>,
    volunteer: <><path d="M12 20s-8-4.8-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.2-8 10-8 10Z" /></>,
    careers: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2" /></>,
    track: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 3.5V2h6v1.5M9 10h6m-6 4h6m-6 4h3" /></>,
  };
  return <svg className="rawaa-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

type MobileNavItem = {
  label: string;
  key?: string;
  icon?: IconName;
  href?: string;
  pageLinkLabel?: string;
  children?: MobileNavItem[];
};

const mainLinks = [
  { href: "/", label: "الرئيسية", icon: "home" },
  { href: "/about/", label: "من نحن", icon: "family" },
  { href: "/governance/", label: "الحوكمة", icon: "governance" },
  { href: "/programs/", label: "البرامج والأنشطة", icon: "programs" },
  { href: "/news/", label: "أخبارنا", icon: "news" },
] satisfies MobileNavItem[];

const editions = [
  { href: "/videos/", label: "مرئيات", detail: "محتوى رواء بالصوت والصورة", icon: "video" },
  { href: "/files/", label: "ملفات", detail: "المستندات وإصدارات الجمعية", icon: "files" },
] satisfies (MobileNavItem & { detail: string })[];

const joinLinks = [
  { href: "/join/member/", label: "طلب العضوية", detail: "المشاركة في دعم أنشطة الجمعية", icon: "member" },
  { href: "/join/volunteer/", label: "طلب التطوع", detail: "المشاركة بالوقت والخبرة", icon: "volunteer" },
  { href: "/join/careers/", label: "التوظيف", detail: "عرض فرص العمل", icon: "careers" },
  { href: "/join/track/", label: "متابعة الطلب", detail: "الاستعلام بالرقم المرجعي", icon: "track" },
] satisfies (MobileNavItem & { detail: string })[];

const reservedPaths = new Set([
  "/about", "/contact", "/terms", "/privacy", "/news", "/governance", "/programs", "/videos", "/books",
  "/maintenance", "/service-unavailable", "/under-construction",
]);

function publishedNavTree(pages: PublishedNavigationPage[]): MobileNavItem[] {
  return pages.flatMap(({ path, title, children }) => {
    const childLinks = publishedNavTree(children ?? []);
    const href = `/${path.replace(/^\/|\/$/g, "")}`;
    if (!/^(?:\/[\p{L}\p{N}-]+)+$/u.test(href) || reservedPaths.has(href)) return childLinks;
    return [{ href: `${href}/`, label: title, children: childLinks }];
  });
}

function flatNavLinks(items: MobileNavItem[]) {
  return items.flatMap(({ href, label, children }): { href: string; label: string }[] => [
    ...(href ? [{ href, label }] : []),
    ...flatNavLinks(children ?? []),
  ]);
}

function isCurrentItem(item: MobileNavItem, active: (href: string) => boolean): boolean {
  return Boolean(item.href && active(item.href)) || Boolean(item.children?.some((child) => isCurrentItem(child, active)));
}

function MobileNavList({ items, active, closeMenu }: {
  items: MobileNavItem[];
  active: (href: string) => boolean;
  closeMenu: () => void;
}) {
  const group = useId();
  return <ul className="rawaa-mobile-links">{items.map((item) => {
    const { key, href, icon, label, children } = item;
    const content = <>{icon && <NavIcon name={icon} />}<span>{label}</span></>;
    return <li key={href ?? key}>
      {children?.length ? <details name={group} open={isCurrentItem(item, active) || undefined}>
        <summary className="rawaa-mobile-row">{content}<span className="rawaa-chevron" aria-hidden="true" /></summary>
        <MobileNavList
          items={href ? [{ href, label: item.pageLinkLabel ?? "عرض الصفحة" }, ...children] : children}
          active={active}
          closeMenu={closeMenu}
        />
      </details> : <a className="rawaa-mobile-row" href={href} aria-current={href && active(href) ? "page" : undefined} onClick={closeMenu}>{content}</a>}
    </li>;
  })}</ul>;
}

export default function FloatingHeader({ selectedActivityCategory }: { selectedActivityCategory?: string } = {}) {
  const pathname = usePathname();
  const site = useCmsSite();
  const modules = site.modules?.modules;
  const logo = cmsMedia(site.identity?.logo_url) ?? rwaaLogo;
  const name = site.identity?.name.ar ?? rwaaName;
  const visibleMain = mainLinks.filter(({ href }) => {
    if (href === "/governance/") return modules?.governance === true;
    if (href === "/programs/") return modules?.programs === true || (modules?.activities && site.editorialVisible);
    if (href === "/news/") return modules?.articles === true && site.editorialVisible;
    return true;
  });
  const visibleEditions = editions.filter(({ href }) => href === "/videos/"
    ? modules?.legacyVisuals && site.mediaVisible : modules?.files && site.filesVisible);
  const governanceLinks = modules?.governance ? site.governance ?? [] : [];
  const governanceItems = governanceLinks.map(({ slug, title }) => ({ href: `/governance/${encodeURIComponent(slug)}/`, label: title }));
  const activityItems = modules?.activities && modules?.articles && site.editorialVisible
    ? (site.activitySections ?? []).map((section) => ({
        href: programsCatalogueHref(activityCategory(section)),
        label: section.name,
      }))
    : [];
  const publishedTree = publishedNavTree(site.navigation ?? []);
  const publishedPages = flatNavLinks(publishedTree);
  const mobileLinks: MobileNavItem[] = [
    ...visibleMain.map((link) => {
      if (link.href === "/governance/" && governanceItems.length)
        return { ...link, pageLinkLabel: "ملفات الحوكمة", children: governanceItems };
      if (link.href === "/programs/" && activityItems.length)
        return { ...link, pageLinkLabel: "كل البرامج والأنشطة", children: activityItems };
      return link;
    }),
    ...publishedTree,
    ...(visibleEditions.length ? [{ key: "editions", label: "إصدارات", icon: "editions" as const, children: visibleEditions }] : []),
    ...(modules?.applications ? [{ key: "join", label: "الانضمام", icon: "join" as const, children: joinLinks }] : []),
  ];

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"editions" | "join" | "governance" | "activities" | null>(null);
  const mobileDialog = useRef<HTMLDialogElement>(null);
  const activitiesTrigger = useRef<HTMLButtonElement>(null);
  const dialogId = useId();
  const activitiesPanelId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    const onResize = () => { if (window.innerWidth > 1120) mobileDialog.current?.close(); else setOpenDropdown(null); };
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenDropdown(null); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const onProgramsPage = pathname.replace(/\/$/, "") === "/programs";
  const active = (href: string) => {
    if (onProgramsPage && href.startsWith("/programs/?")) {
      return href === programsCatalogueHref(selectedActivityCategory);
    }
    if (href === "/programs/" && selectedActivityCategory) return false;
    return pathname.replace(/\/$/, "") === href.replace(/\/$/, "");
  };
  const closeMenu = () => mobileDialog.current?.close();

  return (
    <header className={`floating-header rawaa-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="floating-header-inner rawaa-header-inner">
        <a className="rawaa-header-brand" href="/" onClick={closeMenu} aria-label={name + "، العودة للرئيسية"}>
          <span className="rawaa-header-mark"><img src={logo} alt="" /></span>
          <span className="rawaa-mobile-brand-name">{name}</span>
        </a>

        <nav className="rawaa-header-nav" aria-label="التنقل الرئيسي">
          {visibleMain.map((link) => link.href === "/governance/" && governanceLinks.length ? (
            <div className={`rawaa-nav-dropdown${openDropdown === "governance" ? " is-open" : ""}`} key={link.href}
              onMouseEnter={() => setOpenDropdown("governance")} onMouseLeave={() => setOpenDropdown(null)}
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null); }}>
              <button type="button" aria-haspopup="true" aria-expanded={openDropdown === "governance"} onClick={() => setOpenDropdown("governance")}>
                <NavIcon name="governance" />{link.label}<span className="rawaa-chevron" aria-hidden="true" />
              </button>
              <div className="rawaa-nav-panel">
                <div className="rawaa-nav-panel-items rawaa-nav-scroll">
                  {governanceLinks.map((page) => {
                    const href = `/governance/${encodeURIComponent(page.slug)}/`;
                    return <a key={page.slug} href={href} aria-current={active(href) ? "page" : undefined}>{page.title}</a>;
                  })}
                </div>
              </div>
            </div>
          ) : link.href === "/programs/" && activityItems.length ? (
            <div
              className={`rawaa-nav-dropdown${openDropdown === "activities" ? " is-open" : ""}`}
              key={link.href}
              onMouseEnter={() => setOpenDropdown("activities")}
              onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setOpenDropdown(null); }}
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null); }}
              onKeyDown={(event) => {
                if (event.key === "Escape" && openDropdown === "activities") activitiesTrigger.current?.focus();
              }}
            >
              <button
                ref={activitiesTrigger}
                type="button"
                className={onProgramsPage || pathname.startsWith("/activities/") ? "is-active" : undefined}
                aria-controls={activitiesPanelId}
                aria-expanded={openDropdown === "activities"}
                onClick={() => setOpenDropdown("activities")}
              >
                <NavIcon name="programs" />{link.label}<span className="rawaa-chevron" aria-hidden="true" />
              </button>
              <div className="rawaa-nav-panel" id={activitiesPanelId}>
                <div className="rawaa-nav-panel-items rawaa-nav-scroll">
                  <Link prefetch={false} href={link.href} aria-current={active(link.href) ? "page" : undefined} onClick={() => setOpenDropdown(null)}>كل البرامج والأنشطة</Link>
                  {activityItems.map(({ href, label }) => (
                    <Link key={href} prefetch={false} href={href} aria-current={active(href) ? "page" : undefined} onClick={() => setOpenDropdown(null)}><bdi>{label}</bdi></Link>
                  ))}
                </div>
              </div>
            </div>
          ) : <a key={link.href} href={link.href} className={active(link.href) ? "is-active" : undefined} aria-current={active(link.href) ? "page" : undefined}><NavIcon name={link.icon as IconName} />{link.label}</a>)}
          {publishedPages.map((page) => <a key={page.href} href={page.href}>{page.label}</a>)}
          {visibleEditions.length > 0 && <div className={`rawaa-nav-dropdown${openDropdown === "editions" ? " is-open" : ""}`} onMouseEnter={() => setOpenDropdown("editions")} onMouseLeave={() => setOpenDropdown(null)} onFocus={() => setOpenDropdown("editions")} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null); }}>
            <button type="button" className={visibleEditions.some((link) => active(link.href)) ? "is-active" : undefined} aria-haspopup="true" aria-expanded={openDropdown === "editions"} onMouseDown={(event) => event.preventDefault()}><NavIcon name="editions" />إصدارات <span className="rawaa-chevron" aria-hidden="true" /></button>
            <div className="rawaa-nav-panel" id="rawaa-editions-panel">
              <div className="rawaa-nav-panel-items rawaa-nav-scroll">
                <span className="rawaa-nav-panel-kicker">مكتبة رواء</span>
                {visibleEditions.map((link) => <a key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined}><NavIcon name={link.icon as IconName} /><span><strong>{link.label}</strong><small>{link.detail}</small></span></a>)}
              </div>
            </div>
          </div>}
        </nav>

        <div className="rawaa-header-actions">
          <a className={`rawaa-contact-trigger${active("/contact/") ? " is-active" : ""}`} href="/contact/" aria-label="التواصل معنا" aria-current={active("/contact/") ? "page" : undefined}><NavIcon name="contact" /><span>التواصل معنا</span></a>
          {modules?.applications && <div className={`rawaa-nav-dropdown rawaa-join-dropdown${openDropdown === "join" ? " is-open" : ""}`} onMouseEnter={() => setOpenDropdown("join")} onMouseLeave={() => setOpenDropdown(null)} onFocus={() => setOpenDropdown("join")} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null); }}>
            <button type="button" className="rawaa-join-trigger" aria-haspopup="true" aria-expanded={openDropdown === "join"} onMouseDown={(event) => event.preventDefault()}><NavIcon name="join" />الانضمام <span className="rawaa-chevron" aria-hidden="true" /></button>
            <div className="rawaa-nav-panel rawaa-join-panel">
              <div className="rawaa-nav-panel-items rawaa-nav-scroll">
                <span className="rawaa-nav-panel-kicker">المشاركة في أثر رواء</span>
                {joinLinks.map((link) => <a key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined}><NavIcon name={link.icon as IconName} /><span><strong>{link.label}</strong><small>{link.detail}</small></span></a>)}
              </div>
            </div>
          </div>}
        </div>

        <button className="rawaa-menu-toggle" type="button" aria-label="فتح القائمة" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls={dialogId}
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            mobileDialog.current?.showModal();
            setMenuOpen(true);
          }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>

      <dialog ref={mobileDialog} id={dialogId} className="rawaa-mobile-dialog" aria-labelledby={`${dialogId}-title`}
        onClose={() => setMenuOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}>
        <div className="rawaa-mobile-dialog-bar">
          <img src={logo} alt="" />
          <h2 id={`${dialogId}-title`}>أقسام الموقع</h2>
          <button className="rawaa-menu-close" type="button" aria-label="إغلاق القائمة" onClick={closeMenu}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <nav className="rawaa-mobile-nav rawaa-nav-scroll" aria-label="التنقل الرئيسي">
          {menuOpen && <MobileNavList items={mobileLinks} active={active} closeMenu={closeMenu} />}
        </nav>
        <div className="rawaa-mobile-dialog-footer">
          <a href="/contact/" aria-current={active("/contact/") ? "page" : undefined} onClick={closeMenu}><NavIcon name="contact" />التواصل معنا</a>
        </div>
      </dialog>
    </header>
  );
}
