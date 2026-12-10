# Fubo brand assets (skill-prototype)

Assets and locked components used by the `fubo-prototype` skill. Internal Fubo use only.

| Folder | What's in it |
|---|---|
| `icons/` | UI + navbar SVG icons, `icon-library.json` |
| `components/` | Navbar design references (PNG) |
| `image assets/` | Posters, channel logos, sports, tiles, cards, voice, etc. |
| `font/` | FT Regola Neue (.otf) |
| `video assets/` | Preview clips (.mp4) |
| `reference screenshots/` | Real app screens for CTV, Mobile and Web |
| `prototype templates/components/` | Locked CTV / Web / Mobile component CSS, JS, HTML. Start at `COMPONENTS.md` |
| `prototype templates/mobile/` | Mobile page templates |
| `data/tokens.json` | Design tokens (read-only source) |

Folder names keep their original spaces so the templates work unchanged. URL-encode paths (space = `%20`).

`manifest.json` lists every file. URL = `cdnBase` + `path` (preferred) or `rawBase` + `path`.

The original `.mov` videos are over GitHub's 100 MB limit and stay local. Use the `.mp4` versions.
