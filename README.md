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

## Publishing

`main` is the live site, https://coe-bht.vercel.app. A rule on `main` refuses a direct push. Every change goes through a pull request:

1. Push a branch and open a pull request to `main`.
2. GitHub runs `.github/workflows/check.yml`: data, lint, types and build. Vercel builds a preview and puts its link in the pull request. The preview opens only for a person who is signed in to the Vercel account.
3. Read the preview, then merge. GitHub allows the merge when the check has passed on a branch that contains the newest `main`. If `main` has moved, press **Update branch** and wait for the check again.
4. Vercel builds the merge commit and puts it live. The check runs again on `main` and also looks for known vulnerabilities in the packages.

A pull request opened by the BHT-Nexus content editor (branch `content/...`) works the same way: merging it publishes its text and images on the public site. Closing it without a merge publishes nothing.

To undo a bad version, open the project `bht-landing-page` in Vercel and press **Instant Rollback** on the production deployment. The free plan goes back one version only. After a rollback Vercel stops putting new merges live. Correct `main` first: press **Revert** on the merged pull request and merge the pull request that this opens. Then press **Manage** on the production deployment in Vercel and promote the newest deployment. New merges go live by themselves again.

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
