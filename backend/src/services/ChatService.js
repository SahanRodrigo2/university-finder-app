import Conversation from '../models/Conversation.js';
import { classifyIntent, getIntentResponse, getIntentsByCategory } from '../utils/intentsData.js';
import geminiService from './GeminiService.js';

class ChatService {
  // Get or create conversation
  async getOrCreateConversation(userId, chatType, jobDescription = null, jobTitle = null) {
    try {
      // For job_interview, always start a fresh session so each JD gets its own interview
      if (chatType === 'job_interview') {
        await Conversation.updateMany(
          { userId, chatType: 'job_interview', isActive: true },
          { isActive: false, status: 'completed' }
        );

        const questions = this._generateInterviewQuestionsFromJD(jobDescription || '');
        // Use explicitly provided job title first; fall back to extraction only as last resort
        const roleTitle = jobTitle?.trim() || this._extractRoleTitle(jobDescription || '');
        const company = this._extractCompanyName(jobDescription || '');

        const greetingMsg = `Hello! I'm your interviewer today${company ? ` from ${company}` : ''}. We're conducting an interview for the **${roleTitle}** position.\n\nI have prepared ${questions.length} questions for you based on the job description. I'll evaluate each of your answers and give you brief feedback before moving on.\n\nLet's get started!\n\n---\n\n**Question 1 of ${questions.length}:**\n\n${questions[0]}`;

        const conversation = new Conversation({
          userId,
          chatType,
          jobDescription,
          messages: [
            {
              role: 'bot',
              content: greetingMsg,
              timestamp: new Date(),
            },
          ],
          totalMessages: 1,
          metadata: {
            interviewQuestions: questions,
            currentQuestionIndex: 0,
            roleTitle,
            company,
            answersGiven: 0,
          },
        });
        await conversation.save();
        return conversation;
      }

      let conversation = await Conversation.findOne({ userId, chatType, isActive: true });
      if (!conversation) {
        conversation = new Conversation({
          userId,
          chatType,
          jobDescription,
          messages: [],
          totalMessages: 0,
        });
        await conversation.save();
      }
      return conversation;
    } catch (error) {
      throw new Error(`Error getting/creating conversation: ${error.message}`);
    }
  }

  // Get conversation history
  async getConversationHistory(conversationId, userId) {
    try {
      const conversation = await Conversation.findOne({
        _id: conversationId,
        userId,
      });

      if (!conversation) {
        throw new Error('Conversation not found');
      }

      return conversation;
    } catch (error) {
      throw new Error(`Error retrieving conversation: ${error.message}`);
    }
  }

  // Process user message and generate response
  async processMessage(conversationId, userId, userMessage) {
    try {
      const conversation = await Conversation.findOne({
        _id: conversationId,
        userId,
      });

      if (!conversation) {
        throw new Error('Conversation not found');
      }

      // Classify user intent
      const intentClassification = classifyIntent(userMessage);

      // Add user message to conversation
      conversation.messages.push({
        role: 'user',
        content: userMessage,
        intent: intentClassification.intentId,
        confidence: intentClassification.confidence,
      });

      // Generate bot response
      const botResponse = await this._generateBotResponse(
        userMessage,
        intentClassification,
        conversation
      );

      // Add bot response to conversation
      conversation.messages.push({
        role: 'bot',
        content: botResponse,
        timestamp: new Date(),
      });

      // Update conversation metadata
      conversation.totalMessages += 2;
      conversation.lastMessageAt = new Date();

      await conversation.save();

      return {
        conversationId: conversation._id,
        userMessage,
        botResponse,
        intent: intentClassification,
        messages: conversation.messages,
      };
    } catch (error) {
      throw new Error(`Error processing message: ${error.message}`);
    }
  }

