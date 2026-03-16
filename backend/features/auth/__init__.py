from flask import Blueprint, request, jsonify
from core.models import db, User
from core.email_service import EmailService
from datetime import datetime, timedelta

auth_bp = Blueprint('auth', __name__)
email_service = EmailService()

# Store OTPs temporarily (in production, use Redis or database)
otp_storage = {}

class AuthService:
    @staticmethod
    def login(email, password, role):
        """Authenticate user with email, password, and role"""
        # Find user by email
        user = User.query.filter_by(email=email).first()
        
        if not user:
            return {'error': 'Invalid credentials'}, 401
        
        # Verify password
        if user.password != password:
            return {'error': 'Invalid credentials'}, 401
        
        # Verify role matches
        if user.role != role:
            return {'error': f'Invalid role. Please select {user.role} role'}, 401
        
        # Check if account is active
        if user.status == 'inactive':
            return {'error': 'Account is inactive. Contact administrator'}, 403
        
        # Generate mock token (in production, use JWT)
        token = f"token-{user.id}-{user.role}"
        
        return {
            'message': 'Login successful',
            'user': user.to_dict(),
            'token': token
        }, 200
    
    @staticmethod
    def change_password_with_old(user_id, old_password, new_password):
        """Change password using old password verification"""
        user = User.query.get(user_id)
        
        if not user:
            return {'error': 'User not found'}, 404
        
        if user.password != old_password:
            return {'error': 'Old password is incorrect'}, 401
        
        if len(new_password) < 6:
            return {'error': 'New password must be at least 6 characters'}, 400
        
        user.password = new_password
        db.session.commit()
        return {'message': 'Password changed successfully'}, 200
    
    @staticmethod
    def request_otp(email):
        """Generate and send OTP to user email"""
        user = User.query.filter_by(email=email).first()
        
        if not user:
            return {'error': 'Email not found'}, 404
        
        # Generate OTP
        otp = email_service.generate_otp()
        
        # Store OTP with expiry (10 minutes)
        otp_storage[email] = {
            'otp': otp,
            'expiry': datetime.now() + timedelta(minutes=10),
            'user_id': user.id
        }
        
        # Send OTP email (optional)
        email_sent = False
        try:
            email_sent, message = email_service.send_otp_email(email, user.name, otp)
        except Exception as e:
            email_sent = False
            message = "Email not configured"
        
        if email_sent:
            return {'message': 'OTP sent to your email', 'emailSent': True}, 200
        else:
            return {'error': f'Email service not configured. Contact administrator.', 'emailSent': False}, 500
    
    @staticmethod
    def verify_otp_and_reset(email, otp, new_password):
        """Verify OTP and reset password"""
        if email not in otp_storage:
            return {'error': 'No OTP request found. Please request OTP first'}, 400
        
        stored_data = otp_storage[email]
        
        # Check if OTP expired
        if datetime.now() > stored_data['expiry']:
            del otp_storage[email]
            return {'error': 'OTP expired. Please request a new one'}, 400
        
        # Verify OTP
        if stored_data['otp'] != otp:
            return {'error': 'Invalid OTP'}, 401
        
        # Validate new password
        if len(new_password) < 6:
            return {'error': 'New password must be at least 6 characters'}, 400
        
        # Update password
        user = User.query.get(stored_data['user_id'])
        
        if user:
            user.password = new_password
            db.session.commit()
            del otp_storage[email]  # Clear OTP after successful reset
            return {'message': 'Password reset successfully'}, 200
        
        return {'error': 'User not found'}, 404

# Routes
@auth_bp.route('/api/auth/login', methods=['POST'])
def login():
    """Login endpoint"""
    data = request.get_json()
    
    email = data.get('email')
    password = data.get('password')
    role = data.get('role')
    
    if not all([email, password, role]):
        return jsonify({'error': 'Email, password, and role are required'}), 400
    
    result, status = AuthService.login(email, password, role)
    return jsonify(result), status

@auth_bp.route('/api/auth/change-password', methods=['POST'])
def change_password():
    """Change password with old password verification"""
    data = request.get_json()
    
    user_id = data.get('userId')
    old_password = data.get('oldPassword')
    new_password = data.get('newPassword')
    
    if not all([user_id, old_password, new_password]):
        return jsonify({'error': 'User ID, old password, and new password are required'}), 400
    
    result, status = AuthService.change_password_with_old(user_id, old_password, new_password)
    return jsonify(result), status

@auth_bp.route('/api/auth/request-otp', methods=['POST'])
def request_otp():
    """Request OTP for password reset"""
    data = request.get_json()
    email = data.get('email')
    
    if not email:
        return jsonify({'error': 'Email is required'}), 400
    
    result, status = AuthService.request_otp(email)
    return jsonify(result), status

@auth_bp.route('/api/auth/reset-password', methods=['POST'])
def reset_password():
    """Reset password using OTP"""
    data = request.get_json()
    
    email = data.get('email')
    otp = data.get('otp')
    new_password = data.get('newPassword')
    
    if not all([email, otp, new_password]):
        return jsonify({'error': 'Email, OTP, and new password are required'}), 400
    
    result, status = AuthService.verify_otp_and_reset(email, otp, new_password)
    return jsonify(result), status
