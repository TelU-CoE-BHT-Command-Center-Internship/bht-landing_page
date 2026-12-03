export const COE_BHT_PRIMARY_LOCATION = {
  coordinates: {
    latitude: -6.9734163,
    longitude: 107.630406,
  },
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=-6.9734163%2C107.630406",
} as const;

export const COE_BHT_LINKS = {
  email: "mailto:coe.bht@telkomuniversity.ac.id",
  telkomUniversity: {
    en: "https://telkomuniversity.ac.id/en/",
    id: "https://telkomuniversity.ac.id/",
  },
} as const;

// Address of the running BHT-Nexus app. Empty while Nexus is offline: the /nexus page then shows the notice only.
// Set NEXT_PUBLIC_NEXUS_URL at build time (Vercel project setting) to show an "Open BHT-Nexus" button.
export const COE_BHT_NEXUS_URL = process.env.NEXT_PUBLIC_NEXUS_URL ?? "";

// Public address of this site, used in canonical links, the link preview, the site map and robots.txt.
export const COE_BHT_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://coe-bht.vercel.app";

export const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
