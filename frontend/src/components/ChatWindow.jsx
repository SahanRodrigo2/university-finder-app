import React, { useState, useEffect, useRef } from 'react';
import { chatAPI } from '../utils/chatAPI';
import '../styles/ChatPage.css';

// Renders simple markdown-like formatting: **bold**, ---
const FormattedMessage = ({ text }) => {
  const lines = text.split('\n');
  return (
    <div>
      {lines.map((line, i) => {
        if (line.trim() === '---') {
          return <hr key={i} style={{ margin: '8px 0', opacity: 0.3 }} />;
        }
        // Bold: **text**
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} style={{ margin: '2px 0' }}>
            {parts.map((part, j) =>
              part.startsWith('**') && part.endsWith('**') ? (
                <strong key={j}>{part.slice(2, -2)}</strong>
              ) : (
                part
              )
            )}
          </p>
        );
      })}
    </div>
  );
};

const ChatWindow = ({ conversationId, chatType, jobDescription = null, externalMessage = null, onExternalMessageSent = null }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [conversation, setConversation] = useState(null);
  const [questionProgress, setQuestionProgress] = useState({ current: 0, total: 0 });
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    loadConversation();
  }, [conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const extractProgress = (msgs, meta) => {
    if (chatType !== 'job_interview') return;
    const total = meta?.interviewQuestions?.length || 0;
    const answered = meta?.answersGiven || 0;
    setQuestionProgress({ current: answered, total });
  };

  // Send a message programmatically (e.g. from quick question buttons)
  const sendMessageDirectly = async (text) => {
    if (!text || !text.trim() || loading) return;
    const userMsg = text.trim();
    setLoading(true);
    setError(null);
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: userMsg, timestamp: new Date().toISOString() },
    ]);
    try {
      const response = await chatAPI.sendMessage(conversationId, userMsg);
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          content: response.data.botResponse,
          timestamp: new Date().toISOString(),
          intent: response.data.intent?.intentId,
        },
      ]);
    } catch (err) {
      setError(err.message);
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  useEffect(() => {
    if (externalMessage && externalMessage.trim() && conversationId) {
      sendMessageDirectly(externalMessage);
      if (onExternalMessageSent) onExternalMessageSent();
    }
  }, [externalMessage]);

  const loadConversation = async () => {
    try {
      const response = await chatAPI.getConversation(conversationId);
      setConversation(response.data);
      setMessages(response.data.messages || []);
      extractProgress(response.data.messages, response.data.metadata);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (inputMessage.trim().length === 0) return;

    const userMsg = inputMessage;
    setInputMessage('');
    setLoading(true);
    setError(null);

    // Optimistically show user message
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: userMsg, timestamp: new Date().toISOString() },
    ]);

    try {
      const response = await chatAPI.sendMessage(conversationId, userMsg);
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          content: response.data.botResponse,
          timestamp: new Date().toISOString(),
          intent: response.data.intent?.intentId,
        },
      ]);
      // Refresh metadata for progress tracking
      if (chatType === 'job_interview') {
        const conv = await chatAPI.getConversation(conversationId);
        extractProgress(conv.data.messages, conv.data.metadata);
      }
    } catch (err) {
      setError(err.message);
      setMessages((prev) => prev.slice(0, -1));
      setInputMessage(userMsg);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const isInterviewMode = chatType === 'job_interview';
  const interviewDone =
    isInterviewMode && questionProgress.total > 0 && questionProgress.current >= questionProgress.total;

  const headerTitle =
    chatType === 'career'
      ? '🎯 Career Guidance'
      : chatType === 'interview_prep'
      ? '💼 Interview Preparation'
      : chatType === 'job_interview'
      ? '🏢 Job Interview AI'
      : '🎓 University Helper';

  const headerSubtitle = isInterviewMode
    ? questionProgress.total > 0
      ? `Question ${Math.min(questionProgress.current + 1, questionProgress.total)} of ${questionProgress.total}`
      : 'AI Interviewer — answer each question out loud'
    : 'Chat with AI Assistant';

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>{headerTitle}</h2>
        <p className="chat-subtitle">{headerSubtitle}</p>
        {isInterviewMode && questionProgress.total > 0 && (
          <div className="interview-progress-bar">
            <div
              className="interview-progress-fill"
              style={{ width: `${(questionProgress.current / questionProgress.total) * 100}%` }}
            />
          </div>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="messages-container">
        {messages.length === 0 && !isInterviewMode && (
          <div className="empty-chat">
            <p>👋 Start a conversation with the AI assistant!</p>
            <p>Ask questions about career, interviews, or university applications.</p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role}`}>
            <div className="message-content">
              {msg.role === 'bot' && (
                <span className="bot-avatar">{isInterviewMode ? '👔' : '🤖'}</span>
              )}
              <div className="message-text">
                {msg.role === 'bot' ? (
                  <FormattedMessage text={msg.content} />
                ) : (
                  msg.content
                )}
              </div>
              {msg.role === 'user' && <span className="user-avatar">👤</span>}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message bot">
            <div className="message-content">
              <span className="bot-avatar">{isInterviewMode ? '👔' : '🤖'}</span>
              <div className="message-text typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="message-input-form">
        <input
          ref={inputRef}
          type="text"
          placeholder={
            isInterviewMode
              ? interviewDone
                ? 'Interview complete! Ask any follow-up questions...'
                : 'Type your answer here...'
              : 'Type your message... (max 5000 characters)'
          }
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          disabled={loading}
          maxLength="5000"
          className="message-input"
        />
        <button type="submit" disabled={loading || inputMessage.trim().length === 0}>
          {loading ? '⏳' : isInterviewMode ? '📤 Answer' : '📤 Send'}
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
