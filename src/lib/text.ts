const lowerWords = new Set([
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

// "TRAINING/SEMINAR" -> "Training/Seminar", "PENGABDIAN KEPADA MASYARAKAT" -> "Pengabdian kepada Masyarakat".
// The old site writes some headings and menu items in capitals; the page shows every heading and menu item in this one style.
export function titleCase(text: string): string {
  return text
    .toLowerCase()
    .split(/(\s+|\/)/)
    .map((part, index) => {
      if (/^(\s+|\/)$/.test(part) || part === "") return part;
      if (index > 0 && lowerWords.has(part)) return part;
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join("");
}
