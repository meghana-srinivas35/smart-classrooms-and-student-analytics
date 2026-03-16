"""
Database Models
SQLAlchemy ORM models for MySQL database
"""
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False)  # student, teacher, admin
    section = db.Column(db.String(50))  # For students: single section, For teachers: comma-separated sections
    semester = db.Column(db.Integer)
    enrollment_number = db.Column(db.String(50))
    department = db.Column(db.String(100))
    employee_id = db.Column(db.String(50))
    subject = db.Column(db.String(100))  # For teachers: primary subject they teach
    status = db.Column(db.String(20), default='active')
    profile_picture = db.Column(db.Text)  # Base64 encoded image
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': str(self.id),
            'name': self.name,
            'email': self.email,
            'role': self.role,
            'section': self.section,
            'semester': self.semester,
            'enrollmentNumber': self.enrollment_number,
            'department': self.department,
            'employeeId': self.employee_id,
            'subject': self.subject,
            'status': self.status,
            'profilePicture': self.profile_picture,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Attendance(db.Model):
    __tablename__ = 'attendance'
    
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.String(50), nullable=False)
    subject = db.Column(db.String(100), nullable=False)
    date = db.Column(db.Date, nullable=False)
    status = db.Column(db.String(20), nullable=False)  # present, absent, late
    marked_by = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'student_id': self.student_id,
            'subject': self.subject,
            'date': self.date.isoformat() if self.date else None,
            'status': self.status,
            'marked_by': self.marked_by
        }

class Timetable(db.Model):
    __tablename__ = 'timetables'
    
    id = db.Column(db.Integer, primary_key=True)
    division = db.Column(db.String(50), nullable=False)
    day = db.Column(db.String(20), nullable=False)
    time_slot = db.Column(db.String(50), nullable=False)
    subject = db.Column(db.String(100), nullable=False)
    teacher = db.Column(db.String(100))
    room = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'division': self.division,
            'day': self.day,
            'time_slot': self.time_slot,
            'subject': self.subject,
            'teacher': self.teacher,
            'room': self.room
        }

class TimetableImage(db.Model):
    __tablename__ = 'timetable_images'
    
    id = db.Column(db.Integer, primary_key=True)
    division = db.Column(db.String(50), unique=True, nullable=False)
    image_data = db.Column(db.Text, nullable=False)  # Base64 encoded
    uploaded_by = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'division': self.division,
            'image_data': self.image_data,
            'uploaded_by': self.uploaded_by
        }

class Resource(db.Model):
    __tablename__ = 'resources'
    
    id = db.Column(db.Integer, primary_key=True)
    subject = db.Column(db.String(100), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    file_url = db.Column(db.String(500), nullable=False)
    file_type = db.Column(db.String(50))
    uploaded_by = db.Column(db.String(50))
    section = db.Column(db.String(10))
    semester = db.Column(db.Integer)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'subject': self.subject,
            'title': self.title,
            'description': self.description,
            'fileUrl': self.file_url,
            'fileType': self.file_type,
            'uploadedBy': self.uploaded_by,
            'section': self.section,
            'semester': self.semester,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Assignment(db.Model):
    __tablename__ = 'assignments'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    subject = db.Column(db.String(100), nullable=False)
    section = db.Column(db.String(10))
    semester = db.Column(db.Integer)
    due_date = db.Column(db.DateTime)
    total_marks = db.Column(db.Integer)
    created_by = db.Column(db.String(50))
    status = db.Column(db.String(20), default='active')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'subject': self.subject,
            'section': self.section,
            'semester': self.semester,
            'dueDate': self.due_date.isoformat() if self.due_date else None,
            'totalMarks': self.total_marks,
            'createdBy': self.created_by,
            'status': self.status
        }

class AssignmentSubmission(db.Model):
    __tablename__ = 'assignment_submissions'
    
    id = db.Column(db.Integer, primary_key=True)
    assignment_id = db.Column(db.Integer, db.ForeignKey('assignments.id'), nullable=False)
    student_id = db.Column(db.String(50), nullable=False)
    submission_text = db.Column(db.Text)
    file_url = db.Column(db.String(500))
    marks_obtained = db.Column(db.Integer)
    feedback = db.Column(db.Text)
    status = db.Column(db.String(20), default='submitted')
    submitted_at = db.Column(db.DateTime, default=datetime.utcnow)
    graded_at = db.Column(db.DateTime)
    
    def to_dict(self):
        return {
            'id': self.id,
            'assignmentId': self.assignment_id,
            'studentId': self.student_id,
            'submissionText': self.submission_text,
            'fileUrl': self.file_url,
            'marksObtained': self.marks_obtained,
            'feedback': self.feedback,
            'status': self.status,
            'submittedAt': self.submitted_at.isoformat() if self.submitted_at else None
        }

class Result(db.Model):
    __tablename__ = 'results'
    
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.String(50), nullable=False)
    subject = db.Column(db.String(100), nullable=False)
    exam_type = db.Column(db.String(50))  # midterm, final, quiz
    marks_obtained = db.Column(db.Integer)
    total_marks = db.Column(db.Integer)
    grade = db.Column(db.String(5))
    semester = db.Column(db.Integer)
    academic_year = db.Column(db.String(20))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'studentId': self.student_id,
            'subject': self.subject,
            'examType': self.exam_type,
            'marksObtained': self.marks_obtained,
            'totalMarks': self.total_marks,
            'grade': self.grade,
            'semester': self.semester,
            'academicYear': self.academic_year
        }

class SupportQuery(db.Model):
    __tablename__ = 'support_queries'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(50), nullable=False)
    subject = db.Column(db.String(200), nullable=False)
    message = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(20), default='open')  # open, in_progress, resolved
    priority = db.Column(db.String(20), default='medium')
    response = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    resolved_at = db.Column(db.DateTime)
    
    def to_dict(self):
        return {
            'id': self.id,
            'userId': self.user_id,
            'subject': self.subject,
            'message': self.message,
            'status': self.status,
            'priority': self.priority,
            'response': self.response,
            'createdAt': self.created_at.isoformat() if self.created_at else None
        }