  // Generate bot response based on intent
  async _generateBotResponse(userMessage, intentClassification, conversation) {
    try {
      // Job interview mode: act as interviewer, ignore intent system
      if (conversation.chatType === 'job_interview') {
        return await this._generateInterviewerResponse(userMessage, conversation);
      }

      // Out-of-scope guard — let Gemini handle it naturally for AI chat types,
      // only block for the 'general' fallback type
      if (conversation.chatType === 'general' && this._isOutOfScope(userMessage, intentClassification)) {
        return 'I appreciate your question! However, I am specifically designed to assist with **education and career-related topics** only.\n\nPlease ask about universities, careers, skills, certifications, or job search strategies and I will be happy to help!';
      }

      // Use Gemini AI first — fall back to rule-based if Gemini is unavailable
      const messageHistory = conversation.messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const aiResponse = await geminiService.generateResponse(
        userMessage,
        messageHistory,
        conversation.chatType
      );
      if (aiResponse) {
        return aiResponse;
      }

      // Gemini unavailable — fall back to rule-based responses so the chatbot
      // always works regardless of API quota or connectivity issues
      if (this._isOutOfScope(userMessage, intentClassification)) {
        const scopeMessages = {
          interview_prep: 'I can only help with **interview preparation topics**.\n\nAsk me about:\n• Tell me about yourself\n• Common HR and behavioral questions\n• Technical interview tips\n• STAR method for behavioral answers\n• Salary negotiation\n• Questions to ask the interviewer',
          career: 'I can only help with **career guidance and education topics**.\n\nAsk me about:\n• Career paths based on your A/L stream\n• University application guidance\n• Skills and certifications\n• Job search strategies',
          university_help: 'I can only help with **university admission topics**.\n\nAsk me about:\n• University selection by Z-score and district\n• Application documents\n• Degree programme comparisons\n• Scholarships and financial aid',
          general: 'I can only help with **education and career-related topics**.\n\nPlease ask about universities, careers, skills, or job search strategies.',
        };
        return scopeMessages[conversation.chatType] || scopeMessages.general;
      }

      const { intentId, category } = intentClassification;
      const context = this._buildContext(conversation, userMessage);
      let baseResponse = getIntentResponse(intentId, context);

      if (conversation.messages.length < 10) {
        baseResponse += this._getFollowUpSuggestion(category);
      }

      return baseResponse;
    } catch (error) {
      return `I'm having trouble generating a response. Can you rephrase your question?`;
    }
  }

  // Check if the user's message is unrelated to career/education topics
  _isOutOfScope(userMessage, intentClassification) {
    const msg = userMessage.toLowerCase();

    // If classified as out_of_scope intent, trust it
    if (intentClassification.intentId === 'out_of_scope') return true;

    // Explicit off-topic keyword check
    const offTopicPatterns = [
      /\b(weather|forecast|temperature|rain|sunny)\b/,
      /\b(sport|football|cricket|rugby|match|score|goal|team)\b/,
      /\b(politics|government|president|minister|election|vote)\b/,
      /\b(recipe|cooking|food|restaurant|cuisine)\b/,
      /\b(movie|film|series|netflix|cinema|actor|actress)\b/,
      /\b(song|music|singer|album|playlist|spotify)\b/,
      /\b(bitcoin|crypto|nft|stock market|share price)\b/,
      /\b(game|gaming|fortnite|pubg|minecraft|playstation|xbox)\b/,
      /\b(fashion|clothes|dress|outfit|shoes|brand)\b/,
      /\b(relationship|dating|girlfriend|boyfriend|romance)\b/,
    ];

    return offTopicPatterns.some((pattern) => pattern.test(msg));
  }

  // Evaluate an interview answer and return STAR-aware feedback with model answer on poor responses
  _evaluateAnswer(userMessage, currentQuestion, modelAnswer = null) {
    const wordCount = userMessage.trim().split(/\s+/).length;
    const isUnsure = /not sure|don't know|no idea|unsure|i have no|i cannot|i can't|skip|pass|idk|don't have/i.test(userMessage);
    const hasNumbers = /\d+%|\d+\s*(people|users|members|clients|projects|hours|days|months|years)/i.test(userMessage);
    const hasStarSignals = /situation|task|action|result|challenge|achieved|outcome|resolved|managed|led|built|improved|increased|reduced|delivered|implemented/i.test(userMessage);
    const hasExample = /for example|for instance|specifically|in particular|one time|once|during|when i|my team|our team|i worked/i.test(userMessage);

    const modelSection = modelAnswer
      ? `\n\n---\n\n${modelAnswer}`
      : '';

    if (isUnsure || wordCount < 5) {
      return `📝 **Interviewer Feedback:** It looks like you weren't sure about this one — that's completely okay during practice! Here is how a strong candidate would answer this question:${modelSection}`;
    }
    if (wordCount < 15) {
      return `📝 **Interviewer Feedback:** Your answer was too brief. Aim for at least 60–90 seconds of structured response.\n\n**Use the STAR method:**\n• **S**ituation – Set the context\n• **T**ask – What was your role?\n• **A**ction – What specific steps did you take?\n• **R**esult – What was the measurable outcome?${modelSection}`;
    }
    if (wordCount < 40 && !hasExample) {
      return `📝 **Interviewer Feedback:** You are on the right track, but your answer needs a **specific example**. Use the STAR method and describe a real situation from your experience — even a university project counts.${modelSection}`;
    }
    if (hasStarSignals && !hasNumbers && wordCount >= 40) {
      return `📝 **Interviewer Feedback:** Good structured answer! One improvement — try to **quantify your results** (e.g., "Reduced load time by 30%", "Led a team of 5"). Numbers make answers significantly more credible.`;
    }
    if (hasStarSignals && hasNumbers) {
      return `📝 **Interviewer Feedback:** Excellent answer! You gave a well-structured response with specific examples and quantifiable results. This is exactly what interviewers look for. ✅`;
    }
    if (wordCount >= 60) {
      return `📝 **Interviewer Feedback:** Good detailed answer! Make sure your response follows the **STAR structure** (Situation → Task → Action → Result) and includes a measurable outcome.`;
    }
    return `📝 **Interviewer Feedback:** Decent answer. Strengthen it by describing a real project or situation, explaining the exact actions YOU took, and sharing the result or impact.${modelSection}`;
  }

