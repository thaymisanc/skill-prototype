# Fubo Web component library: SPEC

Library: `components/web/components.css` (prefix `fw-`). Icons: `web/icons.svg` (official icons, `currentColor`). Specimen: `components/specimens/web.html`. Build: `python3 web/build.py`.
Figma file: `vMOH5IODiHrT84m42ffiso`, page "Master Figma Components" (node 33:136419).

## Provenance
- MEASURED: read per variant from the Figma file. The bulk of the values come from a variant-by-variant read made on 2026-10-08 (Plugin API) and written up in `web-components.md` (a team document, in French; translated here). On 2026-10-15 I re-checked against Dev Mode code: Button Normal (467:6286: 48 high, padding 12/16, gap 8, 16px Semibold ls .16, #e1e3ef), Icon Button Hover with tooltip (467:6431: padding 12, tooltip 52px above, 14px Medium, pointer 12x6, shadow 0 4 4 .54, bg #fafbff), and the node sizes in the file metadata (Row Card SM 318x247, Hover 326x263, Stacked Card 736x160, Button 159x48 / 131x42, Icon Button 48/64/32). All agreed.
- DERIVED: type sizes for badges and the repo-token updates of 2026-10-08.
- ASSUMED: listed under Unknowns.
- Fubo US only. French market variants (Live TV France, 3:4 poster rule, age advisory) are out of scope and not built.

## Status
Built (everything in the specimen). Not built: Mini Player (7 + 2 unread icon-button sub-instances), Marquee Carousel, card Overlay assembly (lockup, scorebug, currently watching, age advisory), Persona (descoped in Figma).

## Differences from mobile and CTV (do not mix them)
- Button has a Hover state; Small is 42 high (mobile 32); Primary at rest is #e1e3ef (mobile #fafbff).
- Row card thumbnail radius 16 / 24 / 32 (SM / MD / LG), not 12. Hover ring is 4px #fafbff with 4px padding, and the gap under the thumbnail grows from 16 to 24.
- Chip/Filter is 36 high (mobile 44).
- Tabs: underline style (thickness not read).

## Library inconsistencies kept as measured (decide with design before "fixing")
- Branded Normal = Branded Hover; Primary Hover = Pressed (no visual gap invented).
- Secondary Normal label colour differs between Normal (#e1e3ef) and Small (#fafbff).
- Branded Pressed #ff4b18 and Secondary Pressed #fafbff@.3 are unbound hex values. Icon Button Branded rest #d52e00 is unbound and differs from the Button (#e03100).
- Tooltip text in Icon Button hover is #06070a (stale); the Tooltip component and this library use #080a13.
- `.Scrubber Bar` track is #1d1f2a alone but #242733 in the assembled Playback Scrubber (this library uses #242733).
- Ad Timer badge resolves `neutral-darkest` to #06070a (rest of file #080a13). This library uses #06070a for that badge only.
- Multi-line input and Verification Code use raw hex, no tokens.

## Repo token updates of 2026-10-08 applied (not re-verified against Figma)
`web/button/border-radius` is circle; chips split into filter/navigation x normal/feature; carousel title heading.lg (24) with 24 gap; secondary badge fill `scrim.overlay.lighter` with a white-o15 border; card-row thumb border 1px white-o15 (added as an inner 1px line over the 2px stroke).

## Unknowns (not invented)
- Main Navigation selected indicator (mixed stroke could not be read): an underline is assumed.
- Tabs underline thickness; Light and Vertical themes; EPG Loading; DVR Horizontal; Score card Hover and other use cases; Scorebug sizes XS/MD/LG and other sports; 1:1 Card Circle and Hover; Up Next MD/SM.
- Badge LG type size (assumed 12) and notification-dot secondary colour (#62aaff, from the CTV render).
- Verification of every section against Figma screenshots: Figma image downloads are blocked in this sandbox, so comparison is by measured numbers, not pixel overlay.
