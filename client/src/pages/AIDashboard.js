import React, { useState } from 'react';
import { Container, Row, Col, Card, Nav, Tab } from 'react-bootstrap';
import AIChatbot from '../components/AIChatbot';
import AISuggestions from '../components/AISuggestions';
import { BrainIcon, LightbulbIcon, BarChartIcon, BookIcon } from '../components/Icons';

const AIDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <Container fluid className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary d-flex align-items-center">
            <BrainIcon size={32} className="me-3" />
            AURIX Assistant Dashboard
          </h2>
          <p className="text-muted">
            Get personalized AI-powered assistance for your academic journey
          </p>
        </Col>
      </Row>

      <Tab.Container activeKey={activeTab} onSelect={setActiveTab}>
        <Row>
          <Col md={3}>
            <Card className="mb-4">
              <Card.Header className="bg-light">
                <h6 className="mb-0">AURIX Features</h6>
              </Card.Header>
              <Card.Body className="p-0">
                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link 
                      eventKey="chat" 
                      className="d-flex align-items-center text-start border-0 rounded-0"
                    >
                      <BrainIcon size={18} className="me-2" />
                      AURIX Chatbot
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link 
                      eventKey="suggestions" 
                      className="d-flex align-items-center text-start border-0 rounded-0"
                    >
                      <LightbulbIcon size={18} className="me-2" />
                      Study Suggestions
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link 
                      eventKey="performance" 
                      className="d-flex align-items-center text-start border-0 rounded-0"
                    >
                      <BarChartIcon size={18} className="me-2" />
                      Performance Analysis
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link 
                      eventKey="assignment-help" 
                      className="d-flex align-items-center text-start border-0 rounded-0"
                    >
                      <BookIcon size={18} className="me-2" />
                      Assignment Help
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Body>
            </Card>

            {/* Quick Stats */}
            <Card>
              <Card.Header className="bg-primary text-white">
                <h6 className="mb-0">AURIX Usage Stats</h6>
              </Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <small className="text-muted">Chat Sessions Today</small>
                  <div className="h5 mb-0">12</div>
                </div>
                <div className="mb-3">
                  <small className="text-muted">Suggestions Generated</small>
                  <div className="h5 mb-0">8</div>
                </div>
                <div className="mb-0">
                  <small className="text-muted">Performance Insights</small>
                  <div className="h5 mb-0">3</div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={9}>
            <Tab.Content>
              <Tab.Pane eventKey="chat">
                <Row>
                  <Col>
                    <AIChatbot user={user} />
                  </Col>
                </Row>
              </Tab.Pane>

              <Tab.Pane eventKey="suggestions">
                <Row>
                  <Col md={6}>
                    <AISuggestions user={user} subject="Mathematics" />
                  </Col>
                  <Col md={6}>
                    <AISuggestions user={user} subject="Physics" />
                  </Col>
                </Row>
              </Tab.Pane>

              <Tab.Pane eventKey="performance">
                <Card>
                  <Card.Header className="bg-info text-white">
                    <h5 className="mb-0 d-flex align-items-center">
                      <BarChartIcon size={20} className="me-2" />
                      AURIX Performance Analysis
                    </h5>
                  </Card.Header>
                  <Card.Body>
                    <div className="text-center py-5">
                      <BarChartIcon size={64} color="#6c757d" className="mb-3" />
                      <h5>Performance Analysis</h5>
                      <p className="text-muted">
                        AURIX will analyze your academic performance and provide detailed insights.
                        This feature analyzes your grades, attendance, and assignment completion rates.
                      </p>
                      <div className="mt-4">
                        <div className="row">
                          <div className="col-md-4">
                            <div className="border rounded p-3">
                              <h6 className="text-primary">Overall Grade</h6>
                              <div className="h4 mb-0">B+</div>
                              <small className="text-success">↑ Improving</small>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="border rounded p-3">
                              <h6 className="text-primary">Attendance Rate</h6>
                              <div className="h4 mb-0">87%</div>
                              <small className="text-warning">→ Stable</small>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="border rounded p-3">
                              <h6 className="text-primary">Assignment Score</h6>
                              <div className="h4 mb-0">92%</div>
                              <small className="text-success">↑ Excellent</small>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Tab.Pane>

              <Tab.Pane eventKey="assignment-help">
                <Card>
                  <Card.Header className="bg-warning text-dark">
                    <h5 className="mb-0 d-flex align-items-center">
                      <BookIcon size={20} className="me-2" />
                      AURIX Assignment Helper
                    </h5>
                  </Card.Header>
                  <Card.Body>
                    <div className="text-center py-5">
                      <BookIcon size={64} color="#6c757d" className="mb-3" />
                      <h5>Assignment Help</h5>
                      <p className="text-muted">
                        Get AURIX-powered assistance with your assignments. 
                        Provide your assignment topic and get structured guidance, key points, and helpful resources.
                      </p>
                      <div className="mt-4">
                        <div className="row">
                          <div className="col-md-6">
                            <div className="border rounded p-3 text-start">
                              <h6 className="text-primary">Recent Help Topics</h6>
                              <ul className="list-unstyled mb-0">
                                <li className="mb-2">• Calculus Integration Problems</li>
                                <li className="mb-2">• Physics Motion Analysis</li>
                                <li className="mb-2">• Chemistry Molecular Structure</li>
                                <li className="mb-0">• Programming Algorithms</li>
                              </ul>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="border rounded p-3 text-start">
                              <h6 className="text-primary">AURIX Can Help With</h6>
                              <ul className="list-unstyled mb-0">
                                <li className="mb-2">• Step-by-step approach</li>
                                <li className="mb-2">• Key concepts explanation</li>
                                <li className="mb-2">• Resource recommendations</li>
                                <li className="mb-0">• Time estimation</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    </Container>
  );
};

export default AIDashboard;