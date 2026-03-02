from flask import Flask, render_template, request, jsonify
import random
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'your-secret-key'

# Mock data storage
mock_data = {
    'attendance': [],
    'performance': [],
    'students': ['STU001', 'STU002', 'STU003', 'STU004', 'STU005'],
    'subjects': ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'],
    'timetables': {
        'Division A': []
    },
    'timetable_images': {},
    'resources': []
}

@app.route('/')
def dashboard():
    return render_template('dashboard.html')

@app.route('/api/attendance', methods=['POST'])
def record_attendance():
    data = request.json
    
    # Store in mock data
    mock_data['attendance'].append({
        'student_id': data['student_id'],
        'class_id': data['class_id'],
        'timestamp': datetime.now().isoformat(),
        'status': data['status']
    })
    
    return jsonify({'success': True})

@app.route('/api/performance', methods=['POST'])
def record_performance():
    data = request.json
    
    # Store in mock data
    mock_data['performance'].append({
        'student_id': data['student_id'],
        'subject': data['subject'],
        'score': data['score'],
        'date': datetime.now().isoformat()
    })
    
    return jsonify({'success': True})

@app.route('/api/analytics')
def get_analytics():
    # Calculate from mock data
    attendance_data = mock_data['attendance']
    performance_data = mock_data['performance']
    
    if attendance_data:
        present_count = len([a for a in attendance_data if a['status'] == 'present'])
        attendance_rate = (present_count / len(attendance_data)) * 100
        unique_students = len(set(a['student_id'] for a in attendance_data))
    else:
        attendance_rate = 85.5  # Mock data
        unique_students = 25
    
    if performance_data:
        avg_score = sum(p['score'] for p in performance_data) / len(performance_data)
    else:
        avg_score = 78.3  # Mock data
    
    return jsonify({
        'attendance_rate': round(attendance_rate, 2),
        'average_score': round(avg_score, 2),
        'total_students': unique_students
    })

@app.route('/api/predict-performance')
def predict_performance():
    # Simple mock AI prediction
    predictions = ['High Performance', 'Needs Attention', 'Average Performance', 'Excellent Progress']
    prediction = random.choice(predictions)
    
    return jsonify({
        'prediction': prediction,
        'confidence': round(random.uniform(0.7, 0.95), 2),
        'suggestions': [
            'Focus on regular attendance',
            'Complete assignments on time',
            'Participate actively in class discussions'
        ]
    })

@app.route('/api/send-alert', methods=['POST'])
def send_alert():
    data = request.json
    
    # Mock email sending (no actual email sent)
    print(f"Mock Email Alert:")
    print(f"To: {data['email']}")
    print(f"Message: {data['message']}")
    
    return jsonify({'success': True, 'message': 'Alert sent successfully (mock)'})

# Additional mock API endpoints
@app.route('/api/classes/upcoming')
def get_upcoming_classes():
    return jsonify([
        {
            'subject': 'Mathematics',
            'time': '10:00 AM',
            'location': 'Room 101',
            'faculty': 'Dr. Smith'
        },
        {
            'subject': 'Physics',
            'time': '2:00 PM', 
            'location': 'Lab 201',
            'faculty': 'Prof. Johnson'
        }
    ])

@app.route('/api/assignments/pending')
def get_pending_assignments():
    return jsonify([
        {
            'title': 'Calculus Problem Set',
            'subject': 'Mathematics',
            'due_date': '2024-01-15',
            'status': 'pending'
        },
        {
            'title': 'Physics Lab Report',
            'subject': 'Physics', 
            'due_date': '2024-01-18',
            'status': 'pending'
        }
    ])

@app.route('/api/timetable/<division>', methods=['GET'])
def get_timetable(division):
    timetable = mock_data['timetables'].get(division, [])
    return jsonify({'success': True, 'timetable': timetable})

@app.route('/api/timetable/upload-image', methods=['POST'])
def upload_timetable_image():
    data = request.json
    division = data.get('division')
    image = data.get('image')
    
    if not division or not image:
        return jsonify({'success': False, 'message': 'Division and image required'}), 400
    
    mock_data['timetable_images'][division] = image
    return jsonify({'success': True, 'message': f'Timetable image uploaded for {division}'})

@app.route('/api/timetable/image/<division>', methods=['GET'])
def get_timetable_image(division):
    image = mock_data['timetable_images'].get(division)
    if image:
        return jsonify({'success': True, 'image': image})
    return jsonify({'success': False, 'message': 'No timetable found'})

@app.route('/api/resources', methods=['GET'])
def get_resources():
    return jsonify({'success': True, 'resources': mock_data['resources']})

@app.route('/api/resources/upload', methods=['POST'])
def upload_resource():
    data = request.json
    subject = data.get('subject')
    drive_link = data.get('driveLink')
    
    if not subject or not drive_link:
        return jsonify({'success': False, 'message': 'Subject and drive link required'}), 400
    
    # Update if exists, otherwise add new
    existing = next((r for r in mock_data['resources'] if r['subject'] == subject), None)
    if existing:
        existing['driveLink'] = drive_link
    else:
        mock_data['resources'].append({'subject': subject, 'driveLink': drive_link})
    
    return jsonify({'success': True, 'message': 'Resource link uploaded'})

if __name__ == '__main__':
    app.run(debug=True)