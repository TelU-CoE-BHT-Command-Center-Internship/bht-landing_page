import Link from "next/link";
import { Section } from "@/components/blocks/section";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, hrefs, members, t } from "@/lib/content";

const initials = (name: string) =>
  name
    .replace(/\b(Prof|Dr|Ir|dr|Eng|Assoc)\.?/g, "")
    .split(/[\s,.]+/)
    .filter((part) => /^[A-Z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

// The ten members of the old site's Member table. A row links to a profile page when the old site had one.
export function MembersBlock({
  anchor,
  locale,
  tone,
}: {
  anchor: string;
  locale: Locale;
  tone?: "plain" | "muted";
}) {
  return (
    <Section anchor={anchor} title={t(members.heading, locale)} tone={tone}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.rows.map((member) => {
          const name = t(member.name, locale);
          const portrait = member.portrait ? images[member.portrait] : null;

          return (
            <Card key={`${member.no}-${member.name.en}`}>
              <CardHeader className="flex-row items-center gap-4">
                <Avatar className="size-16">
                  {portrait ? (
                    <AvatarImage alt={name} src={portrait.src} />
                  ) : null}
                  <AvatarFallback>{initials(member.name.en)}</AvatarFallback>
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
                    render={<Link href={hrefs.member(locale, member.slug)} />}
                    size="sm"
                    variant="outline"
                  >
                    {t(home.labels.viewProfile, locale)}
                  </Button>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
