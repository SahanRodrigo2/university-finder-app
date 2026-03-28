// Predefined intents for chatbot classification
export const INTENTS = {
  // =============================================
  // GREETINGS & HELP
  // =============================================
  greeting: {
    id: 'greeting',
    category: 'general',
    keywords: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good evening', 'good afternoon', 'howdy', 'what is your name', 'who are you'],
    responses: [
      'Hello! 👋 I\'m your AI Career & Education Assistant. I\'m here to help you make informed decisions about your career and education.\n\nHere\'s what I can help you with:\n\n1. Career path recommendations based on your A/L stream\n2. University application guidance and required documents\n3. Skills and certification advice\n4. Job search strategies\n5. Interview preparation tips\n\nWhat would you like to explore today?',
    ],
  },

  help_request: {
    id: 'help_request',
    category: 'general',
    keywords: ['help', 'what can you do', 'capabilities', 'features', 'options', 'menu', 'what do you do', 'guide me'],
    responses: [
      'I can assist you with the following topics:\n\n1. 🎯 **Career Guidance** – Career path recommendations based on your A/L stream and interests\n2. 🎓 **University Applications** – Step-by-step guidance on how to apply, required documents, and deadlines\n3. 🛠️ **Skills & Certifications** – What skills to develop and certifications to pursue\n4. 💼 **Job Search Strategy** – How and where to find jobs in Sri Lanka and abroad\n5. 📊 **Salary Information** – Expected salary ranges for different career fields\n6. 🧑‍💼 **Interview Preparation** – Tips and techniques for interviews\n\nPlease feel free to ask about any of these topics!',
    ],
  },

  // =============================================
  // A/L STREAM CAREER PATHS
  // =============================================
  physical_science_careers: {
    id: 'physical_science_careers',
    category: 'career',
    keywords: ['physical science', 'physics stream', 'mathematics stream', 'maths stream', 'engineering careers', 'career with physics', 'career with maths', 'al physical science', 'a/l physical science', 'physical science stream'],
    responses: [
      'Students who complete A/L in the **Physical Science** stream can pursue several career paths, such as:\n\n• Software Engineer\n• Civil Engineer\n• Electrical Engineer\n• Mechanical Engineer\n• Data Analyst\n• Network Engineer\n• Artificial Intelligence Engineer\n• Systems Administrator\n• Quantity Surveyor\n• Aerospace Engineer\n\nEncourage yourself to develop relevant technical skills and consider certifications related to your field of interest.\n\nWould you like more details about any of these careers?',
    ],
  },

  biology_careers: {
    id: 'biology_careers',
    category: 'career',
    keywords: ['biology', 'biological science', 'bio science', 'al biology', 'a/l biology', 'career with biology', 'life science', 'biology stream', 'bioscience stream', 'biomedical'],
    responses: [
      'Students who complete A/L in the **Biological Science** stream can pursue:\n\n• Medical Doctor (MBBS)\n• Pharmacist\n• Biomedical Scientist\n• Microbiologist\n• Nurse / Nursing Officer\n• Veterinary Surgeon\n• Environmental Scientist\n• Agricultural Scientist\n• Medical Laboratory Technician\n• Dentist\n\nConsider degree programs such as MBBS, BSc Nursing, BPharm, or BSc Biomedical Science.\n\nWould you like guidance on how to apply for any of these programs?',
    ],
  },

  commerce_careers: {
    id: 'commerce_careers',
    category: 'career',
    keywords: ['commerce', 'commerce stream', 'al commerce', 'a/l commerce', 'accounting stream', 'business studies', 'economics stream', 'career with commerce', 'business stream'],
    responses: [
      'Students who complete A/L in the **Commerce** stream can pursue:\n\n• Accountant / Chartered Accountant (CA)\n• Business Analyst\n• Financial Analyst\n• Marketing Manager\n• Human Resources Manager\n• Entrepreneur / Business Owner\n• Investment Banker\n• Auditor\n• Tax Consultant\n• Supply Chain Manager\n\nProfessional qualifications like **CA Sri Lanka**, **CIMA**, or **ACCA** are highly valued in this stream and will significantly boost your career prospects.\n\nWould you like to know more about any of these paths?',
    ],
  },

  arts_careers: {
    id: 'arts_careers',
    category: 'career',
    keywords: ['arts', 'arts stream', 'al arts', 'a/l arts', 'art stream', 'humanities', 'career with arts', 'social science', 'humanities stream'],
    responses: [
      'Students who complete A/L in the **Arts** stream can pursue:\n\n• Lawyer / Attorney-at-Law\n• Journalist / Media Professional\n• Social Worker / Counselor\n• Teacher / Lecturer\n• Psychologist\n• Public Relations Officer\n• Civil Service Officer\n• NGO Project Manager\n• Event Planner\n• Content Writer / Digital Marketer\n\nDegrees in **Law**, **Social Sciences**, **Media Studies**, or **Psychology** are excellent choices.\n\nWould you like guidance on university applications for these fields?',
    ],
  },

  ict_careers: {
    id: 'ict_careers',
    category: 'career',
    keywords: ['ict', 'information technology', 'it stream', 'al ict', 'a/l ict', 'technology stream', 'career with ict', 'ict stream', 'computer science stream'],
    responses: [
      'Students who complete A/L in the **ICT** stream can pursue:\n\n• Software Developer / Engineer\n• Web Developer (Frontend / Backend)\n• Mobile App Developer\n• Cybersecurity Analyst\n• Database Administrator\n• Cloud Engineer\n• UI/UX Designer\n• Network Administrator\n• DevOps Engineer\n• Artificial Intelligence Engineer\n\nConsider certifications like **AWS**, **Google Cloud**, **CompTIA**, or **Cisco CCNA** alongside your degree to significantly boost your employability.\n\nWould you like a roadmap for any of these careers?',
    ],
  },

  // =============================================
  // SPECIFIC CAREER DEEP DIVES
  // =============================================
  software_engineer_career: {
    id: 'software_engineer_career',
    category: 'career',
    keywords: ['software engineer', 'software developer', 'programmer', 'coding career', 'become developer', 'become software engineer', 'web developer', 'fullstack', 'backend developer', 'frontend developer'],
    responses: [
      'To become a **Software Engineer**, here are the steps:\n\n1. Obtain a BSc in Computer Science, Software Engineering, or Information Technology\n2. Learn programming languages such as Python, Java, JavaScript, or C++\n3. Build projects and a portfolio on GitHub\n4. Gain internship experience during or after university\n5. Obtain relevant certifications (e.g., AWS, Google Cloud, Oracle)\n6. Apply to tech companies, software houses, or startups\n\n**Key Skills to Develop:**\n• Data Structures and Algorithms\n• Web or Mobile Development\n• Version Control using Git\n• Problem Solving and Debugging\n\n**Salary Range in Sri Lanka:** LKR 80,000 – LKR 400,000+ per month depending on experience and company.',
    ],
  },

  data_science_career: {
    id: 'data_science_career',
    category: 'career',
    keywords: ['data science', 'data scientist', 'machine learning', 'artificial intelligence', 'ai career', 'ml career', 'data analyst', 'big data', 'deep learning'],
    responses: [
      'To pursue a career in **Data Science or Machine Learning**, follow these steps:\n\n1. Get a degree in Computer Science, Statistics, or Mathematics\n2. Learn Python and R programming languages\n3. Study Statistics, Probability, and Linear Algebra\n4. Master tools like TensorFlow, PyTorch, and scikit-learn\n5. Build data projects using public datasets (e.g., Kaggle)\n6. Obtain certifications such as Google Data Analytics, IBM Data Science, or AWS Machine Learning\n\n**Key Skills:**\n• Data Cleaning and Visualization (Pandas, Matplotlib)\n• Machine Learning Algorithms\n• SQL and Database Management\n• Big Data tools (Spark, Hadoop)\n\n**Salary Range in Sri Lanka:** LKR 120,000 – LKR 600,000+ per month.',
    ],
  },

  cybersecurity_career: {
    id: 'cybersecurity_career',
    category: 'career',
    keywords: ['cybersecurity', 'cyber security', 'ethical hacking', 'information security', 'penetration testing', 'security analyst', 'network security'],
    responses: [
      'To build a career in **Cybersecurity**, follow these steps:\n\n1. Get a BSc in Computer Science, Information Technology, or Cybersecurity\n2. Learn networking fundamentals (TCP/IP, DNS, Firewalls)\n3. Study ethical hacking and penetration testing concepts\n4. Obtain certifications such as CompTIA Security+, CEH (Certified Ethical Hacker), CISSP, or OSCP\n5. Practice on platforms like HackTheBox or TryHackMe\n6. Apply for roles in Security Operations, Penetration Testing, or Incident Response\n\n**Key Skills:**\n• Network Security and Firewalls\n• Vulnerability Assessment and Scanning\n• Linux and Scripting (Python / Bash)\n• Incident Response and Forensics\n\n**Salary Range in Sri Lanka:** LKR 100,000 – LKR 450,000+ per month.',
    ],
  },

  doctor_medical_career: {
    id: 'doctor_medical_career',
    category: 'career',
    keywords: ['doctor', 'medicine', 'mbbs', 'medical degree', 'become doctor', 'medical career', 'mbbs degree', 'become a doctor'],
    responses: [
      'To become a **Medical Doctor** in Sri Lanka, here are the steps:\n\n1. Complete A/L in the Biological Science stream with strong results\n2. Sit for the Z-Score exam and qualify for a state medical faculty\n3. Alternatively, apply to private medical colleges or international universities\n4. Complete 5 years of MBBS studies\n5. Complete 1 year of internship in a government hospital\n6. Register with the Sri Lanka Medical Council (SLMC)\n7. Optionally, specialize in a field (3–6 additional years)\n\n**State Medical Faculties in Sri Lanka:**\n• University of Colombo\n• University of Sri Jayewardenepura\n• University of Kelaniya\n• University of Ruhuna\n• University of Jaffna\n\nA medical career requires great dedication and commitment to years of study, but it is one of the most rewarding and respected professions.',
    ],
  },

  lawyer_legal_career: {
    id: 'lawyer_legal_career',
    category: 'career',
    keywords: ['lawyer', 'law', 'attorney', 'legal career', 'become lawyer', 'llb', 'law college', 'become attorney'],
    responses: [
      'To become a **Lawyer** in Sri Lanka:\n\n1. Complete A/L in any stream (Arts or Commerce is preferred)\n2. Enroll at the Sri Lanka Law College (an admission exam is required)\n3. Alternatively, pursue an LLB degree from a recognized university\n4. Complete the prescribed law course at Sri Lanka Law College (approximately 4–5 years)\n5. Sit the Law College final examination\n6. Get admitted as an Attorney-at-Law by the Supreme Court of Sri Lanka\n7. Optionally, pursue an LLM for specialization\n\n**Career Options:**\n• Attorney-at-Law in private practice\n• State Counsel\n• Corporate Lawyer\n• Notary Public\n• Legal Advisor for companies\n\nLegal careers require strong communication, research, and analytical skills.',
    ],
  },

  accountant_finance_career: {
    id: 'accountant_finance_career',
    category: 'career',
    keywords: ['accountant', 'accounting', 'chartered accountant', 'cima', 'acca', 'ca sri lanka', 'finance career', 'financial analyst', 'become accountant', 'audit'],
    responses: [
      'To become a **Chartered Accountant or Finance Professional**:\n\n1. Complete A/L in the Commerce stream\n2. Enroll in a professional qualification program:\n   • **CA Sri Lanka** – Institute of Chartered Accountants of Sri Lanka\n   • **CIMA** – Chartered Institute of Management Accountants\n   • **ACCA** – Association of Chartered Certified Accountants\n3. Work in audit firms or finance departments while studying\n4. Pass all examinations (typically 3–5 years)\n5. Apply for senior finance roles or establish your own practice\n\n**Career Paths:**\n• Auditor\n• Financial Controller\n• CFO (Chief Financial Officer)\n• Tax Consultant\n• Investment Analyst\n\n**Salary Range in Sri Lanka:** LKR 80,000 – LKR 600,000+ depending on qualifications and experience.',
    ],
  },

  marketing_career: {
    id: 'marketing_career',
    category: 'career',
    keywords: ['marketing', 'digital marketing', 'brand manager', 'marketing career', 'get into marketing', 'marketing manager', 'social media marketing'],
    responses: [
      'To build a career in **Marketing or Digital Marketing**:\n\n1. Complete a degree in Marketing, Business Administration, or Communications\n2. Learn Digital Marketing fundamentals: SEO, SEM, Social Media, and Email Marketing\n3. Obtain certifications:\n   • Google Ads Certification\n   • HubSpot Content Marketing\n   • Meta Blueprint\n   • Google Analytics Certificate\n4. Build a portfolio by working on small projects or internships\n5. Apply to marketing agencies, corporates, or start freelancing\n\n**Key Skills:**\n• Content Creation and Copywriting\n• Google Analytics and Data Analysis\n• Social Media Management\n• Campaign Planning and Execution\n\n**Salary Range in Sri Lanka:** LKR 50,000 – LKR 300,000+ per month.',
    ],
  },

  devops_cloud_career: {
    id: 'devops_cloud_career',
    category: 'career',
    keywords: ['devops', 'cloud computing', 'cloud engineer', 'aws', 'azure', 'gcp', 'kubernetes', 'docker', 'infrastructure', 'sre'],
    responses: [
      'To build a career in **DevOps or Cloud Engineering**:\n\n1. Get a BSc in Computer Science or Information Technology\n2. Learn Linux fundamentals and scripting (Bash, Python)\n3. Study containerization tools: Docker and Kubernetes\n4. Learn CI/CD pipelines (GitHub Actions, Jenkins)\n5. Obtain cloud certifications:\n   • AWS Certified Solutions Architect\n   • Google Cloud Professional\n   • Microsoft Azure Administrator\n   • Kubernetes CKA / CKAD\n6. Apply for roles in DevOps, Site Reliability Engineering (SRE), or Cloud Architecture\n\n**Key Skills:**\n• Infrastructure as Code (Terraform, Ansible)\n• Container Orchestration (Kubernetes)\n• Monitoring and Observability\n• Networking and Security\n\n**Salary Range in Sri Lanka:** LKR 100,000 – LKR 500,000+ per month.',
    ],
  },

  // =============================================
  // UNIVERSITY APPLICATIONS
  // =============================================
  university_application: {
    id: 'university_application',
    category: 'university_help',
    keywords: ['how to apply', 'apply university', 'university application', 'admission', 'university admission', 'how do i apply', 'apply for university', 'university entry', 'apply for degree', 'how to get into university'],
    responses: [
      'To apply for a university program, follow these steps:\n\n1. Check the eligibility requirements for the degree program you are interested in\n2. Prepare the required documents:\n   • A/L results certificate\n   • National Identity Card (NIC)\n   • Birth certificate\n   • Recent passport-size photographs\n   • O/L results certificate\n3. Complete the university application form (online or physical form)\n4. Submit the application before the closing date\n5. Attend any selection interview or aptitude test if required\n6. Wait for the admission confirmation from the university\n7. Complete the registration process upon receiving your offer letter\n\n**For Government Universities in Sri Lanka:**\nApplications are handled through the University Grants Commission (UGC).\nVisit: www.ugc.ac.lk\n\nWhich university or program are you applying to? I can give you more specific guidance!',
    ],
  },

  documents_required: {
    id: 'documents_required',
    category: 'university_help',
    keywords: ['documents', 'what documents', 'required documents', 'documents needed', 'what do i need', 'document list', 'what to submit', 'documents for university'],
    responses: [
      'Here is a general list of **documents typically required** for university applications:\n\n1. **G.C.E. Advanced Level (A/L) Results** – Certified copy from the Department of Examinations\n2. **G.C.E. Ordinary Level (O/L) Results** – Certified copy\n3. **National Identity Card (NIC)** – Copy of both sides\n4. **Birth Certificate** – Certified copy\n5. **Passport-size Photographs** – Typically 2 to 4 recent photos\n6. **Proof of Residency** – Utility bill or Grama Niladhari certificate\n7. **Completed Application Form** – Duly filled and signed\n8. **Application Fee Receipt** (if applicable)\n\n**For Postgraduate Programs, you may also need:**\n• Degree certificate and academic transcripts\n• Letters of recommendation from academic referees\n• Statement of Purpose (SOP / Personal Statement)\n• Updated CV or Resume\n• English proficiency certificate (IELTS or TOEFL for foreign universities)\n\nWould you like guidance on writing a Statement of Purpose?',
    ],
  },

  ugc_government_university: {
    id: 'ugc_government_university',
    category: 'university_help',
    keywords: ['ugc', 'government university', 'state university', 'z score', 'zscore', 'university grants commission', 'ugc admission', 'public university', 'national university'],
    responses: [
      'To gain admission to a **Sri Lankan Government University** through the UGC:\n\n1. Sit the G.C.E. A/L examination and achieve the required Z-Score cutoff\n2. Apply through the **University Grants Commission (UGC)** at www.ugc.ac.lk\n3. Select up to 7 preferred degree programs in your order of priority\n4. The UGC will allocate you to a university based on your Z-Score and preferences\n5. Accept the offer letter within the specified deadline\n6. Complete the registration process at your allocated university\n\n**Important Points:**\n• Z-Score cutoffs vary by district and stream each year\n• Check previous year cutoffs on the UGC website\n• Highly competitive programs like Medicine and Engineering have very high cutoffs\n• There is no separate application fee for government university placement\n\nVisit www.ugc.ac.lk for the most up-to-date information and application forms.',
    ],
  },

  program_selection: {
    id: 'program_selection',
    category: 'university_help',
    keywords: ['which program', 'program selection', 'major', 'degree program', 'choose program', 'best program', 'what degree', 'which degree', 'degree to study', 'what to study'],
    responses: [
      'Choosing the right degree program depends on your career goals and interests. Here is a guide:\n\n**For Technology Careers:**\n• BSc in Computer Science\n• BSc in Software Engineering\n• BSc in Information Technology\n• BSc in Cybersecurity\n\n**For Healthcare Careers:**\n• MBBS (Medicine)\n• BPharm (Pharmacy)\n• BSc Nursing\n• BSc Biomedical Science\n\n**For Business Careers:**\n• BBM / BBA (Business Management)\n• BCom (Commerce)\n• BSc in Finance\n• Professional qualifications: CA, CIMA, ACCA\n\n**For Law and Social Sciences:**\n• LLB (Law)\n• BA in Social Sciences\n• BA in Psychology\n• BA in Journalism / Media Studies\n\nCould you share your A/L stream and career interests? I can give you a more specific recommendation!',
    ],
  },

  scholarship_financial_aid: {
    id: 'scholarship_financial_aid',
    category: 'university_help',
    keywords: ['scholarship', 'financial aid', 'funding', 'grant', 'loan', 'cost', 'bursary', 'mahapola', 'bursary scheme', 'financial help', 'how to afford university'],
    responses: [
      'Here are the main **scholarship and financial aid options** for students in Sri Lanka:\n\n**Government Scholarships:**\n1. **Mahapola Higher Education Scholarship** – For students admitted to government universities based on merit and financial need\n2. **Bursary Scheme** – For students from low-income families admitted to state universities\n3. **UGC Scholarships** – Available for top performers in government universities\n\n**For International Study:**\n4. **Commonwealth Scholarship** – For postgraduate study in UK universities\n5. **DAAD Scholarship** – For study in Germany\n6. **Erasmus+ Scholarship** – For study in European universities\n7. **Fulbright Program** – For postgraduate study in the USA\n\n**Private Scholarships:**\n• Check with your target university for their own scholarship programs\n• Many private companies offer scholarships for STEM fields\n\n**Student Loans:**\n• Available through government banks like People\'s Bank and Bank of Ceylon for eligible students\n\nWould you like more details about any of these options?',
    ],
  },

  statement_of_purpose: {
    id: 'statement_of_purpose',
    category: 'university_help',
    keywords: ['statement of purpose', 'personal statement', 'sop', 'motivation letter', 'how to write essay', 'application essay', 'personal essay'],
    responses: [
      'Here is how to write a strong **Statement of Purpose (SOP) or Personal Statement**:\n\n1. **Introduction** – Start with a compelling opening that explains your passion for the field\n2. **Academic Background** – Describe your relevant academic achievements and coursework\n3. **Work or Research Experience** – Highlight any relevant internships, projects, or research\n4. **Why This Program** – Explain specifically why you are applying to this program/university\n5. **Career Goals** – Describe your short-term and long-term career objectives\n6. **Conclusion** – Summarize why you are a strong candidate\n\n**Tips for a Strong SOP:**\n• Keep it between 500 to 1000 words unless specified otherwise\n• Be specific — avoid generic statements\n• Use clear, professional language\n• Proofread carefully for grammar and spelling errors\n• Tailor it to each university or program you apply to\n\n• Avoid copying from templates — admissions committees notice this\n\nWould you like help with structuring a specific section?',
    ],
  },

  // =============================================
  // SKILLS AND CERTIFICATIONS
  // =============================================
  skills_development: {
    id: 'skills_development',
    category: 'career',
    keywords: ['learn', 'what skills', 'skills to learn', 'what to learn', 'improve skills', 'skill development', 'which skills', 'develop skills', 'skill set', 'skills needed'],
    responses: [
      'Here are the most **in-demand skills** across different fields:\n\n**Technology:**\n• Programming (Python, JavaScript, Java, or C++)\n• Cloud Computing (AWS, Azure, or Google Cloud)\n• Data Analysis and Visualization\n• Cybersecurity Fundamentals\n\n**Business & Finance:**\n• Microsoft Excel and Power BI\n• Financial Modeling and Forecasting\n• Project Management (PMP, Agile / Scrum)\n• Data-Driven Decision Making\n\n**Communication & Soft Skills:**\n• Professional Communication (Written and Verbal)\n• Problem Solving and Critical Thinking\n• Leadership and Teamwork\n• Time Management and Organization\n\nWhat field are you targeting? I can give you a more specific skills roadmap!',
    ],
  },

  certifications_advice: {
    id: 'certifications_advice',
    category: 'career',
    keywords: ['certification', 'certifications', 'what certificate', 'professional certificate', 'online courses', 'coursera', 'get certified', 'professional qualification', 'edx'],
    responses: [
      'Here are recommended **certifications** based on career goals:\n\n**Technology:**\n• AWS Certified Solutions Architect\n• Google Cloud Professional\n• CompTIA Security+ (Cybersecurity)\n• Cisco CCNA (Networking)\n• Google IT Support Certificate\n• Meta Front-End Developer Certificate\n\n**Data & AI:**\n• Google Data Analytics Certificate\n• IBM Data Science Professional Certificate\n• TensorFlow Developer Certificate\n• Microsoft Azure AI Fundamentals\n\n**Business / Management:**\n• PMP – Project Management Professional\n• CA Sri Lanka / CIMA / ACCA (Finance)\n• Google Digital Marketing Certificate\n• HubSpot Content Marketing Certification\n\n**Where to get certified (Online Platforms):**\n• Coursera – www.coursera.org\n• edX – www.edx.org\n• LinkedIn Learning\n• Udemy – www.udemy.com\n• Google Career Certificates – grow.google\n\nWhich field are you interested in? I will suggest the best certification path for you!',
    ],
  },

  // =============================================
  // JOB SEARCH
  // =============================================
  job_search: {
    id: 'job_search',
    category: 'career',
    keywords: ['find job', 'job search', 'where to apply', 'how to find job', 'apply for jobs', 'job platforms', 'recruitment', 'job hunting', 'get a job', 'looking for job'],
    responses: [
      'Here is a **step-by-step job search guide**:\n\n1. **Update your CV and LinkedIn profile** with your latest skills, experience, and certifications\n2. **Use job platforms** to find openings:\n   • TopJobs.lk – Sri Lanka jobs\n   • LinkedIn – linkedin.com\n   • Indeed – indeed.com\n   • XpressJobs.lk\n   • CareerFirst.lk\n3. **Network actively** – Connect with professionals in your field on LinkedIn\n4. **Apply directly to company websites** – Many companies post jobs only on their own sites\n5. **Reach out to recruitment agencies** such as Human Capital, Talent Gate, or HReSource\n6. **Customize your CV** for each job application to match the job requirements\n7. **Follow up** after applying within 1 to 2 weeks\n\n**Job Search Best Practices:**\n• Apply to at least 10 to 15 positions per week\n• Tailor your cover letter for each application\n• Prepare for interviews while waiting for responses\n• Keep track of your applications in a spreadsheet',
    ],
  },

  // =============================================
  // SALARY INFORMATION
  // =============================================
  salary_expectations: {
    id: 'salary_expectations',
    category: 'career',
    keywords: ['salary', 'how much earn', 'salary range', 'income', 'pay', 'wage', 'what is the salary', 'earning potential', 'monthly salary', 'how much do they earn'],
    responses: [
      'Here are approximate **monthly salary ranges** for popular careers in Sri Lanka:\n\n• Software Engineer: LKR 80,000 – LKR 400,000+\n• Data Scientist or AI Engineer: LKR 120,000 – LKR 600,000+\n• DevOps / Cloud Engineer: LKR 100,000 – LKR 500,000+\n• Cybersecurity Analyst: LKR 100,000 – LKR 450,000+\n• Medical Doctor (MBBS): LKR 80,000 – LKR 1,000,000+\n• Chartered Accountant (CA): LKR 80,000 – LKR 700,000+\n• Marketing Manager: LKR 60,000 – LKR 300,000+\n• UX/UI Designer: LKR 60,000 – LKR 400,000+\n• Lawyer (Attorney-at-Law): LKR 60,000 – LKR 500,000+\n• Mechanical / Civil Engineer: LKR 70,000 – LKR 350,000+\n\n**Note:** Salaries vary based on company size, location, qualifications, and years of experience. Roles in international companies or working abroad can be significantly higher.',
    ],
  },

  // =============================================
  // INTERVIEW PREPARATION
  // =============================================
  interview_tips: {
    id: 'interview_tips',
    category: 'interview_prep',
    keywords: ['interview tips', 'prepare for interview', 'interview questions', 'interview advice', 'how to pass interview', 'interview preparation', 'common interview questions', 'interview help'],
    responses: [
      'Here are the **top interview preparation tips**:\n\n1. **Research the company** – Understand their products, services, culture, and recent news\n2. **Review the job description** – Know exactly what skills and experience they are looking for\n3. **Prepare answers to common questions** such as:\n   • Tell me about yourself\n   • Why do you want this role?\n   • What are your strengths and weaknesses?\n   • Where do you see yourself in 5 years?\n4. **Use the STAR method** for behavioral questions (Situation, Task, Action, Result)\n5. **Prepare 2 to 3 questions to ask** the interviewer\n6. **Dress professionally** and appropriately for the interview\n7. **Arrive 10–15 minutes early** or join a video call 5 minutes before\n8. **Send a thank-you email** to the interviewer within 24 hours\n\n**For Technical Interviews:**\n• Revise Data Structures and Algorithms\n• Practice coding problems on LeetCode or HackerRank\n• Review system design concepts\n\nWould you like to practice with mock interview questions?',
    ],
  },

  behavioral_questions: {
    id: 'behavioral_questions',
    category: 'interview_prep',
    keywords: ['tell me about yourself', 'describe a time', 'give an example', 'behavioral question', 'star method', 'situational question', 'conflict at work', 'challenge at work', 'weakness strength'],
    responses: [
      'Behavioral interview questions test how you handle real situations. Here is how to use the **STAR Method**:\n\n**STAR stands for:**\n1. **Situation** – Describe the context or situation you were in\n2. **Task** – Explain what your role or responsibility was\n3. **Action** – Describe the specific actions you took to address it\n4. **Result** – Share the outcome and what you achieved\n\n**Example Question:** "Tell me about a time you faced a difficult challenge at work."\n\n**Example STAR Answer:**\n• **Situation:** Our team had a critical product deadline, but a key developer resigned suddenly\n• **Task:** I was responsible for redistributing the workload and keeping the project on track\n• **Action:** I reorganized tasks, worked extra hours, and collaborated closely with the remaining team\n• **Result:** We delivered the project on time and the client was satisfied\n\n**Common Behavioral Questions to Prepare:**\n• Describe a time you showed leadership\n• Tell me about a conflict with a colleague and how you resolved it\n• Give an example of a time you learned from a mistake\n\nWould you like to practice answering a specific behavioral question?',
    ],
  },

  technical_interview_prep: {
    id: 'technical_interview_prep',
    category: 'interview_prep',
    keywords: ['technical interview', 'coding test', 'algorithm', 'data structure', 'system design', 'programming interview', 'leetcode', 'hackerrank', 'technical test'],
    responses: [
      'To prepare for **Technical Interviews**, follow these steps:\n\n1. **Revise core concepts:**\n   • Arrays, Linked Lists, Stacks, Queues, Trees, Graphs\n   • Sorting and Searching Algorithms\n   • Dynamic Programming and Recursion\n2. **Practice coding problems** on:\n   • LeetCode – leetcode.com\n   • HackerRank – hackerrank.com\n   • GeeksforGeeks – geeksforgeeks.org\n3. **Study System Design** (for senior roles):\n   • Database design and SQL\n   • REST APIs and Microservices\n   • Caching, Load Balancing, and Scalability\n4. **Practice explaining your thought process** out loud while solving problems\n5. **Review your past projects** – Be ready to discuss technical decisions you made\n\n**Tips for the Technical Interview:**\n• Start by clarifying the problem before coding\n• Talk through your approach before writing code\n• Consider edge cases\n• Ask for hints if stuck – it shows communication skills\n\nWould you like practice questions for a specific programming language?',
    ],
  },

  confidence_building: {
    id: 'confidence_building',
    category: 'interview_prep',
    keywords: ['nervous', 'anxious', 'scared', 'not confident', 'calm down', 'stressed', 'interview anxiety', 'fear of interview', 'build confidence'],
    responses: [
      'Feeling nervous before an interview is completely normal! Here are tips to **build your confidence**:\n\n1. **Prepare thoroughly** – Confidence comes from knowing you are well prepared\n2. **Practice out loud** – Rehearse answers in front of a mirror or with a friend\n3. **Do mock interviews** – Simulate the real interview experience\n4. **Focus on your strengths** – Remind yourself of your achievements and skills\n5. **Use positive self-talk** – Replace negative thoughts with "I am prepared and capable"\n6. **Control your breathing** – Take slow, deep breaths before walking in\n7. **Arrive early** – Rushing increases anxiety; arriving early gives you time to settle\n8. **Remember it is a two-way conversation** – You are also evaluating whether this role is right for you\n\n**Before the Interview:**\n• Get a good night\'s sleep\n• Eat a light meal beforehand\n• Review your key talking points\n\nYou have prepared for this moment – believe in yourself! 💪',
    ],
  },

  tell_me_about_yourself: {
    id: 'tell_me_about_yourself',
    category: 'interview_prep',
    keywords: ['tell me about yourself', 'introduce yourself', 'self introduction', 'about yourself interview', 'introduce myself', 'introduce me'],
    responses: [
      'A strong **"Tell Me About Yourself"** answer follows the **Present → Past → Future** structure:\n\n1. **Present** – Briefly describe your current education or role\n2. **Past** – Mention relevant skills, projects, or experience\n3. **Future** – Explain your career goals and why you are interested in this position\n\n---\n\n**Example Answer (Fresh Graduate / IT Student):**\n\n"I am a final-year IT student with a strong interest in cloud computing and software engineering. During my studies, I completed projects in web development and networking, and I earned certifications in AWS Cloud Practitioner and CompTIA Network+. I am now looking for an entry-level role where I can apply my technical knowledge, grow professionally, and contribute to a high-performing team."\n\n---\n\n**Key Tips:**\n• Keep your answer to 60–90 seconds\n• Do NOT recite your entire CV — highlight what is most relevant\n• End by connecting your background to the role you are applying for\n• Avoid mentioning personal life details unless directly relevant\n\nWould you like help crafting a "Tell Me About Yourself" answer for your specific background?',
    ],
  },

  hr_interview_questions: {
    id: 'hr_interview_questions',
    category: 'interview_prep',
    keywords: ['hr interview', 'hr questions', 'human resource interview', 'common hr questions', 'hr round', 'why do you want to work here', 'why this company', 'why do you want this job'],
    responses: [
      'Here are the most **Common HR Interview Questions** and how to approach them:\n\n**1. Tell me about yourself.**\n→ Use the Present–Past–Future structure. Keep it professional and relevant.\n\n**2. Why do you want to work for this company?**\n→ Research the company first. Mention their mission, culture, or a specific project that impresses you.\n→ Example: "I admire your commitment to innovation in fintech and would love to contribute to your engineering team."\n\n**3. What are your strengths and weaknesses?**\n→ For strengths, mention 2–3 relevant to the role with evidence.\n→ For weaknesses, name a real one but show you are actively improving it.\n\n**4. Where do you see yourself in 5 years?**\n→ Show ambition aligned with the role: "I see myself growing into a senior developer role, leading projects and mentoring junior team members."\n\n**5. Why should we hire you?**\n→ Summarize your top 3 strengths and connect them directly to the job requirements.\n\n**6. What is your expected salary?**\n→ Research market rates. Give a range: "Based on my research and the responsibilities of this role, I am targeting LKR 80,000 to 100,000 per month."\n\n**7. Do you have any questions for us?**\n→ Always say yes! Ask about team culture, growth opportunities, or the onboarding process.\n\n---\n\n**Preparation Checklist:**\n• Research the company website and LinkedIn\n• Prepare a 90-second "Tell Me About Yourself"\n• Have 2–3 examples ready for behavioral questions\n• Prepare 3 questions to ask the interviewer\n\nWhich of these questions would you like to practice?',
    ],
  },

  strengths_weaknesses: {
    id: 'strengths_weaknesses',
    category: 'interview_prep',
    keywords: ['strengths and weaknesses', 'what are your strengths', 'what are your weaknesses', 'greatest strength', 'biggest weakness', 'strength weakness interview'],
    responses: [
      'Here is how to answer **Strengths and Weaknesses** questions professionally:\n\n---\n\n**Strengths – Best Strategy:**\n• Choose 2–3 strengths that are directly relevant to the role\n• Back each strength with a specific example or achievement\n\n**Example:**\n"One of my key strengths is problem-solving. During a university project, our web application faced a critical database bottleneck two days before the deadline. I quickly identified the issue, optimized the queries, and we delivered the project on time."\n\n**Strong strengths to mention (IT roles):**\n• Analytical and logical thinking\n• Quick learner and adaptable to new technologies\n• Strong teamwork and communication skills\n• Attention to detail in code quality and testing\n\n---\n\n**Weaknesses – Best Strategy:**\n• Choose a genuine weakness that is NOT critical to the core job\n• Show you are actively working to improve it\n• Never say "I have no weaknesses" — it sounds dishonest\n\n**Example:**\n"I used to find it difficult to delegate tasks because I wanted to ensure everything was done perfectly. I have been working on this by building trust in my teammates and using project management tools like Trello to track responsibilities effectively."\n\n**Safe weaknesses to mention:**\n• Tendency to over-prepare or be a perfectionist (improving by setting time limits)\n• Public speaking nerves (actively joining presentations and workshops)\n• Learning a new programming language you are currently studying\n\nWould you like to practice answering this question with feedback?',
    ],
  },

  why_hire_you: {
    id: 'why_hire_you',
    category: 'interview_prep',
    keywords: ['why should we hire you', 'why hire me', 'why choose me', 'what makes you the best candidate', 'why you', 'why should i be selected'],
    responses: [
      'The **"Why Should We Hire You?"** question is your chance to make a strong closing impression.\n\n**Best Strategy – The 3-Point Formula:**\n1. **Skill match** – Show how your skills directly match the job requirements\n2. **Value you bring** – Describe a specific contribution or achievement\n3. **Enthusiasm** – Show genuine interest in the company and role\n\n---\n\n**Example Answer (Entry-Level IT Role):**\n\n"You should hire me because I bring a strong foundation in software development along with hands-on project experience. During my degree, I built a full-stack inventory management application using React and Node.js, which improved data tracking efficiency by 40% for our simulated client. I am a fast learner who is highly motivated to grow, and I am genuinely excited about contributing to your team\'s mission. I am confident I can add value from day one and grow into a key team member."\n\n---\n\n**Key Tips:**\n• Do NOT be vague — be specific with evidence\n• Match your answer to 2–3 requirements from the job description\n• Sound confident but not arrogant\n• Practice this answer until it sounds natural\n\nWant help customizing this answer for a specific role you are applying for?',
    ],
  },

  five_year_plan: {
    id: 'five_year_plan',
    category: 'interview_prep',
    keywords: ['five year plan', '5 year plan', 'where do you see yourself', 'future goals', 'long term goals', 'career goals interview', 'where in 5 years'],
    responses: [
      'The **"Where Do You See Yourself in 5 Years?"** question tests your ambition and alignment with the company.\n\n**Best Strategy:**\n• Be realistic and show progressive growth\n• Align your goals with the role and company direction\n• Show you plan to stay, grow, and contribute long-term\n• Avoid mentioning switching companies or completely unrelated fields\n\n---\n\n**Example Answer (Software Engineering):**\n\n"In five years, I see myself growing into a mid-level or senior software engineer with deep expertise in cloud architecture and scalable systems. I hope to take on more responsibility by mentoring junior developers and contributing to key product decisions. I am particularly excited about the growth opportunities here, and I see this role as the ideal place to achieve those goals while adding real value to your team."\n\n---\n\n**Example Answer (Fresh Graduate):**\n\n"In the next five years, I aim to master the core skills of this role, earn advanced certifications in my field, and develop into a reliable contributor who can lead small projects. My long-term goal is to grow within this company and take on increasing responsibilities as I gain experience."\n\n---\n\n**What to Avoid:**\n• "I want to start my own business" (unless applying to a startup)\n• "I am not sure yet" — shows lack of direction\n• Mentioning a role at a completely different company or industry\n\nWould you like to practice more interview questions?',
    ],
  },

  communication_tips: {
    id: 'communication_tips',
    category: 'interview_prep',
    keywords: ['communication tips', 'how to communicate', 'body language interview', 'speak confidently', 'interview communication', 'non verbal', 'eye contact', 'professional communication', 'how to speak in interview', 'voice tone'],
    responses: [
      'Strong communication is just as important as your technical skills. Here are **Interview Communication Tips**:\n\n---\n\n**Verbal Communication:**\n1. **Speak clearly and at a steady pace** – Do not rush; take a breath before answering\n2. **Structure your answers** – Use frameworks like STAR or Present–Past–Future\n3. **Avoid filler words** – Reduce "um", "uh", "like", and "you know"\n4. **Use professional language** – Avoid slang or overly casual expressions\n5. **Be concise** – Aim for 1–2 minute answers unless asked to elaborate\n6. **Listen actively** – Wait for the interviewer to finish before you respond\n\n---\n\n**Non-Verbal Communication:**\n• **Eye contact** – Maintain natural eye contact to show confidence and engagement\n• **Posture** – Sit up straight; avoid slouching or crossing arms\n• **Smile** – A natural, calm smile shows you are approachable and positive\n• **Handshake** – Firm and confident (for in-person interviews)\n• **Gestures** – Use natural hand gestures to emphasize points, but avoid overdoing it\n\n---\n\n**For Video / Online Interviews:**\n• Look at the camera, not the screen\n• Ensure good lighting (light source in front of you)\n• Use a clean, professional background\n• Test your microphone and internet connection beforehand\n• Mute notifications on your computer during the interview\n\n---\n\n**Practice Tips:**\n• Record yourself answering questions and review the playback\n• Practice with a friend or family member acting as the interviewer\n• Join speaking clubs or workshops to build confidence\n\nWould you like tips on answering a specific interview question?',
    ],
  },

  problem_solving_interview: {
    id: 'problem_solving_interview',
    category: 'interview_prep',
    keywords: ['problem solving', 'problem solving interview', 'how to approach problem', 'analytical thinking', 'critical thinking interview', 'solve a problem interview', 'case study interview', 'logical thinking'],
    responses: [
      'Interviewers often test your **problem-solving ability** through case studies, puzzles, or situational questions. Here is how to approach them:\n\n---\n\n**The 5-Step Problem-Solving Framework:**\n\n1. **Understand the problem** – Read or listen carefully. Restate it in your own words to confirm you understand.\n2. **Clarify** – Ask questions to gather more information before jumping to a solution.\n3. **Break it down** – Divide the problem into smaller, manageable parts.\n4. **Think aloud** – Share your reasoning as you work through it. Interviewers value the process, not just the answer.\n5. **Propose a solution** – Present your approach clearly and explain your reasoning.\n\n---\n\n**Example Question:** "How would you improve our app\'s loading speed?"\n\n**Example Approach:**\n• Clarify: "Is the issue on the frontend, backend, or database level?"\n• Break down: Identify bottlenecks — large image files, unoptimized queries, lack of caching\n• Propose: "I would start by profiling the app, then compress assets, implement lazy loading, and add server-side caching with Redis"\n\n---\n\n**Behavioral Problem-Solving Questions:**\n• "Describe a time you solved a difficult technical problem."\n→ Use the STAR method: Situation, Task, Action, Result\n\n• "Tell me about a time a project did not go as planned."\n→ Focus on what you did, what you learned, and the outcome\n\n---\n\n**Key Strategies:**\n• Stay calm — do not panic if you do not know immediately\n• It is acceptable to say "Let me think through this" — take a moment\n• Partial solutions are better than silence\n• End with asking if your approach makes sense\n\nWould you like to practice a problem-solving question?',
    ],
  },

  internship_interview: {
    id: 'internship_interview',
    category: 'interview_prep',
    keywords: ['internship interview', 'internship preparation', 'intern interview questions', 'apply for internship', 'internship tips', 'internship application', 'prepare for internship', 'internship advice'],
    responses: [
      'Congratulations on applying for an internship! Here is how to **prepare for an internship interview**:\n\n---\n\n**Common Internship Interview Questions:**\n1. Tell me about yourself.\n2. Why are you interested in this internship?\n3. What skills can you bring to this role?\n4. Tell me about a project or assignment you are proud of.\n5. What do you hope to learn from this internship?\n6. How do you handle working in a team?\n7. Describe a challenge you faced and how you overcame it.\n8. Where do you see yourself after graduation?\n\n---\n\n**Preparation Tips for Internship Interviews:**\n\n1. **Highlight academic projects** – Real work experience is limited, so showcase your coursework, assignments, and personal projects\n2. **Research the company** – Understand what the company does, their products, and how the internship role supports their goals\n3. **Show eagerness to learn** – Employers look for curiosity, initiative, and willingness to grow rather than experience\n4. **Prepare a portfolio** – If in IT, have a GitHub profile with your projects ready\n5. **Dress professionally** – Even for internships, first impressions matter\n6. **Ask good questions** – "What does a typical day look like for an intern in this team?"\n\n---\n\n**Example Answer: "Why do you want this internship?"**\n\n"I am pursuing this internship because I want to apply my academic knowledge in a real professional environment. I have studied web development and database management, and I am excited about the opportunity to work alongside experienced engineers at your company. This internship aligns perfectly with my career goal of becoming a full-stack developer, and I am eager to learn and contribute."\n\n---\n\n**Remember:** You are not expected to know everything — show enthusiasm, a strong work ethic, and willingness to learn!\n\nWould you like to practice any of these internship interview questions?',
    ],
  },

  entry_level_it_interview: {
    id: 'entry_level_it_interview',
    category: 'interview_prep',
    keywords: ['entry level it', 'fresh graduate interview', 'first job interview', 'entry level job', 'junior developer interview', 'fresh graduate tips', 'new graduate interview', 'no experience interview', 'first interview tips'],
    responses: [
      'Landing your **first IT job** as a fresh graduate is absolutely achievable! Here is how to prepare:\n\n---\n\n**Common Entry-Level IT Interview Questions:**\n1. Tell me about yourself and your background in IT.\n2. What programming languages are you proficient in?\n3. Describe a project you built during your studies.\n4. How do you keep your technical skills up to date?\n5. What is Object-Oriented Programming? Explain with an example.\n6. What is the difference between GET and POST in HTTP?\n7. How does a database index work?\n8. Describe the Software Development Life Cycle (SDLC).\n9. What version control system have you used?\n10. Tell me about a time you debugged a difficult error.\n\n---\n\n**How to Stand Out Without Full-Time Experience:**\n\n1. **Build and showcase projects** – Create a portfolio on GitHub. Even simple apps demonstrate initiative\n2. **Earn certifications** – AWS Cloud Practitioner, Google IT Support, or CompTIA certificates show professional commitment\n3. **Contribute to open source** – Even small contributions demonstrate real-world collaboration and Git skills\n4. **Complete internships or freelance work** – Any hands-on experience counts\n5. **Know your fundamentals** – Revise OOP, databases, networking basics, and at least one programming language deeply\n\n---\n\n**Sample Answer – "You have no experience. Why should we hire you?"**\n\n"While I may not have full-time work experience, I have invested significant effort in building real-world skills during my studies. I built three full-stack web applications using React and Node.js, completed the AWS Cloud Practitioner certification, and contributed to an open-source project on GitHub. I learn quickly, I am highly motivated, and I am ready to hit the ground running."\n\n---\n\n**Key Mindset:**\n• Your degree and projects ARE experience — own them confidently\n• Every professional started from zero — confidence and preparation make the difference\n\nWould you like to practice specific technical questions for entry-level roles?',
    ],
  },

  resume_interview_questions: {
    id: 'resume_interview_questions',
    category: 'interview_prep',
    keywords: ['resume interview', 'cv interview questions', 'questions about cv', 'walk me through your resume', 'explain your resume', 'gap in resume', 'explain your experience', 'about your cv'],
    responses: [
      'Many interview questions are based directly on your CV or resume. Here is how to handle **resume-based interview questions**:\n\n---\n\n**1. "Walk me through your resume."**\n→ This is similar to "Tell me about yourself." Give a brief, structured summary:\n• Start with your education\n• Highlight your key projects or experiences\n• End with why you are excited about this role\n\n**2. "Tell me more about this project/role on your CV."**\n→ Be ready to expand on every single item in your CV\n→ For each project, know: What it was, your specific role, challenges faced, and the outcome\n\n**3. "I see a gap in your career/studies — can you explain?"**\n→ Be honest and positive. Frame it as a period of growth:\n→ "During that period, I was focused on self-learning, completing online certifications and working on personal projects." \n\n**4. "You listed Python as a skill — can you demonstrate it?"**\n→ Only list skills you can discuss and demonstrate\n→ Be honest about your level: "I am proficient in Python for scripting and data analysis, though I am still developing my skills in machine learning libraries."\n\n**5. "Why did you leave your last role / Why are you changing fields?"**\n→ Keep it positive — never badmouth a previous employer\n→ "I am looking for a role that offers more growth opportunities in software development, which aligns with my long-term career goals."\n\n---\n\n**CV Preparation Tips:**\n• Review every line of your own CV the night before the interview\n• Prepare a 60-second story for each key experience or project listed\n• Quantify achievements wherever possible ("Improved load time by 35%")\n• Make sure every skill you list is something you can speak confidently about\n\nWould you like help preparing answers for your specific CV?',
    ],
  },

  salary_interview: {
    id: 'salary_interview',
    category: 'interview_prep',
    keywords: ['salary question interview', 'salary expectation interview', 'expected salary', 'salary negotiation', 'how to answer salary', 'what salary do you expect', 'salary discussion'],
    responses: [
      'The **salary expectation question** can feel awkward, but with preparation you can handle it confidently.\n\n---\n\n**Best Strategy:**\n1. **Research first** – Know the market rate for the role in your location\n2. **Give a range, not an exact number** – This gives you room to negotiate\n3. **Let the employer mention a number first if possible** – This gives you an advantage\n4. **Link your expectation to the value you bring**\n\n---\n\n**Example Answer:**\n\n"Based on my research into the industry and the responsibilities of this role, I am targeting a salary in the range of LKR 80,000 to 100,000 per month. However, I am open to discussing this further once I have a clearer picture of the full compensation package and growth opportunities."\n\n---\n\n**Sri Lanka IT Salary Reference (Fresh Graduate):**\n• Junior Software Developer – LKR 60,000 to 100,000\n• Junior QA Engineer – LKR 50,000 to 80,000\n• IT Support Specialist – LKR 40,000 to 70,000\n• Junior Data Analyst – LKR 60,000 to 90,000\n• Junior UI/UX Designer – LKR 50,000 to 85,000\n\n---\n\n**What NOT to Say:**\n• "I will accept whatever you offer" — shows low confidence\n• A specific number without research — could be too low or too high\n• "I need a lot of money" — sounds unprofessional\n\n---\n\n**Negotiation Tips:**\n• If offered below your range: "I appreciate the offer. Based on my skills and research, would there be flexibility to move closer to LKR [X]?"\n• Always be polite and professional — negotiation is normal and expected\n\nWould you like help with any other interview questions?',
    ],
  },

  questions_to_ask_interviewer: {
    id: 'questions_to_ask_interviewer',
    category: 'interview_prep',
    keywords: ['questions to ask interviewer', 'what to ask interviewer', 'end of interview questions', 'do you have any questions', 'questions for the company', 'ask at end of interview'],
    responses: [
      'Always prepare **questions to ask the interviewer** — saying "No, I have no questions" is a missed opportunity and can suggest low interest.\n\n---\n\n**Best Questions to Ask:**\n\n**About the Role:**\n• "What does a typical day or week look like for someone in this position?"\n• "What are the biggest challenges someone in this role typically faces?"\n• "What would success look like in the first 90 days for this role?"\n\n**About the Team:**\n• "Can you tell me about the team I would be working with?"\n• "How does this team collaborate on projects?"\n\n**About Growth and Learning:**\n• "What opportunities are there for professional development and training?"\n• "How do people typically grow and advance within the company?"\n\n**About the Company:**\n• "What do you enjoy most about working here?"\n• "What are the company\'s main goals or priorities for the coming year?"\n\n**About Next Steps:**\n• "What are the next steps in the hiring process?"\n• "When can I expect to hear back from you?"\n\n---\n\n**Tips:**\n• Ask 2–3 questions — not too many\n• Avoid asking about salary and benefits in the first interview unless the interviewer raises it\n• Take notes when the interviewer answers — it shows engagement and professionalism\n• Avoid questions that could easily be answered by reading the company website\n\nWould you like to prepare for any other part of the interview?',
    ],
  },

  video_interview_tips: {
    id: 'video_interview_tips',
    category: 'interview_prep',
    keywords: ['video interview', 'online interview', 'zoom interview', 'google meet interview', 'teams interview', 'remote interview', 'virtual interview', 'online interview tips'],
    responses: [
      'Video and online interviews are now very common. Here is how to **prepare for a video interview**:\n\n---\n\n**Technical Setup:**\n1. **Camera** – Position your camera at eye level; avoid looking up or down at the screen\n2. **Look at the camera** when speaking, not at your own face on screen\n3. **Lighting** – Sit facing a light source (window or lamp in front of you) to avoid dark shadows\n4. **Background** – Use a clean, neutral background — or a professional virtual background\n5. **Internet** – Use a stable wired or strong Wi-Fi connection; test it the day before\n6. **Audio** – Test your microphone; use headphones to avoid echo\n7. **Mute notifications** – Turn off phone notifications and computer alerts\n\n---\n\n**Before the Interview:**\n• Download and test the platform (Zoom, MS Teams, Google Meet) in advance\n• Log in 5–10 minutes early to ensure everything is working\n• Have a glass of water nearby\n• Print or open your CV and notes for quick reference\n• Inform others in your home to keep quiet during the interview\n\n---\n\n**During the Interview:**\n• Dress professionally from head to toe — sometimes you may need to stand\n• Speak clearly and slightly slower than usual — audio can sometimes lag\n• Pause briefly after the interviewer finishes speaking before you respond\n• Nod and use facial expressions to show engagement — the interviewer cannot see your full body language\n\n---\n\n**If Technical Issues Occur:**\n• Stay calm — say "I apologize, it seems we have a brief connection issue. Can you hear me now?"\n• If it continues, offer to switch to phone or reschedule\n\nWould you like more interview preparation tips?',
    ],
  },

  mock_interview: {
    id: 'mock_interview',
    category: 'interview_prep',
    keywords: ['mock interview', 'practice interview', 'simulate interview', 'interview practice', 'start mock', 'practice questions', 'give me interview questions', 'ask me questions'],
    responses: [
      'Great initiative — practicing with mock interviews is one of the best ways to prepare!\n\n**Here are 10 common interview questions to practice:**\n\n1. Tell me about yourself.\n2. Why do you want to work for this company?\n3. What are your greatest strengths?\n4. What is your greatest weakness?\n5. Where do you see yourself in 5 years?\n6. Describe a challenge you faced and how you resolved it.\n7. Tell me about a time you worked in a team.\n8. What motivates you in your work?\n9. Why should we hire you?\n10. Do you have any questions for us?\n\n---\n\n**How to Practice Effectively:**\n• Answer each question out loud — not just in your head\n• Record yourself to review your tone, pace, and body language\n• Time yourself — aim for 1–2 minutes per answer\n• Use the STAR method for behavioral questions\n• Ask a friend or family member to play the role of interviewer\n\n---\n\n**For a live AI mock interview experience, try the Job Interview AI feature** — paste a job description and get a fully customized interview simulation!\n\nWould you like me to ask you a specific interview question now so you can practice your answer?',
    ],
  },

  software_engineering_interview: {
    id: 'software_engineering_interview',
    category: 'interview_prep',
    keywords: [
      'software engineering interview', 'software engineer interview', 'interview preparation software engineering',
      'interview for software engineer', 'software developer interview', 'software development interview',
      'prepare for software engineering', 'interview preparation of software engineering',
      'se interview', 'swe interview', 'coding interview preparation', 'programmer interview'
    ],
    responses: [
      '**Software Engineering Interview Preparation Guide**\n\nHere is a step-by-step plan to prepare for a software engineering interview:\n\n---\n\n**1. Master the Technical Fundamentals**\n\n• **Data Structures:** Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, Hash Tables\n• **Algorithms:** Sorting, Searching, Recursion, Dynamic Programming, Greedy Algorithms\n• **OOP Concepts:** Encapsulation, Inheritance, Polymorphism, Abstraction\n• **Databases:** SQL queries, Joins, Indexing, Normalization\n• **Networking:** HTTP/HTTPS, REST APIs, TCP/IP basics\n• **OS Concepts:** Processes, Threads, Memory Management\n\n---\n\n**2. Common Technical Interview Questions**\n\n1. What is the difference between an array and a linked list?\n2. Explain Object-Oriented Programming with an example.\n3. What is a RESTful API? How does it work?\n4. What is the difference between SQL and NoSQL databases?\n5. Explain the SDLC (Software Development Life Cycle).\n6. What is version control and how have you used Git?\n7. What design patterns have you used in your projects?\n8. How do you handle bugs and debugging in your code?\n9. Explain the difference between synchronous and asynchronous programming.\n10. What is time and space complexity (Big O Notation)?\n\n---\n\n**3. Practice Coding Problems**\n\n• **LeetCode** – leetcode.com (start with Easy, then Medium)\n• **HackerRank** – hackerrank.com\n• **GeeksforGeeks** – geeksforgeeks.org\n• **Codewars** – codewars.com\n\n**Aim to practice at least 2–3 problems daily for 4 weeks before your interview.**\n\n---\n\n**4. Project Portfolio**\n\n• Be ready to walk through every project on your CV\n• Know the tech stack, your specific role, challenges faced, and outcomes\n• Have a GitHub profile with clean, documented code\n\n---\n\n**5. Behavioral Questions for SE Roles**\n\n• Tell me about a time you solved a complex technical problem.\n• Describe a situation where you had to meet a tight deadline.\n• How do you handle disagreements with teammates about technical decisions?\n• Tell me about a project you are most proud of.\n\nUse the **STAR method** (Situation, Task, Action, Result) for all behavioral questions.\n\n---\n\n**Sri Lanka SE Salary Range (Fresh Graduate):**\n• Junior Software Engineer – LKR 70,000 to 120,000\n• Mid-level Software Engineer – LKR 150,000 to 300,000\n• Senior Software Engineer – LKR 300,000 to 600,000+\n\nWould you like to practice specific technical questions or behavioral questions for software engineering roles?',
    ],
  },

  data_science_interview: {
    id: 'data_science_interview',
    category: 'interview_prep',
    keywords: [
      'data science interview', 'data scientist interview', 'machine learning interview',
      'ml interview', 'ai interview', 'data analyst interview', 'interview for data science',
      'prepare for data science interview', 'data engineering interview'
    ],
    responses: [
      '**Data Science Interview Preparation Guide**\n\n---\n\n**Core Topics to Revise:**\n\n1. **Statistics & Mathematics:** Mean, Median, Mode, Variance, Standard Deviation, Probability, Distributions (Normal, Binomial), Hypothesis Testing, p-value\n2. **Machine Learning Concepts:** Supervised vs Unsupervised Learning, Regression, Classification, Clustering, Decision Trees, Random Forest, SVM, Neural Networks\n3. **Python Libraries:** NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn, TensorFlow / PyTorch\n4. **SQL:** Aggregation queries, Joins, Window Functions, GROUP BY\n5. **Data Preprocessing:** Handling missing values, Feature Engineering, Normalization, Encoding\n\n---\n\n**Common Data Science Interview Questions:**\n\n1. What is the difference between supervised and unsupervised learning?\n2. Explain overfitting and how to prevent it.\n3. What is the bias-variance tradeoff?\n4. How do you handle missing data in a dataset?\n5. What is the difference between classification and regression?\n6. Explain how a Random Forest works.\n7. What is cross-validation and why is it important?\n8. How would you explain a machine learning model to a non-technical stakeholder?\n9. What metrics do you use to evaluate a classification model?\n10. What is the difference between correlation and causation?\n\n---\n\n**Practice Platforms:**\n• Kaggle – kaggle.com (datasets and competitions)\n• LeetCode – SQL and Python problems\n• HackerRank – Data Science track\n\n**Recommended Certifications:**\n• Google Data Analytics Professional Certificate\n• IBM Data Science Professional Certificate\n• Coursera Machine Learning (Andrew Ng)\n\nWould you like more specific questions on a topic like ML algorithms or SQL?',
    ],
  },

  cybersecurity_interview: {
    id: 'cybersecurity_interview',
    category: 'interview_prep',
    keywords: [
      'cybersecurity interview', 'cyber security interview', 'security analyst interview',
      'network security interview', 'information security interview', 'ethical hacking interview',
      'interview for cybersecurity', 'security engineer interview'
    ],
    responses: [
      '**Cybersecurity Interview Preparation Guide**\n\n---\n\n**Core Topics to Revise:**\n\n1. **Networking Fundamentals:** TCP/IP, DNS, HTTP/HTTPS, Firewalls, VPN, Subnetting\n2. **Security Concepts:** CIA Triad (Confidentiality, Integrity, Availability), Encryption, Hashing, PKI\n3. **Common Threats:** Phishing, SQL Injection, XSS, Man-in-the-Middle, DDoS, Ransomware\n4. **Security Tools:** Wireshark, Nmap, Metasploit, Burp Suite, Nessus\n5. **Compliance & Standards:** OWASP Top 10, ISO 27001, GDPR, PCI-DSS\n\n---\n\n**Common Cybersecurity Interview Questions:**\n\n1. What is the difference between symmetric and asymmetric encryption?\n2. Explain the CIA Triad and why it is important.\n3. What is a SQL injection attack? How do you prevent it?\n4. What is the difference between IDS and IPS?\n5. How does a VPN work?\n6. What is a zero-day vulnerability?\n7. Explain what a man-in-the-middle attack is.\n8. What steps would you take if a system was compromised?\n9. What is the difference between black-box and white-box penetration testing?\n10. How do you keep up with the latest cybersecurity threats?\n\n---\n\n**Certifications That Help:**\n• CompTIA Security+ (entry level)\n• Certified Ethical Hacker (CEH)\n• CISSP (advanced)\n• eJPT (entry-level penetration testing)\n\n**Sri Lanka Cybersecurity Salary:**\n• Security Analyst (Junior) – LKR 80,000 to 150,000\n• Security Engineer (Mid) – LKR 150,000 to 350,000\n\nWould you like sample answers for specific cybersecurity interview questions?',
    ],
  },

  devops_interview: {
    id: 'devops_interview',
    category: 'interview_prep',
    keywords: [
      'devops interview', 'cloud interview', 'aws interview', 'azure interview', 'docker interview',
      'kubernetes interview', 'devops engineer interview', 'cloud engineer interview',
      'interview for devops', 'prepare for devops interview'
    ],
    responses: [
      '**DevOps & Cloud Interview Preparation Guide**\n\n---\n\n**Core Topics to Revise:**\n\n1. **Linux/Shell Scripting:** File permissions, processes, cron jobs, bash scripting\n2. **Version Control:** Git branching strategies, rebase vs merge, pull requests\n3. **CI/CD:** Jenkins, GitHub Actions, GitLab CI — pipeline concepts\n4. **Containers:** Docker (images, containers, Dockerfile, docker-compose)\n5. **Orchestration:** Kubernetes (Pods, Services, Deployments, Namespaces)\n6. **Cloud Platforms:** AWS (EC2, S3, Lambda, RDS, IAM), Azure, GCP basics\n7. **Infrastructure as Code:** Terraform, Ansible\n8. **Monitoring:** Prometheus, Grafana, ELK Stack\n\n---\n\n**Common DevOps Interview Questions:**\n\n1. What is the difference between DevOps and traditional IT operations?\n2. Explain the CI/CD pipeline. How does it work?\n3. What is Docker? How is it different from a virtual machine?\n4. How does Kubernetes manage container orchestration?\n5. What is Infrastructure as Code (IaC)?\n6. How would you monitor a production application?\n7. What is the difference between blue-green and canary deployments?\n8. How do you handle secrets and credentials securely in a pipeline?\n9. Explain the 12-factor application methodology.\n10. How do you ensure zero-downtime deployments?\n\n---\n\n**Certifications That Help:**\n• AWS Cloud Practitioner (entry level)\n• AWS Solutions Architect Associate\n• Certified Kubernetes Administrator (CKA)\n• HashiCorp Terraform Associate\n\nWould you like to dive deeper into a specific DevOps tool or concept?',
    ],
  },

  business_management_interview: {
    id: 'business_management_interview',
    category: 'interview_prep',
    keywords: [
      'business interview', 'management interview', 'marketing interview', 'finance interview',
      'accounting interview', 'hr interview preparation', 'human resources interview preparation',
      'business administration interview', 'mba interview', 'commerce interview'
    ],
    responses: [
      '**Business & Management Interview Preparation Guide**\n\n---\n\n**Common Business Interview Questions:**\n\n1. Tell me about yourself and your business background.\n2. Why do you want to work in this industry/role?\n3. How do you prioritize tasks when managing multiple deadlines?\n4. Describe a time you led a team through a challenging project.\n5. How do you handle conflict within a team?\n6. What do you know about our company and what draws you to us?\n7. Where do you see yourself in 5 years?\n8. How do you make decisions with incomplete information?\n9. Tell me about a time you failed and what you learned from it.\n10. What is your management/leadership style?\n\n---\n\n**Finance & Accounting Specific Questions:**\n• Explain the difference between the income statement, balance sheet, and cash flow statement.\n• What is EBITDA?\n• How do you calculate ROI?\n• Walk me through a basic DCF analysis.\n\n**Marketing Specific Questions:**\n• How would you approach launching a new product?\n• What digital marketing channels are most effective for B2B vs B2C?\n• How do you measure the success of a marketing campaign?\n\n**HR Specific Questions:**\n• How do you handle an underperforming employee?\n• Describe your approach to talent acquisition.\n• How do you ensure diversity and inclusion in hiring?\n\n---\n\n**Key Tips for Business Interviews:**\n• Research the company financials, recent news, and market position\n• Use the STAR method for behavioral questions\n• Demonstrate analytical thinking with data-driven examples\n• Show business acumen — understand how your role contributes to company goals\n\nWould you like to practice specific questions for your target role?',
    ],
  },

  healthcare_interview: {
    id: 'healthcare_interview',
    category: 'interview_prep',
    keywords: [
      'medical interview', 'healthcare interview', 'nursing interview', 'doctor interview',
      'pharmacy interview', 'biomedical interview', 'interview for medical', 'mbbs interview'
    ],
    responses: [
      '**Healthcare & Medical Interview Preparation Guide**\n\n---\n\n**Common Healthcare Interview Questions:**\n\n1. Why did you choose a career in healthcare/medicine?\n2. How do you handle stressful or high-pressure situations?\n3. Tell me about a time you showed empathy towards a patient or colleague.\n4. How do you stay updated with the latest medical research and guidelines?\n5. Describe a situation where you had to make a quick decision under pressure.\n6. How do you handle ethical dilemmas in patient care?\n7. Tell me about a time you worked effectively as part of a multidisciplinary team.\n8. What do you consider the most important quality in a healthcare professional?\n9. How do you communicate complex medical information to patients and families?\n10. What experience do you have with electronic health records or clinical software?\n\n---\n\n**For Medical / MBBS Graduates:**\n• Review clinical case scenarios — be prepared to discuss diagnosis and treatment\n• Know common drug interactions and treatment protocols\n• Be ready to discuss patient confidentiality and medical ethics\n\n**For Nursing:**\n• Demonstrate compassion, critical thinking, and communication skills\n• Discuss your experience with patient assessments and care plans\n• Review common medical procedures you are trained in\n\n---\n\n**Key Tips:**\n• Always emphasize patient safety and ethical practice\n• Use real examples from your clinical rotations or placements\n• Show continuous learning mindset — medicine evolves constantly\n• Dress professionally and formally for healthcare interviews\n\nWould you like more specific interview guidance for your healthcare specialty?',
    ],
  },

  interview_prep_greeting: {
    id: 'interview_prep_greeting',
    category: 'interview_prep',
    keywords: ['hello interview', 'hi interview', 'start interview prep', 'help interview', 'interview help', 'i need interview help', 'help me prepare interview'],
    responses: [
      'Hello! Welcome to the **Interview Preparation Assistant**! 👋\n\nI am here to help you prepare for your interviews with confidence. Here is what I can help you with:\n\n• **Tell Me About Yourself** – Craft a perfect self-introduction\n• **HR Interview Questions** – Common questions and how to answer them\n• **Behavioral Questions** – STAR method and example answers\n• **Technical Interview Prep** – Coding, algorithms, and system design\n• **Communication Tips** – Verbal and non-verbal interview skills\n• **Internship Interview Prep** – Tips for students and fresh graduates\n• **Entry-Level IT Interviews** – First job preparation guide\n• **Salary Negotiation** – How to discuss and negotiate your salary\n• **Questions to Ask** – Smart questions to ask the interviewer\n• **Video Interview Tips** – Online and remote interview guidance\n• **Confidence Building** – Reduce anxiety and build interview confidence\n\nWhat would you like to work on today?',
    ],
  },

  // =============================================
  // CV HELP
  // =============================================
  cv_help: {
    id: 'cv_help',
    category: 'career',
    keywords: ['cv', 'resume', 'curriculum vitae', 'how to write cv', 'cv tips', 'cv format', 'how to make resume', 'what to put in cv', 'resume writing'],
    responses: [
      'Here is how to write a **strong CV or Resume**:\n\n**Essential Sections:**\n1. **Personal Information** – Name, phone number, email, LinkedIn profile URL\n2. **Professional Summary** – 2 to 3 sentences summarizing your skills and goals\n3. **Education** – Degree, institution, graduation year, and any academic honors\n4. **Work Experience** – Job title, company, dates, and key achievements (use bullet points)\n5. **Skills** – Technical skills and soft skills relevant to the job\n6. **Certifications** – Professional certificates relevant to your field\n7. **Projects** – Key projects with technologies used and outcomes\n8. **References** – "Available upon request" is acceptable\n\n**CV Writing Tips:**\n• Keep your CV to 1 to 2 pages\n• Use bullet points, not long paragraphs\n• Start each bullet with an action verb (e.g., Developed, Led, Increased)\n• Quantify achievements where possible (e.g., "Increased sales by 30%")\n• Tailor your CV for each job application\n• Use a clean, professional format with consistent fonts\n\nWould you like advice on a specific section of your CV?',
    ],
  },

  // =============================================
  // OUT OF SCOPE
  // =============================================
  out_of_scope: {
    id: 'out_of_scope',
    category: 'general',
    keywords: ['weather', 'sports', 'politics', 'news today', 'food recipe', 'movie', 'music', 'entertainment', 'games', 'gaming', 'stock price', 'cryptocurrency', 'bitcoin', 'cooking', 'fashion', 'relationship', 'dating'],
    responses: [
      'I appreciate your question! However, I am specifically designed to assist with **career guidance and education topics** only.\n\nHere is what I can help you with:\n\n• Career path recommendations based on your A/L stream\n• University application guidance and required documents\n• Skills and certification advice\n• Job search strategies and platforms\n• Interview preparation tips and techniques\n\nPlease feel free to ask anything related to these topics and I will be happy to assist you!',
    ],
  },

  // =============================================
  // GENERAL CAREER GUIDANCE
  // =============================================
  career_path_guidance: {
    id: 'career_path_guidance',
    category: 'career',
    keywords: ['which career', 'best career', 'career path', 'what job', 'career advice', 'career for me', 'career options', 'career recommendation', 'guide my career', 'career direction'],
    responses: [
      'To help recommend the best career path for you, could you share a bit more information?\n\n1. What **A/L stream** did you study?\n   • Physical Science\n   • Biological Science\n   • Commerce\n   • Arts\n   • ICT\n\n2. What are your **main interests**? (e.g., technology, medicine, business, creativity)\n\n3. What are your **strongest subjects** or natural skills?\n\nBased on your answers, I can suggest relevant career paths, required qualifications, and steps to get started!\n\nAlternatively, here are some of the **fastest-growing career fields** right now:\n• Software Engineering and AI / Machine Learning\n• Data Science and Analytics\n• Cybersecurity\n• Digital Marketing\n• Healthcare and Biomedical Sciences\n• Finance and Fintech',
    ],
  },

  // =============================================
  // GENERAL / FALLBACK
  // =============================================
  unknown: {
    id: 'unknown',
    category: 'general',
    keywords: [],
    responses: [
      'I\'m not entirely sure I understood your question. Could you please rephrase it?\n\nI can help with the following topics:\n\n• Career path recommendations based on your A/L stream\n• University application guidance\n• Skills and certifications advice\n• Job search strategies\n• Interview preparation tips\n• Salary expectations for different careers\n\nPlease ask a question related to education or careers and I will do my best to help!',
    ],
  },
};

