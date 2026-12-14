# Install v1.4 (2026-12-15)

## What's new

- **Links to individual tools.** Each tool panel has a **Copy a link to this tool** button. Links look like `.../playlab-tool-finder/#tool=canva` and open the finder with that tool's panel showing. If the browser blocks copying (for example inside an embedded Google Site), the link appears in a box ready to copy.
- **Wider search.** Search now also covers platform, cost, free and paid features, limitations, the "Is free enough?" verdict, the first project and the age note. Every word typed must match, so "4k watermark" narrows results. Results are ranked with name matches first.
- **Smarter Similar tools.** Picks by category, shared keywords, learning curve and cost, so Audacity now suggests OBS Studio, BandLab and Soundtrap. You can pin your own choices with the new `similar` column.
- **Account and age information.** Every tool panel has an **Account and age** section: whether an account is needed, the minimum age in the provider's terms, and whether under-16s can use it. Two new filters: **Account → No account needed** and **Under-16s → Suitable for under-16s** (or **no permission needed**). Cards show a "No account needed" badge, and an "18+ only" or "16+ only" badge where under-16s can't use a tool.

## Workbook changes (`data/tools.xlsx`)

- `account_required` now uses `No`, `Optional` or `Yes` for all 71 tools.
- New columns: `min_age`, `under_16`, `age_note` and `similar` (blank).
- Changed cells are highlighted green. The Read me sheet explains the new columns.

## Upload

1. Upload `index.html`, `app.js`, `style.css` and `README.md` to the repository root, replacing the existing files.
2. Upload `tools.xlsx`, `tools.csv`, `tools.json` and `tools.js` into the `data` folder, replacing the existing files.
3. Commit to main, wait for the workflow to go green, then hard-refresh (Ctrl+F5).

No changes to covers or the workflow.

## Worth knowing

- Age and account details come from each provider's terms as checked on 2026-12-15. They're not a content-safety rating, and terms change, so recheck before relying on them for a class of under-16s.
- Five tools are marked as not for under-16s: Miro (16+), Google AI Studio, Spline, Sketchfab and StackBlitz (all 18+).
- Framer and Datawrapper don't state a minimum age, so they're marked "Not stated" and excluded from the Under-16s filter.

## Checks performed

JavaScript syntax; workbook validated by the build script (71 tools) and opened in LibreOffice; CSV, JSON and JS match the workbook. Tested in a headless browser: opening a tool from a link, copying a link (and the fallback box), Similar tools, closing (link clears), back to a different tool by link, an unknown tool id, all filters, search and reset, at desktop and mobile widths, with no console errors.
