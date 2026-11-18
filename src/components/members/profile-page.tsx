import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, hrefs, memberProfiles, members, t, ui } from "@/lib/content";
import { titleCase } from "@/lib/text";

export function MemberBreadcrumb({
  locale,
  current,
}: {
  locale: Locale;
  current?: string;
}) {
  // On the members page itself the list ends at "Members"; on a profile page it ends at the person's name.
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href={hrefs.home(locale)} />}>
            {titleCase(t(home.menu[0], locale))}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          {current ? (
            <BreadcrumbLink render={<Link href={hrefs.members(locale)} />}>
              {t(members.heading, locale)}
            </BreadcrumbLink>
          ) : (
            <BreadcrumbPage>{t(members.heading, locale)}</BreadcrumbPage>
          )}
        </BreadcrumbItem>
        {current ? (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{current}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        ) : null}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// One profile page of the old site: name, roles, Google Scholar, SINTA and LinkedIn links, then its tables.
export function ProfilePage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const profile = memberProfiles[slug];
  const row = members.rows.find((member) => member.slug === slug);
  const portrait = row?.portrait ? images[row.portrait] : null;
  const name = t(profile.name, locale);
  const links = [
    { label: ui.scholar, href: profile.links.scholar },
    { label: ui.sinta, href: profile.links.sinta },
    { label: ui.linkedin, href: profile.links.linkedin },
  ].filter((link) => link.href);

  return (
    <main
      className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6"
      id="main-content"
      tabIndex={-1}
    >
      <MemberBreadcrumb current={name} locale={locale} />
      <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Avatar className="size-28">
          {portrait ? <AvatarImage alt={name} src={portrait.src} /> : null}
          <AvatarFallback>{name.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-primary">
            {name}
          </h1>
          <div className="flex flex-wrap gap-2">
            {profile.roles.map((role) => (
              <Badge key={role.en} variant="secondary">
                {t(role, locale)}
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {links.map((link) => (
              <Button
                key={link.label.en}
                nativeButton={false}
                render={
                  <a href={link.href ?? ""} rel="noreferrer" target="_blank" />
                }
                size="sm"
                variant="outline"
              >
                {t(link.label, locale)}
              </Button>
            ))}
          </div>
        </div>
      </header>

      {profile.tables.map((table) => {
        const [head, ...body] = table.rows;

        return (
          <Card key={table.title.en}>
            <CardHeader>
              <CardTitle>{t(table.title, locale)}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                {head ? (
                  <TableHeader>
                    <TableRow>
                      {head.map((cell, index) => (
                        <TableHead key={`${cell.en}-${index}`}>
                          {t(cell, locale)}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                ) : null}
                <TableBody>
                  {body.map((cells, rowIndex) => (
                    <TableRow key={`${table.title.en}-${rowIndex}`}>
                      {cells.map((cell, index) => (
                        <TableCell
                          className="whitespace-normal align-top"
                          key={`${cell.en}-${index}`}
                        >
                          {t(cell, locale)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        );
      })}

      <Button
        className="w-fit"
        nativeButton={false}
        render={<Link href={hrefs.members(locale)} />}
        variant="outline"
      >
        {t(home.labels.back, locale)}
      </Button>
    </main>
  );
}
