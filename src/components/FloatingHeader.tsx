"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "الرئيسية" },
  { href: "#about", label: "عن الجمعية" },
  { href: "#focus", label: "مجالاتنا" },
  { href: "#documents", label: "الوثائق" },
  { href: "#connect", label: "تواصل معنا" },
];

export default function FloatingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`floating-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " menu-open" : ""}`}>
      <div className="floating-header-inner">
        <a className="floating-brand" href="#home" onClick={closeMenu} aria-label="جمعية رواء، العودة للرئيسية">
          <span className="floating-logo-frame"><img src="/logo-transparent.png" alt="" /></span>
          <span className="floating-brand-name"><strong>جمعية رواء</strong><small>للتنمية الأسرية</small></span>
        </a>

        <nav className="floating-desktop-nav" aria-label="التنقل الرئيسي">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>

        <a className="floating-header-cta" href="#about">تعرّف على رواء</a>

        <button className="floating-menu-toggle" type="button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} aria-controls="floating-mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </div>

      {menuOpen && <nav className="floating-mobile-nav" id="floating-mobile-nav" aria-label="التنقل على الهاتف">
        {links.map((link) => <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>)}
      </nav>}
    </header>
  );
}
