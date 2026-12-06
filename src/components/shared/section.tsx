import Image, { type StaticImageData } from "next/image";
import { titleCase } from "@/lib/text";
import { cn } from "@/lib/utils";

type SectionProps = {
  anchor: string;
  title?: string;
  headingLevel?: "h1" | "h2";
  /** "dark" is a navy band over a blurred copy of the backdrop image, with light text. */
  tone?: "plain" | "muted" | "dark";
  backdrop?: StaticImageData;
  children: React.ReactNode;
};

// One band of the home page: an anchor for the menu, a heading, and a centred column.
export function Section({
  anchor,
  backdrop,
  headingLevel = "h2",
  title,
  tone = "plain",
  children,
}: SectionProps) {
  const dark = tone === "dark";
  const Heading = headingLevel;

  return (
    <section
      id={anchor}
      className={cn(
        "py-16 md:py-20",
        tone === "muted" && "bg-muted",
        dark &&
          "relative isolate overflow-hidden bg-primary text-primary-foreground",
      )}
      aria-labelledby={title ? `${anchor}-title` : undefined}
    >
      {dark && backdrop ? (
        <>
          <Image
            alt=""
            aria-hidden="true"
            className="-z-20 scale-110 object-cover blur-sm"
            fill
            sizes="100vw"
            src={backdrop}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/85 via-primary/65 to-primary/85" />
        </>
      ) : null}
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6">
        {title ? (
          <Heading
            id={`${anchor}-title`}
            className={cn(
              "text-2xl font-bold tracking-tight md:text-3xl",
              dark ? "text-primary-foreground" : "text-primary",
            )}
          >
            {titleCase(title)}
          </Heading>
        ) : null}
        {children}
      </div>
    </section>
  );
}