// Stop words to remove before phrase matching (handles prepositions like "of", "for")
const STOP_WORDS = new Set([
  'i', 'a', 'an', 'the', 'of', 'for', 'in', 'on', 'to', 'at', 'is', 'it', 'be', 'do',
  'me', 'we', 'my', 'am', 'are', 'was', 'need', 'want', 'help', 'with', 'about', 'how',
  'what', 'which', 'who', 'when', 'and', 'or', 'but', 'that', 'this', 'some', 'can',
  'will', 'get', 'give', 'tell', 'know', 'have', 'has', 'would', 'could', 'should',
  'please', 'hi', 'hello', 'hey', 'just', 'also', 'as', 'so', 'up', 'by', 'from',
  'into', 'through', 'during', 'before', 'after', 'above', 'below', 'between',
]);

// ML Intent Classification
export const classifyIntent = (userMessage) => {
  const message = userMessage.toLowerCase().trim();

  // Normalize: remove stop words to handle prepositions like "of", "for"
  // e.g. "interview preparation of software engineering" → "interview preparation software engineering"
  const normalizedMessage = message
    .split(/\s+/)
    .filter((w) => !STOP_WORDS.has(w))
    .join(' ');

  let bestMatch = INTENTS.unknown;
  let bestScore = 0;

  for (const [intentKey, intentData] of Object.entries(INTENTS)) {
    let score = 0;

    // Keyword matching — try both original and stop-word-normalized message
    // Longer keywords score higher (they are more specific)
    for (const keyword of intentData.keywords) {
      const wordCount = keyword.split(' ').length;
      const lengthBonus = wordCount * 0.5; // 1-word=0.5, 2-word=1.0, 3-word=1.5
      if (message.includes(keyword)) {
        score += 1.0 + lengthBonus;
      } else if (wordCount > 1 && normalizedMessage.includes(keyword)) {
        // Normalized match (stop words removed) — slightly lower score
        score += 0.85 + lengthBonus;
      }
    }

    // Normalize score by sqrt of keyword count so large keyword lists don't dominate
    if (intentData.keywords.length > 0) {
      score = score / Math.sqrt(intentData.keywords.length);
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = intentData;
    }
  }

  const confidence = bestScore > 0.3 ? Math.min(bestScore, 1) : 0.5;

  return {
    intentId: bestMatch.id,
    intentName: bestMatch.id.replace(/_/g, ' '),
    category: bestMatch.category,
    confidence: Math.round(confidence * 100) / 100,
  };
};

// Levenshtein distance for fuzzy matching
export const levenshteinDistance = (str1, str2) => {
  const matrix = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1, // insertion
          matrix[i - 1][j] + 1 // deletion
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
};

// Get response for intent
export const getIntentResponse = (intentId, context = {}) => {
  const intent = INTENTS[intentId] || INTENTS.unknown;
  const responses = intent.responses;
  const randomResponse = responses[Math.floor(Math.random() * responses.length)];

  // Template replacement
  let response = randomResponse;
  for (const [key, value] of Object.entries(context)) {
    const placeholder = new RegExp(`{${key}}`, 'g');
    response = response.replace(placeholder, value || 'your');
  }

  return response;
};

// Get all intents by category
export const getIntentsByCategory = (category) => {
  return Object.entries(INTENTS)
    .filter(([, intent]) => intent.category === category)
    .map(([key, intent]) => ({
      id: intent.id,
      name: intent.id.replace(/_/g, ' '),
      keywords: intent.keywords,
    }));
};

export default {
  INTENTS,
  classifyIntent,
  getIntentResponse,
  getIntentsByCategory,
  levenshteinDistance,
};
