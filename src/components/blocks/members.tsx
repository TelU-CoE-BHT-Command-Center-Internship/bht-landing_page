import { CAROUSEL_DELAY_MS } from "@configs/motion";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { AutoCarousel } from "@/components/shared/auto-carousel";
import { Section } from "@/components/shared/section";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, hrefs, type MemberRow, members, t, ui } from "@/lib/content";
import { initials } from "@/lib/text";

function MemberCard({ locale, member }: { locale: Locale; member: MemberRow }) {
  const name = t(member.name, locale);
  const portrait = member.portrait ? images[member.portrait] : null;

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center gap-4">
        <Avatar className="size-16">
          {portrait ? (
            <Image
              alt={name}
              className="aspect-square size-full rounded-full object-cover"
              sizes="64px"
              src={portrait}
            />
          ) : (
            <AvatarFallback>{initials(member.name.en)}</AvatarFallback>
          )}
        </Avatar>
        <CardTitle className="leading-snug">{name}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-start gap-3">
        <Badge variant="secondary">{t(member.major, locale)}</Badge>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t(member.competence, locale)}
        </p>
        {member.slug ? (
          <Button
            className="mt-auto"
            nativeButton={false}
            render={
              <Link href={hrefs.member(locale, member.slug)} prefetch={false} />
            }
            size="sm"
            variant="outline"
          >
            {t(home.labels.viewProfile, locale)}
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

// The ten members of the old site's Member table. A row links to a profile page when the old site had one.
// "carousel" moves by itself (home page), "grid" lists everyone (the members page).
export function MembersBlock({
  anchor,
  backdrop,
  headingLevel = "h2",
  layout = "carousel",
  locale,
  tone,
}: {
  anchor: string;
  backdrop?: StaticImageData;
  headingLevel?: "h1" | "h2";
  layout?: "carousel" | "grid";
  locale: Locale;
  tone?: "plain" | "muted" | "dark";
}) {
  return (
    <Section
      anchor={anchor}
      backdrop={backdrop}
      headingLevel={headingLevel}
      title={t(members.heading, locale)}
      tone={tone}
    >
      {layout === "grid" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.rows.map((member) => (
            <MemberCard
              key={`${member.no}-${member.name.en}`}
              locale={locale}
              member={member}
            />
          ))}
        </div>
      ) : (
        <AutoCarousel
          carouselLabel={t(ui.carouselLabel, locale)}
          delay={CAROUSEL_DELAY_MS.members}
          label={t(members.heading, locale)}
          nextLabel={t(ui.carouselNext, locale)}
          prevLabel={t(ui.carouselPrevious, locale)}
          slideLabel={t(ui.slideLabel, locale)}
        >
          {members.rows.map((member) => (
            <MemberCard
              key={`${member.no}-${member.name.en}`}
              locale={locale}
              member={member}
            />
          ))}
        </AutoCarousel>
      )}
      {layout === "carousel" ? (
        <Button
          className="w-fit text-foreground focus-visible:border-highlight focus-visible:ring-highlight/80"
          nativeButton={false}
          render={<Link href={hrefs.members(locale)} prefetch={false} />}
          variant="outline"
        >
          {t(ui.seeAllMembers, locale)}
        </Button>
      ) : null}
    </Section>
  );
}
