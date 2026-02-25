"""
Full emissions calculation for ALL data sources.
Place this file at:  services/calculation_full.py

Handles: SCL, PSE, Fleet Fuel, Landfill, Compressed Gases
"""

import pandas as pd
import numpy as np
from pathlib import Path

# ── use same Config as the rest of the project ──
from config import Config


# ─────────────────────────────────────────────
# File paths (reads from Config.RAW_DATA_DIR)
# ─────────────────────────────────────────────
def _raw(filename: str) -> Path:
    """Build path inside Config.RAW_DATA_DIR."""
    return Config.RAW_DATA_DIR / filename


CONSUMPTION_FILES = {
    "scl":            "CONSUMPTION/SCL_2022.xlsx",
    "pse":            "CONSUMPTION/PSE_Data_2022.xlsx",
    "fleet":          "CONSUMPTION/FleetFuel_2019-2022.xlsx",
    "landfill":       "CONSUMPTION/LandfillGHG.xlsx",
    "compressed_gas": "CONSUMPTION/CompressedGases_2022.xlsx",
}

REFERENCE_FILES = {
    "efid": "REFERENCE/EFID.xlsx",
    "gwp":  "REFERENCE/GWPs.xlsx",
    "lob":  "REFERENCE/LOB_LowOrgList.xlsx",
}


def _read(key: str) -> pd.DataFrame:
    """Read an Excel file from RAW_DATA_DIR."""
    all_files = {**CONSUMPTION_FILES, **REFERENCE_FILES}
    path = Config.RAW_DATA_DIR / all_files[key]
    sheet = "Data" if key == "fleet" else 0
    return pd.read_excel(path, sheet_name=sheet)


# ─────────────────────────────────────────────
# Individual source calculators
# ─────────────────────────────────────────────
def _calc_scl(efid: pd.DataFrame) -> pd.DataFrame:
    df = _read("scl")
    ef_ids = ["Elec_SCL_2022_CO2", "Elec_SCL_2022_CH4", "Elec_SCL_2022_N2O"]
    rows = []
    for _, row in df.iterrows():
        cons = row.get("ConsPro") if pd.notna(row.get("ConsPro")) else row.get("TOTAL_KWH", 0)
        if pd.isna(cons):
            cons = 0.0
        for ef_id in ef_ids:
            ef = efid[efid["EF_ID"] == ef_id]
            if ef.empty:
                continue
            ef = ef.iloc[0]
            rows.append({
                "ACCT_ID":       str(row.get("ACCT_ID", "")),
                "Facility":      "SCL",
                "Sector":        "Facilities",
                "ActivityType":  "Electricity",
                "Subtype":       "SCL",
                "GHG":           ef["GHG"],
                "Consumption":   float(cons),
                "Unit":          "KWH",
                "GHG_MTperUnit": float(ef["GHG_MTperUnit"]),
                "GWP":           int(ef["GWP"]),
                "mtCO2e_calc":   float(cons) * float(ef["GHG_MTperUnit"]) * float(ef["GWP"]),
                "Year":          "2022",
                "FillDate":      str(row.get("BILL_DT", "2022")),
            })
    return pd.DataFrame(rows)


def _calc_pse(efid: pd.DataFrame) -> pd.DataFrame:
    df = _read("pse")
    ef_ids = ["Elec_PSE_2022_CO2", "Elec_PSE_2022_CH4", "Elec_PSE_2022_N2O"]
    rows = []
    for _, row in df.iterrows():
        cons = row.get("ConsPorated") if pd.notna(row.get("ConsPorated")) else row.get("OrigConsumption", 0)
        if pd.isna(cons):
            cons = 0.0
        for ef_id in ef_ids:
            ef = efid[efid["EF_ID"] == ef_id]
            if ef.empty:
                continue
            ef = ef.iloc[0]
            rows.append({
                "ACCT_ID":       str(row.get("ACCT_ID", "")),
                "Facility":      "PSE",
                "Sector":        "Facilities",
                "ActivityType":  "Electricity",
                "Subtype":       "PSE",
                "GHG":           ef["GHG"],
                "Consumption":   float(cons),
                "Unit":          "KWH",
                "GHG_MTperUnit": float(ef["GHG_MTperUnit"]),
                "GWP":           int(ef["GWP"]),
                "mtCO2e_calc":   float(cons) * float(ef["GHG_MTperUnit"]) * float(ef["GWP"]),
                "Year":          str(row.get("InvYear", "2022")),
                "FillDate":      str(row.get("StartDate", "2022")),
            })
    return pd.DataFrame(rows)


_FUEL_MAP = {
    "UNL": "UNL", "GASOLINE": "Gasoline", "DIESEL": "Diesel",
    "B20": "B20", "GAS": "Gasoline",
}

