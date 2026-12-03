#!/usr/bin/env python3
"""Read-only structural inspection of the archived 2019 SoC sample workbooks.

The script intentionally avoids printing individual subject-level measurements.
It reports workbook structure, formula metadata and aggregate numeric ranges only.
"""
from __future__ import annotations

import hashlib
import json
import math
import statistics
from collections import Counter
from pathlib import Path

from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[2]
FILES = [
    ROOT / "materials/awakenology/gallery/SoC_Test_Sample_Data_English_20190317.xlsx",
    ROOT / "materials/awakenology/gallery/SoC_Test_Sample_cn_20190317.xlsx",
]


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def is_number(value) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(float(value))


def inspect(path: Path) -> dict:
    if not path.exists():
        return {"path": str(path.relative_to(ROOT)), "error": "file not found"}

    wb_formula = load_workbook(path, data_only=False, read_only=False)
    wb_values = load_workbook(path, data_only=True, read_only=False)

    report = {
        "path": str(path.relative_to(ROOT)),
        "bytes": path.stat().st_size,
        "sha256": sha256(path),
        "workbook_properties": {
            "creator": wb_formula.properties.creator,
            "title": wb_formula.properties.title,
            "subject": wb_formula.properties.subject,
            "created": str(wb_formula.properties.created),
            "modified": str(wb_formula.properties.modified),
            "calc_mode": getattr(wb_formula.calculation, "calcMode", None),
            "full_calc_on_load": getattr(wb_formula.calculation, "fullCalcOnLoad", None),
            "force_full_calc": getattr(wb_formula.calculation, "forceFullCalc", None),
        },
        "defined_names": sorted(list(wb_formula.defined_names)),
        "sheets": [],
    }

    for ws in wb_formula.worksheets:
        value_ws = wb_values[ws.title]
        formulas = []
        numeric_values = []
        number_formats = Counter()
        nonempty_rows = set()
        nonempty_columns = set()
        text_cell_count = 0
        numeric_cell_count = 0
        formula_cached_count = 0
        formula_missing_cache = []

        for row in ws.iter_rows():
            for cell in row:
                value = cell.value
                if value is None:
                    continue
                nonempty_rows.add(cell.row)
                nonempty_columns.add(cell.column)
                number_formats[cell.number_format] += 1

                if isinstance(value, str) and value.startswith("="):
                    cached = value_ws[cell.coordinate].value
                    formulas.append({
                        "cell": cell.coordinate,
                        "formula": value,
                        "cached_value_present": cached is not None,
                        "cached_value_type": type(cached).__name__ if cached is not None else None,
                    })
                    if cached is not None:
                        formula_cached_count += 1
                    else:
                        formula_missing_cache.append(cell.coordinate)
                elif is_number(value):
                    numeric_values.append(float(value))
                    numeric_cell_count += 1
                elif isinstance(value, str):
                    text_cell_count += 1

        # Print labels only, never subject-level measurement cells.
        header_values = []
        if ws.max_row:
            for cell in ws[1]:
                if cell.value is not None:
                    header_values.append({
                        "cell": cell.coordinate,
                        "label": str(cell.value)[:100],
                    })

        first_column_labels = []
        for row_num in range(2, min(ws.max_row, 40) + 1):
            value = ws.cell(row_num, 1).value
            if isinstance(value, str) and value.strip():
                first_column_labels.append({
                    "row": row_num,
                    "label": value.strip()[:100],
                })

        numeric_summary = None
        if numeric_values:
            numeric_summary = {
                "count": len(numeric_values),
                "min": min(numeric_values),
                "max": max(numeric_values),
                "mean": statistics.fmean(numeric_values),
                "median": statistics.median(numeric_values),
            }

        hidden_rows = [
            index for index, dimension in ws.row_dimensions.items()
            if dimension.hidden
        ]
        hidden_columns = [
            key for key, dimension in ws.column_dimensions.items()
            if dimension.hidden
        ]

        report["sheets"].append({
            "name": ws.title,
            "state": ws.sheet_state,
            "max_row": ws.max_row,
            "max_column": ws.max_column,
            "nonempty_row_count": len(nonempty_rows),
            "nonempty_column_count": len(nonempty_columns),
            "merged_ranges": [str(rng) for rng in ws.merged_cells.ranges],
            "freeze_panes": str(ws.freeze_panes) if ws.freeze_panes else None,
            "auto_filter": ws.auto_filter.ref,
            "hidden_rows": hidden_rows,
            "hidden_columns": hidden_columns,
            "header_labels": header_values,
            "first_column_labels_first_39_rows": first_column_labels,
            "numeric_cell_count": numeric_cell_count,
            "text_cell_count": text_cell_count,
            "formula_count": len(formulas),
            "formula_cached_value_count": formula_cached_count,
            "formula_missing_cache_cells": formula_missing_cache,
            "formulas": formulas,
            "numeric_summary_across_sheet": numeric_summary,
            "number_format_counts": number_formats.most_common(20),
        })

    wb_formula.close()
    wb_values.close()
    return report


def main() -> None:
    reports = [inspect(path) for path in FILES]
    print("SOC_SAMPLE_WORKBOOK_INSPECTION_BEGIN")
    print(json.dumps(reports, ensure_ascii=False, indent=2, default=str))
    print("SOC_SAMPLE_WORKBOOK_INSPECTION_END")


if __name__ == "__main__":
    main()
