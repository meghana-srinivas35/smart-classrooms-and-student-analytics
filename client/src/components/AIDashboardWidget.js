import React, { useState, useEffect } from 'react';
import { Card, Alert, Spinner, Badge } from 'react-bootstrap';
import { BrainIcon } from './Icons';

const AIDashboardWidget = ({ userRole = 'student', userId = null }) => {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAIInsights();
  }, [userRole, userId]);

  const fetchAIInsights = async () => {
    try {
      setLoading(true);
      setError('');

      let endpoint = '';
      let requestBody = {};

      switch (userRole) {
        case 'admin':
          endpoint = '/api/ai/admin-dashboard';
          break;
        case 'teacher':
          endpoint = '/api/ai/class-insights';
          requestBody = { teacher_id: userId };
          break;
        case 'student':
          endpoint = '/api/ai/student-analysis';
          requestBody = { student_id: userId };
          break;
        default:
          endpoint = '/api/ai/admin-dashboard';
      }

      const method = endpoint === '/api/ai/admin-dashboard' ? 'GET' : 'POST';
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
        }
      };

      if (method === 'POST') {
        options.body = JSON.stringify(requestBody);
      }

      const response = await fetch(`http://localhost:5000${endpoint}`, options);
      const data = await response.json();

      if (data.success) {
        setInsights(data.dashboard || data.insights || data.analysis);
      } else {
        setError('Failed to load AI insights');
      }
    } catch (err) {
      console.error('AI Insights error:', err);
      setError('Unable to connect to AI service');
    } finally {
      setLoading(false);
    }
  };

  const renderStudentInsights = (analysis) => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="mb-0">📊 Your Performance Analysis</h6>
        <Badge bg={analysis.risk_level === 'low' ? 'success' : analysis.risk_level === 'medium' ? 'warning' : 'danger'}>
          {analysis.risk_level || 'Medium'} Risk
        </Badge>
      </div>
      
      {analysis.overall_grade && (
        <div className="mb-2">
          <strong>Overall Grade:</strong> <Badge bg="primary">{analysis.overall_grade}</Badge>
        </div>
      )}
      
      {analysis.performance_trend && (
        <div className="mb-2">
          <strong>Trend:</strong> 
          <span className={`ms-2 ${analysis.performance_trend === 'improving' ? 'text-success' : 
            analysis.performance_trend === 'declining' ? 'text-danger' : 'text-warning'}`}>
            {analysis.performance_trend === 'improving' ? '📈' : 
             analysis.performance_trend === 'declining' ? '📉' : '➡️'} 
            {analysis.performance_trend}
          </span>
        </div>
      )}
      
      {analysis.strengths && analysis.strengths.length > 0 && (
        <div className="mb-2">
          <strong>Strengths:</strong>
          <div className="mt-1">
            {analysis.strengths.map((strength, index) => (
              <Badge key={index} bg="success" className="me-1 mb-1">✓ {strength}</Badge>
            ))}
          </div>
        </div>
      )}
      
      {analysis.personalized_recommendations && analysis.personalized_recommendations.length > 0 && (
        <div className="mb-2">
          <strong>AI Recommendations:</strong>
          <ul className="mt-1 mb-0" style={{ fontSize: '0.9em' }}>
            {analysis.personalized_recommendations.slice(0, 3).map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderTeacherInsights = (insights) => (
    <div>
      <h6 className="mb-3">👩‍🏫 Class Insights</h6>
      
      {insights.class_overview && (
        <div className="mb-2">
          <strong>Overview:</strong>
          <p className="mb-2" style={{ fontSize: '0.9em' }}>{insights.class_overview}</p>
        </div>
      )}
      
      {insights.student_engagement && (
        <div className="mb-2">
          <strong>Engagement Level:</strong>
          <Badge bg={insights.student_engagement === 'high' ? 'success' : 
                     insights.student_engagement === 'medium' ? 'warning' : 'danger'} 
                 className="ms-2">
            {insights.student_engagement}
          </Badge>
        </div>
      )}
      
      {insights.performance_highlights && insights.performance_highlights.length > 0 && (
        <div className="mb-2">
          <strong>Highlights:</strong>
          <ul className="mt-1 mb-0" style={{ fontSize: '0.9em' }}>
            {insights.performance_highlights.slice(0, 2).map((highlight, index) => (
              <li key={index}>✨ {highlight}</li>
            ))}
          </ul>
        </div>
      )}
      
      {insights.next_actions && insights.next_actions.length > 0 && (
        <div className="mb-2">
          <strong>Recommended Actions:</strong>
          <ul className="mt-1 mb-0" style={{ fontSize: '0.9em' }}>
            {insights.next_actions.slice(0, 2).map((action, index) => (
              <li key={index}>🎯 {action}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderAdminInsights = (dashboard) => (
    <div>
      <h6 className="mb-3">🏛️ System Insights</h6>
      
      {dashboard.system_health && (
        <div className="mb-2">
          <strong>System Health:</strong>
          <Badge bg={dashboard.system_health === 'excellent' ? 'success' : 
                     dashboard.system_health === 'good' ? 'primary' : 
                     dashboard.system_health === 'needs_attention' ? 'warning' : 'danger'} 
                 className="ms-2">
            {dashboard.system_health}
          </Badge>
        </div>
      )}
      
      {dashboard.key_metrics && (
        <div className="mb-2">
          <strong>Key Metrics:</strong>
          <div className="mt-1">
            {Object.entries(dashboard.key_metrics).map(([key, value]) => (
              <div key={key} className="d-flex justify-content-between" style={{ fontSize: '0.9em' }}>
                <span>{key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}:</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {dashboard.alerts && dashboard.alerts.length > 0 && (
        <div className="mb-2">
          <strong>Alerts:</strong>
          <ul className="mt-1 mb-0" style={{ fontSize: '0.9em' }}>
            {dashboard.alerts.slice(0, 2).map((alert, index) => (
              <li key={index}>⚠️ {alert}</li>
            ))}
          </ul>
        </div>
      )}
      
      {dashboard.achievements && dashboard.achievements.length > 0 && (
        <div className="mb-2">
          <strong>Recent Achievements:</strong>
          <ul className="mt-1 mb-0" style={{ fontSize: '0.9em' }}>
            {dashboard.achievements.slice(0, 2).map((achievement, index) => (
              <li key={index}>🏆 {achievement}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <Card className="h-100">
        <Card.Header className="d-flex align-items-center">
          <BrainIcon size={16} className="me-2" />
          <strong>AURIX Insights</strong>
        </Card.Header>
        <Card.Body className="d-flex align-items-center justify-content-center">
          <div className="text-center">
            <Spinner animation="border" size="sm" className="mb-2" />
            <div>Analyzing platform data...</div>
          </div>
        </Card.Body>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="h-100">
        <Card.Header className="d-flex align-items-center">
          <BrainIcon size={16} className="me-2" />
          <strong>AURIX Insights</strong>
        </Card.Header>
        <Card.Body>
          <Alert variant="warning" className="mb-0">
            <small>{error}</small>
          </Alert>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="h-100">
      <Card.Header className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center">
          <BrainIcon size={16} className="me-2" />
          <strong>AURIX Insights</strong>
        </div>
        <Badge bg="success" className="d-flex align-items-center">
          <div className="me-1" style={{ width: '6px', height: '6px', backgroundColor: 'white', borderRadius: '50%' }}></div>
          Live
        </Badge>
      </Card.Header>
      <Card.Body style={{ fontSize: '0.9em' }}>
        {insights ? (
          <>
            {userRole === 'student' && renderStudentInsights(insights)}
            {userRole === 'teacher' && renderTeacherInsights(insights)}
            {userRole === 'admin' && renderAdminInsights(insights)}
            
            {typeof insights === 'string' && (
              <div>
                <p className="mb-0">{insights}</p>
              </div>
            )}
            
            {insights.overview && (
              <div>
                <p className="mb-0">{insights.overview}</p>
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-muted">
            <BrainIcon size={24} className="mb-2 opacity-50" />
            <div>No insights available</div>
          </div>
        )}
      </Card.Body>
      <Card.Footer className="text-center" style={{ fontSize: '0.8em', color: '#6c757d' }}>
        Powered by AURIX AI • Updated {new Date().toLocaleTimeString()}
      </Card.Footer>
    </Card>
  );
};

export default AIDashboardWidget;