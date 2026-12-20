# Install v1.7 (2026-12-21)

## What changed

- **jamovi added** to *Data and systems thinking*, after Observable. Free, open-source statistics spreadsheet; desktop app needs no account, Cloud Guest plan runs in the browser. Similar tools pinned: Observable, RAWGraphs, Datawrapper.
- **darktable added** to *Design graphics and edit images*, after GIMP. Free, open-source RAW photo organiser and developer. Similar tools pinned: GIMP, Photopea, Adobe Photoshop.
- **Covers for both.** Your screenshots were sized to 1280 × 720. The jamovi shot was padded at the bottom with its page colour so no text was cropped; the darktable shot was cropped from the bottom. 308 KB and 306 KB.
- The directory now has **102 tools**. Costs, platforms and account details for both were checked on official pages on 2026-12-21.
- A stray blank row at the end of `tools.csv` was removed (the site already ignored it).

## Upload

1. Upload `covers/jamovi.png` and `covers/darktable.png` into the repository's `covers` folder.
2. Upload the four files in `data` (`tools.xlsx`, `tools.csv`, `tools.json`, `tools.js`) into the `data` folder, replacing the existing files.
3. Upload `README.md` and `covers/README.md`, replacing the existing files.
4. Commit to main, wait for the workflow to go green, then hard-refresh (Ctrl+F5).

`index.html`, `app.js`, `style.css` and the workflow are unchanged.

## Workbook changes (`data/tools.xlsx`)

- 2 new rows at the bottom of the Tools sheet, highlighted green. Ranks 64.1 (jamovi) and 11.1 (darktable) place them beside their category peers in curator order.
- The Read me sheet records the addition.

## Worth knowing

- **jamovi Cloud** needs a sign-in and jamovi doesn't state a minimum age, so the age note points under-16s to the desktop app. jamovi doesn't publish the Guest plan's session or dataset limits, or a fixed Priority price (it varies by region).
- **darktable on Mac** needs Apple silicon and macOS 13.5 or later; there is no official Intel Mac build. Worth knowing if any lab Macs are older.
