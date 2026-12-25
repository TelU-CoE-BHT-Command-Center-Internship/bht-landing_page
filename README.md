# CoE BHT landing page

Landing page and public web of the Center of Excellence Biomedical & Healthcare Technology, Telkom University. Indonesian and English. It runs without a backend.

## Run

Needs Node 24.

```bash
npm install
npm run dev
npm run check:data && npm run lint && npm run typecheck && npm run build
```

To keep the packages out of this folder, run in Podman instead: `podman compose -f compose.dev.yaml up` starts the site on http://localhost:3002; the checks command is in `compose.dev.yaml`.

`npm run check:data` checks every file in `data/content/` and `data/layout/` against its schema in `data/schemas/`, and that image keys, menu entries and member profiles point at something that exists.

## Folders

| Folder                   | Holds                                                                                                                                                                                               |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/`               | Shared `[locale]` route tree (`/id/...` rewritten from `/`, `/members`, `/nexus`; `/en/...` English) via `src/proxy.ts`                                                                             |
| `src/components/blocks/` | Home page sections and the list that places them                                                                                                                                                    |
| `src/components/shared/` | Parts used by several sections                                                                                                                                                                      |
| `src/components/layout/` | Page frame, header, footer, language switch                                                                                                                                                         |
| `src/components/pages/`  | Member list, member profile and BHT-Nexus notice                                                                                                                                                    |
| `src/components/ui/`     | Basic elements from shadcn/ui                                                                                                                                                                       |
| `src/lib/`, `src/i18n/`  | Content reading, image registry, helpers, languages                                                                                                                                                 |
| `data/layout/`           | Menu and order of the home page sections                                                                                                                                                            |
| `data/content/`          | Text in both languages, members, partners                                                                                                                                                           |
| `data/schemas/`          | JSON Schema of each data file, shared with the BHT-Nexus editor                                                                                                                                     |
| `data/assets/`           | Images, any folder. A file name is its key in the content files, so it is unique and lower case; `npm run assets` (run before dev, build and typecheck) lists them in `src/lib/assets.generated.ts` |
| `configs/`               | Settings: `site.ts` (addresses, map, search preview), `routes.ts` (page addresses), `motion.ts` (timings), `text.ts` (title case words)                                                             |
| `scripts/`               | `validate-data.mjs` and the map worker copy                                                                                                                                                         |

Rules for the three kinds of file: text, lists and numbers that an editor changes are data in `data/`; values that a developer tunes are settings in `configs/`; `src/` holds logic only. All code comments are in English.

`NEXT_PUBLIC_NEXUS_URL`, set at build time, adds a button that opens BHT-Nexus. `NEXT_PUBLIC_SITE_URL` replaces the public address used in canonical links, the link preview, the site map and `robots.txt`.
