# Technical Details & Privacy

This document covers the internal behavior, browser boundaries, permissions, and visual specifications of More Slots.

## Native New Tab Comparison & Browser Constraints

More Slots uses Chrome's `chrome_url_overrides.newtab` API to replace the New Tab page. Chrome does not allow extensions to resize or expand the built-in shortcut grid directly ([Chrome override pages documentation](https://developer.chrome.com/docs/extensions/develop/ui/override-chrome-pages)).

Because this page runs as a standalone extension:

- The bottom-right button uses the **More Slots** name rather than impersonating Chrome's built-in page, and the extension does not change your address bar's default search engine.
- Chrome does not expose native shortcuts, your Google account avatar, Doodles, personalized Discover recommendations, or Chrome themes to extensions. The top-right avatar icon links to your Google account, and the apps menu links to common Google services.
- On first launch, the grid starts with six public sample sites (`Google`, `YouTube`, `Wikipedia`, `GitHub`, `Gmail`, `Google Drive`) that you can edit or delete at any time.
- Clicking the microphone icon opens `https://www.google.com/` so you can use voice search on Google's page; the extension does not record audio directly. Clicking Lens opens `https://lens.google/`.
- Availability of Google AI Mode, Gemini, and related services depends on your Google account, region, and network.
- Data is stored locally by default, with opt-in Chrome Sync. Export a JSON backup before uninstalling the extension; disabling or removing More Slots restores Chrome's default New Tab page.
- Chrome does not allow extensions to override the New Tab page in Incognito windows.

## Browser-Drawn Bottom Footer

Some Chrome versions render a full-width footer bar at the bottom of overridden New Tab pages showing the extension name ("More Slots") and a **Customize Chrome** button. Chrome draws this bar outside the extension document, above or separate from More Slots's own **Customize More Slots** button.

