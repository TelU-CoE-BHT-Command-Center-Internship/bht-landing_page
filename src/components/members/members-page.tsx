import { MembersBlock } from "@/components/blocks/members";
import { MemberBreadcrumb } from "@/components/members/profile-page";
import type { Locale } from "@/i18n/locales";

export function MembersPage({ locale }: { locale: Locale }) {
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <MemberBreadcrumb locale={locale} />
      </div>
      <MembersBlock
        anchor="members"
        layout="grid"
        locale={locale}
        tone="plain"
      />
    </main>
  );
}
