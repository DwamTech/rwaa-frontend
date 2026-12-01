import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "جمعية رواء للتنمية الأسرية",
  description: "جمعية رواء للتنمية الأسرية: نحو أسرة أكثر وعيًا وتماسكًا ومجتمع أكثر ازدهارًا.",
  icons: { icon: "/logo-transparent.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
