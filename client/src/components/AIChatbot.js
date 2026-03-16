import React, { useState, useRef, useEffect } from 'react';
import { SendIcon } from './Icons';

const AIChatbot = ({ user }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hello ${user?.name || 'there'}! I'm AURIX, your AI assistant. How can I help you with your studies today?`,
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Get current user info from localStorage
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      
      const response = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          message: inputMessage,
          user_id: currentUser.email || user?.email,
          role: currentUser.role || user?.role || 'student',
          context: `User: ${currentUser.name || user?.name || 'Student'}, Platform: Smart Classrooms Analytics`
        })
      });

      const data = await response.json();
      console.log('AI Response:', data); // Debug log
      
      if (data.success) {
        const aiMessage = {
          id: Date.now() + 1,
          text: data.message || data.response || 'No response received',
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "I'm sorry, I'm having trouble processing your request right now. Please try again.",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: `Hello ${user?.name || 'there'}! I'm AURIX, your AI assistant. How can I help you with your studies today?`,
        sender: 'ai',
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="ai-chatbot-container">
      {/* Header */}
      <div className="chat-header">
        <div className="header-left">
          <div className="ai-avatar">
            <div className="avatar-inner">
              🧠
            </div>
            <div className="status-dot"></div>
          </div>
          <div className="ai-info">
            <h6 className="ai-name">AURIX</h6>
            <span className="ai-status">Online • AI Study Assistant</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="action-btn" onClick={clearChat} title="Clear Chat">
            🗑️
          </button>
        </div>
      </div>
      
      {/* Messages */}
      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message-wrapper ${message.sender}`}>
            {message.sender === 'ai' && (
              <div className="message-avatar">
                🧠
              </div>
            )}
            <div className="message-bubble">
              <div className="message-text">
                {message.text}
              </div>
              <div className="message-time">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
            {message.sender === 'user' && (
              <div className="message-avatar user-avatar">
                👤
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="message-wrapper ai">
            <div className="message-avatar">
              🧠
            </div>
            <div className="message-bubble typing-bubble">
              <div className="typing-animation">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
              <span className="typing-text">AURIX is thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input */}
      <div className="chat-input-container">
        <div className="input-wrapper">
          <textarea
            className="message-input"
            placeholder="Ask AURIX anything about your studies..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            rows="1"
            disabled={isLoading}
          />
          <button 
            className="send-button" 
            onClick={sendMessage}
            disabled={!inputMessage.trim() || isLoading}
          >
            <SendIcon size={18} />
          </button>
        </div>
        <div className="input-footer">
          <span className="footer-text">Press Enter to send • Shift+Enter for new line</span>
        </div>
      </div>
      
      <style jsx>{`
        .ai-chatbot-container {
          display: flex;
          flex-direction: column;
          height: 600px;
          background: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .chat-header {
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%);
          padding: 16px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;
          position: relative;
          overflow: hidden;
        }
        
        .chat-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 100%);
          pointer-events: none;
        }
        
        .header-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .ai-avatar {
          position: relative;
          width: 44px;
          height: 44px;
        }
        
        .avatar-inner {
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.3);
        }
        
        .status-dot {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 12px;
          height: 12px;
          background: #10b981;
          border-radius: 50%;
          border: 2px solid white;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        
        .ai-info {
          display: flex;
          flex-direction: column;
        }
        
        .ai-name {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        
        .ai-status {
          font-size: 12px;
          opacity: 0.9;
          font-weight: 400;
        }
        
        .header-actions {
          display: flex;
          gap: 8px;
        }
        
        .action-btn {
          width: 36px;
          height: 36px;
          border: none;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          backdrop-filter: blur(10px);
        }
        
        .action-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.05);
        }
        
        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          background: linear-gradient(to bottom, #f8fafc 0%, #f1f5f9 100%);
          position: relative;
        }
        
        .message-wrapper {
          display: flex;
          margin-bottom: 16px;
          align-items: flex-end;
          gap: 8px;
        }
        
        .message-wrapper.user {
          flex-direction: row-reverse;
        }
        
        .message-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          flex-shrink: 0;
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          color: white;
          box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
        }
        
        .user-avatar {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
        }
        
        .message-bubble {
          max-width: 75%;
          position: relative;
        }
        
        .message-wrapper.ai .message-bubble {
          background: white;
          border-radius: 18px 18px 18px 4px;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }
        
        .message-wrapper.user .message-bubble {
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          color: white;
          border-radius: 18px 18px 4px 18px;
          box-shadow: 0 2px 12px rgba(99, 102, 241, 0.3);
        }
        
        .message-text {
          padding: 12px 16px;
          line-height: 1.5;
          font-size: 14px;
          word-wrap: break-word;
        }
        
        .message-time {
          padding: 0 16px 8px;
          font-size: 11px;
          opacity: 0.7;
        }
        
        .typing-bubble {
          background: white !important;
          border-radius: 18px 18px 18px 4px !important;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08) !important;
          border: 1px solid rgba(0, 0, 0, 0.05) !important;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .typing-animation {
          display: flex;
          gap: 4px;
        }
        
        .typing-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #6366f1;
          animation: typing 1.4s infinite ease-in-out;
        }
        
        .typing-dot:nth-child(1) { animation-delay: -0.32s; }
        .typing-dot:nth-child(2) { animation-delay: -0.16s; }
        .typing-dot:nth-child(3) { animation-delay: 0s; }
        
        @keyframes typing {
          0%, 80%, 100% {
            transform: scale(0.6);
            opacity: 0.4;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .typing-text {
          font-size: 12px;
          color: #6b7280;
          font-style: italic;
        }
        
        .chat-input-container {
          background: white;
          border-top: 1px solid #e5e7eb;
          padding: 16px 20px 12px;
        }
        
        .input-wrapper {
          display: flex;
          align-items: flex-end;
          gap: 12px;
          background: #f9fafb;
          border-radius: 24px;
          padding: 8px;
          border: 1px solid #e5e7eb;
          transition: all 0.2s ease;
        }
        
        .input-wrapper:focus-within {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }
        
        .message-input {
          flex: 1;
          border: none;
          background: transparent;
          padding: 8px 12px;
          font-size: 14px;
          resize: none;
          outline: none;
          max-height: 120px;
          min-height: 20px;
          line-height: 1.5;
        }
        
        .message-input::placeholder {
          color: #9ca3af;
        }
        
        .send-button {
          width: 40px;
          height: 40px;
          border: none;
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          color: white;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }
        
        .send-button:hover:not(:disabled) {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
        }
        
        .send-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }
        
        .input-footer {
          margin-top: 8px;
          text-align: center;
        }
        
        .footer-text {
          font-size: 11px;
          color: #9ca3af;
        }
        
        .chat-messages::-webkit-scrollbar {
          width: 6px;
        }
        
        .chat-messages::-webkit-scrollbar-track {
          background: transparent;
        }
        
        .chat-messages::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 3px;
        }
        
        .chat-messages::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
};

export default AIChatbot;