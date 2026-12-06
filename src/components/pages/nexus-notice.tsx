import { COE_BHT_LINKS, COE_BHT_NEXUS_URL } from "@configs/site";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/locales";
import { hrefs, t, ui } from "@/lib/content";

// Shown at /nexus while no BHT-Nexus app address is set (NEXT_PUBLIC_NEXUS_URL).
export function NexusNotice({ locale }: { locale: Locale }) {
  return (
    <main
      className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col justify-center gap-6 px-4 py-16 sm:px-6"
      id="main-content"
      tabIndex={-1}
    >
      <Alert>
        <AlertTitle>
          <h1 className="font-medium">{t(ui.nexusTitle, locale)}</h1>
        </AlertTitle>
        <AlertDescription>{t(ui.nexusBody, locale)}</AlertDescription>
      </Alert>
      <div className="flex flex-wrap gap-3">
        {COE_BHT_NEXUS_URL ? (
          <Button nativeButton={false} render={<a href={COE_BHT_NEXUS_URL} />}>
            {t(ui.nexusOpen, locale)}
          </Button>
        ) : null}
        <Button
          nativeButton={false}
          render={<a href={COE_BHT_LINKS.email} />}
          variant="outline"
        >
          {t(ui.contactUs, locale)}
        </Button>
        <Button
          nativeButton={false}
          render={<Link href={hrefs.home(locale)} prefetch={false} />}
          variant="outline"
        >
          {t(ui.backHome, locale)}
        </Button>
      </div>
    </main>
  );
}