def _calc_fleet(efid: pd.DataFrame) -> pd.DataFrame:
    df = _read("fleet")
    rows = []
    for _, row in df.iterrows():
        fuel    = _FUEL_MAP.get(str(row.get("FUEL_TYPE", "")).upper().strip(), "Gasoline")
        qty     = float(row.get("QTY_FUEL", 0) or 0)
        for ghg in ["CO2", "CH4", "N2O"]:
            ef = efid[efid["EF_ID"] == f"Fuel_{fuel}_20XX_{ghg}"]
            if ef.empty:
                ef = efid[efid["EF_ID"] == f"Fuel_Gasoline_20XX_{ghg}"]
            if ef.empty:
                continue
            ef = ef.iloc[0]
            rows.append({
                "ACCT_ID":       str(row.get("EQ_EQUIP_NO", "")),
                "Facility":      "Fleet",
                "Sector":        "Fleet",
                "ActivityType":  "Fossil Fuel",
                "Subtype":       fuel,
                "GHG":           ghg,
                "Consumption":   qty,
                "Unit":          "gal",
                "GHG_MTperUnit": float(ef["GHG_MTperUnit"]),
                "GWP":           int(ef["GWP"]),
                "mtCO2e_calc":   qty * float(ef["GHG_MTperUnit"]) * float(ef["GWP"]),
                "Year":          str(row.get("YEAR", "2022")),
                "FillDate":      str(row.get("FTK_DATE", "2022")),
            })
    return pd.DataFrame(rows)


def _calc_landfill(efid: pd.DataFrame) -> pd.DataFrame:
    df = _read("landfill")
    rows = []
    for _, row in df.iterrows():
        mtco2e = float(row.get("2022_AR5", 0) or 0)
        orig   = float(row.get("2022_orig_CO2e", 0) or 0)
        rows.append({
            "ACCT_ID":       str(row.get("ACCT_ID", "")),
            "Facility":      "Landfill",
            "Sector":        "Landfill",
            "ActivityType":  "Landfill",
            "Subtype":       "Landfill Methane",
            "GHG":           "CH4",
            "Consumption":   orig,
            "Unit":          "mt CH4",
            "GHG_MTperUnit": 1.0,
            "GWP":           28,
            "mtCO2e_calc":   mtco2e,
            "Year":          "2022",
            "FillDate":      "2022",
        })
    return pd.DataFrame(rows)


def _calc_compressed_gas(efid: pd.DataFrame) -> pd.DataFrame:
    df = _read("compressed_gas")
    rows = []
    for _, row in df.iterrows():
        material = str(row.get("Material", "")).strip()
        volume   = float(row.get("Volume", 0) or 0)
        ef       = efid[efid["EF_ID"] == f"ComprGas_{material}_20XX_CO2"]
        if ef.empty:
            continue
        ef = ef.iloc[0]
        rows.append({
            "ACCT_ID":       str(row.get("Invoice", "")),
            "Facility":      "Facilities",
            "Sector":        "Facilities",
            "ActivityType":  "Gas",
            "Subtype":       material,
            "GHG":           "CO2",
            "Consumption":   volume,
            "Unit":          str(row.get("Unit", "")),
            "GHG_MTperUnit": float(ef["GHG_MTperUnit"]),
            "GWP":           int(ef["GWP"]),
            "mtCO2e_calc":   volume * float(ef["GHG_MTperUnit"]) * float(ef["GWP"]),
            "Year":          "2022",
            "FillDate":      str(row.get("Date", "2022")),
        })
    return pd.DataFrame(rows)


