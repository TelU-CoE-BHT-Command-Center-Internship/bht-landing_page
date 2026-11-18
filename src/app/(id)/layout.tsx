import type { Metadata, Viewport } from "next";
import { inter } from "@/app/fonts";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { home, t, ui } from "@/lib/content";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: t(ui.siteName, "id"), template: "%s | CoE BHT" },
  description: t(home.about.paragraphs[1], "id"),
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#08285c",
};

export default function IdLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={inter.variable} lang="id">
      <body>
        <a
          className="sr-only rounded-md bg-background px-3 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60]"
          href="#main-content"
        >
          {t(ui.skipToContent, "id")}
        </a>
        <SiteHeader locale="id" />
        {children}
        <SiteFooter locale="id" />
      </body>
    </html>
  );
}
