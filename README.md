# CoE BHT landing page

Landing page and public web of the Center of Excellence Biomedical & Healthcare Technology, Telkom University. Indonesian and English. It runs without a backend.

## Run

Needs Node 24. The site starts on http://localhost:3002.

```bash
npm ci
npm run dev
```

To keep the packages out of this folder, run in Podman instead: `podman compose -f compose.dev.yaml up`. The command for the checks is in `compose.dev.yaml`.

## Checks

```bash
npm run check        # lint, types, tests and build
npm run check:leaks  # secrets in tracked files, needs Git
npm run audit:deps   # packages with a known weakness
npm run format       # repairs format and import order
```

`npm test` checks every file in `data/content/` and `data/layout/` against its schema in `data/schemas/`, and that image keys, menu entries and member profiles point at something that exists. The formatter leaves `data/content/` alone, because the BHT-Nexus content editor writes those files.

## Publishing

`main` is the live site, https://coe-bht.vercel.app. A rule on `main` refuses a direct push. Every change goes through a pull request:

1. Push a branch and open a pull request to `main`.
2. GitHub runs the job `quality`. Vercel builds a preview and puts its link in the pull request. The preview opens only for a person who is signed in to the Vercel account.
3. Read the preview, then merge. GitHub allows the merge when the check has passed on a branch that contains the newest `main`. If `main` has moved, press **Update branch** and wait for the check again.
4. Vercel builds the merge commit and puts it live. The job runs again on `main` and also looks for known weaknesses in the packages.

A pull request opened by the BHT-Nexus content editor (branch `content/...`) works the same way: merging it publishes its text and images on the public site. Closing it without a merge publishes nothing. Its title is the one typed in the editor.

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
| `scripts/`               | `check-data.mjs`, `check-leaks.mjs`, the image list and the map worker copy                                                                                                                         |

Rules for the three kinds of file: text, lists and numbers that an editor changes are data in `data/`; values that a developer tunes are settings in `configs/`; `src/` holds logic only. All code comments are in English.

`NEXT_PUBLIC_NEXUS_URL`, set at build time, adds a button that opens BHT-Nexus. `NEXT_PUBLIC_SITE_URL` replaces the public address used in canonical links, the link preview, the site map and `robots.txt`.

## Rules

The same rules hold in `bht-landing_page` and `bht-nexus-web`.

- Code, comments, commits, pull requests and documents are in English. Texts of the site are in Indonesian and English, in `data/`.
- One branch per change, named `feat/...`, `fix/...`, `chore/...` or `docs/...`, and one pull request to `main`. A direct push to `main` is refused.
- The title of a pull request follows [Conventional Commits](https://www.conventionalcommits.org), for example `fix(members): keep the filter after a reload`. The pull request is squashed, and its title becomes the commit on `main`.
- A pull request is merged when the job `quality` in `.github/workflows/ci.yml` has passed on a branch that contains the newest `main`. The job looks for secrets, then runs lint, types, tests and the build. On `main` it also fails on a package with a known weakness of level high or critical.
- Lint accepts no warning. An exception is a `biome-ignore` line with its reason.
- Package versions are exact, and a package or file without a user is removed.
- Passwords, tokens, personal data and `.env` files are never committed.
- `ci.yml`, `tsconfig.json`, `components.json`, `check-leaks.mjs` and the settings files of Git, npm, Node and the editor are equal in both repositories, except that the landing page also ignores its two generated files. A change to one is made in both.
