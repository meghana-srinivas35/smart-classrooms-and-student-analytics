"""
Analytics Feature Module
Self-contained module for analytics and predictions
"""
from flask import Blueprint, jsonify
import random
from core.database import db

# Blueprint
analytics_bp = Blueprint('analytics', __name__, url_prefix='/api/analytics')

# Service Layer
class AnalyticsService:
    @staticmethod
    def calculate_overall_analytics():
        """Calculate overall analytics"""
        attendance_data = db.get_all('attendance')
        performance_data = db.get_all('performance')
        
        # Attendance calculations
        if attendance_data:
            present_count = len([a for a in attendance_data if a['status'] == 'present'])
            attendance_rate = (present_count / len(attendance_data)) * 100
            unique_students = len(set(a['student_id'] for a in attendance_data))
        else:
            attendance_rate = 85.5
            unique_students = 25
        
        # Performance calculations
        if performance_data:
            avg_score = sum(p['score'] for p in performance_data) / len(performance_data)
        else:
            avg_score = 78.3
        
        return {
            'attendance_rate': round(attendance_rate, 2),
            'average_score': round(avg_score, 2),
            'total_students': unique_students
        }
    
    @staticmethod
    def predict_performance():
        """Predict student performance using mock AI"""
        predictions = [
            'High Performance',
            'Needs Attention',
            'Average Performance',
            'Excellent Progress'
        ]
        
        return {
            'prediction': random.choice(predictions),
            'confidence': round(random.uniform(0.7, 0.95), 2),
            'suggestions': [
                'Focus on regular attendance',
                'Complete assignments on time',
                'Participate actively in class discussions'
            ]
        }
    
    @staticmethod
    def get_student_analytics(student_id):
        """Get analytics for a specific student"""
        attendance = db.get_all('attendance')
        performance = db.get_all('performance')
        
        student_attendance = [a for a in attendance if a['student_id'] == student_id]
        student_performance = [p for p in performance if p['student_id'] == student_id]
        
        # Calculate attendance rate
        if student_attendance:
            present = len([a for a in student_attendance if a['status'] == 'present'])
            attendance_rate = round((present / len(student_attendance)) * 100, 2)
        else:
            attendance_rate = 0
        
        # Calculate average score
        if student_performance:
            avg_score = round(sum(p['score'] for p in student_performance) / len(student_performance), 2)
        else:
            avg_score = 0
        
        return {
            'student_id': student_id,
            'attendance_rate': attendance_rate,
            'average_score': avg_score,
            'total_classes': len(student_attendance),
            'total_assessments': len(student_performance)
        }

# Routes
@analytics_bp.route('', methods=['GET'])
def get_analytics():
    """Get overall analytics"""
    data = AnalyticsService.calculate_overall_analytics()
    return jsonify({'success': True, 'data': data}), 200

@analytics_bp.route('/predict-performance', methods=['GET'])
def predict_performance():
    """Predict student performance"""
    prediction = AnalyticsService.predict_performance()
    return jsonify({'success': True, 'data': prediction}), 200

@analytics_bp.route('/student/<student_id>', methods=['GET'])
def get_student_analytics(student_id):
    """Get analytics for a specific student"""
    data = AnalyticsService.get_student_analytics(student_id)
    return jsonify({'success': True, 'data': data}), 200
