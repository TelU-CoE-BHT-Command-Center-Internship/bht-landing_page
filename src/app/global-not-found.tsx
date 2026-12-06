import { SITE_TITLE_SUFFIX } from "@configs/site";
import type { Metadata } from "next";
import Link from "next/link";
import { inter } from "@/app/fonts";
import { Button } from "@/components/ui/button";
import { hrefs, ui } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: `${ui.notFoundTitle.en} | ${SITE_TITLE_SUFFIX}`,
};

// A URL that matches no page at all. It has no site layout, so it offers both home pages by hand.
export default function GlobalNotFound() {
  return (
    <html className={inter.variable} lang="en">
      <body>
        <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center gap-6 px-4">
          <h1 className="text-3xl font-bold text-primary">
            {ui.notFoundTitle.en} / {ui.notFoundTitle.id}
          </h1>
          <p className="text-muted-foreground">
            {ui.notFoundBody.en} {ui.notFoundBody.id}
          </p>
          <div className="flex gap-3">
            <Button
              nativeButton={false}
              render={<Link href={hrefs.home("en")} prefetch={false} />}
            >
              {ui.languageName.en}
            </Button>
            <Button
              nativeButton={false}
              render={<Link href={hrefs.home("id")} prefetch={false} />}
              variant="outline"
            >
              {ui.languageName.id}
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
