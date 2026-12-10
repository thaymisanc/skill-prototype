# FuboNav — CTV navigation component

File: `fubo-ctv-nav.js` (no dependencies, 1920x1080 stage). Live example: `fubo-ctv-nav-demo.html`.

What it includes: collapsed icon rail (profile avatar first, Search second, active item always shown), expanded flyout with labels, blue-to-red edge glow and fubo wordmark, profile pill, profile menu (Manage Profiles, Settings, Debug, Sign Out), and the Manage Profiles, Who's watching and Settings sub-pages.

## Use it on any CTV page
1. Inline the contents of `fubo-ctv-nav.js` in a `<script>` (artifacts are single-file).
2. Mount it on the 1920x1080 stage element:

    const nav = FuboNav.mount(stage, {
      active: 'home',                                   // ids: search, home, guide, mystuff, sports, news, entertainment
      profile: { name: 'Thaymisan', email: 'you@fubo.tv' },
      onSelect: id => { /* switch page */ }
    });

3. In the page's keydown handler, give the nav first refusal:

    if (nav.isActive()) { nav.handleKey(e.key); return; }
    // ...page's own key handling...
    // Left on the first card (or Esc) -> nav.focus();

Rules baked in: nav always looks the same on every page; focusing it expands it; the name pill and non-focused items have no highlight; the active item has a filled icon and white label.
