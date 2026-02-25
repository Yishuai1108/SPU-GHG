"""
New API endpoints for full multi-source calculation and filtering.
Place this file at:  routes/full_calc.py
"""

import logging
from flask import Blueprint, request, jsonify

from services.calculation_full import run_full_calculation, filter_and_reaggregate

full_calc_bp = Blueprint("full_calc", __name__)
logger = logging.getLogger("ecometrics")

# Cache result in memory (avoids re-reading Excel on every request)
_cached_result: dict | None = None


def _get_result() -> dict:
    global _cached_result
    if _cached_result is None:
        logger.info("Running full multi-source calculation…")
        _cached_result = run_full_calculation()
        total = _cached_result.get("summary", {}).get("totalMtCO2e", 0)
        logger.info(f"Calculation complete: {total} mtCO2e")
    return _cached_result


# ─────────────────────────────────────────────
# GET /api/full-calculation
# Returns complete pre-calculated dataset
# ─────────────────────────────────────────────
@full_calc_bp.route("/api/full-calculation", methods=["GET"])
def full_calculation():
    try:
        result = _get_result()
        include_raw = request.args.get("includeRaw", "false").lower() == "true"
        if include_raw:
            return jsonify(result)
        return jsonify({k: v for k, v in result.items() if k != "rawData"})
    except Exception as e:
        logger.error(f"full_calculation error: {e}")
        return jsonify({"success": False, "error": str(e)}), 500


# ─────────────────────────────────────────────
# POST /api/filter-data
# Body: { "facilities": [], "activityTypes": [], "years": [] }
# ─────────────────────────────────────────────
@full_calc_bp.route("/api/filter-data", methods=["POST"])
def filter_data():
    try:
        body           = request.get_json() or {}
        facilities     = body.get("facilities")    or None
        activity_types = body.get("activityTypes") or None
        years          = body.get("years")          or None

        result   = _get_result()
        filtered = filter_and_reaggregate(result, facilities, activity_types, years)
        return jsonify({k: v for k, v in filtered.items() if k != "rawData"})
    except Exception as e:
        logger.error(f"filter_data error: {e}")
        return jsonify({"success": False, "error": str(e)}), 500
