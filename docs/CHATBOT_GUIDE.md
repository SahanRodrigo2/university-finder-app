# Chatbot Implementation Guide

## Chatbot Overview

The chatbot serves three main purposes:
1. **Career Questions**: Answer questions about careers, skills, and job market
2. **Interview Guidance**: Prepare students for interviews
3. **University Application Help**: Guide through application processes

## Architecture

```
┌─────────────────────────────────────────┐
│       Frontend Chatbot Widget           │
│  (React Component, floating button)     │
└──────────────┬──────────────────────────┘
               │
               │ WebSocket / REST
               │
┌──────────────▼──────────────────────────┐
│   Backend Chatbot Service (Node.js)     │
├─────────────────────────────────────────┤
│ • Intent Recognition                    │
│ • Context Management                    │
│ • Session Storage                       │
└──────────────┬──────────────────────────┘
               │
       ┌───────┴───────┐
       │               │
       ▼               ▼
   ┌────────┐    ┌──────────────┐
   │MongoDB │    │ ML Classifier│
   │Intents │    │  (Python)    │
   └────────┘    └──────────────┘
```

## Predefined Intents

### Career-Related Intents

```javascript
{
  intent: "career_salary",
  patterns: [
    "What is the salary for software engineers?",
    "How much can I earn as a doctor?",
    "salary expectations for finance"
  ],
  responses: [
    "A software engineer typically earns Rs. 4-12 LKR per year depending on experience...",
    "The average salary is fetched from our careers database..."
  ],
  context: "career"
}

{
  intent: "career_skills",
  patterns: [
    "What skills do I need for web development?",
    "Skills required for data science",
    "How to become a software engineer?"
  ],
  responses: [
    "For web development, you'll need: HTML/CSS, JavaScript, React/Vue, Databases...",
  ],
  context: "career"
}

{
  intent: "career_paths",
  patterns: [
    "What careers suit me?",
    "Career options after science stream",
    "Which career should I choose?"
  ],
  responses: [
    "Based on your profile, I recommend checking our recommendation engine...",
  ],
  context: "career"
}
```

### University-Related Intents

```javascript
{
  intent: "university_admission",
  patterns: [
    "How do I apply to universities?",
    "University application process",
    "What's the admission requirement?"
  ],
  responses: [
    "University admission typically requires: A/L results, Z-score, application form...",
  ],
  context: "university"
}

{
  intent: "university_fees",
  patterns: [
    "How much does university cost?",
    "Tuition fees for engineering",
    "Are there scholarships available?"
  ],
  responses: [
    "University fees vary. Government universities charge minimal fees...",
  ],
  context: "university"
}
```

### Interview-Related Intents

```javascript
{
  intent: "interview_preparation",
  patterns: [
    "How to prepare for interviews?",
    "Interview tips",
    "What questions will they ask?"
  ],
  responses: [
    "Key interview tips: 1. Research the company, 2. Practice common questions...",
  ],
  context: "interview"
}

{
  intent: "interview_questions",
  patterns: [
    "Tell me about yourself",
    "Common interview questions",
    "What should I say in an interview?"
  ],
  responses: [
    "For 'Tell me about yourself': Keep it to 60-90 seconds, focus on relevant experience...",
  ],
  context: "interview"
}
```

## Backend Chatbot Routes

```javascript
// POST /api/v1/chatbot/message
// Send a message to the chatbot
{
  request: {
    message: "What skills do I need for web development?",
    sessionId: "user-session-123" // optional for context
  },
  response: {
    success: true,
    data: {
      reply: "For web development, you'll need: HTML/CSS, JavaScript...",
      intent: "career_skills",
      confidence: 0.95,
      relatedQuestions: [
        "What are the best courses for web development?",
        "How to find web development jobs?"
      ]
    }
  }
}

// POST /api/v1/chatbot/train
// Admin endpoint to train intent classifier
{
  request: {
    intents: [...]
  },
  response: {
    success: true,
    message: "Intent classifier trained successfully"
  }
}
```

