// Page addresses in both languages. Indonesian pages use canonical English paths at the root;
// English pages sit under /en.
export const ROUTES = {
  home: { id: "/", en: "/en" },
  members: { id: "/members", en: "/en/members" },
  nexus: { id: "/nexus", en: "/en/nexus" },
} as const;
