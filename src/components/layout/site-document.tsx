import { inter } from "@/app/fonts";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { Locale } from "@/i18n/locales";
import { t, ui } from "@/lib/content";

// The frame of every page in one language: skip link, header, page body, footer.
export function SiteDocument({
  children,
  locale,
}: Readonly<{ children: React.ReactNode; locale: Locale }>) {
  return (
    <html className={inter.variable} lang={locale}>
      <body>
        <a
          className="sr-only rounded-md bg-background px-3 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60]"
          href="#main-content"
        >
          {t(ui.skipToContent, locale)}
        </a>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
