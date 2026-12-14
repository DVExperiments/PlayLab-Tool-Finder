# Install v1.5 (2026-12-15)

Adds 30 tools, bringing the directory to 101. Each new tool has costs, limits, account and age details, checked on 2026-12-15.

## New tools

- **AI and machine learning:** Gemini Notebook (NotebookLM), Microsoft Copilot, Claude, Gemini
- **Research and referencing:** Zotero, ResearchRabbit, Elicit
- **Make games and interactive stories (new category):** Twine, Scratch, GDevelop, Godot
- **Animate in 2D and 3D (renamed from "Animate and create in 3D"):** Pencil2D, Rive, LottieFiles
- **Find assets for your projects:** Freesound, Uppbeat (music), Coolors, Adobe Color, The Noun Project
- **Quick fixes and accessibility (new category):** Squoosh, remove.bg, WebAIM Contrast Checker
- **Plan and organise (new category):** Milanote, Trello
- **Present your work (new category):** Microsoft PowerPoint, Gamma, Genially. Google Slides has moved here from "Explore ideas together".
- **Record screens and work with sound:** Loom
- **Make and edit video:** Shotcut, iMovie

Where the request offered a choice (Gamma or Genially, Shotcut or iMovie, ResearchRabbit or Elicit, GDevelop or Godot, Coolors or Adobe Color), both are included. To hide one, set its `published` cell to `no`.

## Workbook changes (`data/tools.xlsx`)

- 30 new rows, highlighted green. New tools sit next to their category peers in curator order.
- The category was renamed for 7 existing 3D tools, and Google Slides was moved.
- The `similar` column is filled in for 6 tools, as examples of pinning Similar tools.
- The Read me sheet records the changes.

## Upload

1. Upload the four files in `data` (`tools.xlsx`, `tools.csv`, `tools.json`, `tools.js`) into the repository's `data` folder, replacing the existing files.
2. Upload `README.md` and `covers/README.md`, replacing the existing files.
3. If you haven't installed v1.4 yet, also upload `index.html`, `app.js` and `style.css`. They are unchanged from v1.4 and needed for the new filters.
4. Commit to main, wait for the workflow to go green, then hard-refresh (Ctrl+F5).

## Worth knowing

- **Covers:** the 30 new tools don't have cover images yet, so they show the plain card. Upload `covers/<id>.png` to add one; `covers/README.md` lists every filename.
- **Not for under-16s:** Claude, Elicit, Freesound, The Noun Project, Trello, Gamma and Loom.
- **No stated minimum age:** ResearchRabbit, Uppbeat and Milanote.
- **NotebookLM** is now called Gemini Notebook and lives at notebook.google.com. Its id stays `notebooklm`.
- **Microsoft Copilot and PowerPoint:** both say to use the institution's Microsoft 365 account if students have one. Confirm whether academyEX provides this and edit the text if needed.
- **Prices** are US$ standard individual prices before tax, except Genially, which only publishes euro prices.

## Checks performed

The build script validates 101 tools, and CSV, JSON and JS match the workbook. Similar tools were reviewed for every new entry. Tested in a headless browser: the new categories, a link to a new tool, the account and under-16s filters, and searches such as "palette", "game" and "moodboard", with no console errors.
