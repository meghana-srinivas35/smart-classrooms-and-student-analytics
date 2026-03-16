from flask import Blueprint, request, jsonify
from core.database import Database
from datetime import datetime
import json

results_bp = Blueprint('results', __name__)
db = Database()

class ResultsService:
    @staticmethod
    def bulk_publish_results(data):
        """Admin uploads bulk results for multiple students"""
        required_fields = ['semester', 'examType', 'students']
        if not all(field in data for field in required_fields):
            return {'error': 'Missing required fields'}, 400
        
        if not isinstance(data['students'], list) or len(data['students']) == 0:
            return {'error': 'Students data must be a non-empty array'}, 400
        
        published_count = 0
        errors = []
        
        for student_data in data['students']:
            try:
                # Validate student data
                if not all(k in student_data for k in ['enrollmentNumber', 'studentName', 'subjects']):
                    errors.append(f"Missing fields for student: {student_data.get('enrollmentNumber', 'Unknown')}")
                    continue
                
                result = {
                    'id': str(len(db.get_all('results')) + 1),
                    'enrollmentNumber': student_data['enrollmentNumber'],
                    'studentName': student_data['studentName'],
                    'semester': data['semester'],
                    'examType': data['examType'],
                    'subjects': student_data['subjects'],
                    'totalMarks': student_data.get('totalMarks', 0),
                    'percentage': student_data.get('percentage', 0),
                    'cgpa': student_data.get('cgpa', 0),
                    'publishDate': datetime.now().isoformat(),
                    'publishedBy': data.get('publishedBy', 'Admin'),
                    'status': 'published'
                }
                
                db.add('results', result)
                published_count += 1
                
            except Exception as e:
                errors.append(f"Error for {student_data.get('enrollmentNumber', 'Unknown')}: {str(e)}")
        
        return {
            'message': f'Successfully published results for {published_count} students',
            'published': published_count,
            'errors': errors
        }, 201
    
    @staticmethod
    def get_student_results(enrollment_number):
        """Get results for specific student by enrollment number"""
        results = db.get_all('results')
        student_results = [r for r in results if r.get('enrollmentNumber') == enrollment_number]
        return {'results': student_results}, 200
    
    @staticmethod
    def get_all_results():
        """Admin gets all published results"""
        return {'results': db.get_all('results')}, 200
    
    @staticmethod
    def delete_result(result_id):
        """Admin deletes a published result"""
        results = db.get_all('results')
        result = next((r for r in results if r.get('id') == result_id), None)
        
        if not result:
            return {'error': 'Result not found'}, 404
        
        results.remove(result)
        return {'message': 'Result deleted successfully'}, 200

# Routes
@results_bp.route('/api/results/bulk-publish', methods=['POST'])
def bulk_publish_results():
    """Admin publishes bulk results"""
    data = request.get_json()
    result, status = ResultsService.bulk_publish_results(data)
    return jsonify(result), status

@results_bp.route('/api/results/student/<enrollment_number>', methods=['GET'])
def get_student_results(enrollment_number):
    """Get results for specific student"""
    result, status = ResultsService.get_student_results(enrollment_number)
    return jsonify(result), status

@results_bp.route('/api/results', methods=['GET'])
def get_all_results():
    """Admin gets all results"""
    result, status = ResultsService.get_all_results()
    return jsonify(result), status

@results_bp.route('/api/results/<result_id>', methods=['DELETE'])
def delete_result(result_id):
    """Admin deletes result"""
    result, status = ResultsService.delete_result(result_id)
    return jsonify(result), status
