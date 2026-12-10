# Fubo Mobile prototype templates

> Mobile counterpart of `components/COMPONENTS.md` (which still lists Mobile as TODO). Read this before building any Mobile prototype.

## Templates

| Template | File | Screen |
|----------|------|--------|
| Home (mobile) | `fubo-home-mobile.html` | Home: greeting bar, hero matchup card, "Upcoming games" rail, filter chips, "Featured on Fubo" (2:3 LG), "Sports shows", "Popular comedy series", "News & talk", "Featured networks" (2:3 MD), bottom glass nav (Home / Sports / Guide / My Stuff) |

## How to use
- **Start from the template, don't rebuild it.** Copy `fubo-home-mobile.html` to the brand assets folder root (or wherever the new prototype lives), rename it, then edit. Keep the `<style>` variables, rail gesture block, nav and scrim CSS verbatim; change content, rails and sections.
- It is a single self-contained file: FT Regola Neue is embedded as base64 woff2 (400/600/700), so no `font/` folder is needed. It does load **Barlow Condensed from Google Fonts** (scorebug numerals) and **images from Fubo CDNs** (`imgs.fubo.tv`, `gn-imgx.fubo.tv`, `images.fubo.tv`), so it needs internet to show artwork.
- Comments in the file are in French (author's working notes). They explain the *why* behind the values (rebound, inertia, nav measurements). Keep them; don't translate or delete.

## Frame and tokens
- Screen: **360 × 800**, no phone frame/bezel (no ring, no rounded corners), status bar 44px, app bar 56px; page margin `--marge:16px`, gaps `--gap:12px`, `--gap-rail:20px`.
- Design tokens are CSS variables in `:root` (`--neutral-*`, `--text-*`, `--brand-normal:#ff3a03`, `--live:#e03100`, `--white-o*`, `--black-o*`, radii `--r-sm/md/lg/xl/circle`). Use them; never hard-code new colors.
- Fonts: `--sans` FT Regola Neue; `--cond` Barlow Condensed (scores/times only).

## Components in the template (class cheat-sheet)
- **Hero card** `.hero` (328×328, team-color radial gradients in `.art`, `.logos`, `.scrim`, `.meta`, `.sportbug` with `.when` or score/inning/bases/outs, `.btn.primary` + `.btn.secondary`).
- **Rail** `.rail-pad > .car-head (h2 + .see) + .row`. Cards: `.rcard` (216×122 thumb) / `.rcard.md` (292×164), `.pcard` (140×210 poster), `.pmd` (216×324 poster), `.lgcard` (292×438). Text under card: `.title` + `.m`.
- **Card overlays:** `.badges` with `.badge.live` / `.badge.sec`, `.prog` (+ `.vod`), `.quand` (time pill), `.chgroupe > .net` (network logos).
- **Chips** `.chips > .chip`. **Glass nav** `.navwrap > .nav > .it(.on)` with two SVGs per tab (`.ic-d` outline, `.ic-f` filled), pill is **308px for four tabs** (312 with overlap at five). **Glass buttons** `.actionpill`, `.glass40`. **Bottom blur** `.scrim-bas`, **top fade** `.bandeau`, **backdrop haze** `.brume`.

## Behavior already built
- Rails: mouse drag with inertia and an iOS-style rebound at both ends; touch uses native `overflow-x` scrolling (no JS). Wheel is deliberately NOT hijacked, so vertical page scroll always works. Tunables are named at the top of the gesture block: `AMPLI`, `FROTTEMENT`, `SEUIL_INERTIE`, `V_MAX`.
- A click that ends a drag never opens a card (capture-phase click guard).
- Live status-bar clock in US format (`2:05pm`, lowercase, no space).
- App bar background blurs in as the page scrolls.

## Not built yet (add inline when a request needs it)
- Cards, hero buttons and nav tabs are **not wired**: no detail page, no player, no page switching. Per the skill rules, build detail pages inline (hidden view populated by JS), show a "Coming soon" placeholder for unbuilt tabs, and add a player view when a playable card is tapped.
- Only the Home screen exists. PDP, Sports, Guide and My Stuff for Mobile are still to come.
