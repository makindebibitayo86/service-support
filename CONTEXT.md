# Operations Support: handover context (at v14.2, 17 Dec 2026)

Paste or upload this with the latest project zip in a new chat, and say which step to do.

## Project
- Formerly "Slip Desk". Repo: github.com/makindebibitayo86/slipdesk. Hosted setup in `vercel.json`.
- Plain HTML/CSS/JS, no build step. Entry: `slip-desk.html`. Must work by double-click (`file://`).
- Each `pages/*.js` holds a page as one string (`window.SD_PAGES.name`), loaded into an iframe with `srcdoc`.
- Read `AGENTS.md` and `README.md` first.

## Working rules
- Every change: bump `version` in `js/app.js`, bump the `?v=` of each changed file, add a README line, give git commands.
- One step at a time; I test each before the next.
- Deliver a zip of the changed files to unzip over the project folder.
- Keep storage names (`slipdesk.*`), `slip-desk.html` and the repo name unchanged.
- Loading skeletons must match the loaded page position for position.

## Recent work
- v12.7–12.9: skeletons for Letter of Undertaking and overall return sheet.
- v13.0: no flash of another page on refresh. v13.1: removed two unused controls on the overall return sheet.
- v14.0: renamed to Operations Support. v14.1: Print page styles moved to `css/13-print-page.css`. v14.2: skeletons moved to `js/print-skeletons.js`.

## Lightening `pages/print.js` (current plan)
1. Rename app. DONE
2. Styles into CSS file. DONE
3. Refresh skeletons (the three small scripts at the top of the page body: score sheet, zonal sheet, Records preview) into `js/print-skeletons.js`. DONE
4. Shared helpers (formatting, page building, PDF/zip downloads) into shared files. NEXT
5. Split the rest by screen: Report, Records, score sheet, zonal return sheet, overall return sheet.

Notes: the main program is one closure with shared variables, so steps 4 and 5 are the risky ones.
Scripts loaded from the page use paths relative to `slip-desk.html`. Compare screens before and after each step.

## Audit items still open
1. Sign-in runs only in the browser; move to server sign-in (e.g. Supabase). Keep the repo private.
2. `FORCE_PW_CHANGE` is false in `js/gate.js`.
3. SheetJS 0.18.5 is outdated (CVE-2023-30533); use a current build from cdn.sheetjs.com.
4. Register is stored unencrypted in the browser; idle lock does not clear it.
5. No integrity checks or Content-Security-Policy for outside scripts.
6. No automated tests. Activity log can be edited by the user.

## Not yet confirmed with real data
- v13.0 refresh with a real register loaded; return sheet skeletons; opening Profile before a refresh may still flash.
