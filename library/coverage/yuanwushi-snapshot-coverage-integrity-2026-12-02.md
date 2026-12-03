# Yuanwushi Source Snapshot Coverage and Integrity — 2026-12-02

**Snapshot branch:** `automation/yuanwushi-crawl`  
**Snapshot commit:** `7d60c6163adac7b9f9444bfc2b424f69926f3bf9`  
**Snapshot path:** `materials/yuanwushi/snapshots/2026-12-02/`  
**Coverage report date:** 2026-12-03  
**Purpose:** source-preservation, coverage and integrity metadata only.

## 1. Snapshot inventory

| Source group | Captured |
|---|---:|
| Article HTML pages | 111 |
| CX Club lesson HTML pages | 22 |
| Wiki pagination HTML pages | 133 |
| PDF attachments | 2 |
| Other attachments stored | 754 total attachment files, including PDFs / images / media |

The 111 article pages cover all **106** unique article links in the 2026-11-24 homepage category index, plus five additional pages discovered through the RSS / latest-article capture. The 22 CX Club lesson pages cover all **21** lessons in the 2026-11-24 lesson index, plus a captured Lesson 22 page.

The 133 Wiki pagination pages represent **2,659 Q&A records**. Spot checks of the first and last pagination pages confirm that the page HTML contains the Q&A text, not only titles or record links. The crawl did not separately store the individual `/wiki-{id}.html` detail endpoints; whether those endpoints contain additional material beyond the pagination-page content has not been tested.

The two captured PDF attachments are the compiled course PDF and the Yuanwushi collection PDF. Their original bytes remain in the archival branch.

## 2. Capture manifest reconciliation

The snapshot's `capture-manifest.jsonl` contains **1,043 records**:
- **1,026 stored source files**;
- one robots-policy record, not stored as a source page;
- seven HTTP 404 responses;
- nine attachment records not stored because the cumulative attachment-storage cap was reached.

The 770 attachment records break down as:
- **754 stored**;
- **16 not stored**: seven 404s and nine storage-cap omissions.

The crawler report's `failed_or_skipped: 7` count reflects the HTTP failures; it does not include the nine cap-limited attachments. The manifest is the more complete record of capture outcomes.

The 754 stored attachments are grouped in the crawler report as:
- CX Club: 498;
- media: 175;
- static assets: 81.

The 16 omissions are not treated as missing article or lesson HTML pages. They are attachment-level gaps. The exact URLs, response statuses, intended paths and storage flags remain recorded in the original capture manifest.

## 3. Independent snapshot checksum audit

The updated `yuanwushi-checksum-audit.yml` workflow now selects the newest dated snapshot on the archival branch rather than remaining pinned to 2026-11-25.

The 2026-12-02 run independently verified:
- Manifest records: **1,043**
- Stored records: **1,026**
- Unique stored paths: **1,026**
- Files independently hashed: **1,026**
- Bytes independently hashed: **329,091,245**
- Missing files: **0**
- Duplicate path groups: **0**
- Invalid paths: **0**
- Size mismatches: **0**
- SHA-256 mismatches: **0**

<badge>Audit passed</badge> The workflow log reports: “every stored source file matches its manifest size and SHA-256.”

Workflow run: `47122237085`  
Audited snapshot commit: `7d60c6163adac7b9f9444bfc2b424f69926f3bf9`

## 4. Repository-wide Git integrity audit

A separate audit independently checked the Git objects on `main` and `automation/yuanwushi-crawl`:
- Main: 1,064 tracked blobs, 158,668,631 bytes.
- Archival branch: 1,995 tracked blobs, 447,304,803 bytes.
- Unique Git blobs hashed across both refs: 1,729.
- Unique blob bytes read: 468,635,573.
- Git blob SHA-1 mismatches: 0.
- LFS pointer blobs: 0.

The path-by-path SHA-256 manifest and integrity report are preserved as separate repository files. The report's scope is the selected tracked branch tips; it does not cover unreachable Git history or external LFS payloads.

## 5. Capture method and source-use notice

The crawler records public same-origin responses, checks the site's robots policy, uses a request delay, and preserves downloaded response bytes unchanged. It does not log in, bypass access controls or modify the source site.

The snapshot's `SOURCE-NOTICE.txt` records that the source site's notice displayed **CC BY-NC-ND 4.0** on 2026-11-24 and asks that reprinted source material remain unchanged. Re-check current terms before any redistribution. Until broader rights-holder permission is confirmed, public Science of Origin repository updates should be limited to source provenance, capture status, integrity metadata and other non-derivative inventory information. Do not publish paraphrased or transformed page content from this collection in the public repository on the basis of this snapshot alone.

## 6. Status and remaining gaps

- The earlier 2026-11-24 article index status of “link/title indexed only” is superseded for the 2026-12-02 snapshot: all 106 indexed article pages are now captured.
- The earlier 21-lesson inventory is superseded by the captured 22-page lesson set; Lesson 22 is an additional capture.
- The Wiki Q&A text is present in the 133 pagination HTML pages; individual detail endpoints were not separately captured.
- Six image resources and one audio resource returned HTTP 404 in the crawl.
- Nine attachment records were not stored due to the configured storage cap.
- The captured PDFs and image-only content have not yet received visual page-by-page review.
- No claim is made that every historical page, deleted page, private resource or media file from the live site has been captured.
- This is a coverage / integrity record, not a semantic review of the licensed source content.

The full original snapshot remains on the archival branch. No source file was modified, and no public website page was changed.
