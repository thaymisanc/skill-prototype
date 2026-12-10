# Fubo Locked Component Registry

> **Gate:** this folder ("brand assets") must be connected before ANY Fubo prototype is built. If you are reading this without it connected, stop and ask the user to select the folder. Never build from memory.

**Rule:** when building a prototype, copy the files listed here EXACTLY. Never rewrite, simplify or restyle them. If a component is missing, tell the user and propose adding it here first.

Paths are relative to `prototype templates/components/`. Prototypes live in the brand assets folder (so `image assets/`, `font/` paths resolve).

## How to use
1. Paste each `.css` into the prototype's `<style>`, each `.html` into the `<body>`, each `.js` into `<script>`.
2. Order for a CTV prototype: `ctv/layout.css`, `ctv/navbar.css`, `ctv/navbar-1080.css` (always, right after navbar.css), `ctv/components.css`, `ctv/player.css` → body: `ctv/navbar.html`, page content, `ctv/player.html` (last, before scripts) → scripts: `ctv/navbar.js`, `ctv/navbar-focus.js`, page JS, `ctv/player.js`.
3. Focus state on every component = add class `f` (or `focused`). Move it with the D-pad JS.
4. Visual specimen of all CTV components + states: `../../ctv-components-specimen.html`.

## CTV (1920×1080, D-pad)

| Component | Files | Use for | States |
|-----------|-------|---------|--------|
| Navbar v4 | `ctv/navbar.css/.html/.js` | ALWAYS present on every CTV prototype | collapsed, expanded (profile), flyout |
| Navbar 1080 + focus | `ctv/navbar-1080.css`, `ctv/navbar-focus.js` | Required companions to Navbar v4: 1080 sizing, Figma parity (88% scrim, white focused pill, flyout dividers), no width animation, expands on focus of any item | — |
| Layout spacing | `ctv/layout.css` | page + carousel section spacing (160px left, 64px between sections, 32px gaps) | — |
| Component library `fc-*` | `ctv/components.css` | tags, clock, buttons, icon buttons, chips, tabs, section header, cards (landscape/lg/wide/square/clip/sports), progress bars, list row, guide row, search field, toast, hero, skeleton | default, `f`, `on`, `dimmed`, `pressed`, `skel` |
| Component library `fc-*` v2 (Figma-measured, the default; replaces v1, which is kept in `_backup/ctv-components.v1.css`) | `ctv/components.css` (same content as `components.next.css`) + `ctv/icons.svg`, specimen `specimens/ctv.html`, spec `ctv/SPEC.md` | buttons, icon buttons (+ tooltip), filter/navigation chips, badges, notification dot, progress, claim, hint, metadata stack (+ player), profile indicator, ad timer, scrubber/handle/ad pods, dialog, menus, tiles (square/circle), row card 16:9 SM, stacked card, EPG cell + channel thumb, toast/hint container, offer item, DVR widget, About field, picker, playback indicator, ad banner, hero, matchup card | `f`, `is-selected`, `is-disabled`. Class names collide with v1 (`fc-card`, `fc-hero`, `fc-chip`, `fc-toast`, `fc-btn`): load one library per page, never both. Prototypes built on v1 class names need migrating when rebuilt. |
| Video player | `ctv/player.css/.html/.js` | any playable item: call `openPlayer({title, meta, badge, channel, mode, elapsed, duration})` with the data of the card that triggered it | controls, More Live TV tray (↓), live / vod |

