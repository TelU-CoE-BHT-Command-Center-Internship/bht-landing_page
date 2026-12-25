// Checks data/content and data/layout against the schemas in data/schemas, then what a schema cannot: image keys exist,
// menu positions and anchors resolve, member slugs have a profile. The BHT-Nexus editor uses the same schemas. Run: npm run check:data
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { join } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import { IMAGE_NAME, listImages } from "./image-files.mjs";

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const problems = [];

// Schemas: common.schema.json holds the shared definitions the others point at.
const ajv = new Ajv2020({ allErrors: true, strict: true });
const schemaDir = "data/schemas";
for (const file of readdirSync(schemaDir))
  ajv.addSchema(read(join(schemaDir, file)), file);

// Data files: data/content/<name>.json uses <name>.schema.json, every file in data/layout uses layout.schema.json.
const data = {};
const sources = [
  ...readdirSync("data/content").map((f) => [
    "data/content",
    f,
    f.replace(/\.json$/, ".schema.json"),
  ]),
  ...readdirSync("data/layout").map((f) => [
    "data/layout",
    f,
    "layout.schema.json",
  ]),
];
for (const [dir, file, schemaName] of sources) {
  const path = join(dir, file);
  const validate = ajv.getSchema(schemaName);
  if (!validate) {
    problems.push(`${path}: no schema ${schemaName}`);
    continue;
  }
  data[path] = read(path);
  if (!validate(data[path]))
    for (const e of validate.errors)
      problems.push(`${path}${e.instancePath}: ${e.message}`);
}

// Image keys: every string that looks like an image file name must be the name of a file in data/assets.
let known = new Set();
try {
  known = new Set(listImages().map((image) => image.key));
} catch (error) {
  problems.push(error.message);
}
const walk = (value, path, visit) => {
  if (typeof value === "string") visit(value, path);
  else if (value && typeof value === "object")
    for (const [key, inner] of Object.entries(value))
      walk(inner, `${path}/${key}`, visit);
};
for (const [path, content] of Object.entries(data))
  walk(content, path, (text, at) => {
    if (IMAGE_NAME.test(text) && !known.has(text))
      problems.push(`${at}: image "${text}" is not a file in data/assets`);
  });

// References between files.
const layout = data["data/layout/home.json"];
const home = data["data/content/home.json"];
const members = data["data/content/members.json"];
const profiles = data["data/content/member-profiles.json"];
if (layout && home) {
  const anchors = layout.blocks.map((b) => b.anchor);
  for (const anchor of anchors.filter((a, i) => anchors.indexOf(a) !== i))
    problems.push(`layout: anchor "${anchor}" is used twice`);
  const links = layout.nav.flatMap((entry) => entry.items ?? [entry]);
  for (const link of links) {
    if (link.menu >= home.menu.length)
      problems.push(
        `layout: menu position ${link.menu} has no label in home.json`,
      );
    if (!anchors.includes(link.anchor))
      problems.push(
        `layout: menu entry points at anchor "${link.anchor}", which no block has`,
      );
  }
  if (
    home.hero.cta.href.startsWith("#") &&
    !anchors.includes(home.hero.cta.href.slice(1))
  )
    problems.push(
      `home.json: the hero button points at ${home.hero.cta.href}, which no block has`,
    );
}
if (members && profiles) {
  for (const row of members.rows)
    if (row.slug && !(row.slug in profiles))
      problems.push(`members.json: slug "${row.slug}" has no profile`);
  for (const [slug, profile] of Object.entries(profiles)) {
    for (const table of profile.tables) {
      const expectedColumns = table.rows[0]?.length ?? 0;
      for (let i = 1; i < table.rows.length; i += 1) {
        if (table.rows[i].length !== expectedColumns) {
          problems.push(
            `member-profiles.json: ${slug} table "${table.title.en}" row ${i} has ${table.rows[i].length} cells, expected ${expectedColumns}`,
          );
        }
      }
    }
  }
}

// How headings and names are shown. Node does not know the path alias of tsconfig.json.
registerHooks({
  resolve: (name, context, next) => ({
    ...next(name.replace("@configs/text", "../../configs/text.ts"), context),
    format: "module-typescript",
  }),
});
const { initials, titleCase } = await import("../src/lib/text.ts");
assert.deepEqual(
  ["TRAINING/SEMINAR", "Berita CoE BHT", "Riset Dan Inovasi"].map(titleCase),
  ["Training/Seminar", "Berita CoE BHT", "Riset dan Inovasi"],
);
assert.deepEqual(
  ["Irwan Susanto", "Drajat Wibowo", "Prof. Dr. Ir. Achmad Rizal"].map(
    initials,
  ),
  ["IS", "DW", "AR"],
);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${Object.keys(data).length} data files match their schemas`);
