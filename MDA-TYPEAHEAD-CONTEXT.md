# Letter of Undertaking: MDA type-assist (handoff context)

Keep this file in the repo root next to `AGENTS.md`. Paste it, or upload it, at the start of any new chat. Tick the steps off as they ship. A change to this file alone needs no version bump.

Repo: https://github.com/makindebibitayo86/slipdesk (plain HTML, CSS and JS; must keep working by double-clicking `slip-desk.html`; no build step).

## 1. Goal

On the Letter of Undertaking page, the person types the name of the MDA that is collecting the scripts. As they type, the page suggests names from the official list of 93 Oyo State MDAs. The chosen name is placed in the letter, on screen and in the downloaded PDF.

## 2. Where things stand (checked in the repo)

- The page is `pages/undertaking.js`. It is one HTML string loaded into the iframe `f-undertaking` (same pattern as the other pages).
- It opens from the Legal button on the All Zones summary page (`pages/attendance.js`, button `#lgl`), through `window.openUndertaking()` in `js/app.js`.
- The sidebar has a subject picker. Picked subjects are saved in `sessionStorage` under `sd.utSel`.
- `window.sdUtSelected()` returns the picked subjects. Each has `name`, `day`, `dayLabel`, `date` and `total` (declared scripts). They come from `sdUndertakingSubjects()` on the Print page (`f-print`).
- The sheet heading (crest, organisation, exam title, LETTER OF UNDERTAKING, double rule) is finished. The spacing fix shipped as v10.8.
- The letter wording, script table and signature blocks are on the sheet (v11.0). The MDA blank is `<span id="utMda">` (class `utb-mda`). `drawBody(doc)` draws the PDF body from the positions on screen (v11.4).
- Decided: one subject per letter (v11.1), so the table has one row. This replaces the several-subjects wording further down.
- Decided: signing boxes have only Name, Designation and Signature & Date, with no stamp (v11.7). This replaces the boxes in the sample below.
- Decided: no "To:" line; the Date line is left blank to write on.
- The PDF is drawn by hand with jsPDF. `drawHeading()` reads positions off the on-screen sheet, so `drawBody()` must draw the wording itself, with line wrapping.
- The MDA list is `mdas.js` from another project. It sets `window.MDA_LIST` to an array of 93 names, in the spreadsheet's own spelling (including its quirks, for example "Bureau Of Physical Panning..."). Do not "correct" names in code. Correct them in the list file.
- The page runs inside an iframe, so it reads shared things from the parent, like `P.SD_CREST`. The list will be read as `P.MDA_LIST`, with `var P = window.parent` already in the file.
- Pattern to copy for the dropdown: the subject combobox on the Print page (`pages/print.js`: `#sjBox`, `#sjIn`, `#sjList`, `sjRender`, `sjPick`, and the `.sj` styles). It already has keyboard handling and the house look. Do not invent a new style.

## 3. The sample letter (wording to build, from the Word sample)

```
LETTER OF UNDERTAKING
COLLECTION OF EXAMINATION SCRIPTS WITHOUT PHYSICAL VERIFICATION

Date: __________________________
To:   ____________________________________________

It is the established procedure for the receiving Chief Examiner or authorised
representative to verify the contents of examination script sack(s) before
collection. This is to confirm the contents and reduce the risk of subsequent
disputes concerning missing scripts or results. The representative of the
{MDA NAME} (MDA) has elected to collect the sack(s) without carrying out this
verification.

SCRIPT DETAILS
| Examination Day | Date                       | Examination             | Declared Total |
| Day 2           | Saturday, 28 November 2026 | Common Law / Local Leg. | 15,127         |

UNDERTAKING
I, the undersigned collector, acknowledge that the above total is the quantity
declared by the releasing organisation and that I have chosen to receive the
scripts without physically verifying their actual contents. I hereby accept
responsibility for their custody, safekeeping and accounting from the point of
collection. Any shortage or discrepancy arising during my custody shall be the
responsibility of the receiving party. The releasing organisation shall not be
held responsible for any post-handover discrepancy solely by reference to the
declared total, where verification was declined.

By signing below, both parties confirm that this document records the
circumstances of the handover. This undertaking shall be signed before the
scripts are released.

| RECEIVING OFFICER / COLLECTOR | RELEASING OFFICER           |
| Name: ______________          | Name: ______________        |
| Designation: _______          | Designation: _______        |
| Signature: _________          | Signature: _________        |
| Date: ______________          | Date: ______________        |
| Official Stamp: ____          | Official Stamp: ____        |
```

In the sample, "Ministry of Justice" is the MDA name. It is the only place the MDA appears. The sample table has one row. The page lets several subjects be picked, so the table gets one row per picked subject.

### Decisions to confirm with the owner (my defaults in brackets)

