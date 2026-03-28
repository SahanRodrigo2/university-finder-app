import React, { useState, useEffect } from 'react';
import ChatWindow from '../components/ChatWindow';
import { chatAPI } from '../utils/chatAPI';
import '../styles/ChatPage.css';

const JobInterviewAI = () => {
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [started, setStarted] = useState(false);
  const [targetCompany, setTargetCompany] = useState('');

  const startConversation = async () => {
    if (!jobDescription.trim()) {
      setError('Please paste a job description');
      return;
    }

    try {
      setLoading(true);
      const response = await chatAPI.startConversation('job_interview', jobDescription, jobTitle || null);
      setConversationId(response.data.conversationId);
      setStarted(true);
      setError(null);

      if (targetCompany) {
        await chatAPI.updateMetadata(response.data.conversationId, {
          targetCompany,
          jobDescription,
        });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (started && conversationId) {
    return (
      <div className="chat-page">
        <div className="chat-sidebar">
          <div className="sidebar-section">
            <h3>📝 Job Details</h3>
            <p>
              <strong>Role:</strong> {jobTitle || 'Not specified'}
            </p>
            <p>
              <strong>Company:</strong> {targetCompany || 'Not specified'}
            </p>
            <p className="description-preview">
              <strong>JD:</strong> {jobDescription.substring(0, 100)}...
            </p>
            <button
              className="secondary-btn"
              onClick={() => {
                setStarted(false);
                setConversationId(null);
              }}
            >
              Change Job Description
            </button>
          </div>

          <div className="sidebar-section">
            <h3>💡 Interview Tips</h3>
            <ul>
              <li>🎯 Use the <strong>STAR</strong> method for behavioral questions</li>
              <li>📊 Include <strong>numbers &amp; results</strong> in your answers</li>
              <li>⏱️ Aim for <strong>1–2 minute</strong> answers</li>
              <li>💬 Be <strong>specific</strong>, avoid vague responses</li>
              <li>❓ Ask <strong>clarifying questions</strong> if unsure</li>
            </ul>
          </div>

          <div className="sidebar-section">
            <h3>🏗️ STAR Method</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><strong>S</strong>ituation — Set the scene</li>
              <li><strong>T</strong>ask — What was your role?</li>
              <li><strong>A</strong>ction — What did you do?</li>
              <li><strong>R</strong>esult — What was the outcome?</li>
            </ul>
          </div>
        </div>

        <div className="chat-main">
          <ChatWindow
            conversationId={conversationId}
            chatType="job_interview"
            jobDescription={jobDescription}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="chat-page">
      <div className="job-interview-setup">
        <div className="setup-container">
          <h1>🏢 Job-Specific Interview AI</h1>
          <p className="subtitle">Paste the job description to get customized interview prep</p>

          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="jobtitle">Job Title <span style={{color:'#888', fontWeight:'normal'}}>(Optional — helps personalize questions)</span></label>
            <input
              id="jobtitle"
              type="text"
              placeholder="e.g., Software Engineer, Data Analyst, Marketing Manager"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="company">Target Company (Optional)</label>
            <input
              id="company"
              type="text"
              placeholder="e.g., Google, Microsoft, Startup XYZ"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              className="input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="jd">
              📄 Paste Job Description <span className="required">*</span>
            </label>
            <textarea
              id="jd"
              placeholder="Copy and paste the complete job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows="12"
              className="textarea"
            />
            <small>
              Characters: {jobDescription.length} / 50000
            </small>
          </div>

          <button
            onClick={startConversation}
            disabled={loading || !jobDescription.trim()}
            className="cta-button large"
          >
            {loading ? '⏳ Starting...' : '🚀 Start Interview Prep'}
          </button>

          <div className="tips-section">
            <h3>💡 How it works:</h3>
            <ol>
              <li>Paste the job description from the posting</li>
              <li>AI analyzes key requirements and skills</li>
              <li>Get customized interview questions</li>
              <li>Practice answers with feedback</li>
              <li>Prepare for role-specific challenges</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobInterviewAI;