  // Act as an interviewer: evaluate the answer and ask next question
  async _generateInterviewerResponse(userMessage, conversation) {
    try {
      const meta = conversation.metadata || {};
      const questions = meta.interviewQuestions || [];
      let currentIndex = meta.currentQuestionIndex ?? 0;
      const totalQuestions = questions.length;
      const currentQuestion = questions[currentIndex] || '';
      // Generate model answer on-the-fly (more reliable than reading from MongoDB Mixed field)
      const modelAnswer = this._generateModelAnswer(currentQuestion);

      // Get feedback — use Gemini if available, otherwise STAR-aware local evaluation
      let feedback;
      if (geminiService.isAvailable) {
        const aiFeedback = await geminiService.evaluateInterviewAnswer(currentQuestion, userMessage);
        feedback = aiFeedback || this._evaluateAnswer(userMessage, currentQuestion, modelAnswer);
      } else {
        feedback = this._evaluateAnswer(userMessage, currentQuestion, modelAnswer);
      }

      // Advance to next question
      const nextIndex = currentIndex + 1;

      // Update metadata on the conversation document
      conversation.metadata = {
        ...meta,
        currentQuestionIndex: nextIndex,
        answersGiven: (meta.answersGiven || 0) + 1,
      };
      conversation.markModified('metadata');

      if (nextIndex >= totalQuestions) {
        // Interview complete
        const roleTitle = meta.roleTitle || 'this role';
        const answered = meta.answersGiven + 1;
        return `${feedback}\n\n---\n\n🎉 **Interview Complete!**\n\nThank you for completing this mock interview for the **${roleTitle}** position. You answered all ${totalQuestions} questions.\n\n**Next Steps to Improve:**\n1. Review your answers and identify which ones lacked specific examples\n2. Practice using the **STAR method** (Situation → Task → Action → Result) for every behavioral question\n3. Quantify your achievements — numbers and results make answers memorable\n4. Research the company values and culture before a real interview\n5. Practice a 60-90 second version of each answer\n\nWould you like to try a new job description for more practice, or do you have any questions about improving your answers?`;
      }

      const nextQuestion = questions[nextIndex];
      return `${feedback}\n\n---\n\n**Question ${nextIndex + 1} of ${totalQuestions}:**\n\n${nextQuestion}`;
    } catch (err) {
      return `Thank you for your answer. Let's continue with the next question. Could you tell me about your experience with the key technologies or skills mentioned in the job description?`;
    }
  }

