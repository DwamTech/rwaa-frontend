import type { Metadata } from "next";
import BackToTop from "@/components/BackToTop";
import { CmsProvider } from "@/lib/cms/provider";
import { activitySections, contact, globalNavigation, governance, identity, moduleState, visibility } from "@/lib/cms/content";
import { cmsMedia } from "@/lib/cms/api";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const state = await identity();
  const value = state.status === "ready" ? state.data.data : null;
  const title = value?.name.ar ?? "جمعية رواء للتنمية الأسرية";
  return {
    metadataBase: new URL("https://rwaa-sa.org"),
    title,
    description: value?.description.ar ?? "جمعية رواء للتنمية الأسرية: نحو أسرة أكثر وعيًا وتماسكًا ومجتمع أكثر ازدهارًا.",
    openGraph: {
      type: "website",
      locale: "ar_SA",
      siteName: title,
      images: [{ url: "/share-preview-19d6e06e09.jpg", width: 1200, height: 630, type: "image/jpeg", alt: title }],
    },
    icons: { icon: cmsMedia(value?.favicon_url) ?? "/logo-transparent.png" },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [brand, contacts, modules, pages, navigation, flags, sections] = await Promise.all([
    identity(), contact(), moduleState(), governance(), globalNavigation(), visibility(), activitySections(),
  ]);
  const initial = {
    identity: brand.status === "ready" ? brand.data.data : undefined,
    contact: contacts.status === "ready" ? contacts.data : undefined,
    modules: modules.status === "ready" ? modules.data : undefined,
    governance: pages.status === "ready" ? pages.data.data : [],
    activitySections: sections.status === "ready"
      ? sections.data.map(({ id, name, slug }) => ({ id, name, slug }))
      : [],
    navigation: navigation.status === "ready" ? navigation.data.data : [],
    editorialVisible: flags.status === "ready" && flags.data.module_articles_enabled === true,
    mediaVisible: flags.status === "ready" && flags.data.module_visuals_enabled === true,
    filesVisible: flags.status === "ready" && flags.data.module_files_enabled === true,
    libraryVisible: flags.status === "ready" && flags.data.module_library_enabled === true,
  };
  return (
    <html lang="ar" dir="rtl">
      <body><CmsProvider initial={initial}>{children}<BackToTop /></CmsProvider></body>
    </html>
  );
}
