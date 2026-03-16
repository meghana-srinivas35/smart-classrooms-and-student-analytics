import React, { useState } from 'react';
import { Card, Form, Button, Alert, Spinner, Badge, Accordion } from 'react-bootstrap';
import { BrainIcon, LightbulbIcon, ClockIcon, BookIcon } from './Icons';

const AIAssignmentHelper = ({ assignment = null, userRole = 'student', userId = null }) => {
  const [topic, setTopic] = useState(assignment?.title || '');
  const [subject, setSubject] = useState(assignment?.subject || '');
  const [difficulty, setDifficulty] = useState('medium');
  const [help, setHelp] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getAssignmentHelp = async () => {
    if (!topic.trim() || !subject.trim()) {
      setError('Please provide both topic and subject');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch('http://localhost:5000/api/ai/assignment-help', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic: topic.trim(),
          subject: subject.trim(),
          difficulty,
          user_id: userId,
          role: userRole
        })
      });

      const data = await response.json();

      if (data.success && data.help) {
        setHelp(data.help);
      } else {
        setError('Failed to get assignment help');
      }
    } catch (err) {
      console.error('Assignment help error:', err);
      setError('Unable to connect to AI service');
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'easy': return 'success';
      case 'medium': return 'warning';
      case 'hard': return 'danger';
      default: return 'primary';
    }
  };

  const getDifficultyIcon = (level) => {
    switch (level) {
      case 'easy': return '🟢';
      case 'medium': return '🟡';
      case 'hard': return '🔴';
      default: return '🔵';
    }
  };

  return (
    <Card className="h-100">
      <Card.Header className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center">
          <BrainIcon size={16} className="me-2" />
          <strong>AURIX Assignment Helper</strong>
        </div>
        <Badge bg="primary" className="d-flex align-items-center">
          <LightbulbIcon size={12} className="me-1" />
          AI-Powered
        </Badge>
      </Card.Header>
      
      <Card.Body>
        {/* Input Form */}
        <Form className="mb-4">
          <Form.Group className="mb-3">
            <Form.Label>Assignment Topic</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g., Linear Algebra, Machine Learning, Data Structures"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              disabled={loading}
            />
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>Subject</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g., Mathematics, Computer Science, Physics"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              disabled={loading}
            />
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>Difficulty Level</Form.Label>
            <Form.Select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              disabled={loading}
            >
              <option value="easy">Easy - Basic concepts</option>
              <option value="medium">Medium - Intermediate level</option>
              <option value="hard">Hard - Advanced concepts</option>
            </Form.Select>
          </Form.Group>
          
          <Button
            variant="primary"
            onClick={getAssignmentHelp}
            disabled={loading || !topic.trim() || !subject.trim()}
            className="w-100"
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                AURIX is analyzing...
              </>
            ) : (
              <>
                <BrainIcon size={16} className="me-2" />
                Get AI Help
              </>
            )}
          </Button>
        </Form>

        {/* Error Alert */}
        {error && (
          <Alert variant="danger" className="mb-3">
            {error}
          </Alert>
        )}

        {/* AI Help Results */}
        {help && (
          <div>
            <div className="d-flex align-items-center mb-3">
              <BrainIcon size={20} className="me-2 text-primary" />
              <h5 className="mb-0">AURIX's Guidance</h5>
              <Badge bg={getDifficultyColor(difficulty)} className="ms-auto">
                {getDifficultyIcon(difficulty)} {difficulty}
              </Badge>
            </div>

            <Accordion defaultActiveKey="0">
              {/* Approach */}
              {help.approach && (
                <Accordion.Item eventKey="0">
                  <Accordion.Header>
                    <div className="d-flex align-items-center">
                      <LightbulbIcon size={16} className="me-2" />
                      <strong>Recommended Approach</strong>
                    </div>
                  </Accordion.Header>
                  <Accordion.Body>
                    <p className="mb-0">{help.approach}</p>
                  </Accordion.Body>
                </Accordion.Item>
              )}

              {/* Key Points */}
              {help.key_points && help.key_points.length > 0 && (
                <Accordion.Item eventKey="1">
                  <Accordion.Header>
                    <div className="d-flex align-items-center">
                      <BookIcon size={16} className="me-2" />
                      <strong>Key Points to Cover</strong>
                    </div>
                  </Accordion.Header>
                  <Accordion.Body>
                    <ul className="mb-0">
                      {help.key_points.map((point, index) => (
                        <li key={index} className="mb-1">{point}</li>
                      ))}
                    </ul>
                  </Accordion.Body>
                </Accordion.Item>
              )}

              {/* Resources */}
              {help.resources && help.resources.length > 0 && (
                <Accordion.Item eventKey="2">
                  <Accordion.Header>
                    <div className="d-flex align-items-center">
                      <BookIcon size={16} className="me-2" />
                      <strong>Recommended Resources</strong>
                    </div>
                  </Accordion.Header>
                  <Accordion.Body>
                    <ul className="mb-0">
                      {help.resources.map((resource, index) => (
                        <li key={index} className="mb-1">
                          <Badge bg="info" className="me-2">📚</Badge>
                          {resource}
                        </li>
                      ))}
                    </ul>
                  </Accordion.Body>
                </Accordion.Item>
              )}

              {/* Tips */}
              {help.tips && help.tips.length > 0 && (
                <Accordion.Item eventKey="3">
                  <Accordion.Header>
                    <div className="d-flex align-items-center">
                      <LightbulbIcon size={16} className="me-2" />
                      <strong>Pro Tips</strong>
                    </div>
                  </Accordion.Header>
                  <Accordion.Body>
                    <ul className="mb-0">
                      {help.tips.map((tip, index) => (
                        <li key={index} className="mb-1">
                          <Badge bg="success" className="me-2">💡</Badge>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </Accordion.Body>
                </Accordion.Item>
              )}

              {/* Time Estimate */}
              {help.estimated_time && (
                <Accordion.Item eventKey="4">
                  <Accordion.Header>
                    <div className="d-flex align-items-center">
                      <ClockIcon size={16} className="me-2" />
                      <strong>Time Estimate</strong>
                    </div>
                  </Accordion.Header>
                  <Accordion.Body>
                    <div className="d-flex align-items-center">
                      <ClockIcon size={20} className="me-2 text-primary" />
                      <span className="fs-5">{help.estimated_time}</span>
                    </div>
                    <small className="text-muted">
                      This is an estimate based on the difficulty level and topic complexity.
                    </small>
                  </Accordion.Body>
                </Accordion.Item>
              )}

              {/* General Guidance */}
              {typeof help.guidance === 'string' && (
                <Accordion.Item eventKey="5">
                  <Accordion.Header>
                    <div className="d-flex align-items-center">
                      <BrainIcon size={16} className="me-2" />
                      <strong>Detailed Guidance</strong>
                    </div>
                  </Accordion.Header>
                  <Accordion.Body>
                    <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                      {help.guidance}
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
              )}
            </Accordion>

            {/* Platform Integration Notice */}
            <div className="mt-3 p-3 bg-light rounded">
              <div className="d-flex align-items-center">
                <BrainIcon size={16} className="me-2 text-success" />
                <small className="text-muted">
                  <strong>Platform Integrated:</strong> This guidance is personalized based on your academic profile and platform data.
                </small>
              </div>
            </div>
          </div>
        )}

        {/* Default State */}
        {!help && !loading && !error && (
          <div className="text-center text-muted py-4">
            <BrainIcon size={48} className="mb-3 opacity-50" />
            <h6>AI Assignment Helper</h6>
            <p className="mb-0">
              Get personalized guidance for your assignments using AURIX AI.
              Just enter your topic and subject to get started.
            </p>
          </div>
        )}
      </Card.Body>
      
      <Card.Footer className="text-center" style={{ fontSize: '0.8em', color: '#6c757d' }}>
        Powered by AURIX AI • Integrated with Smart Classrooms Analytics
      </Card.Footer>
    </Card>
  );
};

export default AIAssignmentHelper;