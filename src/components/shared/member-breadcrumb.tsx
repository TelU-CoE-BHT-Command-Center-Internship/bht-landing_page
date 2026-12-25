import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { Locale } from "@/i18n/locales";
import { home, hrefs, members, t, ui } from "@/lib/content";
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
    <Breadcrumb label={t(ui.breadcrumbLabel, locale)}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            render={<Link href={hrefs.home(locale)} prefetch={false} />}
          >
            {titleCase(t(home.menu[0], locale))}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          {current ? (
            <BreadcrumbLink
              render={<Link href={hrefs.members(locale)} prefetch={false} />}
            >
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
