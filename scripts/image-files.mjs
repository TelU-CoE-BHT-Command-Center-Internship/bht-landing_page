// Lists the images in data/assets. Content files point at an image by its file name without the folder,
// so the name is the key: it must be lower case and unique across all folders.
import { readdirSync } from "node:fs";
import { extname, join } from "node:path";

export const ASSET_DIR = "data/assets";
export const IMAGE_NAME = /^[a-z0-9-]+\.(png|jpe?g|webp|svg)$/;
const IMAGE_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".svg",
  ".gif",
  ".avif",
]);

// Returns [{ key, path }] sorted by path. Throws one error that names every file that breaks the rules.
export function listImages(dir = ASSET_DIR) {
  const images = [];
  const problems = [];
  const walk = (folder) => {
    const entries = readdirSync(folder, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    for (const entry of entries) {
      const path = join(folder, entry.name).replaceAll("\\", "/");
      if (entry.isDirectory()) walk(path);
      else if (IMAGE_EXTENSIONS.has(extname(entry.name).toLowerCase())) {
        if (!IMAGE_NAME.test(entry.name))
          problems.push(
            `${path}: use lower case letters, digits and hyphens, and png, jpg, jpeg, webp or svg`,
          );
        else images.push({ key: entry.name, path });
      }
    }
  };
  walk(dir);

  const seen = new Map();
  for (const image of images) {
    if (seen.has(image.key))
      problems.push(
        `${image.path}: the name is already used by ${seen.get(image.key)}`,
      );
    else seen.set(image.key, image.path);
  }
  if (problems.length)
    throw new Error(
      `Images in ${dir} break the naming rules:\n${problems.join("\n")}`,
    );
  return images;
}
