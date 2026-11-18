import { titleCase } from "@/lib/text";
import { cn } from "@/lib/utils";

type SectionProps = {
  anchor: string;
  title?: string;
  tone?: "plain" | "muted";
  children: React.ReactNode;
};

// One band of the home page: an anchor for the menu, a heading, and a centred column.
export function Section({
  anchor,
  title,
  tone = "plain",
  children,
}: SectionProps) {
  return (
    <section
      id={anchor}
      className={cn("py-16 md:py-20", tone === "muted" && "bg-muted")}
      aria-labelledby={title ? `${anchor}-title` : undefined}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6">
        {title ? (
          <h2
            id={`${anchor}-title`}
            className="text-2xl font-bold tracking-tight text-primary md:text-3xl"
          >
            {titleCase(title)}
          </h2>
        ) : null}
        {children}
      </div>
    </section>
  );
}
