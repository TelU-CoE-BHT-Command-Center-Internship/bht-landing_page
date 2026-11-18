import type { Metadata } from "next";
import Link from "next/link";
import { inter } from "@/app/fonts";
import { Button } from "@/components/ui/button";
import "./globals.css";

export const metadata: Metadata = { title: "404 | CoE BHT" };

// A URL that matches no page at all. It has no site layout, so it offers both home pages by hand.
export default function GlobalNotFound() {
  return (
    <html className={inter.variable} lang="en">
      <body>
        <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center gap-6 px-4">
          <h1 className="text-3xl font-bold text-primary">
            Page not found / Halaman tidak ditemukan
          </h1>
          <p className="text-muted-foreground">
            The page you opened does not exist. Halaman yang Anda buka tidak
            ada.
          </p>
          <div className="flex gap-3">
            <Button nativeButton={false} render={<Link href="/en" />}>
              English
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/" />}
              variant="outline"
            >
              Indonesia
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
