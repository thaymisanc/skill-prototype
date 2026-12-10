# Fubo CTV component library: SPEC (work in progress)

Library target: `components/ctv/components.next.css` (prefix `fc-`; will replace `components.css` after verification, original backed up to `_backup/`).
Figma file: `BwOiPms9D7s1c5a4Raqrkh` (CTV Components), page node `34221:207419`.
Method: Figma Dev Mode code per component (`get_design_context`, Code Connect disabled), screenshots, `get_variable_defs`. The figma-console Plugin API bridge was not used.
Figma asset downloads are blocked in this sandbox (HTTP 403 from the proxy), so icons come from the official `icons/ui` set, never redrawn.
Provenance: MEASURED = read from the Figma variant. DERIVED = from tokens or earlier verified work. ASSUMED = no source (listed under Unknowns).

## Status per Figma component

| Figma frame | Node | Status | CSS block |
|---|---|---|---|
| Buttons (Branded/Primary/Secondary/Tertiary x Default/Focused/Disabled/Focused-Disabled) | 34554:31567 | measured, built | `.fc-btn` |
| Badge (status + notification) | 35466:155092 | measured, built (notification dot colours DERIVED from render) | `.fc-badge`, `.fc-dot` |
| Progress Bar | 35150:225369 | measured, built | `.fc-progress` |
| Claim | 37233:20741 | measured, built (checkmark colours for Available/Unavailable/Generic not read) | `.fc-claim` |
| Hint | 35151:233216 | measured, built | `.fc-hint` |
| Metadata Stack | 35066:12438 | measured, built | `.fc-meta` |
| Profile Indicator | 35066:14824 | measured, built | `.fc-profile` |
| Ad Timer | 34556:31794 | measured, built | `.fc-adtimer` |
| Playback Scrubber + Handle + Ad Pods | 35066:14898 | measured, built | `.fc-scrub`, `.fc-handle`, `.fc-pod` |
| Dialog (Default, QR Connect) | 35151:232241 | measured, built | `.fc-dialog` |
| Menu (Select items, Action items, Select+Action, Context menu, Step by step) | 35149:27771 | measured, built (Context Menu and Select+Action are marked TBD in Figma) | `.fc-menu`, `.fc-action-item`, `.fc-step` |
| Playback Indicator | 34475:60401 | measured (36909:19491), built | `.fc-pbi` |
| Picker | 38054:22863 | measured, built (Normal + Focused) | `.fc-picker` |
| Cards: Tile square + See More | 34553:5263 | measured, built; circle built (Normal measured; Focused ring assumed same as square) | `.fc-tile` |
| Ad Banner | 36657:21387 | Normal measured, Focused (36657:21423) pending | `.fc-adbanner` |
| Card Containers (x2) | 34558:5122 / 34558:5202 | layout rule from Hero measured (card gap 32, title-to-row gap 24); per-use-case column grids (3/4/6) not read | layout only |
| Main Navigation | 34826:10586 | approved FuboNav component covers it; compare only | |
| Hero | 35051:208356 | measured (35064:12750), built; fade gradients ASSUMED; matchup card geometry approximate | `.fc-hero`, `.fc-match` |
| Metadata Stack (Player) | 35066:14989 | measured, built | `.fc-pmeta` |
| DVR Status Widget | 35150:211563 | measured, built | `.fc-dvr`, `.fc-btn--ghost` |
| About Field | 35151:242765 | measured, built | `.fc-about` |
| Ribbon (filter chips) | 39363:11462 | chips measured (4 states), built; vertical/nav Ribbon types pending | `.fc-chip` |
| Cards (Row Card 16:9) | 35149:13920 | SM 16:9 Normal/Focused measured, built; MD/LG, 2:3, 3:4 sizes pending | `.fc-card` |
| EPG | 35149:21031 | program cell (Live Normal/Focus) + channel thumb measured, built; disabled/loading/Upcoming/fav/lock cells pending | `.fc-epg-prog`, `.fc-epg-chan` |
| Items Group (chip groups) | 35149:24859 | Navigation group + chip measured, built; vertical filter group gap pending | `.fc-chipgroup`, `.fc-navchip` |
| Notification Container / Notification | 35152:52894 / 37246:20719 | Toast + Hint Container measured, built; Container frame pending | `.fc-toast` |
| Offer Item | 37233:21057 | measured, built (+ Stacked Card) | `.fc-offer`, `.fc-stack` |
| Buttons (icon buttons, second frame) | 34555:34435 | Primary Normal/Focus measured, tooltip built; other hierarchies/disabled ASSUMED | `.fc-ibtn` |

## Measured values worth knowing (CTV vs the previous `fc-*` library)
- Button: 80px high, padding 24/32, gap 12, icon 40, label 28px Semibold ls .28px (old library: padding 0/36, icon 32, label 30px, gap 16).
- Focus is a filled state for buttons (bg #fafbff, text #080a13), not a scale; Branded keeps its red when focused.
- Status badge: 2px stroke, SM label 18px Bold ls .54px, LG 20px Bold ls .2px (old tags: 18px/34px high, no LG).
- Menu items: 80px select items, 78px action items (focused = #fafbff fill).
- Dialog scrim rgba(0,0,0,.85); title 56px; body 28px #c8ccdf.

## Unknowns (not invented)
- Notification badge dot colours come from the render, not a variable (the asset is an SVG).
- Claim checkmark colours (Available / Unavailable / Generic).
- Tokens vs Figma comparison for CTV not done yet (tokens.css not generated).

- Figma descriptions on some nodes contain French/Molotov notes (Tile, Notification assets). Ignored: Fubo US only; no Molotov/French assets in the specimen.
- Stacked card focus ring colour assumed `--fc-focus`; Ad Banner Focused, Tile circle Focused, Ribbon vertical/nav types not read.