  // Generate a model/sample answer for a given interview question
  _generateModelAnswer(question) {
    const q = question.toLowerCase();

    if (/tell me about yourself|introduce yourself/i.test(q)) {
      return `💡 **Sample Answer:**\n\n"I am a [Your Role] with [X] years of experience in [your domain]. I studied [your degree] at [your university]. In my most recent role at [Company], I [key achievement — e.g., led the development of a system that improved X by Y%]. I am passionate about [relevant area] and I am excited about this role because [specific reason related to the job]."\n\n**Structure:** Who you are → Key experience → Key achievement → Why this role (keep it to 90 seconds).`;
    }

    if (/greatest strength|your strength|what makes you/i.test(q)) {
      return `💡 **Sample Answer:**\n\n"One of my greatest strengths is **problem-solving under pressure**. For example, during a critical product launch, our payment integration failed 2 hours before the deadline. I quickly diagnosed the root cause — a race condition in our async handlers — implemented a targeted fix, wrote a unit test to confirm it, and coordinated the redeployment. We launched on time with zero downtime.\n\nI thrive when the stakes are high and there is a clear problem to solve."\n\n**Tip:** Choose ONE strength → back it with a concrete STAR story → connect it to this role.`;
    }

    if (/weakness|area.*(improve|growth)|improve yourself/i.test(q)) {
      return `💡 **Sample Answer:**\n\n"One area I actively work on is **delegating effectively**. Early in my career I tended to take on too much myself to ensure quality. I recognised this was limiting my team's growth, so I started assigning tasks with clear expectations and regular check-ins. As a result, my team's output increased by 25% in the last quarter and team members reported feeling more trusted."\n\n**Tip:** Mention a REAL weakness → show self-awareness → explain the concrete steps you took to improve it.`;
    }

    if (/deadline|tight timeline|under pressure|urgent/i.test(q)) {
      return `💡 **Sample Answer (STAR):**\n\n**Situation:** A key developer fell ill 3 days before a client demo of our new dashboard.\n**Task:** I was asked to take over the remaining 30% of development while managing my own sprint tasks.\n**Action:** I reprioritized my work with my manager, set daily milestones, and sent the client a brief progress update each morning to maintain confidence.\n**Result:** We delivered on time. The client signed a 12-month contract based on the demo.\n\n**Tip:** Always include numbers and a clear outcome.`;
    }

    if (/technical project|built from scratch|architecture|system design|walk me through/i.test(q)) {
      return `💡 **Sample Answer (STAR):**\n\n**Situation:** Our company needed an internal HR management system to replace manual spreadsheets used by 200+ employees.\n**Task:** I was the lead developer responsible for architecture decisions and delivery.\n**Action:** I designed a microservices architecture with a React frontend, Node.js API, and PostgreSQL. I chose this over a monolith because different modules (payroll, leave, recruitment) needed to scale independently. I set up CI/CD with GitHub Actions and Docker.\n**Result:** The system launched in 3 months, reduced HR processing time by 60%, and is used by 250 employees daily.\n\n**Tip:** Explain WHY you chose the architecture — trade-off reasoning impresses interviewers.`;
    }

    if (/debug|production issue|downtime|incident|troubleshoot/i.test(q)) {
      return `💡 **Sample Answer:**\n\n"My debugging process:\n1. **Reproduce** — replicate in staging if possible\n2. **Check logs** — application logs, error tracking (Sentry), server metrics\n3. **Isolate** — narrow down to which service or recent change caused it\n4. **Fix minimally** — avoid large changes under pressure; make one targeted fix\n5. **Test and deploy** — validate with automated tests, deploy with rollback plan ready\n6. **Post-mortem** — document root cause and prevention steps\n\nFor example: when our API response times spiked 500%, I traced logs, found an N+1 query issue from the last release, added eager loading, and restored normal response times in 30 minutes."\n\n**Tip:** Always give a real example after describing your process.`;
    }

    if (/3 to 5 year|five year|career goal|see yourself|future plan/i.test(q)) {
      return `💡 **Sample Answer:**\n\n"In the next 3 to 5 years, I want to grow into a **senior or lead [role] position** where I can mentor junior team members and contribute to architectural decisions. I plan to achieve this by deepening my expertise in [relevant area] — I am currently completing [relevant certification or course]. I am excited about this role specifically because it offers [challenging scope / strong team / growth opportunity] that aligns directly with that goal."\n\n**Tip:** Show ambition but tie it to growth WITHIN this company. Avoid saying "start my own business."`;
    }

    if (/why are you leaving|looking for a new|current position|current job|why did you leave/i.test(q)) {
      return `💡 **Sample Answer:**\n\n"I have had great experiences at my current company and grown significantly there. However, I have reached a point where I am looking for a role that offers more scope for [technical complexity / leadership / impact]. When I saw this position, the combination of [specific aspect of the role] and the company's focus on [growth / innovation / impact] stood out. I am excited about what I could both contribute and learn here."\n\n**Tip:** NEVER speak negatively about your current employer. Focus on what you are moving TOWARDS.`;
    }

    if (/conflict|disagreement|difficult colleague|tension|team.*(problem|issue)/i.test(q)) {
      return `💡 **Sample Answer (STAR):**\n\n**Situation:** A colleague and I disagreed on the implementation approach for a new feature — they preferred a third-party library, I preferred a lightweight custom solution.\n**Task:** We needed to align quickly before the sprint deadline.\n**Action:** I suggested we each build a proof-of-concept and compare them on performance, bundle size, and long-term maintainability. We presented both to the team and evaluated them objectively.\n**Result:** The team chose my colleague's approach because the library had better long-term support. I fully supported the decision once it was data-driven. My colleague later said the process made it feel collaborative rather than competitive.\n\n**Tip:** Show you can disagree professionally and put the team outcome above your own ego.`;
    }

    if (/keep.*skill|stay current|up to date|keep learning|evolving tech/i.test(q)) {
      return `💡 **Sample Answer:**\n\n"I stay current through a mix of structured learning and hands-on practice:\n• **Online courses** — I use Coursera and Udemy; I recently completed a course on [relevant topic]\n• **Tech blogs** — I follow engineering blogs from companies like Netflix, Uber, and AWS to see how real-world problems are solved at scale\n• **Side projects** — I apply new technologies in personal projects to build real intuition\n• **Community** — I participate in local tech meetups and contribute to open-source repositories\n\nMost recently I learned [specific technology] and applied it to [specific project]."\n\n**Tip:** Name specific platforms, topics, and projects. Vague answers like "I read blogs" are weak.`;
    }

    if (/what questions do you have|questions for us|anything you.*(ask|want to know)/i.test(q)) {
      return `💡 **Strong Questions to Ask the Interviewer:**\n\n1. "What does success look like for someone in this role in the first 6 months?"\n2. "What are the biggest technical or business challenges the team is currently facing?"\n3. "How does the team approach code reviews and knowledge sharing?"\n4. "What does the career progression path look like for this role?"\n5. "What is the team culture like around feedback and continuous improvement?"\n\n**Tip:** Always prepare 2-3 questions. It shows genuine interest. Avoid asking about salary unless they bring it up first.`;
    }

    if (/data analysis|insights.*decision|dataset|analytics/i.test(q)) {
      return `💡 **Sample Answer (STAR):**\n\n**Situation:** Our e-commerce platform had declining conversion rates over 3 months.\n**Task:** I was asked to analyse user journey data to identify the drop-off point.\n**Action:** I used SQL to query our analytics database and built a funnel visualization in Power BI. I found 65% of users abandoned at the shipping cost page. I ran cohort analysis to confirm this was consistent across user segments.\n**Result:** The product team introduced a free shipping threshold. Conversion improved by 18% the following month.\n\n**Tip:** Always end with a measurable business impact, not just the analysis itself.`;
    }

    if (/code review|reviewing.*code|pull request/i.test(q)) {
      return `💡 **Sample Answer:**\n\n"When reviewing code I look for:\n1. **Correctness** — does it handle edge cases and error states?\n2. **Readability** — can another developer understand it without asking me?\n3. **Performance** — are there obvious inefficiencies like N+1 queries or unnecessary loops?\n4. **Security** — is user input validated? Are there potential injection risks?\n5. **Tests** — are the new paths covered by unit or integration tests?\n\nI always give feedback in a constructive, collaborative tone — I ask questions rather than making demands, e.g., 'Have you considered handling this edge case?' rather than 'This is wrong.'"\n\n**Tip:** Showing you review for security and tests signals seniority.`;
    }

    // Generic STAR fallback for any other question
    return `💡 **How to answer this question using STAR:**\n\n**S**ituation — Set the scene briefly (1-2 sentences: where, when, what was happening)\n**T**ask — What was YOUR specific responsibility in that situation?\n**A**ction — What EXACT steps did YOU personally take? (Most important part — be specific, use "I" not "we")\n**R**esult — What was the measurable outcome? (%, numbers, time saved, revenue, user impact)\n\n**Example opener:** "In my previous role, I was responsible for... The challenge was... I approached it by... As a result, we achieved..."\n\n**Key tips:**\n• Use "I" not "we" — the interviewer wants to know YOUR contribution\n• Quantify results: "improved by 30%", "led a team of 5", "delivered 2 weeks early"\n• Aim for 60–90 seconds`;
  }

