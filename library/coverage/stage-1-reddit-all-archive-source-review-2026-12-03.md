# Stage 1 — Reddit English All-Post Archive: Structural and Content-Discovery Review

**Review date:** 2026-12-03  
**Stage:** 1 — Library-to-framework discovery  
**Primary source:** `materials/reddit-english-all.txt`  
**Source Git blob SHA:** `0452d11a39654864572c0d563667765b5c96da3c`  
**Indexed parent posts:** 617  
**Indexed YWS author markers:** 1,096  
**Date headers:** 2023-10-29 to 2026-11-18  
**Review status:** Full structural review, candidate-term index review and selected marker-context inspection; full author-comment segmentation and semantic review remain open.

## 1. Purpose and source boundary

This review examines the separate Reddit all-post archive. It is not a replacement for the 651-record Q&A archive reviewed separately in `stage-1-reddit-english-qa-source-review-2026-12-03.md`.

The archive contains original post/thread blocks, comment sections, source permalinks, third-party comments and exact author markers for `Lower-Lingonberry-40:`. The project owner has instructed that answers in this identified collection are authored by YWS, even when aliases or nicknames appear. The displayed author marker and the project attribution rule must both be retained.

A crucial limitation: the current author-marker index locates each marker but explicitly labels the comment span as **not segmented**. A marker's following text can include nested replies or other thread context. Do not attribute an entire comment section or an unsegmented text span to YWS merely because it follows a marker. The marker index is structural evidence, not a complete author-body transcript.

No external web research was conducted. No public page was changed. No Oness.one content was inspected or used.

## 2. Structural inventory

The preserved TXT contains:
- 617 post/thread blocks, each delimited by a separator line;
- 617 date headers, ranging from 2023-10-29 through 2026-11-18;
- 772 `--- comments ---` section markers;
- 772 `Source:` permalink lines;
- 1,096 exact `Lower-Lingonberry-40:` author markers.

The project owner confirms this supplied TXT as complete for its defined archive scope. That scope confirmation does not establish that it includes every item ever displayed on Reddit or every account activity type.

The post index preserves each parent post's source line range, title excerpt, date, subreddit and comment-section / permalink counts. The author-marker index preserves the marker number, parent post record ID, source line and indentation depth. The comment-section index links source ranges and marker IDs, but does not assert which individual marker a permalink identifies when multiple markers occur in one section.

## 3. Candidate terminology and topic signals

The existing `reddit-all-yws-terminology-candidate-index.csv` is a lexical discovery aid. It records exact term matches and parent-post / author-marker counts. These are not manually adjudicated topic counts, evidence-strength measures or independent corroboration. Because the underlying marker spans are not fully segmented, candidate hits must be checked against original thread context before being used as author-specific findings.

Selected candidate-index counts:

| Term | Marker matches | Parent posts |
|---|---:|---:|
| reincarnation | 155 | 132 |
| hypnotic | 137 | 120 |
| hypnotic reincarnation | 98 | 87 |
| soul | 89 | 73 |
| escape | 80 | 67 |
| SoC | 75 | 55 |
| Hypnotic Reincarnation System | 55 | 51 |
| Consciousness | 56 | 46 |
| memory | 34 | 32 |
| spectrum | 28 | 27 |
| astral projection | 27 | 26 |
| Freewill | 16 | 13 |
| Ultimate Source | 13 | 12 |

The index suggests that the archive is strongly connected to the following Science of Origin topics:
- hypnotic reincarnation, de-hypnosis and escape;
- Science of Consciousness / historical SoC and Strength of Consciousness;
- soul, body-complex and astral experience;
- memory, amnesia and continuity;
- Freewill, choice and autonomy;
- Origin / Ultimate Source;
- energy, frequency and physical-interface claims;
- practical methods and long-term training.

These are candidate connections, not a final taxonomy. The full archive also contains short replies, clarifications, jokes, disagreement, third-party content and unrelated discussion.

## 4. Selected marker-context leads

The following are useful source locators for later review. The line cited identifies the YWS marker; the surrounding text must be read with its indentation and nested-thread context.

