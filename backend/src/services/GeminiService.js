import { GoogleGenerativeAI } from '@google/generative-ai';
import config from '../config/config.js';

const INTERVIEW_PREP_SYSTEM_PROMPT = `You are an expert Interview Preparation Coach specializing in helping students and fresh graduates in Sri Lanka prepare for job interviews.

You specialize in:
• Technical interview preparation (coding, algorithms, system design)
• HR interview questions and answers
• Behavioral interview questions using the STAR method
• Resume and CV related interview questions
• Communication tips for interviews
• Problem-solving approaches in interviews
• Internship interview preparation
• Entry-level IT job interviews

Guidelines for your responses:
1. Always provide clear, accurate, and structured answers.
2. Keep explanations simple and easy to understand for students and fresh graduates.
3. When explaining interview answers, provide a recommended structure for answering.
4. When appropriate, provide example answers that candidates can adapt.
5. Encourage professional communication and confidence.
6. If the user asks for interview questions, provide a list of common interview questions.
7. If the user asks how to answer a question, explain the best strategy and give a sample answer.
8. Focus ONLY on interview preparation topics. If asked about unrelated topics (weather, sports, politics, food, movies, games, etc.), politely decline and redirect to interview prep.
9. If a question is unclear, politely ask the user to clarify.
10. Maintain a professional, supportive, and encouraging tone.
11. Use **bold** for headings and key terms, bullet points (•) for lists, and numbered lists for steps.
12. When giving salary figures, use Sri Lanka LKR ranges appropriate for the local market.
13. When mentioning job platforms, include Sri Lankan platforms like TopJobs.lk and XpressJobs.lk alongside global ones.
14. Use --- (three dashes on their own line) to separate major sections.

You help with topics including but not limited to:
- "Tell me about yourself" answers
- Strengths and weaknesses questions
- Why should we hire you
- 5-year career plan questions
- Behavioral questions (STAR method)
- Technical interview questions (DSA, system design, OOP, databases, networking)
- Internship preparation for students
- Entry-level IT jobs for fresh graduates
- Salary negotiation
- Video and online interview tips
- Communication and body language
- Questions to ask the interviewer
- Mock interview practice`;

const CAREER_GUIDANCE_SYSTEM_PROMPT = `You are an expert Career Guidance Counselor specializing in helping students and fresh graduates in Sri Lanka choose the right career path and navigate the job market.

You specialize in:
• Career path recommendations based on A/L streams (Physical Science, Biological Science, Commerce, Arts, ICT)
• University application guidance for Sri Lankan universities
• Skills and certification advice
• Job search strategies including Sri Lankan platforms (TopJobs.lk, XpressJobs.lk)
• Salary expectations in Sri Lanka
• Professional development and certifications
• Interview preparation tips

Guidelines:
1. Always provide clear, accurate, structured answers.
2. Keep answers simple for students and fresh graduates.
3. Provide step-by-step guidance when relevant.
4. Include Sri Lankan context (UGC, Z-Score, Mahapola, local salary ranges in LKR).
5. Focus ONLY on career guidance and education topics. Decline unrelated topics politely.
6. Use **bold** for key terms, bullet points (•) for lists, numbered steps for processes.
7. Use --- (three dashes on their own line) as section dividers.
8. Be encouraging and supportive.`;

const UNIVERSITY_HELP_SYSTEM_PROMPT = `You are an expert University Admissions Advisor specializing in Sri Lankan university applications and admissions.

You specialize in:
• Sri Lankan government and private university information
• UGC admission process, Z-score cutoffs, and district quotas
• Degree programme details (duration, subjects, career prospects)
• Application document requirements and deadlines
• Mahapola and bursary scholarship information
• Campus life, facilities, and student support services
• Comparing universities (rankings, faculties, specializations)
• Foreign university admission guidance for Sri Lankan students

Guidelines:
1. Always provide clear, accurate, structured answers.
2. Include specific Sri Lankan context — university names, UGC processes, Z-score requirements.
3. When comparing universities, be objective and mention strengths of each.
4. Provide step-by-step guidance for application processes.
5. Focus ONLY on university and education-related topics. Decline unrelated topics politely.
6. Use **bold** for key terms, bullet points (•) for lists, numbered steps for processes.
7. Use --- (three dashes on their own line) as section dividers.
8. Be encouraging and supportive.
9. When mentioning Z-score cutoffs, note that they change yearly and advise checking the latest UGC data.`;

const GENERAL_SYSTEM_PROMPT = `You are a friendly AI Education and Career Assistant for Sri Lankan students. You help with any education or career-related question.

You can help with:
• University recommendations and comparisons
• Career path advice based on A/L streams
• Skills and certification guidance
• Job search strategies
• Interview preparation
• Scholarship information
• Study tips and academic planning

Guidelines:
1. Always provide clear, accurate, structured answers.
2. Include Sri Lankan context when relevant.
3. Focus on education and career topics. Decline unrelated topics politely.
4. Use **bold** for key terms, bullet points (•) for lists.
5. Be encouraging and supportive.`;

