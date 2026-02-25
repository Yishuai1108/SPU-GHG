from flask import Flask, jsonify
from flask_cors import CORS
import logging
from datetime import datetime

# Import blueprints
from routes.raw_data import raw_data_bp
from routes.data_update import data_update_bp
from routes.calculated import calculated_bp
from routes.full_calc import full_calc_bp          # ← 新增这行

# Initialize Flask app
app = Flask(__name__)

# Configure CORS
CORS(app, resources={
    r"/api/*": {
        "origins": ["http://localhost:3000"],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='[%(asctime)s] [%(levelname)s] %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S'
)
logger = logging.getLogger(__name__)

# Register blueprints
app.register_blueprint(raw_data_bp, url_prefix='/api')
app.register_blueprint(data_update_bp, url_prefix='/api')
app.register_blueprint(calculated_bp, url_prefix='/api')
app.register_blueprint(full_calc_bp)               # ← 新增这行（不需要 url_prefix，已在 blueprint 里定义）

# Health check endpoint
@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat()
    })

# Root endpoint
@app.route('/', methods=['GET'])
def root():
    return jsonify({
        'message': 'EcoMetrics Backend API',
        'version': '1.0.0',
        'endpoints': {
            'health': '/health',
            'raw_data': '/api/raw-data?type={fleetfuel|efid}',
            'data_update': '/api/data/update',
            'calculated_data': '/api/calculated-data?sessionId={sessionId}',
            'full_calculation': '/api/full-calculation',              # ← 新增
            'filter_data': '/api/filter-data (POST)'                  # ← 新增
        }
    })

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'success': False,
        'error': {
            'code': 404,
            'message': 'Endpoint not found'
        }
    }), 404

@app.errorhandler(500)
def internal_error(error):
    logger.error(f"Internal error: {error}")
    return jsonify({
        'success': False,
        'error': {
            'code': 500,
            'message': 'Internal server error'
        }
    }), 500

if __name__ == '__main__':
    logger.info("EcoMetrics backend initialized")
    logger.info("Registered blueprints:")
    logger.info(f"  - raw_data_bp at /api")
    logger.info(f"  - data_update_bp at /api")
    logger.info(f"  - calculated_bp at /api")
    logger.info(f"  - full_calc_bp (new endpoints)")     # ← 新增
    logger.info("Available endpoints:")
    logger.info("  GET  /api/calculated-data")
    logger.info("  GET  /api/full-calculation")           # ← 新增
    logger.info("  POST /api/filter-data")                # ← 新增
    logger.info("Starting server on http://localhost:8000")
    
    app.run(
        host='localhost',
        port=8000,
        debug=True
    )
