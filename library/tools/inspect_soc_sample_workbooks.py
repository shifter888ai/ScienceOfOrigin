#!/usr/bin/env python3
"""Read-only structural comparison of the archived 2019 SoC sample workbooks.

The script avoids printing individual subject-level measurements. It reports
workbook structure, formulas, aggregate numeric ranges and cross-language
differences by cell address.
"""
from __future__ import annotations

import hashlib
import json
import math
import statistics
from pathlib import Path

from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[2]
ENGLISH = ROOT / "materials/awakenology/gallery/SoC_Test_Sample_Data_English_20190317.xlsx"
CHINESE = ROOT / "materials/awakenology/gallery/SoC_Test_Sample_cn_20190317.xlsx"


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def is_number(value) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(float(value))


def workbook_report(path: Path) -> dict:
    if not path.exists():
        return {"path": str(path.relative_to(ROOT)), "error": "file not found"}

    formulas_wb = load_workbook(path, data_only=False, read_only=False)
    values_wb = load_workbook(path, data_only=True, read_only=False)
    report = {
        "path": str(path.relative_to(ROOT)),
        "bytes": path.stat().st_size,
        "sha256": sha256(path),
        "sheet_count": len(formulas_wb.worksheets),
        "sheets": [],
    }

    for ws in formulas_wb.worksheets:
        values_ws = values_wb[ws.title]
        formulas = []
        numeric_values = []
        nonempty_rows = set()
        nonempty_columns = set()

        for row in ws.iter_rows():
            for cell in row:
                value = cell.value
                if value is None:
                    continue
                nonempty_rows.add(cell.row)
                nonempty_columns.add(cell.column)

                if isinstance(value, str) and value.startswith("="):
                    cached = values_ws[cell.coordinate].value
                    formulas.append({
                        "cell": cell.coordinate,
                        "formula": value,
                        "cached_value": cached,
                    })
                elif is_number(value) and abs(float(value)) < 10000:
                    numeric_values.append(float(value))

        header_labels = []
        for cell in ws[1]:
            if cell.value is not None:
                header_labels.append({"cell": cell.coordinate, "label": str(cell.value)[:100]})

        first_column_labels = []
        for row_num in range(2, min(ws.max_row, 80) + 1):
            value = ws.cell(row_num, 1).value
            if isinstance(value, str) and value.strip():
                first_column_labels.append({"row": row_num, "label": value.strip()[:100]})

        summary = None
        if numeric_values:
            summary = {
                "count_excluding_date_serials": len(numeric_values),
                "min": min(numeric_values),
                "max": max(numeric_values),
                "mean": statistics.fmean(numeric_values),
                "median": statistics.median(numeric_values),
            }

        scored_rows_experiment01 = []
        unscored_rows_experiment01 = []
        for row_num in range(2, ws.max_row + 1):
            label = ws.cell(row_num, 1).value
            if label is None:
                continue
            entry = {"row": row_num, "label": str(label).strip()[:120]}
            if ws.cell(row_num, 2).value is None:
                unscored_rows_experiment01.append(entry)
            else:
                scored_rows_experiment01.append(entry)

        experiment_columns = []
        for header_cell in ws[1]:
            header = str(header_cell.value or "").strip()
            if header.startswith("Experiment") or header.startswith("实验"):
                count = sum(1 for row_num in range(2, ws.max_row + 1) if ws.cell(row_num, header_cell.column).value is not None)
                experiment_columns.append({"header": header, "column": header_cell.column, "nonempty_data_count": count})

        report["sheets"].append({
            "name": ws.title,
            "state": ws.sheet_state,
            "max_row": ws.max_row,
            "max_column": ws.max_column,
            "nonempty_row_count": len(nonempty_rows),
            "nonempty_column_count": len(nonempty_columns),
            "merged_ranges": [str(rng) for rng in ws.merged_cells.ranges],
            "freeze_panes": str(ws.freeze_panes) if ws.freeze_panes else None,
            "header_labels": header_labels,
            "first_column_labels": first_column_labels,
            "scored_rows_experiment01": scored_rows_experiment01,
            "unscored_rows_experiment01": unscored_rows_experiment01,
            "formula_count": len(formulas),
            "formulas": formulas,
            "experiment_columns": experiment_columns,
            "numeric_summary": summary,
        })

    formulas_wb.close()
    values_wb.close()
    return report


