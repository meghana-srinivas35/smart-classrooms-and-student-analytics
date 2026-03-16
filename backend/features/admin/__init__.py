from flask import Blueprint, request, jsonify
from core.models import db, User
from core.email_service import EmailService
import traceback

admin_bp = Blueprint('admin', __name__)
email_service = EmailService()

class AdminService:
    @staticmethod
    def get_all_users():
        """Get all users (students, teachers, admins)"""
        try:
            users = User.query.all()
            return {'users': [u.to_dict() for u in users]}, 200
        except Exception as e:
            print(f"Error fetching users: {str(e)}")
            print(f"Traceback: {traceback.format_exc()}")
            return {'error': f'Database error: {str(e)}', 'users': []}, 500
    
    @staticmethod
    def get_user(user_id):
        """Get single user by ID"""
        try:
            user = User.query.get(user_id)
            if not user:
                return {'error': 'User not found'}, 404
            return {'success': True, 'data': user.to_dict()}, 200
        except Exception as e:
            print(f"Error fetching user: {str(e)}")
            return {'error': f'Database error: {str(e)}'}, 500
    
    @staticmethod
    def create_user(data):
        """Create new user (student, teacher, or admin)"""
        try:
            required_fields = ['name', 'email', 'password', 'role']
            if not all(field in data for field in required_fields):
                return {'error': 'Missing required fields'}, 400
            
            # Check if email already exists
            existing = User.query.filter_by(email=data['email']).first()
            if existing:
                return {'error': 'Email already registered'}, 409
            
            # Create user account
            user = User(
                name=data['name'],
                email=data['email'],
                password=data['password'],
                role=data['role'],
                department=data.get('department'),
                section=data.get('section'),
                subject=data.get('subject'),
                semester=data.get('semester'),
                enrollment_number=data.get('enrollmentNumber'),
                employee_id=data.get('employeeId'),
                status='active'
            )
            
            db.session.add(user)
            db.session.commit()
            
            # Send welcome email based on role
            email_sent = False
            email_message = ""
            
            try:
                if user.role == 'student':
                    email_sent, email_message = email_service.send_student_welcome_email(
                        user.email,
                        user.name,
                        data['password'],
                        str(user.id),
                        user.section,
                        user.department
                    )
                elif user.role == 'teacher':
                    email_sent, email_message = email_service.send_faculty_credentials(
                        user.email,
                        user.name,
                        data['password']
                    )
                print(f"Email result: {email_sent}, Message: {email_message}")
            except Exception as e:
                print(f"Email exception: {str(e)}")
                email_sent = False
                email_message = f"Email service error: {str(e)}"
            
            response_message = f'{user.role.capitalize()} created successfully'
            if email_sent:
                response_message += ' and welcome email sent'
            else:
                response_message += f' but email failed: {email_message}'
            
            return {
                'message': response_message,
                'user': user.to_dict(),
                'emailSent': email_sent
            }, 201
        except Exception as e:
            db.session.rollback()
            print(f"Error creating user: {str(e)}")
            print(f"Traceback: {traceback.format_exc()}")
            return {'error': f'Database error: {str(e)}'}, 500
    
    @staticmethod
    def update_user(user_id, data):
        """Update user details"""
        try:
            user = User.query.get(user_id)
            
            if not user:
                return {'error': 'User not found'}, 404
            
            # Update fields
            if 'name' in data:
                user.name = data['name']
            if 'email' in data:
                # Check if new email already exists
                existing = User.query.filter_by(email=data['email']).first()
                if existing and existing.id != user.id:
                    return {'error': 'Email already exists'}, 409
                user.email = data['email']
            if 'role' in data:
                user.role = data['role']
            if 'department' in data:
                user.department = data['department']
            if 'section' in data:
                user.section = data['section']
            if 'subject' in data:
                user.subject = data['subject']
            if 'semester' in data:
                user.semester = data['semester']
            if 'password' in data:
                user.password = data['password']
            if 'status' in data:
                user.status = data['status']
            if 'profilePicture' in data:
                user.profile_picture = data['profilePicture']
            
            db.session.commit()
            
            return {
                'message': 'User updated successfully',
                'user': user.to_dict()
            }, 200
        except Exception as e:
            db.session.rollback()
            print(f"Error updating user: {str(e)}")
            print(f"Traceback: {traceback.format_exc()}")
            return {'error': f'Database error: {str(e)}'}, 500
    
    @staticmethod
    def delete_user(user_id):
        """Delete user account"""
        user = User.query.get(user_id)
        
        if not user:
            return {'error': 'User not found'}, 404
        
        db.session.delete(user)
        db.session.commit()
        return {'message': 'User deleted successfully'}, 200
    
    @staticmethod
    def register_faculty(data):
        """Register new faculty account"""
        required_fields = ['name', 'email', 'password', 'department', 'employeeId']
        if not all(field in data for field in required_fields):
            return {'error': 'Missing required fields'}, 400
        
        # Check if email already exists
        existing = User.query.filter_by(email=data['email']).first()
        if existing:
            return {'error': 'Email already registered'}, 409
        
        # Create faculty account
        faculty = User(
            name=data['name'],
            email=data['email'],
            password=data['password'],  # In production, hash this!
            role='teacher',
            department=data['department'],
            employee_id=data['employeeId'],
            status='active'
        )
        
        db.session.add(faculty)
        db.session.commit()
        
        # Send credentials email
        try:
            email_sent, email_message = email_service.send_faculty_credentials(
                faculty.email,
                faculty.name,
                data['password']
            )
            print(f"Email result: {email_sent}, Message: {email_message}")
        except Exception as e:
            print(f"Email exception: {str(e)}")
            print(f"Traceback: {traceback.format_exc()}")
            email_sent = False
            email_message = f"Email service error: {str(e)}"
        
        response_message = 'Faculty registered successfully'
        if email_sent:
            response_message += ' and credentials sent to email'
        else:
            response_message += f' but email failed: {email_message}'
        
        return {
            'message': response_message,
            'faculty': faculty.to_dict(),
            'emailSent': email_sent
        }, 201
    
    @staticmethod
    def get_all_faculty():
        """Get all faculty members"""
        faculty = User.query.filter_by(role='teacher').all()
        return {'faculty': [f.to_dict() for f in faculty]}, 200
    
    @staticmethod
    def delete_faculty(faculty_id):
        """Delete faculty account"""
        faculty = User.query.filter_by(id=faculty_id, role='teacher').first()
        
        if not faculty:
            return {'error': 'Faculty not found'}, 404
        
        db.session.delete(faculty)
        db.session.commit()
        return {'message': 'Faculty deleted successfully'}, 200

