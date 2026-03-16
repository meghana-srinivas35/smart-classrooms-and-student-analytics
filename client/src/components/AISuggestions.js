import React, { useState, useEffect } from 'react';
import { Card, Button, Badge, Spinner, Alert, Row, Col } from 'react-bootstrap';
import { LightbulbIcon, StarIcon, ClockIcon, RefreshIcon } from './Icons';

const AISuggestions = ({ user, subject = 'General' }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchSuggestions = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/ai/study-suggestions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subject: subject,
          performance_data: {
            current_grade: 'B+',
            attendance: '85%',
            assignment_completion: '90%',
            areas_of_difficulty: ['Complex problem solving', 'Time management']
          },
          learning_style: user?.learning_style || 'visual'
        })
      });

      const data = await response.json();

      if (data.success) {
        setSuggestions(data.suggestions || []);
      } else {
        setError('Failed to get AI suggestions. Please try again.');
      }
    } catch (err) {
      console.error('Suggestions error:', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, [subject]);

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return '🔥';
      case 'medium': return '⚡';
      case 'low': return '💡';
      default: return '📝';
    }
  };

  return (
    <Card className="h-100">
      <Card.Header className="bg-success text-white d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center">
          <LightbulbIcon size={20} className="me-2" />
          <strong>AURIX Study Suggestions</strong>
        </div>
        <Button
          variant="outline-light"
          size="sm"
          onClick={fetchSuggestions}
          disabled={isLoading}
        >
          {isLoading ? (
            <Spinner animation="border" size="sm" />
          ) : (
            <RefreshIcon size={16} />
          )}
        </Button>
      </Card.Header>
      
      <Card.Body>
        {error && (
          <Alert variant="danger" className="mb-3">
            {error}
          </Alert>
        )}

        {isLoading && suggestions.length === 0 ? (
          <div className="text-center py-4">
            <Spinner animation="border" className="mb-3" />
            <p className="text-muted">AURIX is generating personalized suggestions...</p>
          </div>
        ) : suggestions.length === 0 ? (
          <div className="text-center py-4">
            <LightbulbIcon size={48} color="#6c757d" className="mb-3" />
            <p className="text-muted">No suggestions available. Click refresh to get AURIX recommendations.</p>
          </div>
        ) : (
          <div>
            <div className="mb-3">
              <small className="text-muted">
                Personalized suggestions for <strong>{subject}</strong> based on your performance
              </small>
            </div>
            
            <Row>
              {suggestions.map((suggestion, index) => (
                <Col md={12} key={index} className="mb-3">
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Body className="p-3">
                      <div className="d-flex align-items-start justify-content-between mb-2">
                        <div className="d-flex align-items-center">
                          <span className="me-2" style={{ fontSize: '1.2em' }}>
                            {getPriorityIcon(suggestion.priority)}
                          </span>
                          <h6 className="mb-0 fw-bold">
                            {suggestion.title || 'Study Recommendation'}
                          </h6>
                        </div>
                        <Badge bg={getPriorityColor(suggestion.priority)} className="ms-2">
                          {suggestion.priority || 'Medium'} Priority
                        </Badge>
                      </div>
                      
                      <p className="text-muted mb-0" style={{ fontSize: '0.9em', lineHeight: '1.4' }}>
                        {suggestion.description || 'No description available'}
                      </p>
                      
                      {suggestion.estimated_time && (
                        <div className="mt-2">
                          <small className="text-muted d-flex align-items-center">
                            <ClockIcon size={14} className="me-1" />
                            Estimated time: {suggestion.estimated_time}
                          </small>
                        </div>
                      )}
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
            
            <div className="mt-3 pt-3 border-top">
              <small className="text-muted d-flex align-items-center">
                <StarIcon size={14} className="me-1" />
                These suggestions are generated by AURIX based on your learning profile and performance data.
              </small>
            </div>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default AISuggestions;