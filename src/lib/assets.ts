import { images } from "./assets.generated";

// Every file in data/assets is in `images`, keyed by file name (see scripts/generate-assets.mjs).
export { images };

const image = (key: string) => {
  const found = images[key];
  if (!found) throw new Error(`No image "${key}" in data/assets`);
  return found;
};

export const brandIcons = {
  instagram: image("instagram.svg"),
  whatsapp: image("whatsapp.svg"),
  university: image("university-mark-blue.png"),
};
