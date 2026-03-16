from models import db

class Database:
    def __init__(self):
        pass
    
    def get_all(self, table_name):
        """Get all records from a table"""
        # This method will be replaced by direct SQLAlchemy queries
        pass
    
    def get_by_id(self, table_name, record_id):
        """Get a record by ID"""
        # This method will be replaced by direct SQLAlchemy queries
        pass
    
    def create(self, table_name, data):
        """Create a new record"""
        # This method will be replaced by direct SQLAlchemy queries
        pass
    
    def update(self, table_name, record_id, data):
        """Update a record"""
        # This method will be replaced by direct SQLAlchemy queries
        pass
    
    def delete(self, table_name, record_id):
        """Delete a record"""
        # This method will be replaced by direct SQLAlchemy queries
        pass

# Create database instance
db_instance = Database()