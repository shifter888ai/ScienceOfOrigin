# Repository Integrity Audit

**Generated (UTC):** 2026-12-03T14:03:11.878843+00:00

## Scope

Tracked tree entries at selected branch tips; generated integrity report/manifest paths are excluded to avoid self-reference; not unreachable Git history or external LFS payloads.

Git blob SHA-1 values were independently recomputed from exact blob bytes and compared with their tree object IDs. SHA-256 was also computed for every unique blob. The generated integrity manifest and report are excluded from the inventory to avoid self-reference. Git LFS pointer blobs are identified; their external payloads are not included.

## Branch snapshots

| Ref | Commit | Tracked blobs | Bytes | Non-blob entries | LFS pointers |
|---|---|---:|---:|---:|---:|
| main | ea8bfc9bfd60924b9c90dc807168d5a42dff2c37 | 1,064 | 158,668,631 | 0 | 0 |
| refs/remotes/origin/automation/yuanwushi-crawl | 7d60c6163adac7b9f9444bfc2b424f69926f3bf9 | 1,995 | 447,304,803 | 0 | 0 |

## Aggregate

- Unique Git blobs independently hashed: **1,729**
- Unique blob bytes read: **468,635,573**
- Path/ref records: **3,059**
- Git blob SHA-1 mismatches: **0** (the script stops on any mismatch)
- SHA-256 values recorded: **1,729**

The full path-by-path manifest is repository-integrity-manifest.json. It is generated separately from the source tree so the manifest does not hash itself.
