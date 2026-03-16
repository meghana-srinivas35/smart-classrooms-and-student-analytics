"""
Attendance Feature Module
Self-contained module for attendance management
"""
from flask import Blueprint, request, jsonify
from datetime import datetime, date
from core.models import db, Attendance
import traceback

# Blueprint
attendance_bp = Blueprint('attendance', __name__, url_prefix='/api/attendance')

# Service Layer
class AttendanceService:
    @staticmethod
    def record_attendance(student_id, subject, status='present', marked_by=None, attendance_date=None):
        """Record student attendance"""
        try:
            if attendance_date is None:
                attendance_date = date.today()
            elif isinstance(attendance_date, str):
                attendance_date = datetime.strptime(attendance_date, '%Y-%m-%d').date()
            
            # Check if attendance already exists for this date
            existing = Attendance.query.filter_by(
                student_id=student_id,
                subject=subject,
                date=attendance_date
            ).first()
            
            if existing:
                existing.status = status
                existing.marked_by = marked_by
                db.session.commit()
                return existing.to_dict()
            
            # Create new attendance record
            record = Attendance(
                student_id=student_id,
                subject=subject,
                date=attendance_date,
                status=status,
                marked_by=marked_by
            )
            db.session.add(record)
            db.session.commit()
            return record.to_dict()
        except Exception as e:
            db.session.rollback()
            print(f"Error recording attendance: {e}")
            print(traceback.format_exc())
            raise
    
    @staticmethod
    def get_student_attendance(student_id, subject=None):
        """Get attendance for a specific student"""
        try:
            query = Attendance.query.filter_by(student_id=student_id)
            if subject:
                query = query.filter_by(subject=subject)
            attendance = query.order_by(Attendance.date.desc()).all()
            return [a.to_dict() for a in attendance]
        except Exception as e:
            print(f"Error fetching attendance: {e}")
            return []
    
    @staticmethod
    def calculate_attendance_rate(student_id, subject=None):
        """Calculate attendance rate for a student"""
        try:
            query = Attendance.query.filter_by(student_id=student_id)
            if subject:
                query = query.filter_by(subject=subject)
            
            all_records = query.all()
            if not all_records:
                return 0
            
            present = len([a for a in all_records if a.status == 'present'])
            return round((present / len(all_records)) * 100, 2)
        except Exception as e:
            print(f"Error calculating attendance rate: {e}")
            return 0
    
    @staticmethod
    def get_all_attendance():
        """Get all attendance records"""
        try:
            attendance = Attendance.query.order_by(Attendance.date.desc()).all()
            return [a.to_dict() for a in attendance]
        except Exception as e:
            print(f"Error fetching all attendance: {e}")
            return []
    
    @staticmethod
    def delete_attendance(attendance_id):
        """Delete attendance record"""
        try:
            record = Attendance.query.get(attendance_id)
            if record:
                db.session.delete(record)
                db.session.commit()
                return True
            return False
        except Exception as e:
            db.session.rollback()
            print(f"Error deleting attendance: {e}")
            return False

# Routes
@attendance_bp.route('', methods=['POST'])
def record_attendance():
    """Record student attendance"""
    try:
        data = request.json
        
        if not data or 'student_id' not in data or 'subject' not in data:
            return jsonify({'success': False, 'error': 'Missing required fields'}), 400
        
        record = AttendanceService.record_attendance(
            data['student_id'],
            data['subject'],
            data.get('status', 'present'),
            data.get('marked_by'),
            data.get('date')
        )
        
        return jsonify({'success': True, 'data': record}), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@attendance_bp.route('/<student_id>', methods=['GET'])
def get_attendance(student_id):
    """Get attendance for a specific student"""
    try:
        subject = request.args.get('subject')
        attendance = AttendanceService.get_student_attendance(student_id, subject)
        rate = AttendanceService.calculate_attendance_rate(student_id, subject)
        
        return jsonify({
            'success': True,
            'data': {
                'attendance': attendance,
                'rate': rate
            }
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@attendance_bp.route('/<student_id>/rate', methods=['GET'])
def get_attendance_rate(student_id):
    """Get attendance rate for a student"""
    try:
        subject = request.args.get('subject')
        rate = AttendanceService.calculate_attendance_rate(student_id, subject)
        return jsonify({'success': True, 'rate': rate}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@attendance_bp.route('/all', methods=['GET'])
def get_all_attendance():
    """Get all attendance records"""
    try:
        attendance = AttendanceService.get_all_attendance()
        return jsonify({'success': True, 'data': attendance}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@attendance_bp.route('/<int:attendance_id>', methods=['DELETE'])
def delete_attendance(attendance_id):
    """Delete attendance record"""
    try:
        success = AttendanceService.delete_attendance(attendance_id)
        if success:
            return jsonify({'success': True, 'message': 'Attendance deleted'}), 200
        return jsonify({'success': False, 'error': 'Attendance not found'}), 404
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500
