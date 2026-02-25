"""Configuration settings for the EcoMetrics backend."""

from pathlib import Path
import os

class Config:
    BASE_DIR = Path(__file__).parent
    
    # Data directories
    RAW_DATA_DIR = BASE_DIR / 'data' / 'raw'
    SESSIONS_DIR = BASE_DIR / 'data' / 'sessions'
    CALCULATED_DIR = BASE_DIR / 'data' / 'calculated'

    # Flask settings
    DEBUG = True
    HOST = "localhost"
    PORT = 8000

    # File mappings for OLD CSV workflow (still supported)
    RAW_FILES = {
        "fleetfuel": "FleetFuel_Raw.csv",
        "fleetfuel_invalid": "FleetFuel_Invalid.csv",
        "efid": "EFID_Reference.csv"
    }

    # Logging format
    LOG_FORMAT = "[%(asctime)s] [%(levelname)s] %(message)s"
    LOG_DATE_FORMAT = "%Y-%m-%d %H:%M:%S"