1. **SoC / Spectrum of Consciousness:** marker 0108 at source line 1859, in parent post `REC-REDDIT-POST-0091`. The following source text begins by identifying SoC as “Spectrum of Consciousness” or “Strength of Consciousness” and discusses historical level thresholds. This is historical source usage, not the current measurement specification.
2. **265 assessment / practice points:** marker 0128 at line 2206, in parent post `REC-REDDIT-POST-0097`. The following text links to SoC AssessPoints and describes 265 practice points as first-person experience sharing.
3. **Detailed practice guidance:** marker 0131 at line 2255, in the same parent post. The following text refers to Areas 1–9 and practice of the 265 points. The full comment and nested replies need segmentation before quoting or attributing longer passages.
4. **Memory / amnesia:** marker 0215 at line 5646, in parent post `REC-REDDIT-POST-0133`. The following text begins with a source claim about memory loss of soul history and a high-voltage shock. This is a source claim, not a demonstrated physical mechanism.
5. **SoC and lucidity:** marker 0229 at line 6431, in parent post `REC-REDDIT-POST-0136`. The following text begins by equating Level of Awareness with Lucidity of Consciousness and describes SoC as a quantifiable methodology. The full thread context is required for complete interpretation.
6. **Source and choice:** marker 0238 at line 6889, in parent post `REC-REDDIT-POST-0137`. The following text begins: “The Source isn’t trying to keep anyone trapped or set anyone free. It respects what you choose to experience...” This distinction should be compared with the source's separate descriptions of the Hypnotic Reincarnation System and its operators.
7. **Freedom / reincarnation:** marker 0300 at line 8154, in parent post `REC-REDDIT-POST-0177`. The following text begins “Freedom of soul from looping within the body.” Preserve the original thread context.
8. **Threat as a technique:** marker 1090 at line 29417, in parent post `REC-REDDIT-POST-0611`. The following text begins by describing threat as an old hypnotic reincarnation technique.
9. **Gravity claim:** marker 1096 at line 29547, in parent post `REC-REDDIT-POST-0617`. The following text describes gravity as an underground machine-operated field. This is a source claim and a candidate Nature of Things topic, not a verified physical mechanism.

## 5. Relationship to the separate Q&A archive

The existing exact-normalized-text comparison examined 651 Q&A answer bodies against the indexed `Lower-Lingonberry-40:` marker text:
- 473 Q&A records had one exact match;
- 14 had multiple exact matches;
- 487 had at least one exact match;
- 164 had no exact match located.

The Q&A archive and all-post archive must remain separate source objects. Exact text overlap creates a cross-reference, not proof that the records have identical context, chronology, nesting or source-event identity. No-match records are not automatically missing; possible causes include edits, truncation, formatting differences, reply segmentation and different extraction boundaries.

## 6. Framework relevance and evidence handling

| Science of Origin area | Candidate connection | Handling |
|---|---|---|
| Nature of Life | Soul, body-complex, memory, astral projection and reincarnation | Preserve as source reports / claims; review full context |
| Nature of Things | Gravity, energy, frequency, alleged system infrastructure | Candidate topics; do not treat source descriptions as physical measurements |
| Science of Consciousness | SoC, Spectrum / Strength of Consciousness, lucidity and conscious loops | Preserve historical terminology and version differences |
| Science of Freewill | Choice, consent, autonomy and hypnotized / non-hypnotized states | Compare with direct source definitions |
| Spectrum of Consciousness | Historical SoC / Strength terminology and level thresholds | Not a current Spectrum / Spectra measurement specification |
| Spectrum of Things | Frequency / energy / scanner claims | Candidate connection only |
| Freedomality of Consciousness | Freewill and resistance to alleged hypnosis | FI / Freedometry are not defined by this archive |
| Awakenology | De-hypnosis, awakening and practical methods | Direct application relevance; assess methods separately |
| Exincarnology | Escape from hypnotic reincarnation | Direct application relevance |
| Origin / Ultimate Source | Source, creation, choice and relation to the game/system | Preserve Source vs. system-operator distinctions |

## 7. Provenance gaps and next work

1. Segment the 1,096 author markers into exact comment bodies using the source's indentation / nesting structure; retain any ambiguous spans as unresolved.
2. Map every marker to its parent post and comment section, then link to native permalinks where the source provides them.
3. Identify which of the 617 parent threads contain substantive YWS contributions versus short replies, clarifications or social exchanges.
4. Reconcile the 164 Q&A no-exact-match records against original thread IDs, context, edits and text boundaries.
5. Compare recurring SoC / Spectrum / Strength of Consciousness terminology against the historical English and Chinese AssessPoints sources.
6. Preserve differences between the Source / Ultimate Source, the Hypnotic Reincarnation System, alleged operators and other entities.
7. Inspect date / version changes before treating repeated statements as a single stable position.
8. Locate the original extraction script and configuration. The existing source policy notes that no identifiable extraction script/configuration was found in the inspected repository snapshot.

## 8. Limitations

- The original TXT is preserved and owner-confirmed complete for its defined supplied scope.
- The post index, author-marker index and comment-section index are structural navigation aids.
- The 1,096 marker locations are not 1,096 fully segmented authored comment bodies.
- The terminology candidate index is a lexical screen and requires source-context review.
- No independent validation of the source's claims is asserted.
- No external web research was conducted.
- No Oness.one content was used.
- No public website content was changed.
