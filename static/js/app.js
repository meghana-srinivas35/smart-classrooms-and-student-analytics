// Load analytics data on page load
document.addEventListener('DOMContentLoaded', function() {
    loadAnalytics();
});

// Load analytics data
async function loadAnalytics() {
    try {
        const response = await fetch('/api/analytics');
        const data = await response.json();
        
        document.getElementById('attendance-rate').textContent = data.attendance_rate + '%';
        document.getElementById('avg-score').textContent = data.average_score;
        document.getElementById('total-students').textContent = data.total_students;
    } catch (error) {
        console.error('Error loading analytics:', error);
    }
}

// Handle attendance form submission
document.getElementById('attendance-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const data = {
        student_id: document.getElementById('student-id').value,
        class_id: document.getElementById('class-id').value,
        status: document.getElementById('status').value
    };
    
    try {
        const response = await fetch('/api/attendance', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            showAlert('Attendance recorded successfully!', 'success');
            this.reset();
            loadAnalytics();
        }
    } catch (error) {
        showAlert('Error recording attendance', 'danger');
    }
});

// Handle performance form submission
document.getElementById('performance-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const data = {
        student_id: document.getElementById('perf-student-id').value,
        subject: document.getElementById('subject').value,
        score: parseFloat(document.getElementById('score').value)
    };
    
    try {
        const response = await fetch('/api/performance', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            showAlert('Performance recorded successfully!', 'success');
            this.reset();
            loadAnalytics();
        }
    } catch (error) {
        showAlert('Error recording performance', 'danger');
    }
});

// Get AI prediction
async function getPrediction() {
    try {
        const response = await fetch('/api/predict-performance');
        const data = await response.json();
        
        document.getElementById('prediction-result').innerHTML = 
            `<strong>Prediction:</strong> ${data.prediction}`;
    } catch (error) {
        document.getElementById('prediction-result').innerHTML = 
            '<strong>Error:</strong> Unable to get prediction';
    }
}

// Handle alert form submission
document.getElementById('alert-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const data = {
        email: document.getElementById('alert-email').value,
        message: document.getElementById('alert-message').value
    };
    
    try {
        const response = await fetch('/api/send-alert', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showAlert('Alert sent successfully!', 'success');
            this.reset();
        } else {
            showAlert('Failed to send alert', 'danger');
        }
    } catch (error) {
        showAlert('Error sending alert', 'danger');
    }
});

// Show alert messages
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.querySelector('.container').insertBefore(alertDiv, document.querySelector('.row'));
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}