def compare_workbooks(english: dict, chinese: dict) -> dict:
    comparison = {
        "sheet_count_matches": english.get("sheet_count") == chinese.get("sheet_count"),
        "sheet_comparisons": [],
        "numeric_value_differences": [],
        "numeric_value_difference_count": 0,
        "experiment_totals_english": {},
        "experiment_totals_chinese": {},
    }

    # Reopen the workbooks only to compare cell values; no source file is modified.
    eng_wb = load_workbook(ENGLISH, data_only=True, read_only=False)
    chn_wb = load_workbook(CHINESE, data_only=True, read_only=False)

    for index, (eng_meta, chn_meta) in enumerate(zip(english.get("sheets", []), chinese.get("sheets", [])), start=1):
        eng_ws = eng_wb.worksheets[index - 1]
        chn_ws = chn_wb.worksheets[index - 1]
        eng_formulas = {item["cell"]: item for item in eng_meta["formulas"]}
        chn_formulas = {item["cell"]: item for item in chn_meta["formulas"]}
        formula_addresses_match = sorted(eng_formulas) == sorted(chn_formulas)
        formula_expression_differences = []
        for address in sorted(set(eng_formulas) & set(chn_formulas)):
            if eng_formulas[address]["formula"] != chn_formulas[address]["formula"]:
                formula_expression_differences.append({
                    "cell": address,
                    "english": eng_formulas[address]["formula"],
                    "chinese": chn_formulas[address]["formula"],
                })

        if index > 1:
            for meta, totals_key in (
                (eng_meta, "experiment_totals_english"),
                (chn_meta, "experiment_totals_chinese"),
            ):
                for item in meta["experiment_columns"]:
                    comparison[totals_key][item["header"]] = comparison[totals_key].get(item["header"], 0) + item["nonempty_data_count"]

            max_row = min(eng_ws.max_row, chn_ws.max_row)
            max_col = min(eng_ws.max_column, chn_ws.max_column)
            for row in range(2, max_row + 1):
                for col in range(2, max_col + 1):
                    ev = eng_ws.cell(row, col).value
                    cv = chn_ws.cell(row, col).value
                    if is_number(ev) and is_number(cv) and not math.isclose(float(ev), float(cv), rel_tol=0, abs_tol=1e-9):
                        comparison["numeric_value_difference_count"] += 1
                        if len(comparison["numeric_value_differences"]) < 50:
                            comparison["numeric_value_differences"].append({
                                "sheet_index": index - 1,
                                "cell": eng_ws.cell(row, col).coordinate,
                                "english_value": ev,
                                "chinese_value": cv,
                            })

        comparison["sheet_comparisons"].append({
            "sheet_index": index,
            "english_sheet": eng_meta["name"],
            "chinese_sheet": chn_meta["name"],
            "dimensions_match": (eng_meta["max_row"], eng_meta["max_column"]) == (chn_meta["max_row"], chn_meta["max_column"]),
            "english_dimensions": [eng_meta["max_row"], eng_meta["max_column"]],
            "chinese_dimensions": [chn_meta["max_row"], chn_meta["max_column"]],
            "formula_addresses_match": formula_addresses_match,
            "english_formulas": eng_formulas,
            "chinese_formulas": chn_formulas,
            "formula_expression_differences": formula_expression_differences,
        })

    eng_wb.close()
    chn_wb.close()
    return comparison

def main() -> None:
    english = workbook_report(ENGLISH)
    chinese = workbook_report(CHINESE)
    comparison = compare_workbooks(english, chinese)
    print("SOC_SAMPLE_WORKBOOK_COMPARISON_BEGIN")
    print(json.dumps({
        "english": english,
        "chinese": chinese,
        "comparison": comparison,
    }, ensure_ascii=False, indent=2, default=str))
    print("SOC_SAMPLE_WORKBOOK_COMPARISON_END")


if __name__ == "__main__":
    main()