**Design references for the navbar** (the user's own Figma exports, source of truth): `../../components/navbar/` → `CTV - Navbar Collapsed.png`, `CTV - Navbar Expanded.png`, `CTV - Navbar Expanded with Flyout.png`. Read these before touching or rebuilding the navbar; the locked files must match them.

### Class cheat-sheet (`ctv/components.css`)
- Tags: `fc-tag` + `live|rec|new|clock|ppv|price|date|clip`; plain `fc-tag` = time ("7:00pm"); clock pill `fc-clock`.
- Buttons: `fc-btn` (+`primary` white "Play", +`ghost` "Add to Watchlist"), `fc-icon-btn` (+ `fc-tooltip` child). States: default, `f`, `dimmed`, `pressed`.
- Chips: `fc-chips > fc-chip` (`on` = selected with check, `f` = focused). Tabs: `fc-tabs > fc-tab` (`on` = underline, `f`).
- Cards: `fc-card` (+`lg`, `wide`, `sq`, `clip`) > `fc-tw` > `fc-thumb` (+ `fc-tags`, `fc-score`, `fc-prog`) + `fc-ring`; text below in `fc-foot > fc-t + fc-s`. Rows: `fc-row` inside `.ctv-carousel-row`.
- Rows: `fc-list-row`, `fc-guide-row > fc-guide-ch | fc-guide-now | fc-guide-cell`. Others: `fc-search`, `fc-toast`, `fc-hero`, `.skel`.

### Player rules
- Hidden by default; `openPlayer(config)` opens it, Esc/Backspace closes. Player content is always data-driven from the triggering card.
- `mode:'live'` = red progress + Start over / Go to Live; `mode:'vod'` = white progress, no pills.
- ↓ opens the More Live TV tray (edit only the `MORE_LIVE` array in `player.js`), ↑ closes it.

## Web
Component library `fw-*` (desktop browser, dark): folder `web/` (here: `components/web/`). Specs and provenance: `web/SPEC.md`. Specimen of every component x state: `specimens/web.html`.
Paste order: `web/components.css` into `<style>` (after the FT Regola Neue `@font-face`); `web/icons.svg` once at the top of `<body>`; markup as in the specimen (build script: `web/build.py`). Hover = `:hover` or `.h`; pressed = `.is-pressed`; disabled = `.is-disabled` or `disabled`; selected = `.is-selected`; focus on inputs = `:focus-within` or `.f`.
Built: Button, Icon Button + Tooltip, Inline Button, Chips (Filter, Navigation, Feature), Badges, dots, Progress, Scrubber + handle, Main Navigation, Row Cards (SM/MD/LG, 2:3, 3:4), Stacked Card, Carousel header + grids, Ad Timer, Spinner, Claim, Offer Item, Metadata Stack, Avatar, Profile Indicator/Selector, Dialog, Menu, Inputs (single, multi, code), Tabs, Radio, Notification toast, List Item, 1:1 Card, About Field, DVR widget, Score card, Scorebug, EPG, Up Next, Empty state. Not built: Mini Player, Marquee Carousel, Overlay (card overlay assembly), Persona.
Web differs from mobile and CTV: Button has Hover, Small is 42 high, Primary rest colour is #e1e3ef, card thumb radii are 16/24/32, focus ring is 4px.

## Mobile
Page templates live in `../mobile/`. Read `../mobile/MOBILE.md` first. Current template: `../mobile/fubo-home-mobile.html` (Mobile Home). Start from it, don't rebuild it.

Component library `fm-*` (Compact 360, touch, dark): folder `mobile/` (here: `components/mobile/`). Specs and provenance: `mobile/SPEC.md`. Specimen of every component x state: `specimens/mobile.html`.
Paste order: `mobile/tokens.css`, `mobile/components.css` into `<style>`; `mobile/icons.svg` once at the top of `<body>`; `mobile/components.js` into `<script>`; markup from `mobile/snippets.html`. Body class `fm-surface`. Pressed = `:active` or `.is-pressed`; disabled = `disabled` or `.is-disabled`; selected = `.is-selected`. Regenerate generated files with `python3 mobile/build.py`.

| Component | Files | States | Class names |
|-----------|-------|--------|-------------|
| Button | `mobile/components.css` | default, pressed, disabled x Normal/SM x primary/secondary/tertiary/branded | `fm-btn` + `--primary|--secondary|--tertiary|--branded`, `--sm`, `--block`; `is-pressed`, `is-disabled` |
| Icon Button | css | same, tap area 48 | `fm-icon-btn` (+ `--secondary|--tertiary|--branded`, `--sm`) > `fm-icon-btn__face` |
| Inline Button | css | normal, pressed, disabled x SM/MD x standard/branded | `fm-inline-btn`, `--md`, `--branded` |
| Chips | css, js | default, selected (check), feature; navigation; group h/v | `fm-chip` (`--feature`, `--nav`, `is-selected`), `fm-chips`, `fm-chips--vertical`, `data-fm-chips="filter"` |
| Tabs | css, js | normal, selected; horizontal / vertical | `fm-tabs`, `fm-tabs--vertical`, `fm-tab`, `is-selected`, `data-fm-tabs` |
| Badge, Notification, Tag Group | css | primary / secondary / tertiary x SM/LG x label / leading / trailing / icon only; dots 12 / 8 | `fm-badge` (`--secondary|--tertiary`, `--lg`, `--lead`, `--trail`, `--icon`), `fm-dot`, `fm-tag-group` |
| Progress Bar | css | live / non-live / standard x XS/SM/LG x on light/dark | `fm-progress` (`--xs|--lg`, `--live`, `--on-dark`), `--p` sets fill |
| Avatar, Profile Indicator | css | XS/S/M/L x normal/pressed; indicator small/large | `fm-avatar` (`--s|--m|--l`, `is-pressed`), `fm-profile`, `fm-profile--lg` |
| Action Item | css | bottom / right x normal / pressed; bar | `fm-action` (`--bottom|--right`), `fm-action-bar` |
| App Bar | css | Normal (Android / iOS glass), Sub Level, Search, clear | `fm-appbar` (`--normal|--sub|--search|--clear`), `fm-glass-pill` |
| Main Navigation | css, js | selected / unselected (filled icon), 296 Figma, `--wide` 308, `--uniform` | `fm-tabbar`, `fm-tabbar__item`, `is-selected`, `data-fm-tabbar` JSON, event `fm:tab` |
| Bottom Sheet | css, js | open / closed, dragging, close and back buttons | `fm-sheet-host[data-fm-sheet]`, `fm-scrim`, `fm-sheet`, `fm-sheet__grabber|__close|__back|__body|__actions`, `el.fmSheet.open()` / `el.fmSheet.close()` |
| Carousel, Row Card, Square Card | css, js | SM / MD / LG / poster / channel; live / vod; scorebug; progress; favorite | `fm-carousel`, `fm-rail`, `fm-rcard` (`--md|--lg|--poster`), `fm-matchup`, `fm-scorebug`, `fm-scard`, `fm-fav` |
| Mini Controller | css | Chromecast / AirPlay | `fm-mini` |
| Pagination | css | dots, pill background | `fm-pager`, `fm-pager__dot` (`--xs|--xxs`, `is-selected`) |
| Spinner | css | 48 / 24 / 16 / 12, on dark / light / brand | `fm-spinner` (`--on-light|--on-brand`) |
| Toggle | css, js | favorite star (24 / 16), switch iOS / Android | `fm-fav-toggle`, `fm-switch` (`--android`), `is-on` |
| Radio Button | css, js | selected / unselected x default / disabled; groups | `fm-radio`, `fm-radio-group`, `is-selected`, `is-disabled` |

| Text Input | css | default, focus, error, disabled | `fm-input` (`is-focus|is-error|is-disabled`), `fm-input__field|__label|__hint|__clear` |
| List Item | css | generic group, accent (active), score (live) | `fm-list`, `fm-list__group`, `fm-li` (`--accent|--score`, `is-active`, `is-live`) |
| Page Header | css | title + inline/icon, back variants | `fm-header` (`--back`, `--icon`) |
| Empty State | css | compact | `fm-empty` |
| Claim | css | normal/outlined/transparent x small/large | `fm-claim` (`--outlined|--transparent|--lg`) |
| Dialog, Alert | css | Android/brand row + stacked; iOS alert | `fm-dialog`, `fm-alert`, `fm-dialog-scrim` |
| DVR widget | css | horizontal, stacked | `fm-dvr` (`--horizontal|--stacked`) |

Not yet built (see `mobile/SPEC.md` for node ids): Hero Card, Match Item, Sports Content Item, Stack Card, EPG, Notification, Playback Scrubber, About Field, Offer Item, Profile Selector, Metadata Stack, Select Tile, and the other Figma components listed there.

## Adding a new component
1. Build it, verify it against the reference screenshots.
2. Save it as a file in the right platform folder (`ctv/`, `web/`, `mobile/`).
3. Add a row to the table above and its classes/states to the cheat-sheet.
No skill update needed.

### Key rules (all CTV pages)
- **Esc/Backspace/Delete = Back** everywhere (`navbar-focus.js` maps Delete to Esc) (detail → page, player → closes, lower row → top row, top → navbar, navbar → page).
- Navbar expands on focus of any item; it never animates width.
