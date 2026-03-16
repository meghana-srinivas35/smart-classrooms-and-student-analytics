"""
Database Initialization Script
Creates tables and seeds default data
"""
from core.models import db, User, Attendance, Timetable, Resource, Assignment, Result
from datetime import datetime, date

def init_database(app):
    """Initialize database with tables and default data"""
    with app.app_context():
        # Create all tables
        db.create_all()
        print("Database tables created successfully!")
        
        # Check if data already exists
        if User.query.first() is None:
            seed_default_data()
            print("Default data seeded successfully!")
        else:
            print("Database already contains data. Skipping seed.")

def seed_default_data():
    """Seed default users and data"""
    try:
        # Create default users
        default_users = [
            User(
                name='John Doe',
                email='student@test.com',
                password='password123',
                role='student',
                section='A',
                semester=6,
                enrollment_number='CS2021001',
                status='active'
            ),
            User(
                name='Dr. Smith',
                email='teacher@test.com',
                password='password123',
                role='teacher',
                department='Computer Science',
                employee_id='FAC001',
                status='active'
            ),
            User(
                name='Admin User',
                email='admin@test.com',
                password='admin123',
                role='admin',
                department='Administration',
                status='active'
            )
        ]
        
        for user in default_users:
            db.session.add(user)
        
        db.session.commit()
        print("Default users created")
        
    except Exception as e:
        db.session.rollback()
        print(f"Error seeding data: {e}")

def reset_database(app):
    """Reset database - drop all tables and recreate"""
    with app.app_context():
        db.drop_all()
        print("All tables dropped")
        db.create_all()
        print("Tables recreated")
        seed_default_data()
        print("Database reset complete!")