1. Does the "To:" line also use the MDA name? [No. Leave it as a blank line to write on.]
2. Date line: typed, today's date, or left blank to write on? [Blank line to write on.]
3. A name that is not in the list: allowed? [Yes. The list only suggests, and free text is accepted.]
4. MDA left empty: what shows in the letter? [A blank line, `__________ (MDA)`, so it can be handwritten.]
5. The sample shows "Common Law / Local Leg." Check how the subject name reads from `sdUndertakingSubjects()`, and whether a shorter label is needed in the table.

## 4. Steps (one step = one version bump, one commit)

Status: [ ] not started, [x] shipped. Write the version next to each step when it ships.

- [x] **Step 1: bring the list in.** (shipped as v10.9)
  Add `js/mdas.js` (the uploaded file; only its header comment was updated to name this project). Add `<script src="js/mdas.js?v=1"></script>` in `slip-desk.html` before `js/app.js`. Add the file to the Project structure in `README.md`.
  Done when: typing `MDA_LIST.length` in the browser console on the main page gives 93.

- [x] **Step 2: the letter wording on the sheet** (shipped as v11.0).
  Build the sample wording inside `#utBody`. Use the picked subjects (`sdUtSelected()`) to fill the table, one row each, with the day, date, subject and declared total. Add the two signature blocks. For now the MDA shows as the blank line.
  Visual change: show a before/after preview and wait for approval before touching files.
  Done when: picking a subject changes the table, and the sheet still fits one A4 page.

- [x] **Step 3: the MDA box** (shipped as v11.2, typed straight into the gap on the letter, not in the sidebar).
  Add one text field in the sidebar, under the subjects, labelled "MDA collecting the scripts". Save what is typed in `sessionStorage` (`sd.utMda`). The name appears live in the letter's paragraph. Clear the field when the Clear button is pressed? Decide with the owner.
  Visual change: preview first.
  Done when: typing updates the paragraph, and a refresh keeps the name.

- [x] **Step 4: the type-assist.** (shipped as v11.2)
  Suggestions from `P.MDA_LIST`, built on the Print page's subject-combobox pattern. Behaviour:
  - Show up to about 8 matches, once at least 1 character is typed.
  - Match anywhere in the name, ignoring case. Treat "&" and "and" as the same, and ignore stray punctuation, so "ministry of lands" and "lands housing" both find the Lands ministry.
  - Names that start with the typed text come first, then names that contain it.
  - Bold the matched part. Arrow keys move, Enter picks, Esc closes, a click picks.
  - Picking inserts the name exactly as spelled in the list. Free text stays allowed.
  - Accessible roles (`combobox`, `listbox`, `option`) as on the subject combobox.
  Visual change: preview first.
  Done when: typing "justice" offers High Court of Justice and Ministry Of Justice, typing "judic" offers Oyo State Judiciary and Oyo State Judicial Service Commission, and typing "lands housing" offers Ministry Of Lands Housing & Urban Development.

- [x] **Step 5: the PDF.** (shipped as v11.4)
  Fill in `drawBody(doc, y)` so the downloaded PDF matches the sheet: wording, wrapped MDA name, the table, the signature blocks. Long names must wrap, not run off the page. No script or class-switching at print time.
  Done when: the PDF and the screen sheet look the same for a short name and for the longest name in the list.

- [x] **Step 6: edge cases.** (shipped as v11.6; Clear empties the subject and the MDA)
  Empty MDA, very long MDA, no subjects picked, register not loaded, changing the register while the page is open, Clear button behaviour, narrow window.

### Later (optional, not planned yet)

The register has an `MDA` column. Suggestions could also include MDAs that appear in the loaded register but are missing from the list.

## 5. Rules for every step (from `AGENTS.md` and the owner)

1. Bump the footer version in `js/app.js` (`version:` line; read the current value there, do not trust a number written in a note). Format `vMAJOR.MINOR`, minor is one digit 0 to 9, after `.9` comes the next whole number.
2. If a script in `slip-desk.html` has a `?v=` number and was edited, raise it by one. A new script tag starts at `?v=1`.
3. Add one line to Recent changes in `README.md`. Update the Features list and Project structure if a file or feature was added.
4. Visual changes (look, layout, styling): show a before/after preview first and wait for approval before changing the files.
5. A described fix can be applied directly, without asking first.
6. Say which files changed, and send only those files.
7. End every reply that changes the app with the git commands, ready to paste, with the version in the commit message (`git add .`, `git commit -m "vX.Y: ..."`, `git push`). Do not run them.
8. Keep explanations short and plain.
9. Print and PDF output use plain CSS only. Nothing switches classes at print time.

## 6. Starter message for a new chat

> Continue the SlipDesk work in the attached `MDA-TYPEAHEAD-CONTEXT.md`. Pull https://github.com/makindebibitayo86/slipdesk first and read `AGENTS.md`. Steps shipped so far: (list them). Do the next unticked step only. Attach `mdas.js` if it is not in the repo yet.
