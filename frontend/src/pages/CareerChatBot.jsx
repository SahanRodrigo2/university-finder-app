import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ChatWindow from '../components/ChatWindow';
import { chatAPI } from '../utils/chatAPI';
import '../styles/ChatPage.css';

const CareerChatBot = () => {
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [careerPath, setCareerPath] = useState('');
  const [quickMessage, setQuickMessage] = useState(null);

  useEffect(() => {
    startConversation();
  }, []);

  const startConversation = async () => {
    try {
      setLoading(true);
      const response = await chatAPI.startConversation('career');
      setConversationId(response.data.conversationId);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCareerPathUpdate = async (path) => {
    setCareerPath(path);
    try {
      await chatAPI.updateMetadata(conversationId, { careerPath: path });
    } catch (err) {
      console.error('Error updating career path:', err);
    }
  };

  const handleQuickQuestion = (question) => {
    // Reset to null first so the same question can be asked twice
    setQuickMessage(null);
    setTimeout(() => setQuickMessage(question), 50);
  };

  if (loading) {
    return (
      <div className="chat-page">
        <div className="loading">Loading career assistant...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="chat-page">
        <div className="error-container">
          <h2>❌ Error</h2>
          <p>{error}</p>
          <button onClick={startConversation}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-page">
      <div className="chat-sidebar">
        <div className="sidebar-section">
          <h3>💡 Quick Tips</h3>
          <ul>
            <li>Ask about career paths and salaries</li>
            <li>Get skill recommendations</li>
            <li>Learn job search strategies</li>
            <li>Explore industry trends</li>
          </ul>
        </div>

        <div className="sidebar-section">
          <h3>🎯 Your Career Path</h3>
          <input
            type="text"
            placeholder="e.g., Software Engineer, Product Manager"
            value={careerPath}
            onChange={(e) => handleCareerPathUpdate(e.target.value)}
            className="input"
          />
        </div>

        <div className="sidebar-section">
          <h3>📚 Common Questions</h3>
          <button className="quick-question" onClick={() => handleQuickQuestion('Best career for me?')}>Best career for me?</button>
          <button className="quick-question" onClick={() => handleQuickQuestion('What skills do I need?')}>What skills do I need?</button>
          <button className="quick-question" onClick={() => handleQuickQuestion('What are the salary expectations?')}>Salary expectations?</button>
          <button className="quick-question" onClick={() => handleQuickQuestion('How to find jobs?')}>How to find jobs?</button>
          <button className="quick-question" onClick={() => handleQuickQuestion('How do I apply for university?')}>How to apply for university?</button>
          <button className="quick-question" onClick={() => handleQuickQuestion('What certifications should I get?')}>What certifications?</button>
        </div>
      </div>

      <div className="chat-main">
        {conversationId && (
          <ChatWindow
            conversationId={conversationId}
            chatType="career"
            externalMessage={quickMessage}
            onExternalMessageSent={() => setQuickMessage(null)}
          />
        )}
      </div>
    </div>
  );
};

export default CareerChatBot;

