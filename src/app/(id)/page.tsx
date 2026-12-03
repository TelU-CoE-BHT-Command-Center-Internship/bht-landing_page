import type { Metadata } from "next";
import { HomePage } from "@/components/blocks/registry";
import { hrefs } from "@/lib/content";
import { pageAlternates } from "@/lib/metadata";

export const metadata: Metadata = {
  alternates: pageAlternates("id", hrefs.home),
};

export default function IndonesianHomePage() {
  return <HomePage locale="id" />;
}
