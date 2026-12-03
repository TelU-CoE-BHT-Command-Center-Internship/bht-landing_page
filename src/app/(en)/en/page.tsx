import type { Metadata } from "next";
import { HomePage } from "@/components/blocks/registry";
import { hrefs } from "@/lib/content";
import { pageAlternates } from "@/lib/metadata";

export const metadata: Metadata = {
  alternates: pageAlternates("en", hrefs.home),
};

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
