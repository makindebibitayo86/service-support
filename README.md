# Service Support

A browser-based desk tool for the **Oyo State 2026 Compulsory Examination**. Staff sign in, load the candidate register from an Excel file, look up a candidate, check payment status, and print the Registration, Exam or Result Slip. They can also report on payments and revenue, prepare exam-centre lists, score sheets and return sheets, and collect examiners' scores.

No build step or install is needed. Everything runs in the browser, either from the files or from a static host (`vercel.json` is set up for Vercel).

## Features

- **Account menu and Profile page**: the sign-in pill in the navbar opens a menu (Profile / Sign out). On the Profile page each officer can edit their own name, job title, phone, email and photo with a live preview, change their password, and export or import their profile for another computer. Profile details and passwords are kept in that browser only
- **Staff sign-in** with per-user accounts, a prompt to replace a temporary password (it can be skipped, and returns at the next sign-in), a 30-second pause after 5 wrong attempts that grows to as much as 1 hour, auto-lock after 5 minutes idle (with a 1-minute warning), and **Ctrl+Shift+L** to lock at once
- **Load register** from an Excel file (browse or drag and drop, with progress and replace confirmation)
- **Documents menu** in the navbar: Registration Slip, Exam Slip and Results
- **Candidate search** by name, payment reference, exam number, or phone number (with or without the leading 0). **Ctrl+K**, **Ctrl+Space** or **/** jumps to the search box
- **Registration Slip**, **Exam Slip** and **Result Slip** (there is no Exam Slip until payment is confirmed; a confirmed candidate searched under Registration is taken to the Exam Slip; the Result Slip can be printed once there are scores). One click on **Print Slip (PDF)** saves the slip as an A4 PDF named like `Exam Slip - Candidate Name.pdf` (Ctrl+P still opens the browser print window)
- **Analytics menu** with four pages: **Report** (confirmed and unconfirmed by zone or centre), **Analysis** (payment status, duplicates and records), **Revenue** (expected, collected and owed), **Records** (candidate records and attendance lists by zone and exam centre) (an **Others** page is in the code but turned off)
- **All Zones Summary** page (opened from the All Zones card on Records): confirmed candidates counted by category, type and paper, with a Records table that stays empty until you click a number. Its buttons are **Scoresheet**, **Legal** (opens the Letter of Undertaking), **Summary** (the overall return sheet) and **Print**
- **Exam-centre pages** (on Records): attendance list / candidate records for one centre, by staff category and cadre, as PDF or Excel
- **Score sheets**: marksheets of confirmed candidates by zone and paper, as PDF or Excel, one at a time or all together
- **Examiner file**: a self-contained `.html` score-entry page (or zip) to send to an examiner. It saves as they type, downloads an Excel file to send back, can load an earlier Excel to carry scores on, and lets the person merging resolve clashing scores
- **Zonal return sheet**: scripts brought in by each school against what was expected, with typed figures and a Scripts collected summary (PDF)
- **Overall return sheet**: every zone added up, one row per subject (confirmed candidates and scripts collected), with a PDF and a Scripts collected summary
- **Letter of Undertaking**: for a collector taking script sacks without checking them; pick one subject, type the MDA (with suggestions) and download the PDF
- **Examiners’ scores on the Result Slip**: on the Results page, **Load examiners’ scores** reads the Excel files that the Examiner file gives out and keeps the scores in this browser, so each candidate’s Result Slip fills in by Exam Number and subject
- **Flag for review** on the Registration Slip, which marks a candidate as escalated in the Activity Log
- **Activity Log** that records actions under each officer's name, with filters (user, activity, dates, search), Excel download and clear
- **Idle "notch"**: the tab bar folds into a countdown / clock / weather pill
- **Legal pages**: Disclaimer, Privacy & data protection, Terms of use

## Quick start

1. Download or clone this repository (keep all folders together).
2. Open `slip-desk.html` in a browser (double-click is enough).
3. Sign in, then choose **Load register** in the account menu (the sign-in pill in the navbar). When hosted, a `trial.xlsx` placed beside `slip-desk.html` loads by itself.

## The register file

The first row holds the column headings, and **their order matters**: search and slips read columns by position, while some pages (such as All Zones) read them by heading. Use the registration export unchanged:

`Timestamp, Exam Number, Payment Ref, Payment Status, Payment Date, Amount Paid, Staff Category, Surname, First Name, Other Name, Gender, Date of Birth, Phone, Email, LGA, Date of First Appointment, Cadre, Grade Level, MDA, Others, No. of Subjects, Subject 1 to Subject 7, Exam Zone, Exam Centre, Total Fee, Photo URL, Declaration, Candidate Name, Slip Sent, Exam Cadre Type, Disability`

The sheet named `Applications` is used if there is one. Scores can also come from a `Results` sheet in the same workbook.

The loaded register is kept in the browser so that a page refresh within the idle limit keeps the session.

## What goes over the internet

| Service | Used for | What it can see |
| --- | --- | --- |
| cdnjs.cloudflare.com | Excel and PDF libraries. **Needed** to read a register and make files | The station's IP address |
| Google Fonts | Typefaces (a fallback font is used offline) | IP address |
| lh3.googleusercontent.com | State logo and candidate passport photos | IP address and the photo link being asked for |
| api.open-meteo.com | Weather | IP address |
| ipwho.is, then ipapi.co | Footer: internet provider and approximate location | IP address |
| Provider's website, icons.duckduckgo.com | Provider logo | IP address and the provider's domain |

The app has no database or server of its own. The register, activity log, scores and profiles stay in the browser.

## Project structure

```
slip-desk.html        Main page (tabs, loader, layout)
css/                  Stylesheets, numbered 01-base to 13-print-page (06 and 13 are used by the Analytics and Print pages)
js/
  app.js              Shell, page routing, log recording, Excel loader, footer
  gate.js             Accounts, sign-in, idle auto-lock, saved profiles, password change
  profile.js          Account menu (Profile / Sign out) and the Profile page
  upload-panel.js     "Load register" panel (browse, drag and drop, progress)
  nav-notch.js        Idle notch (tab bar -> countdown / clock / weather)
  score-store.js      Examiners' scores kept in this browser (read from their Excel files) for the Result Slip and the Score Sheet
  sync.js             Small helper (dims page when a navbar dropdown is open)
  mdas.js             The official list of 93 Oyo State MDAs (names in the spreadsheet's spelling), used by the MDA type-assist on the Letter of Undertaking
  slip-assets.js      Pictures the slip PDFs need (Oyo State logo) stored inside the code, so the PDF works when opened by double-click
  crest-data.js       Crest image stored as code
  print-skeletons.js  Loading skeletons for the Print page
  print/              Print page helpers: formatting, centre lists, score sheet, Examiner file, return sheets
pages/                One file per page: registration, exam, results, analysis, attendance, school, log, legal, print, undertaking (analysis holds Analysis and Revenue; print holds Report, Records and Others; attendance is the All Zones page; school is a single exam centre; undertaking is the Letter of Undertaking)
assets/               Crest, sign-in backgrounds, staff avatars
assets/icons/         Favicons and app icons
vercel.json           Hosting settings (opens slip-desk.html at the root, blocks search indexing)
AGENTS.md             Rules for anyone (or any AI tool) changing the code
```

The pages are `.js` files rather than `.html` on purpose. Browsers block separate HTML pages from talking to each other when opened by double-click (`file://`), and this layout avoids that.

## Recent changes

Newest first. Add one line here with every change (see `AGENTS.md`).

- **v19.4**: Navbar and footer now use the clearer Oyo State crest, without the white box and gold ring (`assets/crest.png`, `css/01-base.css`, `js/app.js`, `slip-desk.html`).
- **v19.3**: Score Sheet: the Examiner box now lists every marker whose loaded scores are on the sheet, and long lists shrink to fit (`pages/print.js`, `js/app.js`, `slip-desk.html`).
- **v19.2**: Score Sheet: loaded examiners' scores now fill the Score column (preview, PDF and Excel download), and the Examiner box is filled from the loaded files. The files sent to examiners stay blank. Names typed in the locked Excel are now read (`pages/print.js`, `js/score-store.js`, `js/app.js`, `slip-desk.html`).
- **v19.1**: Results: the Clear button beside Another and Scores now keeps the same icon-and-word spacing as the other buttons (`pages/results.js`, `slip-desk.html`).
- **v19.0**: Results: Preview and Load examiners’ scores are now two proper icon buttons side by side (Preview / Scores; while a sample is shown they read Another / Clear / Scores) (`pages/results.js`, `slip-desk.html`).
- **v18.9**: Results: pressing Load examiners’ scores swaps both buttons (it and Preview with sample data) for the upload area in the same fixed-size space, so nothing grows or shrinks; errors show inside the drop area (`pages/results.js`, `slip-desk.html`).
- **v18.8**: Results: Load examiners’ scores now opens a small upload area only when its button is pressed (drop the Excel files or click to choose). After loading, the area closes and a short note fades by itself; nothing stays on the page about what was done. The count and Remove loaded scores are inside the area (`pages/results.js`, `slip-desk.html`).
- **v18.7**: Results: new **Load examiners’ scores** button. Choose the Excel files the examiners sent back (any number at once); the scores are kept in this browser by Exam Number and subject, and fill in each candidate’s Result Slip wherever the register has no score of its own. Scores that differ from ones already loaded are asked about before anything is replaced (`js/score-store.js` new, `pages/results.js`, `slip-desk.html`).
- **v18.6**: Examiner file: scores marked by other examiners can now be merged in (same sheet only). Their names are added to the Examiner box, separated by “;”, and clashes are resolved by whoever is merging (`js/print/examiner-template.js`).
- **v18.5**: Examiner file: the Load candidates’ scores notice closes only by its own buttons (not by a click outside or Esc), and no button is pre-selected, so a stray Enter cannot dismiss it (`js/print/examiner-template.js`).
- **v18.4**: Examiner file: the Load candidates’ scores notice now really closes on OK, Cancel, Apply, Esc or a click outside; Cancel is usable even with no clashes (`js/print/examiner-template.js`).
- **v18.3**: Examiner file: **Load previous work** is now **Load candidates’ scores**. Every loaded file opens the same two-part notice (donut summary on the left, clash table on the right); with no clashes the fix box, table and Cancel are dimmed. Taller fixed height, ruled table, no × button (`js/print/examiner-template.js`, `pages/print.js`, `slip-desk.html`, `js/app.js`).
- **v18.2**: Examiner file: every centred message (the short toasts, the "no score" confirm box and the Load previous work notice) now freezes the page behind it: no scrolling by wheel, touch or keys, no typing, no clicks, Tab stays on the notice. Closing it (it fades, or Esc, or a click outside the short toasts) releases the page and puts the cursor back in the box it was in, so score entry carries on (`js/print/examiner-template.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v18.1**: Examiner file, Load previous work notice: while it is open the page behind is frozen (no scrolling by wheel, touch or keys, no focus, Tab stays on the notice buttons), and a long clash list scrolls inside the notice without carrying the page with it; everything is released when it closes (`js/print/examiner-template.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v18.0**: Examiner file, Load previous work: the result now stays in a centred notice until it is closed (x, OK, Esc or a click outside); it no longer fades away. When a score in the Excel differs from one already on the page, the notice lists each clashing candidate with both scores and a Mine / File button to pick which stays (plus Keep all mine / Use all from file and Apply choices); closing without applying keeps every score already on the page (`js/print/examiner-template.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v17.9**: Examiner file: new **Load previous work** button under Download Excel (same size as Download Excel on computers). It reads an Excel the same sheet downloaded earlier and fills only the empty scores, never overwriting a score already typed; it is accepted only for the same sheet and the same examiner name (capitals, spacing and word order ignored), so work can be merged across machines. Legal page: one sentence added to the Examiner file definition (`js/print/examiner-template.js`, `pages/print.js`, `pages/legal.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v17.8**: navbar dropdown preview: removed the caption bar under the preview, so the whole panel shows the page (`slip-desk.html`, `css/04-tab-drop.css`, `js/app.js`, `README.md`)
- **v17.7**: navbar dropdowns: the wider Documents and Analytics dropdown (menu plus preview) is centred under its button again, instead of the menu column being centred (`js/app.js`, `slip-desk.html`, `README.md`)
- **v17.6**: navbar dropdowns: removed the repeated "Documents" and "Analytics" headers; hovering (or arrowing to) a link now shows a live, non-clickable preview of that page to the right of the menu, which makes the dropdown wider; hidden under 861px wide (`slip-desk.html`, `css/04-tab-drop.css`, `js/app.js`, `README.md`)
- **v17.5**: All Zones summary, zone table: shows at most 11 exam centres (the most any zone has) instead of 15 per page, and its loading skeleton has 11 rows (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v17.4**: navbar notch: after the mouse leaves the bar it now waits 5 seconds (was 0.9) before folding (`js/nav-notch.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v17.3**: navbar notch: waits 5 seconds (was 3) of stillness before folding into the island (`js/nav-notch.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v17.2**: footer: the GitHub icon now points to the renamed repository, `service-support` (`js/app.js`, `slip-desk.html`, `README.md`)
- **v17.1**: sign-in: new photo for Makinde, and a photo added for Jegede (`assets/avatars/makinde.jpg`, `assets/avatars/jegede.jpg`, `js/gate.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v17.0**: sign-in: new photos for Ogunranti and Olawoore (`assets/avatars/ogunranti.jpg`, `assets/avatars/olawoore.jpg`, `js/gate.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v16.9**: footer: the "Service Support · IT support tool" line and the copyright line swap places in the bottom bar (`js/app.js`, `slip-desk.html`, `README.md`)
- **v16.8**: dropdowns: no divider line against the highlighted row (`css/04-tab-drop.css`, `css/11-profile.css`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v16.7**: account menu: the same thin line between rows, clear of the icons (`css/11-profile.css`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v16.6**: Documents and Analytics dropdowns: a thin line between links, clear of the icons (`css/04-tab-drop.css`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v16.5**: footer: the large title beside the crest is now in capitals on every page (`js/app.js`, `slip-desk.html`, `README.md`)
- **v16.4**: footer: the app name in the bottom line is now in capitals (`js/app.js`, `slip-desk.html`, `README.md`)
- **v16.3**: the app name shows in capitals in the navbar and on the sign-in screen (`css/01-base.css`, `slip-desk.html`, `js/app.js`, `README.md`)
- **v16.2**: the app is renamed from Operations Support to **Service Support**, including download file names; saved logins and saved data are unchanged (`slip-desk.html`, `js/app.js`, `js/profile.js`, `js/print/examiner-template.js`, `js/print/format.js`, `pages/print.js`, `pages/analysis.js`, `pages/legal.js`, `AGENTS.md`, `README.md`)
- **v16.1**: Analytics dropdown: a unique icon on each link (`slip-desk.html`, `css/04-tab-drop.css`, `js/app.js`, `README.md`)
- **v16.0**: Documents dropdown: an icon on each link; dropdown menus no longer show a gold side bar on the open page (`slip-desk.html`, `css/04-tab-drop.css`, `js/app.js`, `README.md`)
- **v15.9**: navbar: Registration Slip, Exam Slip and Results are now one **Documents** dropdown (`slip-desk.html`, `js/app.js`, `js/nav-notch.js`, `js/sync.js`, `js/profile.js`, `README.md`)
- **v15.8**: loading skeletons everywhere: one clearer shimmer (darker base, bright sweep) that keeps moving even when the computer's "reduce motion" setting is on; the Registration, Exam and Results slips now show shimmer bars in their empty fields (names, numbers, scores, payment details) instead of plain dashes; table-row skeleton bars on the preview, score sheet and zonal return skeletons now shimmer too (`css/13-print-page.css`, `js/print/screen-overall-return.js`, `pages/registration.js`, `pages/exam.js`, `pages/results.js`, `pages/analysis.js`, `pages/attendance.js`, `pages/school.js`, `pages/undertaking.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v15.7**: Records tab loading skeleton: removed the extra Records table that the loaded page never shows (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v15.6**: All Zones Summary Records table, before anything is picked: 10 blank rows instead of 25, no Rows/Prev/Next bar, "No." column heading, like the Report table (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v15.5**: All Zones Summary: top buttons reordered to Summary, Scoresheet, Legal, Print, on the page and its skeleton (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v15.4**: page title is now "All Zones Summary" (`pages/attendance.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v15.3**: All Zones summary loading skeleton: titles, descriptions, buttons, labels and table headings now show as real text; only register figures shimmer (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v15.2**: All Zones summary, Records toolbar: "Download Excel" is now "Excel", "Preview lists" is now "Preview", and the buttons are the same size (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v15.1**: All Zones summary: the four top buttons (Scoresheet, Legal, Summary, Print) are now the same size, and so is their loading skeleton (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v15.0**: Examiner file: one continuous carousel roll with no skipped middle; it starts fast and brakes hard into the target row (strong ease-out, 0.24 s up to 1.1 s by distance, no bounce). Candidate search, Back to top and the up/down keys between score boxes all use it; arrow keys only glide when the next row leaves the middle of the screen; touching the wheel, screen or scrollbar stops a glide (`js/print/examiner-template.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.9**: All Zones summary: "Score sheet" button renamed "Scoresheet"; the four top buttons (Scoresheet, Legal, Summary, Print) each get their own colour: green, gold, purple, blue (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.8**: All Zones summary: Score sheet button moved from the Records toolbar to the top row, left of Legal, and can be used without clicking a number first; "Return sheet summary" is now "Summary" and "Print figures" is now "Print" (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.7**: Examiner file: picking a candidate and Back to top now use one quick carousel scroll (under 0.5 s, skips the middle of long trips, small bounce on landing); the header row trim pauses while gliding; layout unchanged (`js/print/examiner-template.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.6**: Examiner file: the Back to top glide now moves like a car (quick pull-away, then smooth braking over the last two screens; up to 1.7 s for a long list) instead of an even ease; only the glide changed (`js/print/examiner-template.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.5**: Examiner file: new round Back to top button (bottom-right). It appears as soon as the info areas at the top (header, How to use, info boxes, Download Excel card) have scrolled out of view, on every screen size, and rises to stay just above the footer; no other change in the file (`js/print/examiner-template.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.4**: overall return sheet moved into its own file, `js/print/screen-overall-return.js`; no change in behaviour (`pages/print.js`, `js/print/screen-overall-return.js`, `js/print/return-sheets.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.3**: Print page shared helpers and the Examiner file template moved out of `pages/print.js` into `js/print/`; no change in behaviour (`pages/print.js`, `js/print/*.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.2**: Print page refresh skeletons moved out of `pages/print.js` into `js/print-skeletons.js`; no visual change (`pages/print.js`, `js/print-skeletons.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.1**: Print page styles moved out of `pages/print.js` into `css/13-print-page.css`; no visual change (`pages/print.js`, `css/13-print-page.css`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v14.0**: the app is renamed from Slip Desk to **Operations Support**; file names, saved logins and saved data are unchanged (`slip-desk.html`, `js/app.js`, `js/profile.js`, `pages/print.js`, `pages/analysis.js`, `pages/legal.js`, `AGENTS.md`, `README.md`)
- **v13.1**: Overall return sheet: removed the unused "Clear typed figures" button and hatched-cells switch (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v13.0**: refreshing no longer flashes another page first: the Report stays hidden under the overall return sheet, and Registration stays hidden until the right page is open (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.9**: Overall return sheet: loading skeleton after a refresh that matches the sidebar and sheet position for position; sidebar table now has fixed column widths (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.8**: Letter of Undertaking skeleton now matches the loaded page position for position: a bar for every line of text, nine subject buttons, table and signature boxes (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.7**: Letter of Undertaking: loading skeleton while no register is loaded (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.6**: All Zones return sheet sidebar: table headings shortened to OFF and SUB-OFF so the coloured header stays inside the table (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.5**: All Zones return sheet: sidebar now looks and works like the zonal return sheet sidebar (zone arrows, staff category and Open hatched cells shown but switched off; Scripts collected table with Officers and Sub-Officers added up over every zone). New Summary button swaps the preview to the zonal Scripts collected summary added up over all zones, with its own Download Scripts PDF (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.4**: Overall return sheet: new Confirmed candidates column beside Scripts collected for every subject (sidebar, on-screen sheet and PDF), counted the same way as the zonal sheets (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.3**: Overall return sheet has its own address (`#returnsheet`): refresh reopens it and the browser Back button works (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.2**: Overall return sheet: scripts collected table in the sidebar, footer below the page, unusable buttons dimmed (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.1**: Legal pages brought up to date: new pages and saved data, Examiner file and its sharing rule, Vercel hosting, review date (`pages/legal.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v12.0**: Letter of Undertaking: removed the blank strip between the page and the footer (`js/app.js`, `slip-desk.html`, `README.md`)
- **v11.9**: Letter of Undertaking: removed the day and date headings from the sidebar subject list (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v11.8**: Letter of Undertaking: removed the instruction text from the sidebar (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v11.7**: Letter of Undertaking signing boxes: Name, Designation and Signature & Date only, evenly spaced; Official Stamp removed (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`, `MDA-TYPEAHEAD-CONTEXT.md`)
- **v11.6**: Letter of Undertaking, step 6 of 6: Clear empties the subject and the MDA; the page redraws when the register changes while it is open; very long MDA entries stay on the page (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`, `MDA-TYPEAHEAD-CONTEXT.md`)
- **v11.5**: Letter of Undertaking: more space above the title, Script Details and Undertaking (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v11.4**: Letter of Undertaking, step 5 of 6: Download PDF now has the whole letter as on screen: MDA name, script table and signature boxes (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`, `MDA-TYPEAHEAD-CONTEXT.md`)
- **v11.3**: Letter of Undertaking: bigger title line above the opening paragraph, still on one row (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v11.2**: Letter of Undertaking: the MDA gap can be typed into, with suggestions from the MDA list; the PDF still has the heading only (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`, `MDA-TYPEAHEAD-CONTEXT.md`)
- **v11.1**: Letter of Undertaking: one subject per letter; picking another replaces the first (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`, `MDA-TYPEAHEAD-CONTEXT.md`)
- **v11.0**: Letter of Undertaking, step 2 of 6: the wording, the script table (one row per picked subject) and the two signature blocks are on the sheet; the PDF still has the heading only (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`, `MDA-TYPEAHEAD-CONTEXT.md`)
- **v10.9**: Letter of Undertaking, MDA type-assist step 1 of 6: the list of 93 MDAs is now loaded with the app (`js/mdas.js`, `window.MDA_LIST`); nothing changes on screen yet (`js/mdas.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v10.8**: Letter of Undertaking heading: equal spacing between the three lines (the sidebar's `.ut-sub` margin no longer leaks onto the sheet) (`pages/undertaking.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v10.7**: Letter of Undertaking sidebar lists the subjects (with declared totals) to pick from
- **v10.6**: Letter of Undertaking PDF heading now copies the on-screen A4 sheet exactly
- **v10.2**: All Zones summary page: new Legal button beside Return sheet summary (button only; the standalone Legal page and its click action come next) (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v10.1**: Overall return sheet (step 3 of 4): Download PDF button, one portrait A4 page in the same style as the zonal Scripts collected PDF, with an entry in the activity log (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v10.0**: Overall return sheet: removed the "Total scripts collected" footer row; the table is the nine subject rows only (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.9**: Overall return sheet (step 2 of 4): one table, one row per subject (9 subjects, Common Law and Local Legislation counted as one), Total only, added up over every zone from the figures typed on the zonal return sheets; a dash means no figure recorded yet, and the sheet notes how many zones have figures. PDF still to come (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.8**: All Zones summary: new Return sheet summary button next to Print figures opens an overall return sheet (all zones at once, no zone, category or cadre filters). Step 1 of 4: the button, the view and the sheet heading with the confirmed total; the tables and PDF follow (`pages/print.js`, `pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.7**: school page, Records tab: the sheet heading, PDF and Excel now say CANDIDATE RECORDS instead of ATTENDANCE LIST (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.6**: All Zones summary toolbar: Reset now clears the clicked number or card; all four buttons stay visible and fade when they cannot be used (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.5**: Records toolbar on All Zones summary: search box centred, each button its own colour (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.4**: All Zones summary cards no longer show an outline on hover, only the lift and shadow, matching Records (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.3**: All Zones summary cards and tables get the same hover and press behaviour as the other pages; clicking a card lists its candidates and greys the other two (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.2**: removed the registrations and papers sat line from the All Zones summary header (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.1**: All Zones page retitled "All Zones summary"; its three top cards are now the same size and layout (`pages/attendance.js`, `pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v9.0**: on Records, the All Zones card now behaves like a zone card when selected: it lights up and the others go grey, and it greys when a zone is selected (`pages/print.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v8.9**: the Others page is turned off: removed from the Analytics menu, tab headings and footer; the code is kept (`slip-desk.html`, `js/app.js`, `pages/analysis.js`, `pages/print.js`, `README.md`)
- **v8.8**: the Attendances section is now called Records (menu, tab heading, footer link, back button) (`slip-desk.html`, `js/app.js`, `pages/analysis.js`, `pages/print.js`, `pages/attendance.js`, `README.md`)
- **v8.7**: Score sheet button moved from the All Zones attendance header into the Records toolbar, and the search box made smaller to fit (`pages/attendance.js`, `js/app.js`, `slip-desk.html`, `README.md`)
- **v8.6**: All Zones attendance page gets a clearer title and subtitle (`pages/attendance.js`, `js/app.js`, `slip-desk.html`)
- **v8.5**: All Zones attendance shows a loading skeleton instead of the "Load the register" box while no register is loaded (`pages/attendance.js`)
- **v8.4**: All Zones attendance always shows an empty Records panel until a number is clicked (`pages/attendance.js`)
- **v8.3**: Overall attendance restyled to match Analysis

## Configuration

| What | Where |
| --- | --- |
| Staff accounts and password hashes | `js/gate.js` (`USERS`) |
| Weather place and coordinates | `js/gate.js` (`WX`) for the sign-in screen; `js/nav-notch.js` has its own coordinates |
| Help-desk contact (WhatsApp, email, social links) | `js/app.js` (contact block) |
| Excel score sheet unlock password (`SlipDesk2026`) | `js/print/score-sheet.js` (`MSXPW`); applies to the Excel from the Score Sheet page, not the Examiner file's Excel |

### Issuing a temporary password

Passwords are stored as SHA-256 hashes of `id:password` (lower-cased). To create one:

```bash
printf 'username:temporary-password' | sha256sum
```

Paste the result into that user's `hash:` field. Also set `temp: true` on that user. At sign-in they are asked to choose their own password, but can **Skip for now** (set `FORCE_PW_CHANGE = true` in `js/gate.js` to require it). A chosen password needs at least 8 characters and is stored only in that browser (`localStorage`, key `slipdesk.pw.v1`). Officers can change it later from **Profile > Password**.

Profile details an officer edits (name, title, phone, email, photo) are stored the same way, under `slipdesk.profile.v1`. **Reset to original** on the Profile page brings back the details set in `USERS`.

## Desktop shortcut icon (Windows)

1. Right-click `slip-desk.html` > **Send to** > **Desktop (create shortcut)**.
2. Right-click the new shortcut > **Properties** > **Shortcut** tab > **Change Icon** > **Browse**.
3. Choose `assets/icons/desktop-icon.ico` (keep the folder in place or the icon reverts).

## Security and privacy notes

- Sign-in runs entirely in the browser, so it is a **deterrent, not real access control**. Anyone with the files can read or edit the account list. Anyone who can edit the browser's storage can also set a password for an account. Do not rely on it to protect sensitive data.
- The repository holds staff login IDs, password hashes and photos. Keep it private.
- Candidate records are personal data. **Never commit register files (Excel/CSV) to this repository.**
- Report any lost device or misdirected printout to your supervising officer.

## License

Add a license here (for example MIT), or state that the project is proprietary to the issuing body.