- Extension CSS and scripts cannot hide or restyle Chrome's footer.
- If your Chrome version supports toggling it, click **Customize Chrome** on the footer bar and look for **Footer** -> **Show footer on New Tab page** in the Chrome side panel.
- Reference: [Chromium footer controller source](https://raw.githubusercontent.com/chromium/chromium/main/chrome/browser/ui/views/new_tab_footer/footer_controller.cc).

## Favicon Resolution

Since v1.2.0, More Slots no longer bundles hard-coded site icons. Every shortcut follows the same lookup order:

1. Check Chrome's favicon cache in the current profile for the shortcut's exact URL.
2. If not found, check Chrome's cache for the site's origin (root URL).
3. If no cached icon exists or Chrome returns its default globe placeholder, request `/favicon.ico` directly from the site's origin.
4. If all lookups fail, render the first character of the shortcut's name.

Implications of this approach:

- Bundled stale images never override icons Chrome has already cached, though icons can differ slightly across macOS, Windows, or separate browser profiles if a site updates its icon or Chrome caches different sizes.
- If a shortcut displays an initial-letter placeholder, visit the site once and open a new tab again so Chrome can populate its favicon cache.
- More Slots never proxies icon requests through Google's favicon service or any third-party server, never attaches full page paths or search terms when requesting `/favicon.ico`, and does not sync favicon caches across devices.
- Reference: [Chrome Extension Favicon API](https://developer.chrome.com/docs/extensions/how-to/ui/favicons).

## Bookmarks Bar Internals

- **Permission model**: `bookmarks` is declared in `optional_permissions`. Chrome prompts only when you click **Enable bookmarks bar**. Once granted, no repeated prompt appears.
- **Read-only access**: The extension only calls Chrome's read methods and listens for bookmark change events so updates appear immediately. It never creates, edits, moves, deletes, or syncs native bookmarks, and never stores bookmarks in shortcut backups or extension sync.
- **Account vs. local folders**: Modern Chrome builds expose metadata distinguishing account and local bookmark folders; when folder names collide, More Slots labels their source. Older Chrome versions use a compatibility fallback.
- **Scope and safety**: Hiding the bookmarks bar in More Slots settings does not change Chrome's global bookmarks bar setting, and navigating to a regular web page hides it automatically. The bar does not support in-page bookmark editing or dragging, and ignores `javascript:` / `data:` bookmark URLs.
- **Overflow and folder menus**: Supports nested subfolders, hover/click opening, keyboard navigation, an overflow menu ("More bookmarks") when horizontal space runs out, and an **All Bookmarks** button for other root folders and Chrome's Bookmark Manager.

## Search & Live Suggestions

- **Search and direct URLs**: Submitting text runs a Google search (`https://www.google.com/search?q=...`) or navigates directly if the input parses as a URL.
- **Local suggestions**: Focusing the search box shows recent searches (submitted from this page only) and matching shortcuts by name or URL. Up to 50 recent searches are stored locally only; they do not read Chrome's browsing history, are excluded from backups and sync, and can be cleared from the dropdown.
- **Google live suggestions**: Enabled by default and toggleable under **Customize More Slots -> Google live suggestions**. Requests go to `https://suggestqueries.google.com/*` with debouncing, request cancellation, and timeout handling. Requests do not send account cookies, and direct URLs or inputs longer than 200 characters are skipped.
- **Safe rendering & fallback**: Returned suggestions are rendered as plain text only (no HTML or script execution). If Google Suggest fails or times out, More Slots falls back to local suggestions and displays a status notice without blocking search. Supports mouse, arrow keys, Enter, Esc, and Chinese IME composition.
- **AI Mode**: Pressing normal Enter performs a standard search or opens a URL. Clicking **AI Mode** submits the query with `udm=50` when text is present, or opens `https://www.google.com/ai` when the box is empty while updating the button label to show it is opening. See [Google AI Mode documentation](https://support.google.com/websearch/answer/16011537).

## Shortcuts, Layout & Reordering

- **Counts and grid**: Displays 24 shortcuts by default (configurable from `1` to `1000`, or `0` to show all), saving up to 1,000 sites. Excess shortcuts collapse behind **Show more**, and empty placeholder tiles are never drawn.
- **Row layout**: Configurable from `3` to `12` columns, automatically narrowing on smaller windows. Every row—including an incomplete final row and the Add Shortcut button—centers independently relative to the search box.
- **Editing and undo**: Supports adding, editing, and removing shortcuts, with a 10-second Undo toast after removal. Hover or right-click opens the item menu (supports Tab, arrow keys, and Esc).
- **Drag-and-drop sorting**: On mouse or desktop trackpad, press and drag an icon or label to reorder with live DOM swapping, cross-row movement, and automatic scrolling near window edges. Releasing saves the order; pressing Esc, releasing outside the grid, or blurring the window cancels the drag. Touch screens keep native scrolling and use the item menu (`Move forward` / `Move backward`).
- **Backups and tab sync**: Exports and imports validated JSON backups (checking file size, structure, settings bounds, and `http`/`https` URLs, with a confirmation dialog before replacing current data). Multiple new tabs in the same browser profile stay in sync automatically.

## Permissions, Privacy & Security

| Item | Purpose |
| --- | --- |
| `storage` | Saves shortcuts, grid settings, local recent searches, and optional sync state. |
| `favicon` | Reads Chrome's local favicon cache for shortcut icons. |
| `alarms` | Schedules Service Worker wakeups to retry failed or pending Chrome Sync writes. |
| `https://suggestqueries.google.com/*` | Fetches optional Google live search suggestions. |
| `bookmarks` *(optional)* | Reads Chrome bookmarks only after you explicitly grant access for the in-page bar. |

- **Background execution**: `sync-worker.js` runs as an event-driven Manifest V3 Service Worker for serialized writes and optional sync; it does not stay resident persistently.
- **Content Security Policy**: `script-src 'self'; object-src 'none'; base-uri 'none'; connect-src 'self' https://suggestqueries.google.com`.
- **Zero telemetry**: No analytics, no ads, no remote scripts, no browsing history permission, and no custom backend server. The Google logo and extension icons are bundled locally.

## Fixed Extension ID & Chrome Sync

`extension/manifest.json` includes an embedded public `key` so loading the unpacked `extension` directory directly assigns the fixed ID `fhohijfjoehgofnnnghbgiglmaagemni` across machines and folders. Private keys are not stored in the repository or extension package.

- For ID migration and `npm run id:status`, see [Fixed Extension ID (中文)](fixed-id.md).
- For Chrome Sync setup, conflict resolution, quota limits (~100 KB total / ~8 KB per item / 512 keys), and real-device verification, see [Chrome Sync Guide (中文)](chrome-sync.md).

## Visual Reference & Intentional Differences

The UI layout matches the Chrome New Tab reference: centered Google logo, `746x56` rounded search box with shadow, `48px` circular shortcut icons on `112px` grid spacing, and the bottom-right customize button.

Intentional differences from the native Chrome New Tab page:

- Top-right `Gmail` / `Images` links and the two AI cards below the search box were removed in v1.0.1, shifting the shortcut grid upward.
- UI supports English and Simplified Chinese: `manifest.json` uses Chrome `_locales` (`en` default, `zh_CN`), and `extension/i18n.js` automatically matches Chrome's UI language while letting you override it via the `language` setting (`auto`, `en`, or `zh-CN`).
- Uses a search magnifier icon, an explicit Add Shortcut tile, a generic account link icon, and live site favicons.

---

Google and site logos belong to their respective owners. More Slots is an independent project and is not affiliated with Google.