## Chatbot Service Implementation (Backend)

```javascript
// src/services/chatbotService.js

import axios from 'axios';

export class ChatbotService {
  static async classifyIntent(message) {
    // Call Python ML service to classify intent
    try {
      const response = await axios.post(
        `${process.env.ML_ENGINE_URL}/api/ml/chatbot/classify`,
        { message }
      );
      return response.data.data;
    } catch (error) {
      return this.fallbackClassify(message);
    }
  }

  static fallbackClassify(message) {
    // Local intent matching if ML service is down
    const intents = this.getIntents();
    const words = message.toLowerCase().split(' ');
    
    for (const intent of intents) {
      const matchCount = intent.patterns.filter(pattern =>
        words.some(word => pattern.toLowerCase().includes(word))
      ).length;
      
      if (matchCount > 0) {
        return {
          intent: intent.intent,
          confidence: matchCount / intent.patterns.length,
          response: intent.responses[0]
        };
      }
    }
    
    return {
      intent: 'unknown',
      confidence: 0,
      response: "I'm not sure about that. Could you rephrase your question?"
    };
  }

  static getIntents() {
    // Fetch from MongoDB or memory
    return [
      // ... predefined intents
    ];
  }

  static async getRelatedQuestions(intent) {
    // Get follow-up questions for context
    const relatedIntents = this.getIntents()
      .filter(i => i.context === this.getIntentContext(intent))
      .slice(0, 3);
    
    return relatedIntents.map(i => i.patterns[0]);
  }

  static getIntentContext(intent) {
    const intents = this.getIntents();
    return intents.find(i => i.intent === intent)?.context || 'general';
  }
}
```

## Frontend Chatbot Widget

```jsx
// src/components/ChatbotWidget.jsx

import React, { useState, useRef, useEffect } from 'react';
import apiClient from '../utils/apiClient';
import { FiMessageCircle, FiX } from 'react-icons/fi';

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your career guidance assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messageEndRef = useRef(null);

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await apiClient.post('/chatbot/message', {
        message: input,
      });

      const botMessage = {
        id: messages.length + 2,
        text: response.data.data.reply,
        sender: 'bot',
        timestamp: new Date(),
        relatedQuestions: response.data.data.relatedQuestions,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        id: messages.length + 2,
        text: "Sorry, I couldn't process that. Please try again.",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition"
        >
          <FiMessageCircle size={24} />
        </button>
      ) : (
        <div className="bg-white rounded-lg shadow-xl w-96 h-[500px] flex flex-col">
          {/* Header */}
          <div className="bg-indigo-600 text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">Career Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="text-white hover:bg-indigo-700 p-1 rounded">
              <FiX size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 px-4 py-2 rounded-lg">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          {/* Input */}
          <div className="border-t p-4 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything..."
              className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleSendMessage}
              disabled={loading}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
```

## Intent Training Dataset

The system should be trained on the following categories:

1. **Career-Related** (25 intents)
   - Salary inquiries
   - Skill requirements
   - Career paths
   - Job market trends

2. **University-Related** (20 intents)
   - Admission requirements
   - Fees and scholarships
   - Course options
   - University rankings

3. **Interview-Related** (15 intents)
   - Preparation tips
   - Common questions
   - Dress code
   - Post-interview etiquette

4. **Certification-Related** (10 intents)
   - Course recommendations
   - Duration and cost
   - Provider comparisons

5. **General** (10 intents)
   - Greetings
   - Help requests
   - Feedback

## Performance Metrics

- **Intent Classification Accuracy**: Target >90%
- **Response Time**: <200ms
- **User Satisfaction**: Target >4.5/5
- **Fallback Rate**: <5%

## Future Enhancements

1. **Context Memory**: Remember previous messages in conversation
2. **User Preferences**: Learn from user interactions
3. **Multi-language**: Support Sinhala and Tamil
4. **Voice Input**: Speech-to-text integration
5. **Sentiment Analysis**: Detect user frustration and escalate
6. **Integration with Human Agents**: For complex queries

