# Stage 1 — 2019 SoC AssessPoints Sample Workbooks: Structural and Bilingual Data Review

**Review date:** 2026-12-03  
**Stage:** 1 — Library-to-framework discovery  
**Chinese source record:** `materials/元吾氏集录20210203.txt`, Pages 400–401 (source lines 11156–11198)  
**Pinned Awakenology source revision:** `05523aec14c286bce397678b8a213cca1fc29563`

## 1. Purpose and evidence boundary

This review inspects the original English and Chinese Excel files linked from the archived 3rd Edition SoC AssessPoints sample-data page.

The workbooks were opened read-only using a reproducible Python inspection utility. The inspection reports workbook structure, formulas, point labels, per-experiment coverage counts and numeric differences between the language versions. It does not print individual subject-level measurement values.

The workbook's sample identifiers are not the same labels as RR, 88 and JJ in the later Entropy assessment RTF. The 2019 SoC sample workbook labels its nine columns as experiment IDs.

## 2. Source files and provenance

| File | Size | Git blob SHA | SHA-256 |
|---|---:|---|---|
| `gallery/SoC_Test_Sample_Data_English_20190317.xlsx` | 39,211 bytes | `cf2f5385181e365e20f1260f857d4b57af04ba54` | `2c82c2c6bad7b9d74c863d54b0545b9e3a9b8a2ec7f0b90ee1ff8ae1ce3be99f` |
| `gallery/SoC_Test_Sample_cn_20190317.xlsx` | 38,105 bytes | `06adf284066595c0fce618894f8fb6fbd205c19b` | `b4121837b1af167c8ee24b60203089f93e86c7b7f507ba773364a08bb643799b` |

Both files are in the pinned Awakenology source snapshot listed above. The hashes identify the exact inspected files.

## 3. Workbook architecture

Both workbooks contain 10 sheets:
- one Summary sheet;
- nine assessment-area sheets.

The English and Chinese workbooks have the same nine area sheets and matching area-sheet dimensions. The English Summary sheet has 29 rows; the Chinese Summary sheet has 28 rows.

The area sheets use the following point-count values:

| Area | English sheet | Cached K1 count | Chinese sheet | Cached K1 count |
|---:|---|---:|---|---:|
| 1 | Sheet1 | 13 | Sheet1 | 13 |
| 2 | Sheet2 | 18 | Sheet2 | 18 |
| 3 | Sheet3 | 28 | Sheet3 | 28 |
| 4 | Sheet4 | 20 | Sheet4 | 20 |
| 5 | Sheet5 | 65 | Sheet5 | 65 |
| 6 | Sheet6 | 43 | Sheet6 | 43 |
| 7 | Sheet7 | 27 | Sheet7 | 27 |
| 8 | Sheet8 | 13 | Sheet8 | 13 |
| 9 | Sheet9 | 38 | Sheet9 | 38 |
| **Total** |  | **265** |  | **265** |

The area counts sum to 265.

## 4. What the 265 counted entries actually include

The workbook's 265 entries are not simply 265 leaf-level point headings. Some parent / section-level values are also counted.

The row-level inspection identifies the following structure:

| Area | Counted entries | Scored-row structure |
|---:|---:|---|
| 1 | 13 | 13 paired dimensions |
| 2 | 18 | 18 capability points |
| 3 | 28 | 4 part-level aggregate rows + 24 point rows |
| 4 | 20 | 2 part-level aggregate rows + 18 point rows; Parts 3 and 4 have no aggregate value |
| 5 | 65 | 3 mental-inertia parent categories + 18 nested points + 6 subconscious-inertia domains + 38 nested points |
| 6 | 43 | 3 visual-section aggregate rows + 14 visual points + 16 auditory points + 10 autonomic points |
| 7 | 27 | 1 Energy Storage aggregate row + 18 chakra points + 3 particle-motion points + 3 Earth-backflow points + 2 grounding points |
| 8 | 13 | 4 parent structure rows + 3 topology structures + 2 looped-parallel structures + 4 pyramid parts |
| 9 | 38 | 13 module-construction points + 21 interaction structures + 4 foundation structures / modes |

This explains why simple counts of leaf headings in the source pages do not always match the workbook's area totals. The sample workbook counts certain aggregate rows as assessment entries.

**Important:** The counted 265 values are the workbook's non-empty assessment entries for a complete experiment column, not necessarily 265 independent leaf constructs.

## 5. Experiment identifiers and data coverage

The workbooks contain nine experiment columns:
`01`, `02`, `03`, `04`, `11`, `12`, `13`, `14`, `15`.

The raw workbook coverage is:

| Experiment ID | Areas 1–5 | Areas 6–9 | Total populated entries |
|---|---:|---:|---:|
| 01 | 144 | 121 | 265 |
| 02 | 144 | 121 | 265 |
| 03 | 144 | 121 | 265 |
| 04 | 144 | 121 | 265 |
| 11 | 144 | 121 | 265 |
| 12 | 144 | 0 | 144 |
| 13 | 144 | 0 | 144 |
| 14 | 144 | 0 | 144 |
| 15 | 144 | 0 | 144 |

