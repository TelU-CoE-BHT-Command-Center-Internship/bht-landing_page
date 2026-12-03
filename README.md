# CoE BHT landing page

Landing page and public web of the Center of Excellence Biomedical & Healthcare Technology, Telkom University. Indonesian and English. It runs without a backend.

## Run

Needs Node 24.

```bash
npm install
npm run dev
npm run lint && npm run typecheck && npm run build
```

## Folders

| Folder | Holds |
|---|---|
| `src/app/` | Page addresses, Indonesian under `(id)` and English under `(en)` |
| `src/components/blocks/` | Home page sections and the list that places them |
| `src/components/shared/` | Parts used by several sections |
| `src/components/layout/` | Page frame, header, footer, language switch |
| `src/components/pages/` | Member list, member profile and BHT-Nexus notice |
| `src/components/ui/` | Basic elements from shadcn/ui |
| `src/lib/`, `src/i18n/` | Content reading, image registry, helpers, languages |
| `data/layout/` | Menu and order of the home page sections |
| `data/content/` | Text in both languages, members, partners |
| `data/assets/` | Images |
| `configs/` | Site settings |

`NEXT_PUBLIC_NEXUS_URL`, set at build time, adds a button that opens BHT-Nexus. `NEXT_PUBLIC_SITE_URL` replaces the public address used in canonical links, the link preview, the site map and `robots.txt`.
