"""
Timetable Feature Module
Self-contained module for timetable management
"""
from flask import Blueprint, request, jsonify
from core.database import db

# Blueprint
timetable_bp = Blueprint('timetable', __name__, url_prefix='/api/timetable')

# Service Layer
class TimetableService:
    @staticmethod
    def get_timetable(division):
        """Get timetable for a division"""
        return db.get_by_key('timetables', division) or []
    
    @staticmethod
    def upload_timetable_image(division, image):
        """Upload timetable image"""
        if not division or not image:
            return None
        db.update('timetable_images', division, image)
        return True
    
    @staticmethod
    def get_timetable_image(division):
        """Get timetable image for a division"""
        return db.get_by_key('timetable_images', division)
    
    @staticmethod
    def get_all_divisions():
        """Get all available divisions"""
        timetables = db.get_all('timetables')
        if isinstance(timetables, dict):
            return list(timetables.keys())
        return []

# Routes
@timetable_bp.route('/<division>', methods=['GET'])
def get_timetable(division):
    """Get timetable for a division"""
    timetable = TimetableService.get_timetable(division)
    return jsonify({'success': True, 'timetable': timetable}), 200

@timetable_bp.route('/upload-image', methods=['POST'])
def upload_timetable_image():
    """Upload timetable image"""
    data = request.json
    division = data.get('division')
    image = data.get('image')
    
    result = TimetableService.upload_timetable_image(division, image)
    
    if result:
        return jsonify({'success': True, 'message': f'Timetable uploaded for {division}'}), 201
    return jsonify({'success': False, 'message': 'Division and image required'}), 400

@timetable_bp.route('/image/<division>', methods=['GET'])
def get_timetable_image(division):
    """Get timetable image for a division"""
    image = TimetableService.get_timetable_image(division)
    
    if image:
        return jsonify({'success': True, 'image': image}), 200
    return jsonify({'success': False, 'message': 'No timetable found'}), 404

@timetable_bp.route('/divisions', methods=['GET'])
def get_divisions():
    """Get all divisions"""
    divisions = TimetableService.get_all_divisions()
    return jsonify({'success': True, 'divisions': divisions}), 200
