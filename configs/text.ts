// Words that stay in lower case inside a title ("Pengabdian kepada Masyarakat"), in English and Indonesian.
export const TITLE_LOWERCASE_WORDS: ReadonlySet<string> = new Set([
  "of",
  "and",
  "the",
  "for",
  "dan",
  "di",
  "ke",
  "kepada",
  "untuk",
  "&",
]);

// Academic titles that are left out when the initials of a name are made.
export const NAME_TITLES = ["Prof", "Dr", "Ir", "dr", "Eng", "Assoc"] as const;
