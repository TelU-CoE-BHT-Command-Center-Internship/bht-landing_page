import Image from "next/image";
import Link from "next/link";
import { MemberBreadcrumb } from "@/components/shared/member-breadcrumb";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
import { initials } from "@/lib/text";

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
          {portrait ? (
            <Image
              alt={name}
              className="aspect-square size-full rounded-full object-cover"
              sizes="112px"
              src={portrait}
            />
          ) : (
            <AvatarFallback>{initials(profile.name.en)}</AvatarFallback>
          )}
        </Avatar>
        <div className="flex min-w-0 flex-col gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-primary">
            {name}
          </h1>
          <div className="flex flex-wrap gap-2">
            {profile.roles.map((role) => (
              <Badge
                className="h-auto max-w-full whitespace-normal py-1 text-left"
                key={role.en}
                variant="secondary"
              >
                {t(role, locale)}
              </Badge>
            ))}
          </div>
          <nav
            aria-label={t(ui.profileLinks, locale)}
            className="flex flex-wrap gap-2"
          >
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
          </nav>
        </div>
      </header>

      {profile.tables.map((table) => {
        const headerCount =
          table.rows.length > 1 &&
          /^yrs\.?$/i.test(table.rows[0]?.[0]?.en.trim() ?? "")
            ? 2
            : 1;
        const indexedRows = table.rows.map((cells, r) => ({
          rowId: `r${r}`,
          cells: cells.map((cell, c) => ({ colId: `c${c}`, cell })),
        }));
        const headRows = indexedRows.slice(0, headerCount);
        const bodyRows = indexedRows.slice(headerCount);

        return (
          <Card className="min-w-0" key={table.title.en}>
            <CardHeader>
              <CardTitle>{t(table.title, locale)}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table aria-label={t(table.title, locale)}>
                {headRows.length > 0 ? (
                  <TableHeader>
                    {headRows.map((headRow) => (
                      <TableRow key={headRow.rowId}>
                        {headRow.cells.map(({ colId, cell }) => (
                          <TableHead
                            className="whitespace-normal align-top"
                            key={colId}
                          >
                            {t(cell, locale)}
                          </TableHead>
                        ))}
                      </TableRow>
                    ))}
                  </TableHeader>
                ) : null}
                <TableBody>
                  {bodyRows.map((bodyRow) => (
                    <TableRow key={bodyRow.rowId}>
                      {bodyRow.cells.map(({ colId, cell }) => (
                        <TableCell
                          className="whitespace-normal align-top"
                          key={colId}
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
        render={<Link href={hrefs.members(locale)} prefetch={false} />}
        variant="outline"
      >
        {t(home.labels.back, locale)}
      </Button>
    </main>
  );
}
