# Extraction report – heavy-truck licence question banks

All three PDFs were extracted in full. **2,144 questions**, every one matched to its answer key (2,144 / 2,144).

| PDF | Bank | Questions | Chapters | Answers matched | Method |
|---|---|---|---|---|---|
| `questions-and-answers-heavy-vehicles.pdf` (116 pp.) | הכרת הרכב הכבד (vehicle knowledge) | **700** | 11 | 700 / 700 | Scanned images → Hebrew OCR → full manual proofread against every page |
| `questions-correct-driving-heavy-duty-truck_drivers.pdf` (87 pp.) | נהיגה נכונה (correct driving) | **479** = 445 regular + 34 in 9 scenario "events" | 10 | 479 / 479 | Text layer (after repairing the font's Unicode map) |
| `questions-loading-heavy-vehicle-drivers.pdf` (144 pp.) | טעינה ופריקה (loading & unloading) | **965** | 10 | 965 / 965 | Text layer, position-based RTL extraction |

## Chapters

**הכרת הרכב הכבד (700):** 1 כלי רכב כבדים – סוגים ושימושים (10) · 2 מבנה הרכב הכבד (45) · 3 המנוע ומערכותיו (253) · 4 חשמל, אלקטרוניקה ומיזוג אוויר (20) · 5 מערכת העברת הכוח (92) · 6 מערכת ההסעה (73) · 7 מערכת ההיגוי (38) · 8 מערכת הבלמים (74) · 9 תא הנהג ובטיחות (23) · 10 תחזוקה (35) · 11 תקלות ברכב הכבד (37)

**נהיגה נכונה (479):** 1 כוחות והשפעות על הנהג והרכב (44 + 3 events/9 q) · 2 גורמי השליטה ברכב (90 + 2 events/10 q) · 3 רכב המשא לסוגיו (27 + 1 event/2 q) · 4 מערכת ההסעה (35) · 5 מערכת הבלימה (47) · 6 הכנה לנסיעה (61 + 1 event/5 q) · 7 נהיגה בעיר (27) · 8 נהיגה במרחב (51 + 2 events/8 q) · 9 נהיגה בדרך הררית (37) · 10 נהיגה בתנאים מכבידים (26)

**טעינה ופריקה (965):** 1 הכוחות הפועלים על הרכב והעקרונות של העמסה נכונה (106) · 2 כלי הרכב להרכביו השונים והתאמתו למטען (115) · 3 כלי עזר ואמצעי שינוע למטען (53) · 4 אמצעי אבטחת מטען (113) · 5 המטען ומאפייניו (28) · 6 הובלת מטען כללי (180) · 7 הובלת נוזלים ותפעול מיכליות (57) · 8 הובלה בצובר ותפעול רכינות (105) · 9 הובלת צמ"כ וצמ"ה (95) · 10 הובלת מטענים חריגים, השימוש בדולי ובמנוף הרכב (113)

## Errors, ambiguities and source discrepancies (flagged, nothing invented)

1. **Loading – count mismatch in the source:** the table of contents says chapter 7 has 58 questions and the intro says 966 in total. The book actually prints 57 questions in chapter 7, and its answer key also has exactly 57, so the real total is 965. No question is missing.
2. **Driving – count mismatch in the source:** the table of contents says chapter 7 has 28 questions and the intro says 446 regular questions. The book prints 27 (answer key: 27), so the real figure is 445 regular + 34 event questions.
3. **Vehicle knowledge 6.71 – duplicate options:** options א and ג are word-for-word identical in the print. The key says א; the app accepts either and shows a note.
4. **Vehicle knowledge 3.47 – partly illegible word:** the key term in the stem is printed as "קָ ב" (a glyph appears to be missing in the original). It is kept as printed and flagged.
5. **Loading 7.7:** option label א is printed without its period (cosmetic only).
6. **Driving PDF font defect:** the embedded fonts had no Unicode mapping for Hebrew final letters (ך ם ן ף ץ) or for the hyphen, so naive extraction drops them. The font maps were repaired before extraction and the result was cross-checked word by word against a second extractor: there were no differences apart from punctuation position, where the repaired output matches the page.
7. **Vowel marks (nikud):** 8 words in the driving PDF carry nikud with a stray typesetting space. They were fixed by hand against the page images (`corrections/driving_text_fixes.json`). In the scanned book, nikud is omitted in a few words where it couldn't be read reliably; the letters are unchanged.

## Verification performed

- Question numbering contiguous in every chapter; every chapter count equals its answer-key count.
- Answer keys of the two text PDFs were extracted twice (pdfplumber position data and pdftotext), and the two agree on all 1,272 entries that could be compared. pdftotext garbles three-digit numbers, so for those entries the key position was verified from layout instead.
- Scanned answer key: answer letters were read by clustering the 700 printed glyphs into 4 shape groups (all groups separated cleanly; verified visually), and cross-checked against the PDF's partial text layer (10/10 agree).
- Scanned questions: OCR (Tesseract `heb` best model) with layout analysis, then every one of the 107 question pages was proofread against the scan; 264 field-level corrections were recorded in `corrections/heavy_fixes.jsonl`.
- Random page spot checks of the text-based banks against the rendered PDF pages.
- No images or diagrams accompany any question in the three PDFs (only cover logos), so there were none to preserve.
