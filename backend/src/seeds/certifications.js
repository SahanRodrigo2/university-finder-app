import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { CertificationCourse } from '../models/CertificationCourse.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.MONGODB_DB_NAME || 'university-finder';

/**
 * Comprehensive certification courses with direct links
 * Categorized into Technical Skills and Soft Skills
 */
const certifications = [
  // ==================== TECHNICAL SKILLS ====================
  
  // Cloud Computing & DevOps
  {
    courseTitle: 'AWS Certified Solutions Architect - Associate',
    platform: 'Udemy',
    provider: 'AWS',
    category: 'Technology',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'AWS', proficiencyLevel: 'Intermediate' },
      { skillName: 'Cloud Computing', proficiencyLevel: 'Intermediate' },
      { skillName: 'System Architecture', proficiencyLevel: 'Intermediate' },
    ],
    duration: { value: 12, unit: 'hours' },
    level: 'Intermediate',
    price: { value: 84.99, currency: 'USD', isFree: false },
    rating: { average: 4.6, count: 125000 },
    studentsEnrolled: 500000,
    description: 'Master AWS cloud services and prepare for the AWS Solutions Architect certification exam.',
    learningOutcomes: [
      'Design and deploy scalable AWS applications',
      'Implement security and compliance in AWS',
      'Cost optimization strategies',
      'High availability and fault tolerance',
    ],
    prerequisites: ['Basic networking knowledge', 'Understanding of IT infrastructure'],
    certificateIncluded: true,
    url: 'https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/',
    relevantSkills: ['AWS', 'Cloud Computing', 'DevOps', 'System Design'],
  },
  {
    courseTitle: 'Microsoft Azure Fundamentals (AZ-900)',
    platform: 'Coursera',
    provider: 'Microsoft',
    category: 'Technology',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'Azure', proficiencyLevel: 'Beginner' },
      { skillName: 'Cloud Computing', proficiencyLevel: 'Beginner' },
      { skillName: 'Cloud Security', proficiencyLevel: 'Beginner' },
    ],
    duration: { value: 8, unit: 'hours' },
    level: 'Beginner',
    price: { value: 49, currency: 'USD', isFree: false },
    rating: { average: 4.7, count: 85000 },
    studentsEnrolled: 400000,
    description: 'Learn Microsoft Azure fundamentals and prepare for the AZ-900 certification.',
    learningOutcomes: [
      'Understand cloud concepts',
      'Core Azure services',
      'Security, privacy, compliance',
      'Azure pricing and support',
    ],
    prerequisites: ['Basic IT knowledge'],
    certificateIncluded: true,
    url: 'https://www.coursera.org/learn/microsoft-azure-fundamentals-az-900',
    relevantSkills: ['Azure', 'Cloud Computing', 'Microsoft Cloud'],
  },
  {
    courseTitle: 'Google Cloud Professional Cloud Architect',
    platform: 'Coursera',
    provider: 'Google Cloud',
    category: 'Technology',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'Google Cloud', proficiencyLevel: 'Advanced' },
      { skillName: 'Cloud Architecture', proficiencyLevel: 'Advanced' },
      { skillName: 'Kubernetes', proficiencyLevel: 'Intermediate' },
    ],
    duration: { value: 6, unit: 'months' },
    level: 'Advanced',
    price: { value: 49, currency: 'USD', isFree: false },
    rating: { average: 4.6, count: 45000 },
    studentsEnrolled: 180000,
    description: 'Design, develop, and manage robust, secure, scalable Google Cloud solutions.',
    learningOutcomes: [
      'Design cloud solution architecture',
      'Manage and provision infrastructure',
      'Design for security and compliance',
      'Analyze and optimize technical processes',
    ],
    prerequisites: ['Experience with GCP', 'Cloud computing knowledge'],
    certificateIncluded: true,
    url: 'https://www.coursera.org/professional-certificates/cloud-engineering-gcp',
    relevantSkills: ['Google Cloud', 'Kubernetes', 'Cloud Architecture', 'DevOps'],
  },

  // Programming & Software Development
  {
    courseTitle: 'Complete Python Bootcamp: From Zero to Hero',
    platform: 'Udemy',
    provider: 'Jose Portilla',
    category: 'Technology',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'Python', proficiencyLevel: 'Intermediate' },
      { skillName: 'Programming', proficiencyLevel: 'Intermediate' },
      { skillName: 'Object-Oriented Programming', proficiencyLevel: 'Intermediate' },
    ],
    duration: { value: 22, unit: 'hours' },
    level: 'Beginner',
    price: { value: 84.99, currency: 'USD', isFree: false },
    rating: { average: 4.6, count: 480000 },
    studentsEnrolled: 1700000,
    description: 'Learn Python like a Professional! Start from basics and go all the way to creating your own applications.',
    learningOutcomes: [
      'Python 3 programming fundamentals',
      'Object-oriented programming',
      'Web scraping and GUI development',
      'Work with files and databases',
    ],
    prerequisites: ['No programming experience needed'],
    certificateIncluded: true,
    url: 'https://www.udemy.com/course/complete-python-bootcamp/',
    relevantSkills: ['Python', 'Programming', 'Software Development'],
  },
  {
    courseTitle: 'Java Programming Masterclass',
    platform: 'Udemy',
    provider: 'Tim Buchalka',
    category: 'Technology',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'Java', proficiencyLevel: 'Intermediate' },
      { skillName: 'Object-Oriented Programming', proficiencyLevel: 'Intermediate' },
      { skillName: 'Spring Framework', proficiencyLevel: 'Beginner' },
    ],
    duration: { value: 80, unit: 'hours' },
    level: 'Beginner',
    price: { value: 84.99, currency: 'USD', isFree: false },
    rating: { average: 4.5, count: 180000 },
    studentsEnrolled: 650000,
    description: 'Complete Java programming course from basics to advanced with hands-on projects.',
    learningOutcomes: [
      'Core Java programming',
      'Object-oriented concepts',
      'Java collections and streams',
      'Multi-threading and concurrency',
    ],
    prerequisites: ['Basic computer knowledge'],
    certificateIncluded: true,
    url: 'https://www.udemy.com/course/java-the-complete-java-developer-course/',
    relevantSkills: ['Java', 'Programming', 'Backend Development'],
  },

  // Data Science & AI
  {
    courseTitle: 'Machine Learning Specialization',
    platform: 'Coursera',
    provider: 'Stanford University',
    category: 'Data Science',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'Machine Learning', proficiencyLevel: 'Intermediate' },
      { skillName: 'Python', proficiencyLevel: 'Intermediate' },
      { skillName: 'Data Analysis', proficiencyLevel: 'Intermediate' },
    ],
    duration: { value: 3, unit: 'months' },
    level: 'Intermediate',
    price: { value: 49, currency: 'USD', isFree: false },
    rating: { average: 4.9, count: 95000 },
    studentsEnrolled: 450000,
    description: 'Learn machine learning from Andrew Ng, a pioneer in AI and co-founder of Coursera.',
    learningOutcomes: [
      'Build ML models with NumPy and scikit-learn',
      'Supervised learning algorithms',
      'Neural networks and deep learning',
      'Best practices for ML development',
    ],
    prerequisites: ['Python programming', 'Basic mathematics'],
    certificateIncluded: true,
    url: 'https://www.coursera.org/specializations/machine-learning-introduction',
    relevantSkills: ['Machine Learning', 'AI', 'Python', 'Data Science'],
  },
  {
    courseTitle: 'Data Science Professional Certificate',
    platform: 'edX',
    provider: 'IBM',
    category: 'Data Science',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'Data Science', proficiencyLevel: 'Intermediate' },
      { skillName: 'Python', proficiencyLevel: 'Intermediate' },
      { skillName: 'SQL', proficiencyLevel: 'Beginner' },
    ],
    duration: { value: 5, unit: 'months' },
    level: 'Beginner',
    price: { value: 39, currency: 'USD', isFree: false },
    rating: { average: 4.6, count: 65000 },
    studentsEnrolled: 280000,
    description: 'Launch your career in data science with this professional certificate from IBM.',
    learningOutcomes: [
      'Data analysis with Python',
      'Data visualization',
      'Machine learning basics',
      'SQL for data science',
    ],
    prerequisites: ['Basic computer skills'],
    certificateIncluded: true,
    url: 'https://www.edx.org/professional-certificate/ibm-data-science',
    relevantSkills: ['Data Science', 'Python', 'SQL', 'Data Analysis'],
  },

  // Cybersecurity
  {
    courseTitle: 'CompTIA Security+ Certification',
    platform: 'Udemy',
    provider: 'CompTIA',
    category: 'Technology',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'Cybersecurity', proficiencyLevel: 'Intermediate' },
      { skillName: 'Network Security', proficiencyLevel: 'Intermediate' },
      { skillName: 'Security Analysis', proficiencyLevel: 'Beginner' },
    ],
    duration: { value: 18, unit: 'hours' },
    level: 'Intermediate',
    price: { value: 84.99, currency: 'USD', isFree: false },
    rating: { average: 4.5, count: 42000 },
    studentsEnrolled: 165000,
    description: 'Prepare for CompTIA Security+ certification and launch your cybersecurity career.',
    learningOutcomes: [
      'Threat detection and mitigation',
      'Network security fundamentals',
      'Cryptography and PKI',
      'Security compliance and operations',
    ],
    prerequisites: ['Basic networking knowledge'],
    certificateIncluded: true,
    url: 'https://www.udemy.com/course/securityplus/',
    relevantSkills: ['Cybersecurity', 'Network Security', 'Information Security'],
  },
  {
    courseTitle: 'Certified Ethical Hacker (CEH)',
    platform: 'Udemy',
    provider: 'EC-Council',
    category: 'Technology',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'Ethical Hacking', proficiencyLevel: 'Advanced' },
      { skillName: 'Penetration Testing', proficiencyLevel: 'Advanced' },
      { skillName: 'Security Assessment', proficiencyLevel: 'Intermediate' },
    ],
    duration: { value: 16, unit: 'hours' },
    level: 'Advanced',
    price: { value: 89.99, currency: 'USD', isFree: false },
    rating: { average: 4.4, count: 35000 },
    studentsEnrolled: 125000,
    description: 'Learn ethical hacking and penetration testing to become a certified security professional.',
    learningOutcomes: [
      'Penetration testing methodologies',
      'Web application security',
      'Wireless network hacking',
      'Malware analysis',
    ],
    prerequisites: ['Networking knowledge', 'Linux basics'],
    certificateIncluded: true,
    url: 'https://www.udemy.com/course/certified-ethical-hacker-ceh/',
    relevantSkills: ['Ethical Hacking', 'Cybersecurity', 'Penetration Testing'],
  },

  // Web Development
  {
    courseTitle: 'The Complete Web Developer Bootcamp',
    platform: 'Udemy',
    provider: 'Angela Yu',
    category: 'Technology',
    skillType: 'Technical',
    skillsCovered: [
      { skillName: 'Web Development', proficiencyLevel: 'Intermediate' },
      { skillName: 'JavaScript', proficiencyLevel: 'Intermediate' },
      { skillName: 'React', proficiencyLevel: 'Beginner' },
    ],
    duration: { value: 65, unit: 'hours' },
    level: 'Beginner',
    price: { value: 84.99, currency: 'USD', isFree: false },
    rating: { average: 4.7, count: 325000 },
    studentsEnrolled: 1200000,
    description: 'Become a full-stack web developer with just one course. HTML, CSS, JavaScript, Node, React, and more!',
    learningOutcomes: [
      'Full-stack web development',
      'Frontend with React',
      'Backend with Node.js',
      'Database design with MongoDB',
    ],
    prerequisites: ['No coding experience necessary'],
    certificateIncluded: true,
    url: 'https://www.udemy.com/course/the-complete-web-development-bootcamp/',
    relevantSkills: ['Web Development', 'JavaScript', 'React', 'Node.js'],
  },

  // ==================== SOFT SKILLS ====================

  {
    courseTitle: 'Leadership and Management Certificate',
    platform: 'Coursera',
    provider: 'University of Illinois',
    category: 'Soft Skills',
    skillType: 'Soft Skills',
    skillsCovered: [
      { skillName: 'Leadership', proficiencyLevel: 'Intermediate' },
      { skillName: 'Team Management', proficiencyLevel: 'Intermediate' },
      { skillName: 'Strategic Thinking', proficiencyLevel: 'Intermediate' },
    ],
    duration: { value: 6, unit: 'months' },
    level: 'Intermediate',
    price: { value: 49, currency: 'USD', isFree: false },
    rating: { average: 4.7, count: 28000 },
    studentsEnrolled: 120000,
    description: 'Develop essential leadership and management skills for career advancement.',
    learningOutcomes: [
      'Lead and motivate teams effectively',
      'Strategic decision making',
      'Organizational behavior',
      'Change management',
    ],
    prerequisites: ['Some work experience helpful'],
    certificateIncluded: true,
    url: 'https://www.coursera.org/specializations/organizational-leadership',
    relevantSkills: ['Leadership', 'Management', 'Team Building', 'Strategy'],
  },
  {
    courseTitle: 'Effective Communication Skills',
    platform: 'LinkedIn Learning',
    provider: 'LinkedIn',
    category: 'Soft Skills',
    skillType: 'Soft Skills',
    skillsCovered: [
      { skillName: 'Communication', proficiencyLevel: 'Intermediate' },
      { skillName: 'Public Speaking', proficiencyLevel: 'Beginner' },
      { skillName: 'Business Writing', proficiencyLevel: 'Intermediate' },
    ],
    duration: { value: 3, unit: 'hours' },
    level: 'Beginner',
    price: { value: 0, currency: 'USD', isFree: true },
    rating: { average: 4.6, count: 85000 },
    studentsEnrolled: 350000,
    description: 'Master the art of effective communication in professional settings.',
    learningOutcomes: [
      'Clear and concise communication',
      'Active listening techniques',
      'Professional email writing',
      'Presentation skills',
    ],
    prerequisites: ['None'],
    certificateIncluded: true,
    url: 'https://www.linkedin.com/learning/communication-foundations',
    relevantSkills: ['Communication', 'Public Speaking', 'Interpersonal Skills'],
  },
  {
    courseTitle: 'Emotional Intelligence at Work',
    platform: 'Udemy',
    provider: 'TJ Walker',
    category: 'Soft Skills',
    skillType: 'Soft Skills',
    skillsCovered: [
      { skillName: 'Emotional Intelligence', proficiencyLevel: 'Intermediate' },
      { skillName: 'Self-Awareness', proficiencyLevel: 'Intermediate' },
      { skillName: 'Empathy', proficiencyLevel: 'Intermediate' },
    ],
    duration: { value: 2, unit: 'hours' },
    level: 'Beginner',
    price: { value: 49.99, currency: 'USD', isFree: false },
    rating: { average: 4.5, count: 18000 },
    studentsEnrolled: 75000,
    description: 'Develop emotional intelligence to improve workplace relationships and career success.',
    learningOutcomes: [
      'Understand emotional intelligence components',
      'Improve self-awareness and self-regulation',
      'Enhance empathy and social skills',
      'Apply EQ in professional contexts',
    ],
    prerequisites: ['None'],
    certificateIncluded: true,
    url: 'https://www.udemy.com/course/emotional-intelligence-at-work/',
    relevantSkills: ['Emotional Intelligence', 'Self-Awareness', 'Empathy'],
  },
  {
    courseTitle: 'Time Management Fundamentals',
    platform: 'LinkedIn Learning',
    provider: 'LinkedIn',
    category: 'Soft Skills',
    skillType: 'Soft Skills',
    skillsCovered: [
      { skillName: 'Time Management', proficiencyLevel: 'Intermediate' },
      { skillName: 'Productivity', proficiencyLevel: 'Intermediate' },
      { skillName: 'Organization', proficiencyLevel: 'Beginner' },
    ],
    duration: { value: 2, unit: 'hours' },
    level: 'Beginner',
    price: { value: 0, currency: 'USD', isFree: true },
    rating: { average: 4.7, count: 95000 },
    studentsEnrolled: 420000,
    description: 'Learn practical time management techniques to boost productivity.',
    learningOutcomes: [
      'Prioritization strategies',
      'Effective planning methods',
      'Overcoming procrastination',
      'Work-life balance',
    ],
    prerequisites: ['None'],
    certificateIncluded: true,
    url: 'https://www.linkedin.com/learning/time-management-fundamentals',
    relevantSkills: ['Time Management', 'Productivity', 'Organization'],
  },
  {
    courseTitle: 'Critical Thinking & Problem Solving',
    platform: 'Coursera',
    provider: 'University of Queensland',
    category: 'Soft Skills',
    skillType: 'Soft Skills',
    skillsCovered: [
      { skillName: 'Critical Thinking', proficiencyLevel: 'Intermediate' },
      { skillName: 'Problem Solving', proficiencyLevel: 'Intermediate' },
      { skillName: 'Decision Making', proficiencyLevel: 'Intermediate' },
    ],
    duration: { value: 4, unit: 'weeks' },
    level: 'Intermediate',
    price: { value: 49, currency: 'USD', isFree: false },
    rating: { average: 4.6, count: 32000 },
    studentsEnrolled: 140000,
    description: 'Develop critical thinking and problem-solving skills for better decision making.',
    learningOutcomes: [
      'Analyze complex problems',
      'Evaluate information critically',
      'Make sound decisions',
      'Creative problem-solving techniques',
    ],
    prerequisites: ['None'],
    certificateIncluded: true,
    url: 'https://www.coursera.org/learn/critical-thinking-problem-solving',
    relevantSkills: ['Critical Thinking', 'Problem Solving', 'Analysis'],
  },
  {
    courseTitle: 'Teamwork & Collaboration',
    platform: 'edX',
    provider: 'UC Berkeley',
    category: 'Soft Skills',
    skillType: 'Soft Skills',
    skillsCovered: [
      { skillName: 'Teamwork', proficiencyLevel: 'Intermediate' },
      { skillName: 'Collaboration', proficiencyLevel: 'Intermediate' },
      { skillName: 'Conflict Resolution', proficiencyLevel: 'Beginner' },
    ],
    duration: { value: 6, unit: 'weeks' },
    level: 'Beginner',
    price: { value: 0, currency: 'USD', isFree: true },
    rating: { average: 4.5, count: 24000 },
    studentsEnrolled: 98000,
    description: 'Master teamwork and collaboration skills for successful project outcomes.',
    learningOutcomes: [
      'Effective team communication',
      'Collaborative work strategies',
      'Conflict resolution techniques',
      'Building team trust',
    ],
    prerequisites: ['None'],
    certificateIncluded: true,
    url: 'https://www.edx.org/learn/teamwork',
    relevantSkills: ['Teamwork', 'Collaboration', 'Communication'],
  },
  {
    courseTitle: 'Negotiation and Conflict Management',
    platform: 'Coursera',
    provider: 'Yale University',
    category: 'Soft Skills',
    skillType: 'Soft Skills',
    skillsCovered: [
      { skillName: 'Negotiation', proficiencyLevel: 'Intermediate' },
      { skillName: 'Conflict Resolution', proficiencyLevel: 'Intermediate' },
      { skillName: 'Communication', proficiencyLevel: 'Advanced' },
    ],
    duration: { value: 8, unit: 'weeks' },
    level: 'Intermediate',
    price: { value: 49, currency: 'USD', isFree: false },
    rating: { average: 4.8, count: 45000 },
    studentsEnrolled: 185000,
    description: 'Learn negotiation strategies and conflict management from Yale professors.',
    learningOutcomes: [
      'Win-win negotiation strategies',
      'Conflict de-escalation techniques',
      'Persuasive communication',
      'Building consensus',
    ],
    prerequisites: ['None'],
    certificateIncluded: true,
    url: 'https://www.coursera.org/learn/negotiation',
    relevantSkills: ['Negotiation', 'Conflict Resolution', 'Persuasion'],
  },
  {
    courseTitle: 'Presentation Skills Masterclass',
    platform: 'Udemy',
    provider: 'TJ Walker',
    category: 'Soft Skills',
    skillType: 'Soft Skills',
    skillsCovered: [
      { skillName: 'Public Speaking', proficiencyLevel: 'Intermediate' },
      { skillName: 'Presentation Skills', proficiencyLevel: 'Intermediate' },
      { skillName: 'Confidence Building', proficiencyLevel: 'Beginner' },
    ],
    duration: { value: 4, unit: 'hours' },
    level: 'Beginner',
    price: { value: 54.99, currency: 'USD', isFree: false },
    rating: { average: 4.6, count: 52000 },
    studentsEnrolled: 215000,
    description: 'Master the art of delivering powerful presentations with confidence.',
    learningOutcomes: [
      'Engaging presentation delivery',
      'Overcoming stage fright',
      'Visual design principles',
      'Storytelling techniques',
    ],
    prerequisites: ['None'],
    certificateIncluded: true,
    url: 'https://www.udemy.com/course/presentation-skills-master-class/',
    relevantSkills: ['Public Speaking', 'Presentation', 'Communication'],
  },
];

