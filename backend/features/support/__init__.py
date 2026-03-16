from flask import Blueprint, request, jsonify
from core.database import Database
from core.email_service import EmailService
from datetime import datetime

support_bp = Blueprint('support', __name__)
db = Database()
email_service = EmailService()

class SupportService:
    @staticmethod
    def submit_query(data):
        """Submit support query"""
        required_fields = ['name', 'email', 'message']
        if not all(field in data for field in required_fields):
            return {'error': 'Missing required fields'}, 400
        
        query = {
            'id': str(len(db.get_all('support_queries')) + 1),
            'name': data['name'],
            'email': data['email'],
            'role': data.get('role', 'Unknown'),
            'message': data['message'],
            'status': 'pending',
            'submittedAt': datetime.now().isoformat()
        }
        
        db.add('support_queries', query)
        return {'message': 'Query submitted successfully', 'query': query}, 201
    
    @staticmethod
    def get_all_queries():
        """Get all support queries"""
        queries = db.get_all('support_queries')
        return {'queries': queries}, 200
    
    @staticmethod
    def update_query_status(query_id, status, resolution_message=''):
        """Update query status, send email, and delete if resolved"""
        queries = db.get_all('support_queries')
        query = next((q for q in queries if q.get('id') == query_id), None)
        
        if not query:
            return {'error': 'Query not found'}, 404
        
        # Send email notification if resolved
        email_sent = False
        if status == 'resolved':
            email_sent, _ = email_service.send_query_resolution_email(
                query['email'],
                query['name'],
                query['message'],
                resolution_message
            )
            # Delete query after sending email
            queries.remove(query)
        else:
            query['status'] = status
        
        return {
            'message': 'Query resolved and deleted' if status == 'resolved' else 'Query status updated',
            'emailSent': email_sent
        }, 200
    
    @staticmethod
    def delete_query(query_id):
        """Delete support query"""
        queries = db.get_all('support_queries')
        query = next((q for q in queries if q.get('id') == query_id), None)
        
        if not query:
            return {'error': 'Query not found'}, 404
        
        queries.remove(query)
        return {'message': 'Query deleted successfully'}, 200

# Routes
@support_bp.route('/api/support/submit', methods=['POST'])
def submit_query():
    """Submit support query"""
    data = request.get_json()
    result, status = SupportService.submit_query(data)
    return jsonify(result), status

@support_bp.route('/api/support/queries', methods=['GET'])
def get_queries():
    """Get all support queries"""
    result, status = SupportService.get_all_queries()
    return jsonify(result), status

@support_bp.route('/api/support/queries/<query_id>/status', methods=['PUT'])
def update_status(query_id):
    """Update query status"""
    data = request.get_json()
    status_value = data.get('status', 'pending')
    resolution_message = data.get('resolutionMessage', '')
    result, status = SupportService.update_query_status(query_id, status_value, resolution_message)
    return jsonify(result), status

@support_bp.route('/api/support/queries/<query_id>', methods=['DELETE'])
def delete_query(query_id):
    """Delete query"""
    result, status = SupportService.delete_query(query_id)
    return jsonify(result), status