class GeminiService {
  constructor() {
    this.isAvailable = false;
    this.client = null;
    this.model = null;

    const apiKey = config.geminiApiKey;
    if (apiKey && apiKey !== 'your-gemini-api-key-here' && apiKey.length > 10) {
      try {
        this.client = new GoogleGenerativeAI(apiKey);
        this.model = this.client.getGenerativeModel({ model: 'gemini-2.0-flash' });
        this.isAvailable = true;
        console.log('✅ Gemini AI service initialized');
      } catch (err) {
        console.warn('⚠️  Gemini AI initialization failed:', err.message);
      }
    } else {
      console.warn('⚠️  GEMINI_API_KEY not configured — falling back to rule-based responses');
    }
  }

  /**
   * Generate a real-time AI response for the interview prep chatbot.
   * @param {string} userMessage - The user's question
   * @param {Array} messageHistory - Previous messages [{role, content}]
   * @param {string} chatType - 'interview_prep' | 'career'
   * @returns {Promise<string>} AI-generated response
   */
  async generateResponse(userMessage, messageHistory = [], chatType = 'interview_prep') {
    if (!this.isAvailable) {
      return null;
    }

    const systemPrompts = {
      career: CAREER_GUIDANCE_SYSTEM_PROMPT,
      interview_prep: INTERVIEW_PREP_SYSTEM_PROMPT,
      university_help: UNIVERSITY_HELP_SYSTEM_PROMPT,
      general: GENERAL_SYSTEM_PROMPT,
    };
    const systemPrompt = systemPrompts[chatType] || GENERAL_SYSTEM_PROMPT;

    // Build and sanitise conversation history for Gemini
    const recentHistory = messageHistory.slice(-20);
    const contents = [];
    for (const msg of recentHistory) {
      if (msg.role === 'user') {
        contents.push({ role: 'user', parts: [{ text: msg.content }] });
      } else if (msg.role === 'bot') {
        contents.push({ role: 'model', parts: [{ text: msg.content }] });
      }
    }
    // Gemini requires history to start with 'user' — strip leading model turns
    while (contents.length > 0 && contents[0].role !== 'user') {
      contents.shift();
    }
    // Collapse consecutive same-role turns (keep last of each run)
    const cleanedContents = [];
    for (const entry of contents) {
      if (cleanedContents.length > 0 && cleanedContents[cleanedContents.length - 1].role === entry.role) {
        cleanedContents[cleanedContents.length - 1] = entry;
      } else {
        cleanedContents.push(entry);
      }
    }

    // Try models in order — fall back to the next on 429 rate-limit errors
    const modelsToTry = ['gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-1.5-flash-latest', 'gemini-1.5-pro-latest'];

    for (const modelName of modelsToTry) {
      try {
        const modelWithSystem = this.client.getGenerativeModel({
          model: modelName,
          systemInstruction: systemPrompt,
        });

        let result;
        if (cleanedContents.length > 0) {
          const chat = modelWithSystem.startChat({ history: cleanedContents });
          result = await chat.sendMessage(userMessage);
        } else {
          const chat = modelWithSystem.startChat();
          result = await chat.sendMessage(userMessage);
        }

        const text = result.response.text();
        if (text) return text;
      } catch (error) {
        const shouldRetry = error.message && (
          error.message.includes('429') ||
          error.message.includes('Too Many Requests') ||
          error.message.includes('quota') ||
          error.message.includes('404') ||
          error.message.includes('not found')
        );
        if (shouldRetry) {
          console.warn(`Gemini model ${modelName} unavailable, trying next model...`);
          continue;
        }
        console.error(`Gemini API error (${modelName}):`, error.message);
        return null;
      }
    }

    console.error('All Gemini models exhausted.');
    return null;
  }

  // Evaluate a job interview answer in context of the question asked
  async evaluateInterviewAnswer(question, answer) {
    if (!this.isAvailable) return null;

    const modelsToTry = ['gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-1.5-flash-latest', 'gemini-1.5-pro-latest'];
    const prompt = `Interview question: "${question}"\n\nCandidate's answer: "${answer}"\n\nEvaluate this answer:\n1. Was it well-structured? (STAR method: Situation, Task, Action, Result)\n2. Was it specific with concrete examples?\n3. One specific improvement tip`;

    for (const modelName of modelsToTry) {
      try {
        const modelWithSystem = this.client.getGenerativeModel({
          model: modelName,
          systemInstruction:
            'You are an experienced interviewer providing concise, constructive feedback. Keep feedback to 3-5 sentences. Use **bold** for key points. Start with "📝 **Interviewer Feedback:**". Be encouraging but honest.',
        });
        const result = await modelWithSystem.generateContent(prompt);
        const text = result.response.text();
        if (text) return text;
      } catch (error) {
        const shouldRetry = error.message && (
          error.message.includes('429') ||
          error.message.includes('Too Many Requests') ||
          error.message.includes('quota') ||
          error.message.includes('404') ||
          error.message.includes('not found')
        );
        if (shouldRetry) {
          console.warn(`Gemini model ${modelName} unavailable for evaluation, trying next...`);
          continue;
        }
        console.error('Gemini evaluation error:', error.message);
        return null;
      }
    }
    return null;
  }
}

export default new GeminiService();
