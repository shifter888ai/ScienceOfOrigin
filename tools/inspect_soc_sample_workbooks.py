#!/usr/bin/env python3
"""Inspect the 2019 English and Chinese SoC sample workbooks without publishing subject-level values."""
from __future__ import annotations
import csv
import hashlib
import math
import re
import statistics
from pathlib import Path
from numbers import Real

from openpyxl import load_workbook

ROOT = Path(".")
OUT = Path("source-review-artifacts")
LIB = Path("library/coverage")
OUT.mkdir(exist_ok=True)
LIB.mkdir(parents=True, exist_ok=True)

BOOKS = {
    "English": Path("materials/awakenology/gallery/SoC_Test_Sample_Data_English_20190317.xlsx"),
    "Chinese": Path("materials/awakenology/gallery/SoC_Test_Sample_cn_20190317.xlsx"),
}
REPORT = LIB / "soc-sample-workbook-structure-review-2026-12-03.md"
LABELS = LIB / "soc-sample-workbook-point-labels-2026-12-03.csv"
ROW_STATS = OUT / "soc-sample-workbook-row-stats-2026-12-03.csv"

def is_number(value):
    return isinstance(value, Real) and not isinstance(value, bool) and math.isfinite(float(value))

def is_short_identifier(value):
    if not isinstance(value, str):
        return False
    s = value.strip()
    return bool(s) and len(s) <= 18 and re.fullmatch(r"[A-Za-z0-9_./-]+", s) is not None

def safe_label(value, row, col):
    if not isinstance(value, str):
        return ""
    s = " ".join(value.replace("\u00a0", " ").split())
    if not s:
        return ""
    # Mask compact header tokens that may be test-subject identifiers.
    if row <= 12 and is_short_identifier(s):
        return "[header token masked]"
    return s

def inspect_book(label, path):
    if not path.exists():
        raise FileNotFoundError(path)
    data = path.read_bytes()
    wb = load_workbook(path, data_only=False, read_only=False)
    wb_values = load_workbook(path, data_only=True, read_only=True)
    sheets = []
    point_labels = []
    row_stats = []
    total_nonempty = total_formulas = total_numeric = 0

    for ws in wb.worksheets:
        value_ws = wb_values[ws.title]
        nonempty_cells = []
        formula_cells = []
        numeric_values = []
        text_cells = []
        row_nonempty = 0
        for row in ws.iter_rows():
            row_values = []
            row_nums = []
            row_labels = []
            for cell in row:
                value = cell.value
                if value is None:
                    row_values.append(None)
                    continue
                row_nonempty += 1
                nonempty_cells.append(cell.coordinate)
                if isinstance(value, str) and value.startswith("="):
                    formula_cells.append(cell.coordinate)
                    cached = value_ws[cell.coordinate].value
                    if is_number(cached):
                        row_nums.append(float(cached))
                        numeric_values.append(float(cached))
                    row_values.append("FORMULA")
                elif is_number(value):
                    row_nums.append(float(value))
                    numeric_values.append(float(value))
                    row_values.append("NUMBER")
                elif isinstance(value, str):
                    cleaned = safe_label(value, cell.row, cell.column)
                    if cleaned:
                        text_cells.append((cell.coordinate, cell.row, cell.column, cleaned))
                        if cell.column <= 4:
                            row_labels.append(cleaned)
                    row_values.append("TEXT")
                else:
                    row_values.append(type(value).__name__.upper())
            if row_labels and row[0].row > 12 and len(row_nums) <= 50:
                point_labels.append({
                    "workbook": label, "sheet": ws.title, "row": row[0].row,
                    "label": " | ".join(dict.fromkeys(row_labels))
                })
            if len(row_nums) >= 3 and len(row_nums) <= 50 and row_labels and row[0].row > 12:
                row_stats.append({
                    "workbook": label, "sheet": ws.title, "row": row[0].row,
                    "label": " | ".join(dict.fromkeys(row_labels)),
                    "n": len(row_nums), "min": min(row_nums), "max": max(row_nums),
                    "mean": statistics.fmean(row_nums), "median": statistics.median(row_nums),
                    "stdev": statistics.pstdev(row_nums) if len(row_nums) > 1 else 0.0,
                })

        total_nonempty += row_nonempty
        total_formulas += len(formula_cells)
        total_numeric += len(numeric_values)
        max_row = ws.max_row
        max_col = ws.max_column
        preview = []
        for r in range(1, min(max_row, 8) + 1):
            vals = []
            for c in range(1, min(max_col, 10) + 1):
                cell = ws.cell(r, c)
                v = cell.value
                if v is None:
                    vals.append("")
                elif isinstance(v, str) and v.startswith("="):
                    vals.append("[FORMULA]")
                elif is_number(v):
                    vals.append("[NUMBER]")
                elif isinstance(v, str):
                    vals.append(safe_label(v, r, c))
                else:
                    vals.append(f"[{type(v).__name__.upper()}]")
            if any(vals):
                preview.append(f"  - Row {r}: " + " | ".join(v for v in vals if v))
        cached_formula_values = sum(
            1 for coord in formula_cells if is_number(value_ws[coord].value)
        )
        sheet_info = {
            "name": ("[sheet label masked]" if is_short_identifier(ws.title) else ws.title), "state": ws.sheet_state, "rows": max_row, "columns": max_col,
            "nonempty_cells": row_nonempty, "formula_cells": len(formula_cells),
            "cached_formula_values": cached_formula_values, "numeric_cells": len(numeric_values),
            "merged_ranges": len(ws.merged_cells.ranges),
            "images": len(getattr(ws, "_images", [])), "charts": len(getattr(ws, "_charts", [])),
            "data_validations": len(getattr(ws.data_validations, "dataValidation", [])),
            "tables": len(getattr(ws, "tables", {})), "preview": preview,
            "numeric_min": min(numeric_values) if numeric_values else None,
            "numeric_max": max(numeric_values) if numeric_values else None,
        }
        sheets.append(sheet_info)

    result = {
        "label": label, "path": str(path), "bytes": len(data),
        "sha256": hashlib.sha256(data).hexdigest(),
        "sheetnames": wb.sheetnames, "sheets": sheets,
        "defined_names": len(wb.defined_names),
        "external_links": len(getattr(wb, "_external_links", [])),
        "nonempty_cells": total_nonempty, "formula_cells": total_formulas,
        "numeric_cells": total_numeric,
    }
    wb.close()
    wb_values.close()
    return result, point_labels, row_stats

