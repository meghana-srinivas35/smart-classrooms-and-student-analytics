"""
Core Database Module
Centralized data storage (Persistent JSON Database)
"""
import json
import os
from pathlib import Path

class Database:
    """Singleton database class with file persistence"""
    
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(Database, cls).__new__(cls)
            cls._instance._initialize()
        return cls._instance
    
    def _initialize(self):
        """Initialize database with file persistence"""
        # Set database file path
        self.db_file = Path(__file__).parent.parent / 'data' / 'database.json'
        
        # Create data directory if it doesn't exist
        self.db_file.parent.mkdir(parents=True, exist_ok=True)
        
        # Load existing data or create default
        if self.db_file.exists():
            self._load_from_file()
        else:
            self._create_default_data()
            self._save_to_file()
    
    def _create_default_data(self):
        """Create default mock data"""
        self.data = {
            'users': [
                {
                    'id': '1',
                    'name': 'John Doe',
                    'email': 'student@test.com',
                    'password': 'password123',
                    'role': 'student',
                    'section': 'A',
                    'semester': 6,
                    'enrollmentNumber': 'CS2021001',
                    'status': 'active'
                },
                {
                    'id': '2',
                    'name': 'Dr. Smith',
                    'email': 'teacher@test.com',
                    'password': 'password123',
                    'role': 'teacher',
                    'department': 'Computer Science',
                    'employeeId': 'FAC001',
                    'status': 'active'
                },
                {
                    'id': '3',
                    'name': 'Admin User',
                    'email': 'admin@test.com',
                    'password': 'admin123',
                    'role': 'admin',
                    'department': 'Administration',
                    'status': 'active'
                }
            ],
            'attendance': [],
            'performance': [],
            'students': ['STU001', 'STU002', 'STU003', 'STU004', 'STU005'],
            'subjects': ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'],
            'timetables': {
                'Division A': []
            },
            'timetable_images': {},
            'resources': [],
            'results': [],
            'support_queries': []
        }
    
    def _load_from_file(self):
        """Load data from JSON file"""
        try:
            with open(self.db_file, 'r', encoding='utf-8') as f:
                self.data = json.load(f)
            print(f"Database loaded from {self.db_file}")
        except Exception as e:
            print(f"Error loading database: {e}. Creating new database.")
            self._create_default_data()
    
    def _save_to_file(self):
        """Save data to JSON file"""
        try:
            with open(self.db_file, 'w', encoding='utf-8') as f:
                json.dump(self.data, f, indent=2, ensure_ascii=False)
            return True
        except Exception as e:
            print(f"Error saving database: {e}")
            return False
    
    def get_all(self, collection):
        """Get all items from a collection"""
        return self.data.get(collection, [])
    
    def get_by_key(self, collection, key):
        """Get item by key from a collection"""
        return self.data.get(collection, {}).get(key)
    
    def add(self, collection, item):
        """Add item to a collection"""
        if collection in self.data:
            if isinstance(self.data[collection], list):
                self.data[collection].append(item)
                self._save_to_file()  # Save after adding
            return True
        return False
    
    def update(self, collection, key, value):
        """Update item in a collection"""
        if collection in self.data:
            if isinstance(self.data[collection], dict):
                self.data[collection][key] = value
                self._save_to_file()  # Save after updating
            return True
        return False
    
    def find_one(self, collection, field, value):
        """Find one item by field value"""
        if collection in self.data and isinstance(self.data[collection], list):
            for item in self.data[collection]:
                if item.get(field) == value:
                    return item
        return None
    
    def delete(self, collection, field, value):
        """Delete item from collection by field value"""
        if collection in self.data and isinstance(self.data[collection], list):
            self.data[collection] = [item for item in self.data[collection] if item.get(field) != value]
            self._save_to_file()  # Save after deleting
            return True
        return False
    
    def update_item(self, collection, field, value, updates):
        """Update specific item in collection"""
        if collection in self.data and isinstance(self.data[collection], list):
            for item in self.data[collection]:
                if item.get(field) == value:
                    item.update(updates)
                    self._save_to_file()  # Save after updating
                    return True
        return False
    
    def reset(self):
        """Reset all data to defaults"""
        self._create_default_data()
        self._save_to_file()

# Global database instance
db = Database()
