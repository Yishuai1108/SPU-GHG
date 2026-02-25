from flask import Blueprint, jsonify, request, Response
import pandas as pd
import numpy as np
import json
import os
from config import Config

raw_data_bp = Blueprint('raw_data', __name__)

class NanSafeJSONEncoder(json.JSONEncoder):
    """JSON encoder that converts NaN and Infinity to null"""
    def default(self, obj):
        if isinstance(obj, float):
            if pd.isna(obj) or not np.isfinite(obj):
                return None
        return super().default(obj)

@raw_data_bp.route('/raw-data', methods=['GET'])
def get_raw_data():
    """
    Get raw data preview from CSV files
    Query params:
        type: 'fleetfuel' or 'efid'
    Returns:
        JSON with preview data (first 20 rows)
    """
    try:
        data_type = request.args.get('type', 'fleetfuel')
        
        # Validate data type
        if data_type not in ['fleetfuel', 'efid']:
            return Response(
                json.dumps({
                    'success': False,
                    'error': {'message': 'Invalid data type. Must be "fleetfuel" or "efid"'}
                }, cls=NanSafeJSONEncoder),
                mimetype='application/json',
                status=400
            )
        
        # Get file path
        if data_type == 'fleetfuel':
            filepath = os.path.join(Config.RAW_DATA_DIR, 'FleetFuel_Raw.csv')
        else:
            filepath = os.path.join(Config.RAW_DATA_DIR, 'EFID_Reference.csv')
        
        # Check if file exists
        if not os.path.exists(filepath):
            return Response(
                json.dumps({
                    'success': False,
                    'error': {'message': f'File not found: {filepath}'}
                }, cls=NanSafeJSONEncoder),
                mimetype='application/json',
                status=404
            )
        
        # Read CSV file
        df = pd.read_csv(filepath)
        
        # Clean the dataframe - replace NaN, Inf, -Inf with None
        df = df.replace([np.nan, np.inf, -np.inf], None)
        
        # Get preview (first 20 rows)
        preview_df = df.head(20)
        preview_data = preview_df.to_dict('records')
        
        # Get column information
        column_info = {}
        for col in df.columns:
            column_info[col] = {
                'type': str(df[col].dtype),
                'non_null_count': int(df[col].count())
            }
        
        # Prepare response
        response_data = {
            'success': True,
            'type': data_type,
            'rowCount': len(df),
            'columnCount': len(df.columns),
            'columns': list(df.columns),
            'columnInfo': column_info,
            'preview': preview_data
        }
        
        # Return JSON response using custom encoder
        return Response(
            json.dumps(response_data, cls=NanSafeJSONEncoder),
            mimetype='application/json'
        )
        
    except pd.errors.EmptyDataError:
        return Response(
            json.dumps({
                'success': False,
                'error': {'message': 'CSV file is empty'}
            }, cls=NanSafeJSONEncoder),
            mimetype='application/json',
            status=400
        )
    except Exception as e:
        print(f"Error in get_raw_data: {str(e)}")
        return Response(
            json.dumps({
                'success': False,
                'error': {'message': str(e)}
            }, cls=NanSafeJSONEncoder),
            mimetype='application/json',
            status=500
        )
