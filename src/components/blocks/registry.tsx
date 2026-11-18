import { AboutBlock } from "@/components/blocks/about";
import { ContactBlock } from "@/components/blocks/contact";
import { GalleryBlock } from "@/components/blocks/gallery";
import { HeroBlock } from "@/components/blocks/hero";
import { MembersBlock } from "@/components/blocks/members";
import { PartnersBlock } from "@/components/blocks/partners";
import { ProjectsBlock } from "@/components/blocks/projects";
import type { Locale } from "@/i18n/locales";
import { layout } from "@/lib/content";

type Block = (typeof layout.blocks)[number];

// data/layout/home.json is an ordered list of blocks. This maps each block type to its component, so the order, the
// anchors and the options (source, layout) can change without touching code. The BHT-Nexus editor will write that file.
export function renderBlock(
  block: Block & { source?: string; layout?: string },
  index: number,
  locale: Locale,
) {
  const key = `${block.type}-${block.anchor}`;
  const tone = index % 2 === 1 ? "plain" : "muted";
  // Training/Seminar and Members are dark bands over a blurred photo
  const dark =
    block.type === "gallery" || block.type === "members" ? "dark" : tone;

  switch (block.type) {
    case "hero":
      return <HeroBlock anchor={block.anchor} key={key} locale={locale} />;
    case "about":
      return (
        <AboutBlock
          anchor={block.anchor}
          key={key}
          locale={locale}
          tone={tone}
        />
      );
    case "gallery":
      return (
        <GalleryBlock
          anchor={block.anchor}
          key={key}
          layout={block.layout === "grid" ? "grid" : "carousel"}
          tone={dark}
          locale={locale}
        />
      );
    case "projects":
      return (
        <ProjectsBlock
          anchor={block.anchor}
          key={key}
          locale={locale}
          source={block.source === "community" ? "community" : "research"}
          tone={tone}
        />
      );
    case "partners":
      return (
        <PartnersBlock
          anchor={block.anchor}
          key={key}
          locale={locale}
          tone={tone}
        />
      );
    case "members":
      return (
        <MembersBlock
          anchor={block.anchor}
          key={key}
          locale={locale}
          tone={dark}
        />
      );
    case "contact":
      return (
        <ContactBlock
          anchor={block.anchor}
          key={key}
          locale={locale}
          tone={tone}
        />
      );
    default:
      return null;
  }
}

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <main id="main-content" tabIndex={-1}>
      {layout.blocks.map((block, index) => renderBlock(block, index, locale))}
    </main>
  );
}
