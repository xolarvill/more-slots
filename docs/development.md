# Development, Changelog & Testing

More Slots is built with vanilla HTML, CSS, and ES modules inside [`extension/`](../extension), with zero runtime dependencies and no build step.

## Commands

Node.js is only needed for running checks and tests, not for loading or using the extension:

```sh
npm test       # Run unit tests (node --test tests/*.test.js, including i18n checks)
npm run check  # Syntax-check all extension modules (including i18n.js) and scripts
npm run id:status  # Inspect the fixed extension ID configuration
```

## Packaging

The repository does not commit generated release archives (`more-slots*.zip` is gitignored). To create a portable `more-slots.zip` package, archive the contents of `extension/` directly so `manifest.json` sits at the zip root.

When transferring between computers, extract the archive first and load the extracted folder via `chrome://extensions` -> **Load unpacked**.

## Changelog

### 1.4.0
- Added opt-in Chrome Sync (`Customize More Slots -> Chrome Sync`) to sync shortcuts, ordering, and settings while keeping favicons and recent searches local. See [Chrome Sync Guide (Chinese)](chrome-sync.md).
- Embedded the fixed public key directly in `extension/manifest.json` (`fhohijfjoehgofnnnghbgiglmaagemni`), so loading `extension/` directly yields the fixed ID with no build step. See [Fixed Extension ID (Chinese)](fixed-id.md).
- Added bilingual English and Simplified Chinese UI (`extension/_locales/` + `extension/i18n.js`) with an `Auto / English / 简体中文` language setting verified by `tests/i18n.test.js`.

### 1.3.0
- Added an optional, read-only Chrome bookmarks bar shown exclusively on the More Slots New Tab page, supporting nested folders, overflow ("More bookmarks"), "All Bookmarks", and dark mode.

### 1.2.0
- Removed bundled per-site hardcoded icons in favor of Chrome's local favicon cache with `/favicon.ico` and initial-letter fallbacks.
- Added direct pointer drag-and-drop sorting starting on either the icon or label with live DOM preview.

### 1.1.0
- Centered each shortcut row independently (including incomplete final rows).
- Added local + Google live search suggestions and refined AI Mode submission behavior.
- Added host permission for `https://suggestqueries.google.com/*` (upgrading users must accept the permission prompt and re-enable the extension).

### 1.0.1
- Removed top-right `Gmail` / `Images` links and the two AI cards below the search box, moving the shortcut grid upward.
- Backups exported from `1.0.0` and `1.0.1` remain compatible for import in newer versions.

### 1.0.0
- Initial Manifest V3 New Tab replacement with customizable shortcut count, column count, themes, and JSON backup import/export.

## Testing & Verification History

All browser and isolated extension verification was run via Playwright against isolated Chromium extension profiles without modifying personal Chrome profiles.

- **Core features (v1.0.x)**: Verified Manifest V3 loading, `chrome://newtab` override, `chrome.storage.local` persistence, favicon API rendering, multi-tab sync, add/edit/remove/undo, drag and menu reordering, count/column limits, expand/collapse, dark theme, JSON export/import validation (invalid backup rejection and valid restore), and search submission. Checked desktop (`1864x949`) and narrow (`390x844`) layouts with zero page runtime errors (search requests intercepted in tests to verify target URLs without testing external Google service availability).
- **Layout & search suggestions (v1.1.0)**: Checked 108 layout combinations in isolated Chromium (`4` window widths x `3` column settings x `9` shortcut counts), verifying per-row centering against the search bar without exceeding configured columns. Verified local and remote suggestions, arrow-key selection, stale response cancellation, Enter vs. AI Mode submission, empty AI Mode redirect, history save/clear, Chinese IME composition, suggestion toggle, and simulated `503` fallback (simulated `503` produces expected network error logs without uncaught JS exceptions). Live network verification in the extension runtime against Google Suggest (`git`) returned HTTP `200` with `15` candidates.
- **Favicons & drag reordering (v1.2.0)**: Verified Chrome cache priority, default globe placeholder detection, and `/favicon.ico` fallback using isolated Chromium profiles and a local test server (using extension icons as distinguishable test assets, not pixel-matching macOS caches). Verified pointer drag sequences (`mouse.move -> mouse.down -> mouse.move -> mouse.up`) from both icons and labels, real-time DOM swaps, cross-row and reverse moves, persistence across reloads, `Esc`/out-of-bounds cancellation, hidden item order preservation while collapsed, menu actions, and normal clicks across `1280x900` and `390x844` viewports. Not yet tested on physical macOS hardware at the time of release.
- **Bookmarks bar (v1.3.0)**: Verified ungranted prompt state, visibility toggle persistence, real bookmark tree rendering, nested menus, keyboard navigation (`Arrow` keys and `Esc`), link opening, live updates on bookmark changes, dark theme, narrow-window overflow menu, and **All Bookmarks** across `1864x949` and `390x844` viewports using an isolated profile with pre-granted bookmark permission.
- **Chrome Sync (v1.4.0)**: 28 automated tests cover core functionality and sync logic (initial join, merge/replace, concurrent additions, deletion tombstones, ordering and settings conflicts, offline edits, retry handling, and quota protection). Three separate Chromium profiles verified the real background service worker, Chrome storage APIs, automatic UI updates, service worker suspension/recovery, disabling sync, initial choice modal, backup download, and desktop/narrow layouts with zero page errors. Browser integration tests copy real `storage.sync` state between profiles to simulate propagation without signing into a Google account; live cloud propagation between physical Mac/Windows devices requires manual testing as outlined in [Chrome Sync Guide (中文)](chrome-sync.md).
