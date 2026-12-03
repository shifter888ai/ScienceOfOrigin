# Stage 1 — Recovery and Integrity Audit

**Review date:** 2026-12-04 (Japan Standard Time)  
**Repository:** `shifter888ai/ScienceOfOrigin`  
**Reviewed branch tip:** `main` at `c60f91171c6c0a6b5884195f33ff97bc4feac6a1`  
**Purpose:** Reconcile Stage 1 work after the reported ChatGPT crash, identify work present but not reflected in status records, and flag source-integrity or provenance anomalies. This is a recovery checkpoint, not a Stage 1 completion declaration.

## 1. Executive result

**Stage 1 remains in progress.** The repository contains substantial source reviews and framework comparisons, but the complete source-to-topic matrix and coverage/gap assessment are not present. Several specific source-inspection tasks remain unverified or incomplete.

The recovery check found:
- the Stage 1 inventory count is stale relative to current `main`;
- a 2019 workbook-inspection script exists, but its expected report and outputs are absent from the current branch;
- some page-level PDF visual checks remain optional follow-up work, not Stage 1 completion gates;
- multiple Science of Consciousness framework arrangements remain distinct and unresolved;
- December 3 anonymization commits modified files in two source TXT archives as well as derived indexes. Earlier versions remain accessible in public Git history.

No source archive was restored, rewritten, or deleted during this audit. No public website page was changed. No Stage 2 external research was started.

## 2. Current repository inventory reconciliation

The Stage 1 discovery inventory dated 2026-12-03 records its baseline at commit `7302eedfb7d10fa65009aa1656d9874ff97a3773`:
- 1,014 tracked blobs;
- 127 files under `library/`;
- 15 Oness.one registration/catalogue files excluded from Stage 1, leaving 112 in-scope Library files at that baseline.

The current `main` tree at `c60f91171c6c0a6b5884195f33ff97bc4feac6a1` contains:
- 1,070 tracked blobs (56 more than the inventory baseline);
- 182 files under `library/` (55 more than the inventory baseline);
- 15 files under `library/sources/` for Oness.one, still excluded;
- **167 current in-scope Library files**.

The 127-file count remains valid as a historical count at its stated baseline, but must not be presented as the current inventory. The current count should be added as a dated reconciliation rather than silently rewriting the historical baseline.

## 3. 2019 SoC sample workbooks — script present, execution not evidenced

Both original workbook files are present:
- `materials/awakenology/gallery/SoC_Test_Sample_Data_English_20190317.xlsx` — 39,211 bytes; Git blob `cf2f5385181e365e20f1260f857d4b57af04ba54`.
- `materials/awakenology/gallery/SoC_Test_Sample_cn_20190317.xlsx` — 38,105 bytes; Git blob `06adf284066595c0fce618894f8fb6fbd205c19b`.

A purpose-built script is present at `tools/inspect_soc_sample_workbooks.py`. It is designed to inspect sheet structure, cell counts, formulas, cached formula values, labels, row-level numeric summaries, images/charts and SHA-256 values, while masking compact header tokens that may identify test subjects.

