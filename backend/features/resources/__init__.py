"""
Resources Feature Module
Self-contained module for resource management
"""
from flask import Blueprint, request, jsonify
from core.models import db, Resource
from datetime import datetime
import traceback

# Blueprint
resources_bp = Blueprint('resources', __name__, url_prefix='/api/resources')

# Service Layer
class ResourceService:
    @staticmethod
    def get_all_resources(section=None, semester=None):
        """Get all resources with optional filters"""
        try:
            query = Resource.query
            if section:
                query = query.filter_by(section=section)
            if semester:
                query = query.filter_by(semester=semester)
            resources = query.order_by(Resource.created_at.desc()).all()
            return [r.to_dict() for r in resources]
        except Exception as e:
            print(f"Error fetching resources: {e}")
            return []
    
    @staticmethod
    def get_resource_by_id(resource_id):
        """Get resource by ID"""
        try:
            resource = Resource.query.get(resource_id)
            return resource.to_dict() if resource else None
        except Exception as e:
            print(f"Error fetching resource: {e}")
            return None
    
    @staticmethod
    def get_resources_by_subject(subject, section=None):
        """Get resources for a specific subject"""
        try:
            query = Resource.query.filter_by(subject=subject)
            if section:
                query = query.filter_by(section=section)
            resources = query.all()
            return [r.to_dict() for r in resources]
        except Exception as e:
            print(f"Error fetching resources by subject: {e}")
            return []
    
    @staticmethod
    def create_resource(data):
        """Create new resource"""
        try:
            resource = Resource(
                subject=data['subject'],
                title=data['title'],
                description=data.get('description'),
                file_url=data['fileUrl'],
                file_type=data.get('fileType'),
                uploaded_by=data.get('uploadedBy'),
                section=data.get('section'),
                semester=data.get('semester')
            )
            db.session.add(resource)
            db.session.commit()
            return resource.to_dict()
        except Exception as e:
            db.session.rollback()
            print(f"Error creating resource: {e}")
            print(traceback.format_exc())
            raise
    
    @staticmethod
    def update_resource(resource_id, data):
        """Update existing resource"""
        try:
            resource = Resource.query.get(resource_id)
            if not resource:
                return None
            
            if 'subject' in data:
                resource.subject = data['subject']
            if 'title' in data:
                resource.title = data['title']
            if 'description' in data:
                resource.description = data['description']
            if 'fileUrl' in data:
                resource.file_url = data['fileUrl']
            if 'fileType' in data:
                resource.file_type = data['fileType']
            if 'section' in data:
                resource.section = data['section']
            if 'semester' in data:
                resource.semester = data['semester']
            
            db.session.commit()
            return resource.to_dict()
        except Exception as e:
            db.session.rollback()
            print(f"Error updating resource: {e}")
            raise
    
    @staticmethod
    def delete_resource(resource_id):
        """Delete a resource"""
        try:
            resource = Resource.query.get(resource_id)
            if resource:
                db.session.delete(resource)
                db.session.commit()
                return True
            return False
        except Exception as e:
            db.session.rollback()
            print(f"Error deleting resource: {e}")
            return False

# Routes
@resources_bp.route('', methods=['GET'])
def get_resources():
    """Get all resources"""
    try:
        section = request.args.get('section')
        semester = request.args.get('semester', type=int)
        resources = ResourceService.get_all_resources(section, semester)
        return jsonify({'success': True, 'resources': resources}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@resources_bp.route('/<int:resource_id>', methods=['GET'])
def get_resource(resource_id):
    """Get resource by ID"""
    try:
        resource = ResourceService.get_resource_by_id(resource_id)
        if resource:
            return jsonify({'success': True, 'resource': resource}), 200
        return jsonify({'success': False, 'error': 'Resource not found'}), 404
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@resources_bp.route('/subject/<subject>', methods=['GET'])
def get_resources_by_subject(subject):
    """Get resources for a specific subject"""
    try:
        section = request.args.get('section')
        resources = ResourceService.get_resources_by_subject(subject, section)
        return jsonify({'success': True, 'resources': resources}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@resources_bp.route('', methods=['POST'])
def create_resource():
    """Create new resource"""
    try:
        data = request.json
        if not data or 'subject' not in data or 'title' not in data or 'fileUrl' not in data:
            return jsonify({'success': False, 'error': 'Missing required fields'}), 400
        
        resource = ResourceService.create_resource(data)
        return jsonify({
            'success': True,
            'message': 'Resource created successfully',
            'resource': resource
        }), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@resources_bp.route('/<int:resource_id>', methods=['PUT'])
def update_resource(resource_id):
    """Update existing resource"""
    try:
        data = request.json
        resource = ResourceService.update_resource(resource_id, data)
        if resource:
            return jsonify({
                'success': True,
                'message': 'Resource updated successfully',
                'resource': resource
            }), 200
        return jsonify({'success': False, 'error': 'Resource not found'}), 404
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@resources_bp.route('/<int:resource_id>', methods=['DELETE'])
def delete_resource(resource_id):
    """Delete a resource"""
    try:
        success = ResourceService.delete_resource(resource_id)
        if success:
            return jsonify({'success': True, 'message': 'Resource deleted successfully'}), 200
        return jsonify({'success': False, 'error': 'Resource not found'}), 404
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500
