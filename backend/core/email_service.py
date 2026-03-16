import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
import random
import string

class EmailService:
    """Email service for sending credentials and notifications"""
    
    @staticmethod
    def generate_otp():
        """Generate 6-digit OTP"""
        return ''.join(random.choices(string.digits, k=6))
    
    @staticmethod
    def send_faculty_credentials(faculty_email, faculty_name, password):
        """Send login credentials to newly registered faculty"""
        
        # Email configuration (use environment variables in production)
        SMTP_SERVER = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
        SMTP_PORT = int(os.getenv('SMTP_PORT', 587))
        SENDER_EMAIL = os.getenv('SENDER_EMAIL', 'your-email@gmail.com')
        SENDER_PASSWORD = os.getenv('SENDER_PASSWORD', 'your-app-password')
        
        # Debug logging
        print(f"Email config - Server: {SMTP_SERVER}, Port: {SMTP_PORT}")
        print(f"Sender: {SENDER_EMAIL}, Password: {'*' * len(SENDER_PASSWORD) if SENDER_PASSWORD else 'NOT SET'}")
        print(f"Recipient: {faculty_email}, Name: {faculty_name}")
        
        try:
            # Create message
            message = MIMEMultipart('alternative')
            message['Subject'] = 'Welcome to Smart Classrooms Analytics - Your Login Credentials'
            message['From'] = SENDER_EMAIL
            message['To'] = faculty_email
            
            # HTML email body
            html_body = f"""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                    .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                    .header {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }}
                    .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                    .credentials {{ background: white; padding: 20px; border-left: 4px solid #667eea; margin: 20px 0; }}
                    .credential-item {{ margin: 10px 0; }}
                    .credential-label {{ font-weight: bold; color: #667eea; }}
                    .credential-value {{ font-family: monospace; background: #f0f0f0; padding: 5px 10px; border-radius: 4px; display: inline-block; }}
                    .footer {{ text-align: center; margin-top: 20px; color: #666; font-size: 12px; }}
                    .button {{ display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🎓 Welcome to Smart Classrooms Analytics</h1>
                    </div>
                    <div class="content">
                        <p>Dear <strong>{faculty_name}</strong>,</p>
                        
                        <p>Your faculty account has been successfully created! You can now access the Smart Classrooms Analytics portal.</p>
                        
                        <div class="credentials">
                            <h3>Your Login Credentials:</h3>
                            <div class="credential-item">
                                <span class="credential-label">Email:</span>
                                <span class="credential-value">{faculty_email}</span>
                            </div>
                            <div class="credential-item">
                                <span class="credential-label">Password:</span>
                                <span class="credential-value">{password}</span>
                            </div>
                        </div>
                        
                        <p><strong>⚠️ Important Security Notice:</strong></p>
                        <ul>
                            <li>Please change your password after your first login</li>
                            <li>Do not share your credentials with anyone</li>
                            <li>Keep this email secure or delete it after changing your password</li>
                        </ul>
                        
                        <center>
                            <a href="http://localhost:3000/login" class="button">Login to Portal</a>
                        </center>
                        
                        <p>If you have any questions or need assistance, please contact the system administrator.</p>
                        
                        <p>Best regards,<br>
                        <strong>Smart Classrooms Analytics Team</strong></p>
                    </div>
                    <div class="footer">
                        <p>This is an automated email. Please do not reply to this message.</p>
                        <p>&copy; 2024 Smart Classrooms Analytics. All rights reserved.</p>
                    </div>
                </div>
            </body>
            </html>
            """
            
            # Attach HTML body
            html_part = MIMEText(html_body, 'html')
            message.attach(html_part)
            
            # Send email
            with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
                server.starttls()
                server.login(SENDER_EMAIL, SENDER_PASSWORD)
                server.send_message(message)
            
            return True, "Email sent successfully"
            
        except Exception as e:
            print(f"Email sending failed: {str(e)}")
            return False, f"Email sending failed: {str(e)}"
    
    @staticmethod
    def send_student_welcome_email(student_email, student_name, password, student_id, section=None, department=None):
        """Send welcome email to newly registered students"""
        
        # Email configuration
        SMTP_SERVER = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
        SMTP_PORT = int(os.getenv('SMTP_PORT', 587))
        SENDER_EMAIL = os.getenv('SENDER_EMAIL', 'your-email@gmail.com')
        SENDER_PASSWORD = os.getenv('SENDER_PASSWORD', 'your-app-password')
        
        # Debug logging
        print(f"Sending student welcome email to: {student_email}")
        
        try:
            # Create message
            message = MIMEMultipart('alternative')
            message['Subject'] = 'Welcome to Smart Classrooms Analytics - Your Student Account'
            message['From'] = SENDER_EMAIL
            message['To'] = student_email
            
            # HTML email body
            html_body = f"""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                    .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                    .header {{ background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }}
                    .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                    .credentials {{ background: white; padding: 20px; border-left: 4px solid #3b82f6; margin: 20px 0; border-radius: 5px; }}
                    .credential-item {{ margin: 10px 0; }}
                    .credential-label {{ font-weight: bold; color: #3b82f6; }}
                    .credential-value {{ font-family: monospace; background: #f0f0f0; padding: 5px 10px; border-radius: 4px; display: inline-block; }}
                    .features {{ background: white; padding: 20px; margin: 20px 0; border-radius: 5px; }}
                    .feature-item {{ margin: 10px 0; padding: 10px; background: #f8fafc; border-radius: 5px; }}
                    .footer {{ text-align: center; margin-top: 20px; color: #666; font-size: 12px; }}
                    .button {{ display: inline-block; padding: 12px 30px; background: #3b82f6; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }}
                    .security-notice {{ background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 5px; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🎓 Welcome to Smart Classrooms Analytics</h1>
                        <p style="margin: 10px 0 0 0; opacity: 0.9;">Your Digital Learning Companion</p>
                    </div>
                    <div class="content">
                        <p>Dear <strong>{student_name}</strong>,</p>
                        
                        <p>Congratulations! Your student account has been successfully created. You now have access to our comprehensive Smart Classrooms Analytics platform.</p>
                        
                        <div class="credentials">
                            <h3>🔐 Your Login Credentials:</h3>
                            <div class="credential-item">
                                <span class="credential-label">Student ID:</span>
                                <span class="credential-value">{student_id}</span>
                            </div>
                            <div class="credential-item">
                                <span class="credential-label">Email:</span>
                                <span class="credential-value">{student_email}</span>
                            </div>
                            <div class="credential-item">
                                <span class="credential-label">Password:</span>
                                <span class="credential-value">{password}</span>
                            </div>
                            {f'<div class="credential-item"><span class="credential-label">Section:</span><span class="credential-value">{section}</span></div>' if section else ''}
                            {f'<div class="credential-item"><span class="credential-label">Department:</span><span class="credential-value">{department}</span></div>' if department else ''}
                        </div>
                        
                        <div class="features">
                            <h3>📚 What You Can Do:</h3>
                            <div class="feature-item">
                                <strong>📊 Track Attendance:</strong> Monitor your class attendance and maintain good academic standing
                            </div>
                            <div class="feature-item">
                                <strong>📝 Submit Assignments:</strong> Upload and submit assignments directly through the platform
                            </div>
                            <div class="feature-item">
                                <strong>📖 Access Resources:</strong> Download study materials, notes, and resources shared by teachers
                            </div>
                            <div class="feature-item">
                                <strong>📅 View Timetable:</strong> Check your class schedule and stay organized
                            </div>
                            <div class="feature-item">
                                <strong>📈 Performance Analytics:</strong> View your academic progress and performance insights
                            </div>
                            <div class="feature-item">
                                <strong>🤖 AI Assistant:</strong> Get help with academic questions using our built-in AI assistant
                            </div>
                        </div>
                        
                        <div class="security-notice">
                            <strong>⚠️ Important Security Guidelines:</strong>
                            <ul style="margin: 10px 0 0 0;">
                                <li><strong>Change your password</strong> after your first login</li>
                                <li><strong>Never share</strong> your credentials with anyone</li>
                                <li><strong>Log out</strong> when using shared computers</li>
                                <li><strong>Keep this email secure</strong> or delete it after changing your password</li>
                            </ul>
                        </div>
                        
                        <center>
                            <a href="http://localhost:3000/login" class="button">🚀 Login to Your Account</a>
                        </center>
                        
                        <p>Need help getting started? Contact your class teacher or the system administrator.</p>
                        
                        <p>We're excited to have you on board and wish you success in your academic journey!</p>
                        
                        <p>Best regards,<br>
                        <strong>Smart Classrooms Analytics Team</strong></p>
                    </div>
                    <div class="footer">
                        <p>This is an automated email. Please do not reply to this message.</p>
                        <p>&copy; 2024 Smart Classrooms Analytics. All rights reserved.</p>
                    </div>
                </div>
            </body>
            </html>
            """
            
            # Attach HTML body
            html_part = MIMEText(html_body, 'html')
            message.attach(html_part)
            
            # Send email
            with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
                server.starttls()
                server.login(SENDER_EMAIL, SENDER_PASSWORD)
                server.send_message(message)
            
            return True, "Student welcome email sent successfully"
            
        except Exception as e:
            print(f"Student welcome email sending failed: {str(e)}")
            return False, f"Email sending failed: {str(e)}"
    
    @staticmethod
    def send_otp_email(user_email, user_name, otp):
        """Send OTP for password reset"""
        
        SMTP_SERVER = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
        SMTP_PORT = int(os.getenv('SMTP_PORT', 587))
        SENDER_EMAIL = os.getenv('SENDER_EMAIL', 'your-email@gmail.com')
        SENDER_PASSWORD = os.getenv('SENDER_PASSWORD', 'your-app-password')
        
        try:
            message = MIMEMultipart('alternative')
            message['Subject'] = 'Password Reset OTP - Smart Classrooms Analytics'
            message['From'] = SENDER_EMAIL
            message['To'] = user_email
            
            html_body = f"""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                    .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                    .header {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }}
                    .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                    .otp-box {{ background: white; padding: 30px; text-align: center; border: 3px dashed #667eea; margin: 20px 0; border-radius: 10px; }}
                    .otp-code {{ font-size: 36px; font-weight: bold; color: #667eea; letter-spacing: 8px; font-family: monospace; }}
                    .warning {{ background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; }}
                    .footer {{ text-align: center; margin-top: 20px; color: #666; font-size: 12px; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🔐 Password Reset Request</h1>
                    </div>
                    <div class="content">
                        <p>Dear <strong>{user_name}</strong>,</p>
                        
                        <p>We received a request to reset your password. Use the OTP below to proceed:</p>
                        
                        <div class="otp-box">
                            <p style="margin: 0; color: #666; font-size: 14px;">Your OTP Code</p>
                            <div class="otp-code">{otp}</div>
                            <p style="margin: 10px 0 0 0; color: #999; font-size: 12px;">Valid for 10 minutes</p>
                        </div>
                        
                        <div class="warning">
                            <strong>⚠️ Security Notice:</strong>
                            <ul style="margin: 10px 0 0 0;">
                                <li>This OTP is valid for 10 minutes only</li>
                                <li>Do not share this OTP with anyone</li>
                                <li>If you didn't request this, please ignore this email</li>
                            </ul>
                        </div>
                        
                        <p>If you didn't request a password reset, your account is still secure and you can safely ignore this email.</p>
                        
                        <p>Best regards,<br>
                        <strong>Smart Classrooms Analytics Team</strong></p>
                    </div>
                    <div class="footer">
                        <p>This is an automated email. Please do not reply to this message.</p>
                        <p>&copy; 2024 Smart Classrooms Analytics. All rights reserved.</p>
                    </div>
                </div>
            </body>
            </html>
            """
            
            html_part = MIMEText(html_body, 'html')
            message.attach(html_part)
            
            with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
                server.starttls()
                server.login(SENDER_EMAIL, SENDER_PASSWORD)
                server.send_message(message)
            
            return True, "OTP sent successfully"
            
        except Exception as e:
            print(f"OTP email sending failed: {str(e)}")
    @staticmethod
    def send_query_resolution_email(user_email, user_name, original_query, resolution_message):
        """Send email when support query is resolved"""
        
        SMTP_SERVER = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
        SMTP_PORT = int(os.getenv('SMTP_PORT', 587))
        SENDER_EMAIL = os.getenv('SENDER_EMAIL', 'your-email@gmail.com')
        SENDER_PASSWORD = os.getenv('SENDER_PASSWORD', 'your-app-password')
        
        try:
            message = MIMEMultipart('alternative')
            message['Subject'] = 'Your Support Query Has Been Resolved - Smart Classrooms Analytics'
            message['From'] = SENDER_EMAIL
            message['To'] = user_email
            
            html_body = f"""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                    .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                    .header {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }}
                    .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                    .query-box {{ background: white; padding: 20px; border-left: 4px solid #667eea; margin: 20px 0; border-radius: 5px; }}
                    .resolution-box {{ background: #e8f5e9; padding: 20px; border-left: 4px solid #4caf50; margin: 20px 0; border-radius: 5px; }}
                    .footer {{ text-align: center; margin-top: 20px; color: #666; font-size: 12px; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>✅ Query Resolved</h1>
                    </div>
                    <div class="content">
                        <p>Dear <strong>{user_name}</strong>,</p>
                        
                        <p>Your support query has been resolved by our team.</p>
                        
                        <div class="query-box">
                            <h3>Your Query:</h3>
                            <p>{original_query}</p>
                        </div>
                        
                        <div class="resolution-box">
                            <h3>Resolution:</h3>
                            <p>{resolution_message if resolution_message else 'Your issue has been resolved. If you need further assistance, please submit a new query.'}</p>
                        </div>
                        
                        <p>If you have any further questions or concerns, please don't hesitate to contact us again.</p>
                        
                        <p>Best regards,<br>
                        <strong>Smart Classrooms Analytics Support Team</strong></p>
                    </div>
                    <div class="footer">
                        <p>This is an automated email. Please do not reply to this message.</p>
                        <p>&copy; 2024 Smart Classrooms Analytics. All rights reserved.</p>
                    </div>
                </div>
            </body>
            </html>
            """
            
            html_part = MIMEText(html_body, 'html')
            message.attach(html_part)
            
            with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
                server.starttls()
                server.login(SENDER_EMAIL, SENDER_PASSWORD)
                server.send_message(message)
            
            return True, "Resolution email sent successfully"
            
        except Exception as e:
            print(f"Resolution email sending failed: {str(e)}")
            return False, f"Email sending failed: {str(e)}"