However, the current repository tree contains none of the script's expected outputs:
- `library/coverage/soc-sample-workbook-structure-review-2026-12-03.md`;
- `library/coverage/soc-sample-workbook-point-labels-2026-12-03.csv`;
- `source-review-artifacts/soc-sample-workbook-row-stats-2026-12-03.csv` (the script's artifact output).

Therefore, the existence of the script is not evidence that it ran successfully. Workbook contents remain **uninspected / unverified** until the script is run against the exact preserved bytes and its output is reviewed. The script itself warns that openpyxl does not recalculate formulas and that row-level numeric summaries are not assumed to be official scoring formulas.

## 4. Optional supplemental visual-review tasks

**Scope correction:** the authoritative Library inventory states that the owner-confirmed Chinese TXT compilation alone is complete for the current research scope; the two PDFs are supplemental references. OCR and image-page comparison are optional derived aids, not Stage 1 completion gates. The 206 pages without extractable text were already visually triaged in 18 contact sheets, and OCR produced candidate text on 192 pages; those outputs remain uncorrected machine derivatives. The page-specific checks below are useful follow-up work, but must not be represented as blockers to Stage 1.

The current source-review records explicitly identify these optional image tasks:

| Source record | Pages | Current status |
|---|---:|---|
| Chinese compilation — Aura Method / Kirlian Photography | 446–450 | Image-only photographic examples; not visually inspected |
| Chinese compilation — Chakras / Energy Enhancement | 524–526 | Captions and legends reviewed; diagrams not visually inspected |
| Same chakra source | 527–528 | No extracted text; visual review pending |
| Chinese compilation — Yoga Sutra translation | 472 | No extracted text; visual review pending |

These page-level checks have not been completed in the individual source reviews. They are supplemental visual follow-ups only. The source inventory separately records that all 18 contact sheets covering the 206 image-only pages were visually triaged; the 206 pages must not be described as wholly unreviewed. The PDFs are not required to establish completeness of the owner-confirmed TXT research source scope.

## 5. Framework-source discrepancies that must remain visible

The current framework crosswalk is explicitly marked first-pass, provisional and incomplete. The additional December 3 comparison identifies at least four distinct arrangements:
1. the fuller uploaded `Science-of-Consciousness.txt`;
2. the shorter uploaded research-architecture outline;
3. the undated Awakenology archive `Science.md`;
4. the current public `science-of-consciousness.html` arrangement.

Differences include the classification of Science of Freewill, Frequency of Consciousness, Spectrum of Things, Freedom of Consciousness / Freedomality of Consciousness, and the hierarchy involving Awakenology, Exincarnology and Strength of Consciousness. The sources do not establish a single reconciled taxonomy. Preserve each source arrangement and its chronology uncertainty; do not silently merge or choose one as the definitive historical version.

The historical nine-area SoC crosswalk synthesis is a completed, useful sub-deliverable. It is not the complete Library-wide source-to-topic matrix.

## 6. Source-integrity and anonymization review

The current branch history contains a sequence of December 3 commits with the message **“Anonymize archived contributor identifiers”**:
- `57606ac1f0def06dec0a2b27d102e5d069ab0716` modifies `materials/元吾氏集录20210203.txt` and replaces an author marker in the source text with `YWS`.
- `311736bfa1af38dc15aada5ed79294a4a0d2989b` modifies `materials/reddit-english-all.txt`. The connector did not return its patch, so the exact changed lines have not yet been independently reviewed. The compare result reports 1,097 additions and 1,097 deletions in that file.
- `f9a8000246fa355cf6814f1280b78d6386c23225` changes the Chinese compilation page index attribution from `Publisher` to `YWS`.
- `f9f763880f2b2e5a3b9d65bd55f9905f7662b947` changes the Reddit post index attribution from `Publisher` to `YWS`.

These may reflect an intentional privacy/attribution decision; this audit does not reverse that decision. The integrity concern is that the two source TXT files were modified at the current branch tip, while earlier pre-change versions remain in public Git history. Thus the current-tip redactions do not remove the earlier identifiers from public history. The source register and preservation records should distinguish immutable original captures from redacted research copies. Any history rewrite or broader privacy remediation is a separate consequential decision and has not been performed.

## 7. Existing work confirmed present

The current tree includes the following substantive Stage 1 records:
- initial Library discovery inventory;
- first-pass current framework/source crosswalk;
- initial Science of Consciousness concept register and source comparison;
- additional comparison of the Awakenology archive `Science.md`;
- Entropy assessment source review and supporting point / qualification / measurement-gap registers;
- historical SoC AssessPoints source review and all nine area-level bilingual crosswalks, plus the December 4 synthesis;
- first-pass Chinese compilation reviews across multiple topic clusters;
- Reddit Q&A and all-archive source reviews;
- Weibo original-post source review and indexes;
- Yuanwushi snapshot coverage and checksum-integrity review;
- Awakenology space/time/energy/SoC source review;
- pre-incarnation / birth-memory source review.

These are genuine completed sub-deliverables within their stated scope. Their existence does not establish complete semantic review of every source passage or completion of the Library-wide mapping.

## 8. Remaining Stage 1 work

1. Run and review the 2019 English and Chinese workbook inspection against the exact preserved binaries; preserve source bytes and do not infer the scoring formula from generic row statistics.
2. Optionally inspect the identified supplemental PDF diagrams / image-only pages where they may add information beyond the owner-confirmed TXT source; this is not a Stage 1 completion gate.
3. Reconcile the current 182-file Library inventory against the dated 127-file baseline, retaining the 15 Oness.one exclusions.
4. Continue content-level review of remaining in-scope Library documents and source clusters; trace derivative records back to exact original source locators. A new source review now covers Chinese compilation pages 5–16, including editorial scope, Q&A rules, the source's contextual definition of Dao, and the realm-partitioned memory statement.
5. Review the anonymization changes against the source-preservation policy and record immutable-original versus redacted-copy provenance. Do not rewrite Git history without a separate explicit decision.
6. Build the Library-wide, passage-level source-to-topic matrix linking source IDs and exact locators to concepts, cases, claims, observations, measurements, interpretations, qualifications, counterpoints and unresolved questions.
7. Map every current Science of Origin framework element to direct supporting, qualifying, contrasting and unrelated source material; identify topics outside the current framework without forcing them into it.
8. Produce the Stage 1 coverage and gap assessment. Only then consider Stage 2.

## 9. Completion decision

**Stage 1 is not complete.** The present work establishes substantial source preservation, many topic-specific reviews and useful framework crosswalks. It does not yet establish a complete traceable source-to-framework coverage picture.

This audit is a recovery checkpoint. It records what is evidenced in the current repository and what remains missing or uncertain; it does not assume that work absent from the repository never occurred, but it does not count unrecorded work as verified.