  // Generate interview questions tailored to the job description
  _generateInterviewQuestionsFromJD(jobDescription) {
    const jdLower = jobDescription.toLowerCase();

    // Detect domain
    const isTech = /software|developer|engineer|programming|coding|backend|frontend|fullstack|devops|cloud|data|ml|ai|machine learning|kubernetes|docker/i.test(jdLower);
    const isFinance = /finance|accounting|banking|investment|financial|cfa|excel|budgeting|audit/i.test(jdLower);
    const isMarketing = /marketing|brand|campaign|seo|social media|content|digital marketing|growth/i.test(jdLower);
    const isManagement = /manager|management|leadership|strategy|operations|director|head of|vp|vice president/i.test(jdLower);
    const isDesign = /design|ux|ui|figma|prototype|user research|wireframe|adobe/i.test(jdLower);
    const isHR = /human resources|hr|recruitment|talent|onboarding|employee|compensation|benefits/i.test(jdLower);
    const isData = /data|analytics|sql|power bi|tableau|python|statistics|reporting/i.test(jdLower);

    // Extract specific tech/skills mentioned
    const techMatches = jdLower.match(/\b(react|node|python|java|go|typescript|javascript|aws|gcp|azure|kubernetes|docker|sql|mongodb|postgresql|tensorflow|pytorch|flutter|swift|kotlin)\b/gi) || [];
    const uniqueTechs = [...new Set(techMatches.map(t => t.charAt(0).toUpperCase() + t.slice(1)))];

    // Always include general questions
    const generalQuestions = [
      "Tell me about yourself and why you're interested in this role.",
      "What are your greatest strengths that make you a strong candidate for this position?",
      "Describe a situation where you had to meet a tight deadline. How did you manage it and what was the outcome?",
      "Tell me about a time you faced a significant challenge at work. What steps did you take to resolve it?",
      "Where do you see yourself professionally in the next 3 to 5 years?",
      "Why are you leaving your current position, or why are you looking for a new opportunity?",
      "Tell me about a time you worked in a team where there was conflict. How did you handle it?",
    ];

    // Domain-specific questions
    const domainQuestions = [];

    if (isTech) {
      domainQuestions.push(
        uniqueTechs.length > 0
          ? `This role requires ${uniqueTechs.slice(0, 3).join(', ')}. Can you walk me through a project where you used these technologies and the impact it had?`
          : 'Walk me through a complex technical project you built from scratch. What was your architecture and why did you choose it?',
        'How do you approach debugging a production issue that is causing downtime? Walk me through your process step by step.',
        'How do you keep your technical skills up to date with the rapidly evolving tech landscape?',
        'Describe your experience with code reviews. What do you look for when reviewing someone else\'s code?'
      );
    }

    if (isData) {
      domainQuestions.push(
        'Describe a data analysis project where your insights led to a significant business decision.',
        'How do you handle missing or inconsistent data in a dataset before running analysis?',
        'Tell me about a dashboard or report you built that was widely used by stakeholders.'
      );
    }

    if (isFinance) {
      domainQuestions.push(
        'Walk me through your experience building financial models. What was the most complex model you\'ve worked on?',
        'Describe a situation where you identified a financial risk. How did you communicate and address it?',
        'How do you ensure accuracy and attention to detail when working with large financial datasets?'
      );
    }

    if (isMarketing) {
      domainQuestions.push(
        'Walk me through a successful marketing campaign you planned and executed. What were the results?',
        'How do you use data and metrics to measure the effectiveness of a marketing strategy?',
        'Describe how you would approach building brand awareness for a new product launch.'
      );
    }

    if (isManagement) {
      domainQuestions.push(
        'Tell me about a time you led a team through a major change or difficult project. How did you keep the team motivated?',
        'Describe your management style and how you adapt it to different team members.',
        'How do you prioritize competing projects and allocate resources when everything feels urgent?'
      );
    }

    if (isDesign) {
      domainQuestions.push(
        'Walk me through your design process from initial research to final delivery.',
        'Tell me about a design decision you made that was challenged by stakeholders. How did you handle it?',
        'How do you balance user needs with business requirements and technical constraints?'
      );
    }

    if (isHR) {
      domainQuestions.push(
        'Describe your approach to attracting and retaining top talent in a competitive market.',
        'Tell me about a difficult employee situation you handled and what the outcome was.',
        'How do you build a positive company culture, especially in a remote or hybrid environment?'
      );
    }

    // Always add a closing question
    const closingQuestions = [
      'What questions do you have for us about this role or the company? (Feel free to share what you\'d ask in a real interview)',
    ];

    // Combine: domain first, then general, then closing — pick up to 10 total
    const pooled = [...domainQuestions, ...generalQuestions, ...closingQuestions];
    // Shuffle general questions for variety
    const shuffled = generalQuestions.sort(() => Math.random() - 0.5);
    const combined = [...domainQuestions, ...shuffled, ...closingQuestions];
    // Deduplicate and limit to 10
    const seen = new Set();
    const final = [];
    for (const q of combined) {
      if (!seen.has(q) && final.length < 10) {
        seen.add(q);
        final.push(q);
      }
    }
    return final.length >= 5 ? final : [...generalQuestions.slice(0, 8), ...closingQuestions];
  }

