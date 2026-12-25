import { NAME_TITLES, TITLE_LOWERCASE_WORDS } from "@configs/text";

const titlePattern = new RegExp(`\\b(${NAME_TITLES.join("|")})\\b\\.?`, "g");

export function initials(name: string): string {
  return name
    .replace(titlePattern, "")
    .split(/[\s,.]+/)
    .filter((part) => /^[A-Z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

// "TRAINING/SEMINAR" -> "Training/Seminar", "PENGABDIAN KEPADA MASYARAKAT" -> "Pengabdian kepada Masyarakat".
// The old site writes some headings and menu items in capitals; the page shows every heading and menu item in this one style.
// A text that is not all in capitals keeps its own letters, so "Berita CoE BHT" stays as typed.
export function titleCase(text: string): string {
  const source = text === text.toUpperCase() ? text.toLowerCase() : text;
  return source
    .split(/(\s+|\/)/)
    .map((part, index) => {
      if (/^(\s+|\/)$/.test(part) || part === "") return part;
      const lower = part.toLowerCase();
      if (index > 0 && TITLE_LOWERCASE_WORDS.has(lower)) return lower;
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join("");
}
