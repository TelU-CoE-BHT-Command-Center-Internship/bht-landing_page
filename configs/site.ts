export const COE_BHT_PRIMARY_LOCATION = {
  address:
    "Jl. Telekomunikasi No. 1, Terusan Buahbatu–Bojongsoang, Sukapura, Kec. Dayeuhkolot, Kabupaten Bandung, Jawa Barat 40257",
  coordinates: {
    latitude: -6.9734163,
    longitude: 107.630406,
  },
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=-6.9734163%2C107.630406",
} as const;

export const COE_BHT_RESEARCH_SPACE = {
  directionsHref:
    "https://www.google.com/maps/search/?api=1&query=Gedung+F+Telkom+University",
  name: "Ruang CoE BHT",
} as const;

export const COE_BHT_LINKS = {
  centerOfExcellence: "https://telkomuniversity.ac.id/center-of-excellence/",
  email: "mailto:coe.bht@telkomuniversity.ac.id",
  electricalEngineering: "https://see.telkomuniversity.ac.id/",
  instagram: "https://www.instagram.com/coe.bht/",
  laboratoryDirectory: "https://telkomuniversity.ac.id/laboratorium/",
  privacy: "https://telkomuniversity.ac.id/kebijakan-privasi/",
  riss: "https://riss.telkomuniversity.ac.id/",
  telkomUniversity: {
    en: "https://telkomuniversity.ac.id/en/",
    id: "https://telkomuniversity.ac.id/",
  },
  whatsapp: "https://wa.me/6282295977713",
} as const;

// Address of the running BHT-Nexus app. Empty while Nexus is offline: the /nexus page then shows the notice only.
// Set NEXT_PUBLIC_NEXUS_URL at build time (Vercel project setting) to show an "Open BHT-Nexus" button.
export const COE_BHT_NEXUS_URL = process.env.NEXT_PUBLIC_NEXUS_URL ?? "";

// The old CoE BHT site lists funding amounts on its research cards (kept as it shows them). The public data rule
// of 2026-09-15 says funding amounts are not public: set this to false to hide every amount in one place.
export const SHOW_FUNDING = false;

export const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