def main():
    results = []
    labels = []
    row_stats = []
    for label, path in BOOKS.items():
        result, book_labels, book_stats = inspect_book(label, path)
        results.append(result)
        labels.extend(book_labels)
        row_stats.extend(book_stats)

    with LABELS.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=["workbook", "sheet", "row", "label"])
        writer.writeheader()
        writer.writerows(labels)

    with ROW_STATS.open("w", encoding="utf-8-sig", newline="") as f:
        fields = ["workbook", "sheet", "row", "label", "n", "min", "max", "mean", "median", "stdev"]
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(row_stats)

    en, zh = results
    en_sheets, zh_sheets = set(en["sheetnames"]), set(zh["sheetnames"])
    lines = [
        "# 2019 SoC Sample Workbooks — Structural Review",
        "",
        "Review date: 2026-12-03. Original workbook bytes are unchanged.",
        "",
        "## Workbook-level comparison",
        "",
        "| Field | English workbook | Chinese workbook |",
        "|---|---:|---:|",
        f"| Bytes | {en['bytes']:,} | {zh['bytes']:,} |",
        f"| SHA-256 | `{en['sha256']}` | `{zh['sha256']}` |",
        f"| Sheets | {len(en['sheets'])} | {len(zh['sheets'])} |",
        f"| Non-empty cells | {en['nonempty_cells']:,} | {zh['nonempty_cells']:,} |",
        f"| Formula cells | {en['formula_cells']:,} | {zh['formula_cells']:,} |",
        f"| Numeric cells (including cached formula values) | {en['numeric_cells']:,} | {zh['numeric_cells']:,} |",
        f"| Defined names | {en['defined_names']} | {zh['defined_names']} |",
        f"| External links | {en['external_links']} | {zh['external_links']} |",
        "",
        f"- Sheet names common to both: {len(en_sheets & zh_sheets)}",
        f"- English-only sheet names: {', '.join('[sheet label masked]' if is_short_identifier(x) else x for x in sorted(en_sheets - zh_sheets)) or 'none'}",
        f"- Chinese-only sheet names: {', '.join('[sheet label masked]' if is_short_identifier(x) else x for x in sorted(zh_sheets - en_sheets)) or 'none'}",
        "",
        "Numeric row summaries are preserved in the workflow artifact only. They aggregate all numeric cells in a labelled row (n ≥ 3); they are not assumed to be the workbook's official scoring formula. Compact header tokens in the point-label export are masked because they may be subject identifiers.",
        "",
        "## Sheet structure",
        "",
    ]
    for result in results:
        lines += [f"### {result['label']} — `{Path(result['path']).name}`", ""]
        for s in result["sheets"]:
            lines.append(
                f"- **{s['name']}** — {s['rows']} rows × {s['columns']} columns; "
                f"{s['nonempty_cells']} non-empty cells; {s['numeric_cells']} numeric cells; "
                f"{s['formula_cells']} formulas ({s['cached_formula_values']} cached numeric values); "
                f"state={s['state']}; merged ranges={s['merged_ranges']}; "
                f"images={s['images']}; charts={s['charts']}; tables={s['tables']}."
            )
            if s["numeric_min"] is not None:
                lines.append(f"  - Numeric cell range in this sheet: {s['numeric_min']} to {s['numeric_max']}.")
            lines.extend(s["preview"])
        lines.append("")
    lines += [
        "## Point-label inventory",
        "",
        f"- Label rows exported: {len(labels)}",
        f"- Row-level numeric summaries with at least three numeric cells: {len(row_stats)}",
        f"- Label CSV: `{LABELS.as_posix()}`",
        f"- Aggregate row-statistics CSV (artifact only): `{ROW_STATS.as_posix()}`",
        "",
        "## Interpretation limits",
        "",
        "- Workbook structure and cell types are directly inspected; no score formula is inferred from formatting alone.",
        "- Formula cells are counted separately from cached values. openpyxl does not recalculate workbook formulas.",
        "- Row-level numeric summaries include all numeric cells in a labelled row and may include values that are not subject scores; review the original sheet layout before interpreting them.",
        "- The point-label export masks compact header tokens in the first 12 rows when they appear outside column A.",
        "- The English and Chinese workbooks are compared structurally; translation equivalence and measurement validity require separate review.",
        "- The 2019 sample workbooks are distinct from the later Entropy assessment dataset whose subjects RR, 88 and JJ were clarified separately.",
        "- Original workbooks remain unchanged.",
        "",
    ]
    REPORT.write_text("\n".join(lines), encoding="utf-8")
    print("\n".join(lines))
    print(f"ROW_STATS_ARTIFACT={ROW_STATS}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