# ─────────────────────────────────────────────
# Main entry point
# ─────────────────────────────────────────────
def run_full_calculation() -> dict:
    """
    Run all source calculations and return a JSON-ready dict.
    Called by the route in routes/full_calc.py.
    """
    efid = _read("efid")
    frames = []
    errors = []

    for name, fn in [
        ("SCL",           _calc_scl),
        ("PSE",           _calc_pse),
        ("Fleet",         _calc_fleet),
        ("Landfill",      _calc_landfill),
        ("CompressedGas", _calc_compressed_gas),
    ]:
        try:
            df = fn(efid)
            if not df.empty:
                frames.append(df)
        except Exception as e:
            errors.append(f"{name}: {e}")

    if not frames:
        return {"success": False, "error": str(errors)}

    combined = pd.concat(frames, ignore_index=True)
    combined["mtCO2e_calc"] = pd.to_numeric(combined["mtCO2e_calc"], errors="coerce").fillna(0)

    total = float(combined["mtCO2e_calc"].sum())

    # ── aggregations ──
    by_facility  = combined.groupby("Facility")["mtCO2e_calc"].sum()
    by_activity  = combined.groupby("ActivityType")["mtCO2e_calc"].sum()
    by_year      = combined.groupby("Year")["mtCO2e_calc"].sum()
    by_subtype   = combined.groupby("Subtype")["Consumption"].sum()
    fac_act      = combined.groupby(["Facility", "ActivityType"])["mtCO2e_calc"].sum()

    # ── chart payloads ──
    annual = {
        "title": "Annual Total Emissions",
        "labels": sorted(by_year.index.tolist()),
        "datasets": [{"label": "mtCO2e",
                      "data": [round(float(by_year[y]), 4) for y in sorted(by_year.index)]}],
    }

    activity_sorted = sorted(by_activity.items(), key=lambda x: x[1], reverse=True)
    activity = {
        "title": "Emissions by Activity Type",
        "data": [{"label": k,
                  "value": round(float(v), 4),
                  "percentage": round(float(v) / total * 100, 1) if total else 0}
                 for k, v in activity_sorted],
    }

    facility_activity = {
        "data": [{"facility": fac, "activity": act,
                  "label": f"{fac}/{act}", "value": round(float(val), 4)}
                 for (fac, act), val in fac_act.items()],
    }

    consumption = {
        "title": "Consumption by Subtype",
        "data": [{"label": k, "value": round(float(v), 2)}
                 for k, v in by_subtype.items()],
    }

    # ── clean records for JSON ──
    records = []
    for _, row in combined.iterrows():
        rec = {}
        for col in combined.columns:
            val = row[col]
            if isinstance(val, float) and (np.isnan(val) or np.isinf(val)):
                val = None
            elif isinstance(val, (np.integer,)):
                val = int(val)
            elif isinstance(val, (np.floating,)):
                val = float(val)
            elif isinstance(val, pd.Timestamp):
                val = str(val)
            rec[col] = val
        records.append(rec)

    return {
        "success": True,
        "summary": {
            "totalMtCO2e":  round(total, 4),
            "recordCount":  len(combined),
            "bySCL":        round(float(by_facility.get("SCL", 0)), 4),
            "byPSE":        round(float(by_facility.get("PSE", 0)), 4),
            "byFleet":      round(float(by_facility.get("Fleet", 0)), 4),
            "byLandfill":   round(float(by_facility.get("Landfill", 0)), 4),
            "byFacility":   {k: round(float(v), 4) for k, v in by_facility.items()},
            "byActivity":   {k: round(float(v), 4) for k, v in by_activity.items()},
        },
        "charts": {
            "annualEmissions":    annual,
            "emissionsByActivity": activity,
            "facilityByActivity": facility_activity,
            "consumption":        consumption,
            # legacy keys
            "barChart": annual,
            "pieChart": activity,
        },
        "filtersMeta": {
            "facilities":    sorted(combined["Facility"].dropna().unique().tolist()),
            "activityTypes": sorted(combined["ActivityType"].dropna().unique().tolist()),
            "years":         sorted(combined["Year"].dropna().unique().tolist()),
        },
        "rawData": records,
        "errors":  errors,
    }


def filter_and_reaggregate(result: dict,
                            facilities: list | None = None,
                            activity_types: list | None = None,
                            years: list | None = None) -> dict:
    """
    Filter rawData and recompute summaries + charts.
    Called by POST /api/filter-data.
    """
    df = pd.DataFrame(result.get("rawData", []))
    if df.empty:
        return result

    if facilities:
        df = df[df["Facility"].isin(facilities)]
    if activity_types:
        df = df[df["ActivityType"].isin(activity_types)]
    if years:
        df = df[df["Year"].isin(years)]

    df["mtCO2e_calc"] = pd.to_numeric(df["mtCO2e_calc"], errors="coerce").fillna(0)
    total = float(df["mtCO2e_calc"].sum())

    by_activity = df.groupby("ActivityType")["mtCO2e_calc"].sum()
    by_year     = df.groupby("Year")["mtCO2e_calc"].sum()
    by_subtype  = df.groupby("Subtype")["Consumption"].sum() if "Subtype" in df.columns else pd.Series()
    fac_act     = df.groupby(["Facility", "ActivityType"])["mtCO2e_calc"].sum()

    annual = {
        "title": "Annual Total Emissions",
        "labels": sorted(by_year.index.tolist()),
        "datasets": [{"label": "mtCO2e",
                      "data": [round(float(by_year[y]), 4) for y in sorted(by_year.index)]}],
    }
    activity = {
        "title": "Emissions by Activity Type",
        "data": [{"label": k, "value": round(float(v), 4),
                  "percentage": round(float(v) / total * 100, 1) if total else 0}
                 for k, v in by_activity.items()],
    }
    facility_activity = {
        "data": [{"facility": fac, "activity": act,
                  "label": f"{fac}/{act}", "value": round(float(val), 4)}
                 for (fac, act), val in fac_act.items()],
    }
    consumption = {
        "title": "Consumption by Subtype",
        "data": [{"label": k, "value": round(float(v), 2)} for k, v in by_subtype.items()],
    }

    by_facility = df.groupby("Facility")["mtCO2e_calc"].sum()

    return {
        **result,
        "summary": {
            **result.get("summary", {}),
            "totalMtCO2e": round(total, 4),
            "recordCount": len(df),
            "bySCL":       round(float(by_facility.get("SCL", 0)), 4),
            "byPSE":       round(float(by_facility.get("PSE", 0)), 4),
            "byFacility":  {k: round(float(v), 4) for k, v in by_facility.items()},
            "byActivity":  {k: round(float(v), 4) for k, v in by_activity.items()},
        },
        "charts": {
            "annualEmissions":     annual,
            "emissionsByActivity": activity,
            "facilityByActivity":  facility_activity,
            "consumption":         consumption,
            "barChart": annual,
            "pieChart": activity,
        },
        "rawData": df.to_dict(orient="records"),
    }
