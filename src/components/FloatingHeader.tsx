"use client";

import { useEffect, useState } from "react";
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

const mainLinks = [
  { href: "/", label: "الرئيسية", icon: "home" },
  { href: "/about/", label: "من نحن", icon: "family" },
  { href: "/governance/", label: "الحوكمة", icon: "governance" },
  { href: "/programs/", label: "البرامج والأنشطة", icon: "programs" },
  { href: "/news/", label: "أخبارنا", icon: "news" },
];

const editions = [
  { href: "/videos/", label: "مرئيات", detail: "محتوى رواء بالصوت والصورة", icon: "video" },
  { href: "/books/", label: "ملفات", detail: "الكتب والمواد المعرفية", icon: "files" },
];

const joinLinks = [
  { href: "/join/member/", label: "انضم كعضو", detail: "ساهم في مسيرة الجمعية", icon: "member" },
  { href: "/join/volunteer/", label: "انضم كمتطوع", detail: "شارك بوقتك وخبرتك", icon: "volunteer" },
  { href: "/join/careers/", label: "التوظيف", detail: "تعرّف على فرص العمل", icon: "careers" },
  { href: "/join/track/", label: "متابعة الطلب", detail: "تحقق من طلبك المحفوظ", icon: "track" },
];

export default function FloatingHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"editions" | "join" | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    const onResize = () => { if (window.innerWidth > 1120) setMenuOpen(false); else setOpenDropdown(null); };
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); setOpenDropdown(null); } };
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

  const active = (href: string) => pathname.replace(/\/$/, "") === href.replace(/\/$/, "");
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`floating-header rawaa-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " menu-open" : ""}`}>
      <div className="floating-header-inner rawaa-header-inner">
        <a className="rawaa-header-brand" href="/" onClick={closeMenu} aria-label="جمعية رواء، العودة للرئيسية">
          <span className="rawaa-header-mark"><img src="/logo-transparent.png" alt="" /></span>
        </a>

        <nav className="rawaa-header-nav" aria-label="التنقل الرئيسي">
          {mainLinks.map((link) => <a key={link.href} href={link.href} className={active(link.href) ? "is-active" : undefined} aria-current={active(link.href) ? "page" : undefined}><NavIcon name={link.icon as IconName} />{link.label}</a>)}
          <div className={`rawaa-nav-dropdown${openDropdown === "editions" ? " is-open" : ""}`} onMouseEnter={() => setOpenDropdown("editions")} onMouseLeave={() => setOpenDropdown(null)} onFocus={() => setOpenDropdown("editions")} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null); }}>
            <button type="button" className={editions.some((link) => active(link.href)) ? "is-active" : undefined} aria-haspopup="true" aria-expanded={openDropdown === "editions"} onMouseDown={(event) => event.preventDefault()}><NavIcon name="editions" />إصدارات <span className="rawaa-chevron" aria-hidden="true" /></button>
            <div className="rawaa-nav-panel" id="rawaa-editions-panel">
              <span className="rawaa-nav-panel-kicker">مكتبة رواء</span>
              {editions.map((link) => <a key={link.href} href={link.href}><NavIcon name={link.icon as IconName} /><span><strong>{link.label}</strong><small>{link.detail}</small></span></a>)}
            </div>
          </div>
        </nav>

        <div className="rawaa-header-actions">
          <a className={`rawaa-contact-trigger${active("/contact/") ? " is-active" : ""}`} href="/contact/" aria-current={active("/contact/") ? "page" : undefined}><NavIcon name="contact" />تواصل معنا</a>
          <div className={`rawaa-nav-dropdown rawaa-join-dropdown${openDropdown === "join" ? " is-open" : ""}`} onMouseEnter={() => setOpenDropdown("join")} onMouseLeave={() => setOpenDropdown(null)} onFocus={() => setOpenDropdown("join")} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null); }}>
            <button type="button" className="rawaa-join-trigger" aria-haspopup="true" aria-expanded={openDropdown === "join"} onMouseDown={(event) => event.preventDefault()}><NavIcon name="join" />انضم إلينا <span className="rawaa-chevron" aria-hidden="true" /></button>
            <div className="rawaa-nav-panel rawaa-join-panel">
              <span className="rawaa-nav-panel-kicker">كن جزءًا من الأثر</span>
              {joinLinks.map((link) => <a key={link.href} href={link.href}><NavIcon name={link.icon as IconName} /><span><strong>{link.label}</strong><small>{link.detail}</small></span></a>)}
            </div>
          </div>
        </div>

        <button className="floating-menu-toggle rawaa-menu-toggle" type="button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} aria-controls="floating-mobile-nav" onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
      </div>

      {menuOpen && <nav className="floating-mobile-nav rawaa-mobile-nav" id="floating-mobile-nav" aria-label="التنقل على الهاتف">
        {mainLinks.map((link) => <a key={link.href} href={link.href} onClick={closeMenu} className={active(link.href) ? "is-active" : undefined}><NavIcon name={link.icon as IconName} />{link.label}</a>)}
        <details><summary><span className="rawaa-mobile-label"><NavIcon name="editions" />إصدارات</span><span className="rawaa-chevron" aria-hidden="true" /></summary><div>{editions.map((link) => <a key={link.href} href={link.href} onClick={closeMenu}><NavIcon name={link.icon as IconName} />{link.label}</a>)}</div></details>
        <details><summary><span className="rawaa-mobile-label"><NavIcon name="join" />انضم إلينا</span><span className="rawaa-chevron" aria-hidden="true" /></summary><div>{joinLinks.map((link) => <a key={link.href} href={link.href} onClick={closeMenu}><NavIcon name={link.icon as IconName} />{link.label}</a>)}</div></details>
      </nav>}
    </header>
  );
}
