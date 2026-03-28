import React, { useState, useEffect } from 'react';
import ChatWindow from '../components/ChatWindow';
import { chatAPI } from '../utils/chatAPI';
import '../styles/ChatPage.css';

const InterviewPrep = () => {
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [interviewType, setInterviewType] = useState('');
  const [quickMessage, setQuickMessage] = useState(null);

  useEffect(() => {
    startConversation();
  }, []);

  const startConversation = async () => {
    try {
      setLoading(true);
      const response = await chatAPI.startConversation('interview_prep');
      setConversationId(response.data.conversationId);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInterviewTypeChange = async (type) => {
    setInterviewType(type);
    try {
      await chatAPI.updateMetadata(conversationId, { interviewType: type });
    } catch (err) {
      console.error('Error updating interview type:', err);
    }
    // Also send a quick message relevant to the selected type
    const typeQuestions = {
      behavioral: 'What are common behavioral interview questions and how do I answer them?',
      technical: 'How do I prepare for a technical interview?',
      general: 'What are common HR interview questions I should prepare for?',
    };
    if (typeQuestions[type]) {
      handleQuickQuestion(typeQuestions[type]);
    }
  };

  const handleQuickQuestion = (question) => {
    setQuickMessage(null);
    setTimeout(() => setQuickMessage(question), 50);
  };

  if (loading) {
    return (
      <div className="chat-page">
        <div className="loading">Loading interview prep assistant...</div>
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
          <h3>📋 Interview Types</h3>
          <div className="button-group">
            <button
              className={`interview-type-btn ${interviewType === 'behavioral' ? 'active' : ''}`}
              onClick={() => handleInterviewTypeChange('behavioral')}
            >
              Behavioral
            </button>
            <button
              className={`interview-type-btn ${interviewType === 'technical' ? 'active' : ''}`}
              onClick={() => handleInterviewTypeChange('technical')}
            >
              Technical
            </button>
            <button
              className={`interview-type-btn ${interviewType === 'general' ? 'active' : ''}`}
              onClick={() => handleInterviewTypeChange('general')}
            >
              General HR
            </button>
          </div>
        </div>

        <div className="sidebar-section">
          <h3>💬 Quick Questions</h3>
          <button className="quick-question" onClick={() => handleQuickQuestion('How do I answer tell me about yourself?')}>
            Tell me about yourself
          </button>
          <button className="quick-question" onClick={() => handleQuickQuestion('What are my strengths and weaknesses interview answer?')}>
            Strengths &amp; Weaknesses
          </button>
          <button className="quick-question" onClick={() => handleQuickQuestion('Why should we hire you interview answer?')}>
            Why should we hire you?
          </button>
          <button className="quick-question" onClick={() => handleQuickQuestion('Where do you see yourself in 5 years?')}>
            5-Year Plan Question
          </button>
          <button className="quick-question" onClick={() => handleQuickQuestion('What are communication tips for interviews?')}>
            Communication Tips
          </button>
          <button className="quick-question" onClick={() => handleQuickQuestion('How to prepare for internship interview?')}>
            Internship Prep
          </button>
          <button className="quick-question" onClick={() => handleQuickQuestion('Entry level IT job interview tips for fresh graduates')}>
            Entry-Level IT Interview
          </button>
          <button className="quick-question" onClick={() => handleQuickQuestion('How to answer salary expectation question in interview?')}>
            Salary Negotiation
          </button>
        </div>

        <div className="sidebar-section">
          <h3>💪 Practice Now</h3>
          <p>Start a mock interview to practice answering questions with AI feedback.</p>
          <button className="cta-button" onClick={() => handleQuickQuestion('Give me mock interview practice questions')}>
            Start Mock Interview
          </button>
        </div>

        <div className="sidebar-section">
          <h3>🏗️ STAR Method</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><strong>S</strong>ituation – Set the scene</li>
            <li><strong>T</strong>ask – What was your role?</li>
            <li><strong>A</strong>ction – What did you do?</li>
            <li><strong>R</strong>esult – What was the outcome?</li>
          </ul>
        </div>
      </div>

      <div className="chat-main">
        {conversationId && (
          <ChatWindow
            conversationId={conversationId}
            chatType="interview_prep"
            externalMessage={quickMessage}
            onExternalMessageSent={() => setQuickMessage(null)}
          />
        )}
      </div>
    </div>
  );
};

export default InterviewPrep;

