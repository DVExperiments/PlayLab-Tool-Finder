# Install v1.3 (2026-12-15)

Housekeeping update. Your Excel master `data/tools.xlsx` is unchanged.

## What changed

- **Data files regenerated.** `data/tools.csv`, `tools.json` and `tools.js` now match `tools.xlsx` (the 2026-12-09 cost review), so a local preview shows current content.
- **Duplicate cover removed.** `covers/Adobe-stock-free-collection.png` (capital A) matched no tool. Delete it from the repository too.
- **Covers compressed.** 16 covers over 500 KB were resized to 1280 px wide and compressed. They're now 177–478 KB each, and the folder dropped from about 25 MB to 19 MB.
- **Review status shown.** Each tool panel's footer now shows the workbook's `tier_status`, e.g. "Plan information: Costs and limitations reviewed 2026-12-09."
- **Feedback link added.** The student resource request form is linked at the foot of every tool panel and in the sidebar.
- **Maintainer guide link removed** from the public sidebar, and the workflow no longer publishes `README.md` to the site. It stays in the repository.
- **Docs updated.** `README.md` and `covers/README.md` now describe the current 71 tools.

## Upload

1. Upload `index.html` and `app.js` to the repository root, replacing the existing files.
2. Upload the contents of `data` into the existing `data` folder (`tools.csv`, `tools.json`, `tools.js`). You don't need to re-upload `tools.xlsx` unless yours differs.
3. Upload the contents of `covers` into the existing `covers` folder, replacing files. Then open `covers/Adobe-stock-free-collection.png` on GitHub and delete it.
4. Replace `.github/workflows/pages.yml`. If you customised yours, just remove `README.md` from its `cp index.html style.css app.js ...` line.
5. Upload `README.md` and `covers/README.md`, replacing the existing files.
6. Commit to main, wait for the workflow to go green, then hard-refresh (Ctrl+F5).

## Checks performed

JavaScript syntax. The build script validates 71 tools, and CSV, JSON and JS output all match the workbook. All 71 tools have a cover. The page was loaded in a headless browser with no console errors, and a tool panel was opened to confirm the review status and form link.