  // Extract job title from job description
  _extractRoleTitle(jobDescription) {
    // Only match EXPLICIT label patterns (must have a colon — avoids matching sentence words like "role is for you")
    const labelPatterns = [
      /^(?:job\s+title|position|role|title)\s*:\s*(.+)$/im,
      /^(?:we(?:'re| are) (?:looking for|hiring)(?: a| an)?)\s+([A-Za-z][A-Za-z\s\-\/]+?)\s*[.\n]/im,
    ];
    for (const pattern of labelPatterns) {
      const match = jobDescription.match(pattern);
      const captured = match?.[2] ?? match?.[1];
      if (captured && captured.trim().length >= 3 && captured.trim().length < 60) {
        return captured.trim();
      }
    }
    // Check if first line looks like a short, clean job title (no verbs/sentences)
    const firstLine = jobDescription.split(/\n/).find(l => l.trim().length > 2)?.trim() || '';
    const looksLikeTitle =
      firstLine.length < 70 &&
      !/\b(is|are|was|were|will|have|has|this|we|our|you|your|for|the|a|an)\b/i.test(firstLine);
    if (looksLikeTitle) return firstLine.substring(0, 60);
    return 'this position';
  }

  // Extract company name from job description
  _extractCompanyName(jobDescription) {
    const companyPatterns = [
      /(?:company|at|for|with)[:\s]+([A-Z][a-zA-Z\s]+?)(?:\s+is|\s+are|\.|,|\n)/,
      /([A-Z][a-zA-Z]+(?:\s[A-Z][a-zA-Z]+)*)\s+is\s+(?:looking|seeking|hiring)/,
    ];
    for (const pattern of companyPatterns) {
      const match = jobDescription.match(pattern);
      if (match && match[1] && match[1].trim().length < 40) {
        return match[1].trim();
      }
    }
    return null;
  }

  // Build context from conversation history
  _buildContext(conversation, currentMessage) {
    const context = {
      careerPath: conversation.metadata?.careerPath || 'your chosen field',
      role: this._extractRole(currentMessage) || 'the position',
      company: conversation.metadata?.targetCompany || 'the company',
      university: conversation.metadata?.universityName || 'your target university',
      program: conversation.metadata?.programName || 'the program',
    };

    return context;
  }

  // Extract role from message
  _extractRole(message) {
    const rolePatterns = [
      /(?:for|as a?)\s+([a-zA-Z\s]+)\s+(?:role|position|job|interview)/i,
      /([a-zA-Z\s]+)\s+(?:developer|engineer|manager|analyst|architect)/i,
    ];

    for (const pattern of rolePatterns) {
      const match = message.match(pattern);
      if (match) return match[1].trim();
    }

    return null;
  }

  // Enhance response with job description analysis
  async _enhanceWithJobDescription(baseResponse, jobDescription, intentId) {
    try {
      // Extract key requirements from job description
      const keyRequirements = this._extractKeyRequirements(jobDescription);

      if (keyRequirements.length > 0 && intentId.includes('interview')) {
        const requirementsText =
          keyRequirements.length > 0
            ? `\n\n📌 Key Requirements to Highlight:\n${keyRequirements.slice(0, 3).join('\n')}`
            : '';
        return baseResponse + requirementsText;
      }

      return baseResponse;
    } catch (error) {
      return baseResponse;
    }
  }

  // Extract key requirements from job description
  _extractKeyRequirements(jobDescription) {
    const lines = jobDescription.split('\n');
    const requirements = [];

    for (const line of lines) {
      if (line.trim().length > 10 && line.match(/^[-•*]/)) {
        const cleaned = line.replace(/^[-•*]\s*/, '').trim();
        if (cleaned.length > 5) {
          requirements.push(`• ${cleaned}`);
        }
      }
    }

    return requirements.slice(0, 5);
  }

  // Get follow-up suggestions
  _getFollowUpSuggestion(category) {
    const suggestions = {
      career: '\n\n💡 Next: Would you like to know about salary ranges or required skills?',
      interview_prep: '\n\n💡 Next: Practice a mock interview question?',
      job_interview:
        '\n\n💡 Next: Want to discuss company culture or specific technical challenges?',
      university_help: '\n\n💡 Next: Need help with essay structure or document requirements?',
      general: '',
    };

    return suggestions[category] || '';
  }

  // Get all conversations for user
  async getUserConversations(userId, chatType = null) {
    try {
      const query = { userId };
      if (chatType) query.chatType = chatType;

      const conversations = await Conversation.find(query)
        .sort({ lastMessageAt: -1 })
        .limit(20);

      return conversations.map((conv) => ({
        _id: conv._id,
        chatType: conv.chatType,
        totalMessages: conv.totalMessages,
        lastMessageAt: conv.lastMessageAt,
        status: conv.status,
        metadata: conv.metadata,
      }));
    } catch (error) {
      throw new Error(`Error fetching conversations: ${error.message}`);
    }
  }

  // Update conversation metadata
  async updateConversationMetadata(conversationId, userId, metadata) {
    try {
      const conversation = await Conversation.findOneAndUpdate(
        { _id: conversationId, userId },
        { 'metadata': Object.assign({}, metadata) },
        { new: true }
      );

      if (!conversation) {
        throw new Error('Conversation not found');
      }

      return conversation;
    } catch (error) {
      throw new Error(`Error updating metadata: ${error.message}`);
    }
  }

  // Rate conversation
  async rateConversation(conversationId, userId, rating, feedback) {
    try {
      const conversation = await Conversation.findOneAndUpdate(
        { _id: conversationId, userId },
        {
          rating,
          feedback,
          status: 'completed',
        },
        { new: true }
      );

      if (!conversation) {
        throw new Error('Conversation not found');
      }

      return conversation;
    } catch (error) {
      throw new Error(`Error rating conversation: ${error.message}`);
    }
  }

  // Close conversation
  async closeConversation(conversationId, userId) {
    try {
      const conversation = await Conversation.findOneAndUpdate(
        { _id: conversationId, userId },
        {
          isActive: false,
          status: 'completed',
        },
        { new: true }
      );

      if (!conversation) {
        throw new Error('Conversation not found');
      }

      return conversation;
    } catch (error) {
      throw new Error(`Error closing conversation: ${error.message}`);
    }
  }

  // Get conversation summary
  async getConversationSummary(conversationId, userId) {
    try {
      const conversation = await Conversation.findOne({
        _id: conversationId,
        userId,
      });

      if (!conversation) {
        throw new Error('Conversation not found');
      }

      const intents = conversation.messages
        .filter((msg) => msg.intent)
        .map((msg) => msg.intent);

      const uniqueIntents = [...new Set(intents)];

      return {
        _id: conversation._id,
        chatType: conversation.chatType,
        totalMessages: conversation.totalMessages,
        uniqueIntentsDiscussed: uniqueIntents,
        duration: new Date(conversation.lastMessageAt) - new Date(conversation.startedAt),
        rating: conversation.rating,
        feedback: conversation.feedback,
        messagesPreview: conversation.messages.slice(-3),
      };
    } catch (error) {
      throw new Error(`Error getting summary: ${error.message}`);
    }
  }

  // Get available intents by category
  getIntentsByCategory(category) {
    return getIntentsByCategory(category);
  }

  // Simulate interview Q&A
  async simulateInterview(conversationId, userId, questionType = 'behavioral') {
    try {
      const conversation = await Conversation.findOne({
        _id: conversationId,
        userId,
      });

      if (!conversation) {
        throw new Error('Conversation not found');
      }

      // Generate interview questions based on type
      const questions = this._generateInterviewQuestions(
        questionType,
        conversation.chatType,
        conversation.jobDescription
      );

      const selectedQuestion = questions[Math.floor(Math.random() * questions.length)];

      conversation.messages.push({
        role: 'bot',
        content: `📋 Interview Question:\n\n${selectedQuestion}\n\nTake your time and share your response. I'll provide feedback!`,
        timestamp: new Date(),
      });

      conversation.totalMessages += 1;
      await conversation.save();

      return {
        conversationId: conversation._id,
        question: selectedQuestion,
        type: questionType,
      };
    } catch (error) {
      throw new Error(`Error simulating interview: ${error.message}`);
    }
  }

  // Generate interview questions based on type
  _generateInterviewQuestions(questionType, chatType, jobDescription = null) {
    const behavioralQuestions = [
      'Tell me about a time you faced a challenging deadline. How did you manage it?',
      'Describe a situation where you had to work with a difficult team member. How did you handle it?',
      'Give an example of a time you failed. What did you learn from it?',
      'Tell me about a project where you took leadership responsibility.',
      'Describe a time you had to learn something new quickly.',
      'Tell me about a time you disagreed with your manager. How did you handle it?',
      'Give an example of when you had to manage multiple priorities.',
    ];

    const technicalQuestions = [
      'Explain your approach to solving a complex technical problem.',
      'Walk me through your most proud coding achievement.',
      'How do you stay updated with new technologies?',
      'Describe a technical debt situation and how you addressed it.',
      'Tell me about your experience with system design.',
      'How would you approach debugging a production issue?',
    ];

    const generalQuestions = [
      'Why are you interested in this position?',
      'What are your short-term and long-term career goals?',
      'What are your biggest strengths?',
      'What areas would you like to improve?',
      'How do you approach professional development?',
      'Tell me about a professional accomplishment you\'re proud of.',
      'How do you handle stress and pressure at work?',
    ];

    let questions;
    switch (questionType.toLowerCase()) {
      case 'behavioral':
        questions = behavioralQuestions;
        break;
      case 'technical':
        questions = technicalQuestions;
        break;
      case 'general':
        questions = generalQuestions;
        break;
      default:
        questions = [...behavioralQuestions, ...generalQuestions];
    }

    // If job description provided, customize questions
    if (jobDescription) {
      const customQuestion = `Based on the job description, how would you approach ${this._extractMainTechnology(jobDescription) || 'the key responsibilities'} in this role?`;
      questions = [customQuestion, ...questions];
    }

    return questions;
  }

  // Extract main technology from job description
  _extractMainTechnology(jobDescription) {
    const techKeywords = [
      'React',
      'Node.js',
      'Python',
      'Java',
      'AWS',
      'Docker',
      'Kubernetes',
      'GraphQL',
      'REST API',
      'Machine Learning',
      'Data Science',
    ];

    for (const tech of techKeywords) {
      if (jobDescription.toLowerCase().includes(tech.toLowerCase())) {
        return tech;
      }
    }

    return null;
  }
}

export default new ChatService();
