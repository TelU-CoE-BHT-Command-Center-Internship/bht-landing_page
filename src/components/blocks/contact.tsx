import { COE_BHT_PRIMARY_LOCATION, MAP_STYLE_URL } from "@configs/site";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Section } from "@/components/blocks/section";
import { LocationMapClient } from "@/components/map/location-map-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/i18n/locales";
import { home, t, ui } from "@/lib/content";

// Contact text of the old site (intro, address, phone, two emails, Instagram, WhatsApp) with the map beside it.
export function ContactBlock({
  anchor,
  locale,
  tone,
}: {
  anchor: string;
  locale: Locale;
  tone?: "plain" | "muted";
}) {
  const contact = home.contact;

  return (
    <Section anchor={anchor} title={t(contact.heading, locale)} tone={tone}>
      <div className="grid gap-6 lg:grid-cols-2">
        <LocationMapClient
          errorLabel={t(ui.mapError, locale)}
          latitude={COE_BHT_PRIMARY_LOCATION.coordinates.latitude}
          loadingLabel={t(ui.mapLoading, locale)}
          longitude={COE_BHT_PRIMARY_LOCATION.coordinates.longitude}
          mapLabel={t(ui.mapLabel, locale)}
          markerLabel={t(ui.markerLabel, locale)}
          styleUrl={MAP_STYLE_URL}
        />
        <Card>
          <CardHeader>
            <CardTitle>{t(contact.moreInfoTitle, locale)}</CardTitle>
            <p className="text-muted-foreground">{t(contact.intro, locale)}</p>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="flex items-start gap-3">
              <MapPin
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-primary"
              />
              <span>{t(contact.address, locale)}</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone
                aria-hidden="true"
                className="size-4 shrink-0 text-primary"
              />
              <a
                className="underline-offset-4 hover:underline"
                href={`tel:${contact.phone.replace(/-/g, "")}`}
              >
                {contact.phone}
              </a>
            </p>
            {contact.emails.map((email) => (
              <p className="flex items-center gap-3" key={email}>
                <Mail
                  aria-hidden="true"
                  className="size-4 shrink-0 text-primary"
                />
                <a
                  className="underline-offset-4 hover:underline"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              </p>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                nativeButton={false}
                render={
                  <a
                    href={contact.instagram}
                    rel="noreferrer"
                    target="_blank"
                  />
                }
                variant="outline"
              >
                <ExternalLink data-icon="inline-start" />
                {t(ui.instagramLabel, locale)}
              </Button>
              <Button
                nativeButton={false}
                render={
                  <a href={contact.whatsapp} rel="noreferrer" target="_blank" />
                }
                variant="outline"
              >
                <MessageCircle data-icon="inline-start" />
                {t(ui.whatsappLabel, locale)}
              </Button>
              <Button
                nativeButton={false}
                render={
                  <a
                    href={COE_BHT_PRIMARY_LOCATION.directionsHref}
                    rel="noreferrer"
                    target="_blank"
                  />
                }
                variant="outline"
              >
                <MapPin data-icon="inline-start" />
                {t(ui.directions, locale)}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