Thus:
- five experiment IDs (01, 02, 03, 04 and 11) have all 265 entries across Areas 1–9;
- four experiment IDs (12, 13, 14 and 15) have only Areas 1–5, totalling 144 entries;
- the latter four have no experiment columns / data in Areas 6–9.

The Chinese compilation's sample page says nine subjects were included and that Areas 1–5 were assessed on 2019-03-17 while Areas 6–9 were assessed on 2019-03-16. The workbook does not explain why the four later experiment IDs have no Areas 6–9 data.

This is a material coverage qualification. The sample page's nine-subject listing should not be read as proof that all nine subjects have a complete 265-entry record.

## 6. Formula inspection

### 6.1 Area-sheet formula

Each of the nine area sheets in both workbooks contains a formula in cell K1:

`=COUNTA(B2:B100)`

This formula counts non-empty entries in column B, which is Experiment 01. Its cached values are:
`13 + 18 + 28 + 20 + 65 + 43 + 27 + 13 + 38 = 265`.

The same formula and cached counts occur in the English and Chinese area sheets.

Because the formula counts only column B, it does not itself calculate completeness for the other eight experiment columns. The per-experiment completeness table above was separately calculated from the populated cells.

### 6.2 Summary-sheet formula difference

- Chinese Summary sheet: cell D4 contains `=SUM(Sheet1:Sheet9!K1)`, with cached result 265.
- English Summary sheet: no formula is present in the inspected workbook; the summary total is stored as a value.

The two summary sheets therefore differ in calculation traceability even though the area-sheet formulas match.

### 6.3 Composite level and accuracy calculations

The Summary sheets contain nine monthly composite-level values and nine daily accuracy values, but the inspected workbooks do not contain formulas that calculate those values from the underlying point data.

The source page reports:
- monthly composite levels ranging from 5.0 to 11.5;
- daily AssessPoints accuracy ranging from 94% to 97%.

The workbook does not document:
- the formula for the monthly composite level;
- the aggregation or weighting of the 265 entries;
- how partial 144-entry records are handled;
- the calculation of daily accuracy;
- how accuracy is defined or validated.

These values therefore cannot yet be independently reproduced from the workbook's visible formulas.

## 7. English–Chinese workbook comparison

The read-only comparison found:
- 10 sheets in each workbook;
- matching dimensions for all nine area sheets;
- matching area-sheet formula addresses and expressions;
- matching cached point counts;
- **zero numeric value differences** across corresponding numeric cells in the nine area sheets;
- a Summary-sheet dimension difference (English 29 rows; Chinese 28 rows);
- a formula difference in the Summary sheet, as described above.

The English and Chinese versions therefore contain identical numeric assessment values in the corresponding area sheets. The main differences are labels / language, the Summary-sheet structure and the missing English Summary formula.

## 8. Relationship to the historical nine-area crosswalks

The workbook provides a concrete scoring-structure layer for the Chinese–English Area 1–9 crosswalks:
- it identifies which rows actually carry values in the sample;
- it distinguishes scored aggregate rows from unscored section headings;
- it confirms the sample's area-by-area count distribution;
- it clarifies that the 265 total is not simply the count of leaf point labels.

This should be used as a separate data layer alongside the source-page crosswalks. Do not rewrite the historical pages to fit the workbook; preserve the source page hierarchy and workbook scoring rows independently.

## 9. Findings and unresolved questions

### Findings
1. Both language versions contain the same nine-area numeric sample values.
2. Five experiment IDs have 265 entries; four have 144 entries and no Areas 6–9 data.
3. The 265 count includes aggregate rows in some areas as well as leaf-level points.
4. The Chinese Summary formula totals the Area 1–9 counts for Experiment 01 only.
5. The English Summary sheet does not retain the corresponding formula.
6. The workbook does not provide a formula for the monthly composite levels or daily accuracy values.
7. The workbook's 265-point count does not establish complete 265-entry coverage for all nine experiment IDs.

### Questions
1. Why do experiment IDs 12–15 have no data in Areas 6–9?
2. Were these four records intentionally partial, not measured, or excluded for another reason?
3. Are the monthly composite values for all nine experiment IDs calculated from the same set of points?
4. How are partial 144-entry records handled in the composite level?
5. What is the exact formula and weighting for the monthly composite Consciousness Strength level?
6. How is the 94–97% daily accuracy figure calculated?
7. What is the intended distinction between a point-level score and an aggregate row in each area?
8. Why does the English Summary workbook omit the formula present in the Chinese Summary workbook?

## 10. Reproducibility and limitations

- The two source workbooks were inspected read-only from the pinned Awakenology source revision.
- `library/tools/inspect_soc_sample_workbooks.py` provides a reproducible structural / formula / coverage comparison without printing individual subject-level measurement values.
- The script was run through a temporary GitHub Actions workflow on a research branch. The temporary workflow file has been removed from the branch and is not included in the permanent research change.
- No workbook cell was modified.
- No external web research was conducted.
- No independent validation of the assessment model or reported accuracy is asserted.
- No Oness.one content or public website changes are included.
