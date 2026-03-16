"""
Assignments Feature Module
Complete CRUD for assignments and submissions
"""
from flask import Blueprint, request, jsonify
from core.models import db, Assignment, AssignmentSubmission
from datetime import datetime
import traceback

assignments_bp = Blueprint('assignments', __name__, url_prefix='/api/assignments')

class AssignmentService:
    @staticmethod
    def get_all_assignments(section=None, subject=None, created_by=None):
        try:
            query = Assignment.query
            if section:
                query = query.filter_by(section=section)
            if subject:
                query = query.filter_by(subject=subject)
            if created_by:
                query = query.filter_by(created_by=created_by)
            assignments = query.order_by(Assignment.created_at.desc()).all()
            return [a.to_dict() for a in assignments]
        except Exception as e:
            print(f"Error fetching assignments: {e}")
            return []
    
    @staticmethod
    def create_assignment(data):
        try:
            due_date = None
            if 'dueDate' in data and data['dueDate']:
                due_date = datetime.fromisoformat(data['dueDate'].replace('Z', '+00:00'))
            
            assignment = Assignment(
                title=data['title'],
                description=data.get('description'),
                subject=data['subject'],
                section=data.get('section'),
                semester=data.get('semester'),
                due_date=due_date,
                total_marks=data.get('totalMarks'),
                created_by=data.get('createdBy'),
                status='active'
            )
            db.session.add(assignment)
            db.session.commit()
            return assignment.to_dict()
        except Exception as e:
            db.session.rollback()
            print(f"Error creating assignment: {e}")
            raise
    
    @staticmethod
    def submit_assignment(data):
        try:
            submission = AssignmentSubmission(
                assignment_id=data['assignmentId'],
                student_id=data['studentId'],
                submission_text=data.get('submissionText'),
                file_url=data.get('fileUrl'),
                status='submitted'
            )
            db.session.add(submission)
            db.session.commit()
            return submission.to_dict()
        except Exception as e:
            db.session.rollback()
            print(f"Error submitting assignment: {e}")
            raise
    
    @staticmethod
    def get_submissions(assignment_id=None, student_id=None):
        try:
            query = AssignmentSubmission.query
            if assignment_id:
                query = query.filter_by(assignment_id=assignment_id)
            if student_id:
                query = query.filter_by(student_id=student_id)
            submissions = query.order_by(AssignmentSubmission.submitted_at.desc()).all()
            return [s.to_dict() for s in submissions]
        except Exception as e:
            print(f"Error fetching submissions: {e}")
            return []

@assignments_bp.route('', methods=['GET'])
def get_assignments():
    try:
        section = request.args.get('section')
        subject = request.args.get('subject')
        created_by = request.args.get('createdBy')
        assignments = AssignmentService.get_all_assignments(section, subject, created_by)
        return jsonify({'success': True, 'assignments': assignments}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@assignments_bp.route('', methods=['POST'])
def create_assignment():
    try:
        data = request.json
        if not data or 'title' not in data or 'subject' not in data:
            return jsonify({'success': False, 'error': 'Missing required fields'}), 400
        
        assignment = AssignmentService.create_assignment(data)
        return jsonify({'success': True, 'assignment': assignment}), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@assignments_bp.route('/submit', methods=['POST'])
def submit_assignment():
    try:
        data = request.json
        if not data or 'assignmentId' not in data or 'studentId' not in data:
            return jsonify({'success': False, 'error': 'Missing required fields'}), 400
        
        submission = AssignmentService.submit_assignment(data)
        return jsonify({'success': True, 'submission': submission}), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@assignments_bp.route('/submissions', methods=['GET'])
def get_submissions():
    try:
        assignment_id = request.args.get('assignmentId', type=int)
        student_id = request.args.get('studentId')
        submissions = AssignmentService.get_submissions(assignment_id, student_id)
        return jsonify({'success': True, 'submissions': submissions}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500