# Routes
@admin_bp.route('/api/admin/users', methods=['GET'])
def get_all_users():
    """Get all users"""
    result, status = AdminService.get_all_users()
    return jsonify(result), status

@admin_bp.route('/api/admin/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    """Get single user"""
    result, status = AdminService.get_user(user_id)
    return jsonify(result), status

@admin_bp.route('/api/admin/users', methods=['POST'])
def create_user():
    """Create new user"""
    data = request.get_json()
    result, status = AdminService.create_user(data)
    return jsonify(result), status

@admin_bp.route('/api/admin/users/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    """Update user"""
    data = request.get_json()
    result, status = AdminService.update_user(user_id, data)
    return jsonify(result), status

@admin_bp.route('/api/admin/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    """Delete user"""
    result, status = AdminService.delete_user(user_id)
    return jsonify(result), status

@admin_bp.route('/api/admin/faculty/register', methods=['POST'])
def register_faculty():
    """Register new faculty account"""
    data = request.get_json()
    result, status = AdminService.register_faculty(data)
    return jsonify(result), status

@admin_bp.route('/api/admin/faculty', methods=['GET'])
def get_faculty():
    """Get all faculty members"""
    result, status = AdminService.get_all_faculty()
    return jsonify(result), status

@admin_bp.route('/api/admin/faculty/<faculty_id>', methods=['DELETE'])
def delete_faculty(faculty_id):
    """Delete faculty account"""
    result, status = AdminService.delete_faculty(faculty_id)
    return jsonify(result), status
