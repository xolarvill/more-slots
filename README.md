<div align="center">
  <img src="extension/assets/icon-128.png" width="76" alt="More Slots logo" />
  <h1>More Slots</h1>
  <p>The familiar Chrome New Tab page, without the 10-shortcut limit.</p>

  <p>
    <img src="https://img.shields.io/badge/version-1.4.0-0969da?style=flat" alt="Version 1.4.0" />
    <img src="https://img.shields.io/badge/Chrome-Manifest_V3-4285F4?style=flat&logo=googlechrome&logoColor=white" alt="Chrome Manifest V3" />
    <img src="https://img.shields.io/badge/dependencies-zero-2ea44f?style=flat" alt="Zero Dependencies" />
    <a href="https://github.com/xolarvill/more-slots/stargazers"><img src="https://img.shields.io/github/stars/xolarvill/more-slots?style=flat&logo=github" alt="GitHub Stars" /></a>
    <a href="https://github.com/xolarvill/more-slots/commits/main"><img src="https://img.shields.io/github/last-commit/xolarvill/more-slots?style=flat" alt="Last Commit" /></a>
  </p>

  <p>
    English · <a href="README.zh-CN.md">简体中文</a>
  </p>
</div>

More Slots is a lightweight Chrome Manifest V3 extension that keeps the clean white Google New Tab layout while letting you store up to 1,000 shortcuts, customize your grid columns, and optionally show your bookmarks bar only on the New Tab page. It ships as pure HTML, CSS, and JavaScript with no build step required.

## Features

- **Flexible shortcut grid**: Displays 24 shortcuts by default (configurable from 1 to 1,000, or set to `0` to show all) across 3 to 12 columns per row. Each row centers cleanly under the search bar and adapts to narrow windows.
- **Drag-and-drop & quick editing**: Add, edit, or remove shortcuts with a 10-second undo option. Drag any icon or label to reorder with live preview, or use the hover/right-click menu and keyboard controls.
- **Familiar search bar**: Supports Google Search, direct URL entry, toggleable Google live suggestions, local recent searches, Google Lens, and AI Mode.
- **New-Tab-only bookmarks bar**: Opt in to show your real Chrome bookmarks at the top of the New Tab page with nested folders and an overflow menu, without altering Chrome's global bookmarks bar.
- **Optional Chrome Sync & JSON backups**: Keep data local by default, enable opt-in Chrome Sync across signed-in devices, or export and import JSON backups anytime.
- **Bilingual UI, themes & tab preferences**: Supports English and Simplified Chinese (auto-detects your browser language, with a manual switcher under **Customize More Slots -> Language**), Light/Dark/System themes, and an option to open shortcuts in a new tab.
- **Private by design**: No analytics, no ads, no remote scripts, and no browsing history access.

## Installation

More Slots is a local unpacked extension and is not on the Chrome Web Store yet. You do not need Node.js or `npm install` to run it.

1. Download this repository (**Code -> Download ZIP** and unzip it, or clone it locally).
2. Open `chrome://extensions` in Chrome and turn on **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select the **`extension`** folder (the folder containing `manifest.json`).
4. Open a new tab. When Chrome asks if you want to keep the changes, choose **Keep it**.

> [!NOTE]
> - **Keep the folder**: Chrome loads the extension directly from disk, so keep the `extension` folder in place.
> - **Updating**: Pull or replace the files in `extension`, then click the reload icon on More Slots in `chrome://extensions`. Your local shortcuts and settings stay intact.
> - **Getting started**: Click **Customize More Slots** in the bottom-right corner to adjust grid size, theme, language, sync, and backups, or click **Enable bookmarks bar** at the top to allow read-only bookmark access.

## Good to Know

- **Chrome's bottom footer bar**: Some Chrome versions draw a browser-level footer showing the extension name and a **Customize Chrome** button. Extensions cannot remove it via code; if your browser allows hiding it, click **Customize Chrome** -> **Footer** -> toggle off **Show footer on New Tab page**.
- **Differences from Chrome's built-in New Tab**: Chrome does not expose existing native shortcuts, your Google account avatar, Doodles, or Chrome themes to extensions, and does not override New Tab in Incognito windows. More Slots starts with 6 editable public sites as examples.
- **Privacy at a glance**: Shortcuts and recent searches stay local unless you turn on Chrome Sync. Google live suggestions are optional and can be disabled in settings.

## Documentation

- [Technical Details & Privacy](docs/technical-details.md) — Browser boundaries, favicon resolution, permissions, CSP, and visual specifications.
- [Development, Changelog & Testing](docs/development.md) — Local test commands, packaging notes, release history, and verification coverage.
- [Chrome Sync Guide (Chinese)](docs/chrome-sync.md) — Setup, sync scope, conflict resolution, and quota limits.
- [Fixed Extension ID (Chinese)](docs/fixed-id.md) — How the embedded manifest key keeps the extension ID consistent across installs.

---

Google and site logos belong to their respective owners. This project is not an official Google product.
