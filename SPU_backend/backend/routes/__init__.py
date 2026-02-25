"""Routes package for EcoMetrics backend."""

from flask import Blueprint

from .raw_data    import raw_data_bp
from .data_update import data_update_bp
from .calculated  import calculated_bp
from .full_calc   import full_calc_bp          # ← NEW


def register_blueprints(app):
    """Register all blueprints with the Flask app."""
    app.register_blueprint(raw_data_bp)
    app.register_blueprint(data_update_bp)
    app.register_blueprint(calculated_bp)
    app.register_blueprint(full_calc_bp)       # ← NEW


__all__ = [
    "raw_data_bp",
    "data_update_bp",
    "calculated_bp",
    "full_calc_bp",                            # ← NEW
    "register_blueprints"
]
