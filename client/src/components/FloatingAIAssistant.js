import React, { useState } from 'react';
import { Modal, Button, Tab, Nav } from 'react-bootstrap';
import AIChatbot from './AIChatbot';
import AISuggestions from './AISuggestions';
import { BrainIcon, LightbulbIcon, XIcon } from './Icons';

const FloatingAIAssistant = ({ user }) => {
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');

  const handleShow = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  return (
    <>
      {/* Floating AI Icon */}
      <div
        className="floating-ai-button"
        onClick={handleShow}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
          zIndex: 1000,
          transition: 'all 0.3s ease',
          animation: 'pulse 2s infinite'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
        }}
      >
        <BrainIcon size={28} />
      </div>

      {/* AI Assistant Modal */}
      <Modal 
        show={showModal} 
        onHide={handleClose} 
        size="lg"
        centered
        backdrop="static"
      >
        <Modal.Header className="bg-primary text-white border-0">
          <div className="d-flex align-items-center">
            <BrainIcon size={24} className="me-2" />
            <Modal.Title>AURIX Assistant</Modal.Title>
          </div>
          <Button
            variant="outline-light"
            size="sm"
            onClick={handleClose}
            className="ms-auto border-0"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          >
            <XIcon size={16} />
          </Button>
        </Modal.Header>
        
        <Modal.Body className="p-0" style={{ height: '500px' }}>
          <Tab.Container activeKey={activeTab} onSelect={setActiveTab}>
            <div className="d-flex h-100">
              {/* Sidebar */}
              <div className="bg-light border-end" style={{ width: '200px' }}>
                <Nav variant="pills" className="flex-column p-3">
                  <Nav.Item className="mb-2">
                    <Nav.Link 
                      eventKey="chat" 
                      className="d-flex align-items-center text-start border-0 rounded"
                    >
                      <BrainIcon size={16} className="me-2" />
                      Chat
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link 
                      eventKey="suggestions" 
                      className="d-flex align-items-center text-start border-0 rounded"
                    >
                      <LightbulbIcon size={16} className="me-2" />
                      Suggestions
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </div>

              {/* Content */}
              <div className="flex-grow-1">
                <Tab.Content className="h-100">
                  <Tab.Pane eventKey="chat" className="h-100">
                    <div style={{ height: '500px' }}>
                      <AIChatbot user={user} />
                    </div>
                  </Tab.Pane>
                  <Tab.Pane eventKey="suggestions" className="h-100 p-3">
                    <div style={{ height: '470px', overflowY: 'auto' }}>
                      <AISuggestions user={user} subject="Mathematics" />
                    </div>
                  </Tab.Pane>
                </Tab.Content>
              </div>
            </div>
          </Tab.Container>
        </Modal.Body>
      </Modal>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes pulse {
          0% {
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
          }
          50% {
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6), 0 0 0 10px rgba(102, 126, 234, 0.1);
          }
          100% {
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
          }
        }
        
        .floating-ai-button:hover {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
};

export default FloatingAIAssistant;