async function seedCertifications() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      dbName: DB_NAME,
    });
    console.log('✅ MongoDB connected successfully\n');

    // Clear existing certifications
    console.log('🗑️  Clearing existing certifications...');
    await CertificationCourse.deleteMany({});
    console.log('✅ Cleared existing certifications\n');

    // Insert new certifications
    console.log('📚 Inserting certifications...');
    let technicalCount = 0;
    let softSkillsCount = 0;

    for (const cert of certifications) {
      const newCert = new CertificationCourse(cert);
      await newCert.save({ writeConcern: { w: 'majority', wtimeout: 5000 } });
      
      if (cert.skillType === 'Technical') {
        technicalCount++;
      } else {
        softSkillsCount++;
      }
      
      console.log(`  ✓ Added: ${cert.courseTitle} [${cert.skillType}]`);
    }

    console.log(`\n✅ Successfully seeded ${certifications.length} certifications!`);
    console.log(`   📊 Technical Skills: ${technicalCount}`);
    console.log(`   🤝 Soft Skills: ${softSkillsCount}\n`);

    // Verify the data
    const finalCount = await CertificationCourse.countDocuments();
    console.log(`✅ Verified: ${finalCount} certifications in database\n`);

    // Show sample by category
    const technical = await CertificationCourse.find({ skillType: 'Technical' }).limit(3);
    const softSkills = await CertificationCourse.find({ skillType: 'Soft Skills' }).limit(3);

    console.log('📋 Sample Technical Certifications:');
    technical.forEach(cert => {
      console.log(`   - ${cert.courseTitle} (${cert.provider})`);
      console.log(`     URL: ${cert.url}`);
    });

    console.log('\n📋 Sample Soft Skills Certifications:');
    softSkills.forEach(cert => {
      console.log(`   - ${cert.courseTitle} (${cert.provider})`);
      console.log(`     URL: ${cert.url}`);
    });

  } catch (error) {
    console.error('❌ Error seeding certifications:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
    process.exit(0);
  }
}

seedCertifications();
