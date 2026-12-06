import { NAME_TITLES, TITLE_LOWERCASE_WORDS } from "@configs/text";

const titlePattern = new RegExp(`\\b(${NAME_TITLES.join("|")})\\.?`, "g");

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
export function titleCase(text: string): string {
  return text
    .toLowerCase()
    .split(/(\s+|\/)/)
    .map((part, index) => {
      if (/^(\s+|\/)$/.test(part) || part === "") return part;
      if (index > 0 && TITLE_LOWERCASE_WORDS.has(part)) return part;
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join("");
}
