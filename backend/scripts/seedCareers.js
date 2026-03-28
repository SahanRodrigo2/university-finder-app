/**
 * Career Dataset Seed Script
 * Populates Career + CareerSkillMapping collections.
 * Rule-based matching — no generative AI.
 *
 * Run: node backend/scripts/seedCareers.js
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Career } from '../src/models/Career.js';
import { CareerSkillMapping } from '../src/models/CareerSkillMapping.js';

dotenv.config();

const MONGO_URI =
  process.env.MONGODB_URI ||
  'mongodb+srv://sahanprabashwara_db_user:nDdcj7xnKkHyxALf@cluster0.smjellc.mongodb.net/?appName=Cluster0';

// ─── Career dataset ───────────────────────────────────────────────────────────
// Each entry = one Career doc + one CareerSkillMapping doc.
// "requiredEducation" strings are checked via .includes(academicStream) during
// matching, so they must contain the relevant stream word (Science / Commerce /
// Arts / Technology).
const CAREERS = [
  /* ── TECHNOLOGY / SCIENCE ─────────────────────────────────────────── */
  {
    career: {
      title: 'Software Engineer',
      category: 'Technology',
      description:
        'Design, develop, test and maintain software applications across web, mobile and enterprise platforms. Work with algorithms, data structures and modern frameworks.',
      averageSalary: { junior: 80000, mid: 160000, senior: 320000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 28,
      requiredSkills: ['Programming', 'Problem Solving', 'Data Structures', 'Algorithms', 'Software Development', 'Mathematics'],
      preferredSkills: ['JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'Git'],
      requiredDegrees: ['BSc Computer Science', 'BSc Software Engineering', 'BSc Information Technology'],
      workEnvironment: ['Office', 'Remote', 'Hybrid'],
      jobOpenings: 8000,
      industryTrends: 'AI integration, cloud-native development, DevSecOps, microservices.',
      futureOutlook: 'Excellent — consistently high demand with strong remote work opportunities globally.',
      careerPath: [
        { level: 'Entry', title: 'Junior Software Engineer', yearsToReach: 0, salary: 80000 },
        { level: 'Mid', title: 'Software Engineer', yearsToReach: 2, salary: 160000 },
        { level: 'Senior', title: 'Senior Software Engineer / Tech Lead', yearsToReach: 5, salary: 320000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Programming', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'Problem Solving', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Data Structures', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Algorithms', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Mathematics', proficiencyLevel: 'Intermediate', importance: 7 },
        { skill: 'Software Development', proficiencyLevel: 'Beginner', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'JavaScript', proficiencyLevel: 'Intermediate' },
        { skill: 'Python', proficiencyLevel: 'Beginner' },
        { skill: 'SQL', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BSc Computer Science',
        'BSc Software Engineering',
        'BSc Information Technology',
        'Technology stream',
        'Combined Science',
      ],
      industryDemand: 'Very High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 80000, mid: 160000, senior: 320000, currency: 'LKR' },
      growthOpportunities: ['Tech Lead', 'Software Architect', 'Engineering Manager', 'CTO'],
      learningPath: [
        { step: 1, title: 'Learn a programming language (Python or JavaScript)', duration: '3 months', resources: ['freeCodeCamp', 'Codecademy'] },
        { step: 2, title: 'Study Data Structures & Algorithms', duration: '2 months', resources: ['LeetCode', 'GeeksforGeeks'] },
        { step: 3, title: 'Build personal projects & portfolio', duration: '3 months', resources: ['GitHub'] },
        { step: 4, title: 'Internship or entry-level role', duration: '6 months', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Data Scientist',
      category: 'Technology',
      description:
        'Analyse large datasets to extract insights, build predictive models and drive data-driven decisions using statistics and machine learning techniques.',
      averageSalary: { junior: 90000, mid: 180000, senior: 360000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 35,
      requiredSkills: ['Statistics', 'Python', 'Machine Learning', 'Data Analysis', 'Mathematics', 'SQL'],
      preferredSkills: ['R', 'TensorFlow', 'Tableau', 'Big Data', 'Data Visualization'],
      requiredDegrees: ['BSc Statistics', 'BSc Computer Science', 'BSc Mathematics', 'BSc Data Science'],
      workEnvironment: ['Office', 'Remote', 'Hybrid'],
      jobOpenings: 4000,
      industryTrends: 'Generative AI, MLOps, real-time analytics, automated machine learning (AutoML).',
      futureOutlook: 'Extremely high demand; shortfall of qualified data scientists expected through 2030.',
      careerPath: [
        { level: 'Entry', title: 'Data Analyst', yearsToReach: 0, salary: 90000 },
        { level: 'Mid', title: 'Data Scientist', yearsToReach: 2, salary: 180000 },
        { level: 'Senior', title: 'Lead Data Scientist / ML Engineer', yearsToReach: 5, salary: 360000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Statistics', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'Mathematics', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Python', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Data Analysis', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Machine Learning', proficiencyLevel: 'Beginner', importance: 8 },
        { skill: 'SQL', proficiencyLevel: 'Beginner', importance: 7 },
      ],
      preferredSkills: [
        { skill: 'R', proficiencyLevel: 'Beginner' },
        { skill: 'Data Visualization', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BSc Statistics', 'BSc Mathematics', 'BSc Computer Science',
        'Science stream', 'Technology stream',
      ],
      industryDemand: 'Very High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 90000, mid: 180000, senior: 360000, currency: 'LKR' },
      growthOpportunities: ['ML Engineer', 'AI Researcher', 'Data Engineering Manager'],
      learningPath: [
        { step: 1, title: 'Master Python & statistics fundamentals', duration: '2 months', resources: ['Khan Academy', 'Kaggle'] },
        { step: 2, title: 'Study machine learning (scikit-learn, pandas)', duration: '3 months', resources: ['fast.ai', 'Coursera'] },
        { step: 3, title: 'Work on real datasets (Kaggle competitions)', duration: '2 months', resources: ['Kaggle'] },
      ],
    },
  },

  {
    career: {
      title: 'Cybersecurity Analyst',
      category: 'Technology',
      description:
        'Protect computer systems and networks from attacks, monitor security events, conduct vulnerability assessments and respond to incidents.',
      averageSalary: { junior: 85000, mid: 165000, senior: 310000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 33,
      requiredSkills: ['Network Security', 'Ethical Hacking', 'Risk Assessment', 'Linux', 'Programming'],
      preferredSkills: ['Python', 'Penetration Testing', 'SIEM Tools', 'Cryptography', 'Incident Response'],
      requiredDegrees: ['BSc Computer Science', 'BSc Information Technology', 'BSc Cybersecurity'],
      workEnvironment: ['Office', 'Remote'],
      jobOpenings: 3500,
      industryTrends: 'Zero-trust architecture, AI-powered threat detection, cloud security, ransomware defence.',
      futureOutlook: 'Critical shortage of cybersecurity professionals; demand far outpaces supply.',
      careerPath: [
        { level: 'Entry', title: 'SOC Analyst / Security Intern', yearsToReach: 0, salary: 85000 },
        { level: 'Mid', title: 'Cybersecurity Analyst', yearsToReach: 2, salary: 165000 },
        { level: 'Senior', title: 'Security Architect / CISO', yearsToReach: 6, salary: 310000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Network Security', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'Linux', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Programming', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Risk Assessment', proficiencyLevel: 'Beginner', importance: 8 },
        { skill: 'Mathematics', proficiencyLevel: 'Beginner', importance: 6 },
      ],
      preferredSkills: [
        { skill: 'Python', proficiencyLevel: 'Intermediate' },
        { skill: 'Ethical Hacking', proficiencyLevel: 'Intermediate' },
      ],
      requiredEducation: [
        'BSc Computer Science', 'BSc Information Technology',
        'Technology stream', 'Science stream',
      ],
      industryDemand: 'Very High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 85000, mid: 165000, senior: 310000, currency: 'LKR' },
      growthOpportunities: ['Security Architect', 'Penetration Tester', 'CISO'],
      learningPath: [
        { step: 1, title: 'Learn Linux & networking fundamentals', duration: '2 months', resources: ['TryHackMe', 'Cisco NetAcad'] },
        { step: 2, title: 'Study security concepts and ethical hacking', duration: '3 months', resources: ['CompTIA Security+', 'Hack The Box'] },
        { step: 3, title: 'Obtain certifications (CEH, CompTIA Security+)', duration: '2 months', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Network Engineer',
      category: 'Technology',
      description:
        'Design, implement and maintain communication networks including LAN, WAN and cloud infrastructure. Ensure high availability and performance of network systems.',
      averageSalary: { junior: 75000, mid: 145000, senior: 280000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 20,
      requiredSkills: ['Networking', 'TCP/IP', 'Linux', 'Troubleshooting', 'Routing & Switching'],
      preferredSkills: ['Cisco', 'Firewall Configuration', 'Python', 'Cloud Networking', 'CCNA'],
      requiredDegrees: ['BSc Computer Science', 'BSc Information Technology', 'BSc Electrical Engineering'],
      workEnvironment: ['Office', 'On-site'],
      jobOpenings: 2500,
      industryTrends: 'SD-WAN, 5G infrastructure, network automation, cloud-based networking.',
      futureOutlook: 'Stable demand as organisations expand their digital infrastructure.',
      careerPath: [
        { level: 'Entry', title: 'Network Technician', yearsToReach: 0, salary: 75000 },
        { level: 'Mid', title: 'Network Engineer', yearsToReach: 2, salary: 145000 },
        { level: 'Senior', title: 'Senior Network Architect', yearsToReach: 5, salary: 280000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Networking', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'TCP/IP', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Linux', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Troubleshooting', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Mathematics', proficiencyLevel: 'Beginner', importance: 5 },
      ],
      preferredSkills: [
        { skill: 'Cisco', proficiencyLevel: 'Beginner' },
        { skill: 'Python', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BSc Computer Science', 'BSc Information Technology', 'BSc Electrical Engineering',
        'Technology stream', 'Science stream',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 75000, mid: 145000, senior: 280000, currency: 'LKR' },
      growthOpportunities: ['Network Architect', 'Cloud Networking Specialist', 'IT Manager'],
      learningPath: [
        { step: 1, title: 'Study networking fundamentals', duration: '2 months', resources: ['Cisco NetAcad', 'Professor Messer'] },
        { step: 2, title: 'Obtain CCNA certification', duration: '3 months', resources: ['Cisco'] },
      ],
    },
  },

  {
    career: {
      title: 'Cloud Architect',
      category: 'Technology',
      description:
        'Design and oversee an organisation\'s cloud computing strategy, including adoption plans, cloud application design, and cloud management and monitoring.',
      averageSalary: { junior: 100000, mid: 200000, senior: 400000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 40,
      requiredSkills: ['Cloud Computing', 'System Design', 'Networking', 'Linux', 'DevOps', 'Programming'],
      preferredSkills: ['AWS', 'Azure', 'Google Cloud', 'Kubernetes', 'Terraform'],
      requiredDegrees: ['BSc Computer Science', 'BSc Software Engineering', 'BSc Information Technology'],
      workEnvironment: ['Remote', 'Office', 'Hybrid'],
      jobOpenings: 2000,
      industryTrends: 'Multi-cloud strategy, serverless computing, FinOps, edge computing.',
      futureOutlook: 'Rapidly expanding as every sector migrates to cloud platforms.',
      careerPath: [
        { level: 'Entry', title: 'Cloud Engineer', yearsToReach: 0, salary: 100000 },
        { level: 'Mid', title: 'Cloud Solutions Architect', yearsToReach: 3, salary: 200000 },
        { level: 'Senior', title: 'Principal Cloud Architect', yearsToReach: 6, salary: 400000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Cloud Computing', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'System Design', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Networking', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Programming', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'DevOps', proficiencyLevel: 'Beginner', importance: 7 },
        { skill: 'Linux', proficiencyLevel: 'Intermediate', importance: 7 },
      ],
      preferredSkills: [
        { skill: 'AWS', proficiencyLevel: 'Intermediate' },
        { skill: 'Kubernetes', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BSc Computer Science', 'BSc Software Engineering',
        'Technology stream', 'Science stream',
      ],
      industryDemand: 'Very High',
      experienceRequired: '1-3 years',
      salaryRange: { junior: 100000, mid: 200000, senior: 400000, currency: 'LKR' },
      growthOpportunities: ['Principal Architect', 'VP Engineering', 'CTO'],
      learningPath: [
        { step: 1, title: 'Build software engineering foundation', duration: '1 year', resources: [] },
        { step: 2, title: 'Learn cloud fundamentals (AWS/Azure)', duration: '3 months', resources: ['AWS Training', 'Microsoft Learn'] },
        { step: 3, title: 'Obtain AWS Solutions Architect certification', duration: '3 months', resources: ['AWS'] },
      ],
    },
  },

  {
    career: {
      title: 'UI/UX Designer',
      category: 'Technology',
      description:
        'Create user-centred digital experiences by designing intuitive interfaces, conducting user research, and building prototypes for websites and applications.',
      averageSalary: { junior: 65000, mid: 130000, senior: 250000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 22,
      requiredSkills: ['UI Design', 'UX Research', 'Prototyping', 'Visual Design', 'Creativity'],
      preferredSkills: ['Figma', 'Adobe XD', 'HTML/CSS', 'User Testing', 'Wireframing'],
      requiredDegrees: ['BSc Computer Science', 'BA Graphic Design', 'BSc Information Technology', 'Fine Arts'],
      workEnvironment: ['Office', 'Remote', 'Hybrid'],
      jobOpenings: 3000,
      industryTrends: 'AI-assisted design, voice UI, AR/VR interfaces, accessibility-first design.',
      futureOutlook: 'Growing demand as every digital product requires quality UX. Good blend of creativity and technology.',
      careerPath: [
        { level: 'Entry', title: 'Junior UI/UX Designer', yearsToReach: 0, salary: 65000 },
        { level: 'Mid', title: 'UI/UX Designer', yearsToReach: 2, salary: 130000 },
        { level: 'Senior', title: 'Lead UX Designer / Design Manager', yearsToReach: 5, salary: 250000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'UI Design', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'UX Research', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Creativity', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Prototyping', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Visual Design', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Communication', proficiencyLevel: 'Intermediate', importance: 7 },
      ],
      preferredSkills: [
        { skill: 'Figma', proficiencyLevel: 'Intermediate' },
        { skill: 'HTML/CSS', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BSc Computer Science', 'BSc Information Technology', 'BA Fine Arts',
        'Technology stream', 'Arts stream',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 65000, mid: 130000, senior: 250000, currency: 'LKR' },
      growthOpportunities: ['Lead Designer', 'Product Designer', 'Design Director'],
      learningPath: [
        { step: 1, title: 'Learn design principles and UX fundamentals', duration: '2 months', resources: ['Google UX Design Certificate', 'Coursera'] },
        { step: 2, title: 'Master Figma and build portfolio', duration: '2 months', resources: ['Figma tutorials'] },
        { step: 3, title: 'Conduct user research projects', duration: '2 months', resources: [] },
      ],
    },
  },

  /* ── SCIENCE (pure) ────────────────────────────────────────────────── */
  {
    career: {
      title: 'Medical Doctor',
      category: 'Healthcare',
      description:
        'Diagnose and treat illnesses, injuries and health conditions. Work in hospitals, clinics or private practice to provide patient care and preventive medicine.',
      averageSalary: { junior: 95000, mid: 220000, senior: 500000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 15,
      requiredSkills: ['Biology', 'Chemistry', 'Patient Care', 'Clinical Skills', 'Communication', 'Problem Solving'],
      preferredSkills: ['Anatomy', 'Physiology', 'Medical Research', 'Pharmacology'],
      requiredDegrees: ['MBBS', 'Bachelor of Medicine', 'Medical Degree'],
      workEnvironment: ['Hospital', 'Clinic', 'On-site'],
      jobOpenings: 3000,
      industryTrends: 'Telemedicine, precision medicine, AI-assisted diagnostics, genomics.',
      futureOutlook: 'Consistently high demand. Healthcare is a recession-proof sector with long career longevity.',
      careerPath: [
        { level: 'Entry', title: 'Medical Intern / House Officer', yearsToReach: 0, salary: 95000 },
        { level: 'Mid', title: 'Registrar / General Practitioner', yearsToReach: 3, salary: 220000 },
        { level: 'Senior', title: 'Consultant / Specialist', yearsToReach: 10, salary: 500000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Biology', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Chemistry', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Patient Care', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Clinical Skills', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Communication', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Problem Solving', proficiencyLevel: 'Advanced', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'Anatomy', proficiencyLevel: 'Advanced' },
        { skill: 'Physiology', proficiencyLevel: 'Advanced' },
      ],
      requiredEducation: ['MBBS', 'Medical Degree', 'Science stream', 'Biology', 'Chemistry'],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 95000, mid: 220000, senior: 500000, currency: 'LKR' },
      growthOpportunities: ['Specialist Consultant', 'Medical Researcher', 'Medical Director'],
      learningPath: [
        { step: 1, title: 'Excel in A/L Biology and Chemistry', duration: '2 years', resources: [] },
        { step: 2, title: 'Complete MBBS (5–6 years)', duration: '6 years', resources: [] },
        { step: 3, title: 'Complete internship (1 year)', duration: '1 year', resources: [] },
        { step: 4, title: 'Specialisation (MD/MS)', duration: '3 years', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Pharmacist',
      category: 'Healthcare',
      description:
        'Dispense medications, advise patients on drug interactions, and collaborate with healthcare teams. Work in hospitals, community pharmacies, or pharmaceutical companies.',
      averageSalary: { junior: 75000, mid: 145000, senior: 280000, currency: 'LKR' },
      demandLevel: 'Medium',
      growthRate: 12,
      requiredSkills: ['Chemistry', 'Biology', 'Pharmacology', 'Patient Counselling', 'Attention to Detail'],
      preferredSkills: ['Pharmaceutical Sciences', 'Drug Safety', 'Clinical Pharmacy'],
      requiredDegrees: ['BPharm', 'BSc Pharmacy', 'Bachelor of Pharmaceutical Sciences'],
      workEnvironment: ['Hospital', 'Clinic', 'Pharmacy', 'Laboratory'],
      jobOpenings: 1500,
      industryTrends: 'Telepharmacy, personalised medicine, drug shortage management, clinical pharmacy roles.',
      futureOutlook: 'Stable demand. Pharmaceutical industry growth creates additional roles beyond dispensing.',
      careerPath: [
        { level: 'Entry', title: 'Pharmacist Intern', yearsToReach: 0, salary: 75000 },
        { level: 'Mid', title: 'Registered Pharmacist', yearsToReach: 2, salary: 145000 },
        { level: 'Senior', title: 'Senior Pharmacist / Pharmaceutical Manager', yearsToReach: 6, salary: 280000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Chemistry', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Biology', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Pharmacology', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Patient Counselling', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Attention to Detail', proficiencyLevel: 'Advanced', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'Pharmaceutical Sciences', proficiencyLevel: 'Intermediate' },
      ],
      requiredEducation: ['BPharm', 'BSc Pharmacy', 'Science stream', 'Chemistry', 'Biology'],
      industryDemand: 'Medium',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 75000, mid: 145000, senior: 280000, currency: 'LKR' },
      growthOpportunities: ['Clinical Pharmacist', 'Pharmaceutical Researcher', 'Hospital Pharmacy Director'],
      learningPath: [
        { step: 1, title: 'Complete BPharm (4 years)', duration: '4 years', resources: [] },
        { step: 2, title: 'Complete pharmacy internship', duration: '1 year', resources: [] },
        { step: 3, title: 'Register with Sri Lanka Medical Council', duration: '1 month', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Mechanical Engineer',
      category: 'Engineering',
      description:
        'Design, analyse, manufacture, and maintain mechanical systems including machinery, vehicles, HVAC systems and industrial equipment.',
      averageSalary: { junior: 70000, mid: 140000, senior: 270000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 18,
      requiredSkills: ['Mathematics', 'Physics', 'Engineering Design', 'CAD', 'Problem Solving', 'Thermodynamics'],
      preferredSkills: ['AutoCAD', 'SolidWorks', 'MATLAB', 'Manufacturing Processes', 'Project Management'],
      requiredDegrees: ['BSc Mechanical Engineering', 'BEng Mechanical Engineering'],
      workEnvironment: ['Factory', 'Office', 'On-site', 'Laboratory'],
      jobOpenings: 2500,
      industryTrends: 'Automation, robotics, sustainable energy systems, additive manufacturing (3D printing).',
      futureOutlook: 'Good demand in manufacturing, aerospace, automotive and energy sectors.',
      careerPath: [
        { level: 'Entry', title: 'Graduate Mechanical Engineer', yearsToReach: 0, salary: 70000 },
        { level: 'Mid', title: 'Mechanical Engineer', yearsToReach: 3, salary: 140000 },
        { level: 'Senior', title: 'Senior Engineer / Chief Engineer', yearsToReach: 7, salary: 270000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Mathematics', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Physics', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Engineering Design', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Problem Solving', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Thermodynamics', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'CAD', proficiencyLevel: 'Beginner', importance: 7 },
      ],
      preferredSkills: [
        { skill: 'AutoCAD', proficiencyLevel: 'Intermediate' },
        { skill: 'MATLAB', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BSc Mechanical Engineering', 'BEng Mechanical Engineering',
        'Science stream', 'Combined Mathematics', 'Physics',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 70000, mid: 140000, senior: 270000, currency: 'LKR' },
      growthOpportunities: ['Project Manager', 'Design Engineer', 'Chief Engineer'],
      learningPath: [
        { step: 1, title: 'Excel in A/L Mathematics and Physics', duration: '2 years', resources: [] },
        { step: 2, title: 'Complete BEng Mechanical Engineering (4 years)', duration: '4 years', resources: [] },
        { step: 3, title: 'Learn CAD tools (AutoCAD, SolidWorks)', duration: '3 months', resources: ['Autodesk'] },
      ],
    },
  },

  {
    career: {
      title: 'Electrical Engineer',
      category: 'Engineering',
      description:
        'Design, develop and test electrical systems and equipment including power generation, transmission, electronics and control systems.',
      averageSalary: { junior: 72000, mid: 145000, senior: 280000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 20,
      requiredSkills: ['Mathematics', 'Physics', 'Circuit Design', 'Electronics', 'Problem Solving'],
      preferredSkills: ['MATLAB', 'PLC Programming', 'Power Systems', 'Embedded Systems', 'AutoCAD'],
      requiredDegrees: ['BSc Electrical Engineering', 'BEng Electrical Engineering', 'BSc Electronics'],
      workEnvironment: ['Factory', 'Office', 'On-site', 'Laboratory'],
      jobOpenings: 2200,
      industryTrends: 'Renewable energy, smart grid technology, electric vehicles, IoT sensors.',
      futureOutlook: 'Strong as countries invest in electrification, renewable energy and smart infrastructure.',
      careerPath: [
        { level: 'Entry', title: 'Graduate Electrical Engineer', yearsToReach: 0, salary: 72000 },
        { level: 'Mid', title: 'Electrical Engineer', yearsToReach: 3, salary: 145000 },
        { level: 'Senior', title: 'Senior Electrical Engineer / Engineering Manager', yearsToReach: 7, salary: 280000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Mathematics', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Physics', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Circuit Design', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Electronics', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Problem Solving', proficiencyLevel: 'Intermediate', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'MATLAB', proficiencyLevel: 'Beginner' },
        { skill: 'Power Systems', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BSc Electrical Engineering', 'BEng Electrical Engineering',
        'Science stream', 'Combined Mathematics', 'Physics',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 72000, mid: 145000, senior: 280000, currency: 'LKR' },
      growthOpportunities: ['Power Systems Engineer', 'IoT Specialist', 'Engineering Director'],
      learningPath: [
        { step: 1, title: 'Excel in Mathematics and Physics', duration: '2 years', resources: [] },
        { step: 2, title: 'Complete BEng Electrical Engineering', duration: '4 years', resources: [] },
        { step: 3, title: 'Obtain IESL membership (Institution of Engineers Sri Lanka)', duration: '1 year', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Biomedical Engineer',
      category: 'Engineering',
      description:
        'Apply engineering principles to healthcare by developing medical devices, diagnostic equipment, prosthetics and healthcare IT systems.',
      averageSalary: { junior: 68000, mid: 135000, senior: 260000, currency: 'LKR' },
      demandLevel: 'Medium',
      growthRate: 22,
      requiredSkills: ['Biology', 'Physics', 'Engineering Design', 'Mathematics', 'Medical Devices'],
      preferredSkills: ['Biomechanics', 'Medical Imaging', 'Software for Medical Systems', 'Laboratory Skills'],
      requiredDegrees: ['BSc Biomedical Engineering', 'BEng Biomedical', 'BSc Bioscience'],
      workEnvironment: ['Hospital', 'Laboratory', 'Office', 'Factory'],
      jobOpenings: 800,
      industryTrends: 'Wearable health monitors, AI diagnostics, 3D printed implants, telemedicine devices.',
      futureOutlook: 'Niche but growing field at the crossroads of healthcare and technology.',
      careerPath: [
        { level: 'Entry', title: 'Graduate Biomedical Engineer', yearsToReach: 0, salary: 68000 },
        { level: 'Mid', title: 'Biomedical Engineer', yearsToReach: 3, salary: 135000 },
        { level: 'Senior', title: 'Senior Biomedical Engineer / R&D Lead', yearsToReach: 7, salary: 260000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Biology', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Physics', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Mathematics', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Engineering Design', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Problem Solving', proficiencyLevel: 'Intermediate', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'Medical Devices', proficiencyLevel: 'Beginner' },
        { skill: 'Laboratory Skills', proficiencyLevel: 'Intermediate' },
      ],
      requiredEducation: [
        'BSc Biomedical Engineering', 'BEng Biomedical',
        'Science stream', 'Biology', 'Physics',
      ],
      industryDemand: 'Medium',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 68000, mid: 135000, senior: 260000, currency: 'LKR' },
      growthOpportunities: ['R&D Specialist', 'Medical Device Manager', 'Clinical Engineer'],
      learningPath: [
        { step: 1, title: 'Study Biology, Physics and Mathematics at A/L', duration: '2 years', resources: [] },
        { step: 2, title: 'Complete BSc Biomedical Engineering', duration: '4 years', resources: [] },
      ],
    },
  },

  /* ── COMMERCE ───────────────────────────────────────────────────────── */
  {
    career: {
      title: 'Chartered Accountant',
      category: 'Finance',
      description:
        'Prepare and examine financial records, ensure accuracy of statements, assess financial operations and advise on strategies to reduce costs and increase profits.',
      averageSalary: { junior: 85000, mid: 175000, senior: 380000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 16,
      requiredSkills: ['Accounting', 'Financial Reporting', 'Taxation', 'Auditing', 'Mathematics', 'Attention to Detail'],
      preferredSkills: ['IFRS', 'SAP', 'Excel', 'Business Law', 'Risk Management'],
      requiredDegrees: ['BCom Accounting', 'Bachelor of Commerce', 'BSc Finance', 'CA Qualification'],
      workEnvironment: ['Office', 'Remote'],
      jobOpenings: 3000,
      industryTrends: 'Cloud accounting, automated bookkeeping, forensic accounting, ESG reporting.',
      futureOutlook: 'Core business function. Every organisation requires qualified accountants.',
      careerPath: [
        { level: 'Entry', title: 'Accounting Trainee / Audit Associate', yearsToReach: 0, salary: 85000 },
        { level: 'Mid', title: 'Accountant / Tax Specialist', yearsToReach: 3, salary: 175000 },
        { level: 'Senior', title: 'Partner / Chief Accountant / CFO', yearsToReach: 8, salary: 380000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Accounting', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Financial Reporting', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Taxation', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Auditing', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Mathematics', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Attention to Detail', proficiencyLevel: 'Advanced', importance: 9 },
      ],
      preferredSkills: [
        { skill: 'Excel', proficiencyLevel: 'Advanced' },
        { skill: 'SAP', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BCom Accounting', 'Bachelor of Commerce', 'BSc Finance',
        'Commerce stream', 'Accounting', 'Business Studies',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 85000, mid: 175000, senior: 380000, currency: 'LKR' },
      growthOpportunities: ['CFO', 'Tax Partner', 'Forensic Accountant', 'Financial Controller'],
      learningPath: [
        { step: 1, title: 'Pass A/L Commerce with Accounting', duration: '2 years', resources: [] },
        { step: 2, title: 'Enrol in CA Sri Lanka qualification', duration: '4 years', resources: ['CASL'] },
        { step: 3, title: 'Complete articleship (practical training)', duration: '3 years', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Financial Analyst',
      category: 'Finance',
      description:
        'Evaluate investment opportunities, analyse financial data, prepare reports and guide businesses or individuals on financial planning and investment decisions.',
      averageSalary: { junior: 80000, mid: 160000, senior: 320000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 18,
      requiredSkills: ['Financial Modelling', 'Excel', 'Accounting', 'Economics', 'Data Analysis', 'Mathematics'],
      preferredSkills: ['Bloomberg', 'Python', 'SQL', 'CFA Knowledge', 'Valuation'],
      requiredDegrees: ['BCom Finance', 'BSc Economics', 'Bachelor of Commerce', 'BBA Finance'],
      workEnvironment: ['Office', 'Hybrid'],
      jobOpenings: 2000,
      industryTrends: 'Quantitative finance, ESG investing, robo-advisors, alternative data analytics.',
      futureOutlook: 'Strong demand in banks, investment firms and corporates. CFA qualification adds significant value.',
      careerPath: [
        { level: 'Entry', title: 'Junior Financial Analyst', yearsToReach: 0, salary: 80000 },
        { level: 'Mid', title: 'Financial Analyst', yearsToReach: 2, salary: 160000 },
        { level: 'Senior', title: 'Senior Analyst / Investment Manager', yearsToReach: 5, salary: 320000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Financial Modelling', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'Excel', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Accounting', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Economics', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Mathematics', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Data Analysis', proficiencyLevel: 'Intermediate', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'Python', proficiencyLevel: 'Beginner' },
        { skill: 'SQL', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BCom Finance', 'BSc Economics', 'Bachelor of Commerce', 'BBA Finance',
        'Commerce stream', 'Economics', 'Accounting',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 80000, mid: 160000, senior: 320000, currency: 'LKR' },
      growthOpportunities: ['Portfolio Manager', 'Investment Director', 'CFO', 'Chief Investment Officer'],
      learningPath: [
        { step: 1, title: 'Study Economics and Accounting at A/L', duration: '2 years', resources: [] },
        { step: 2, title: 'Complete Commerce degree', duration: '3 years', resources: [] },
        { step: 3, title: 'Obtain CFA qualification (Level I)', duration: '1 year', resources: ['CFA Institute'] },
      ],
    },
  },

  {
    career: {
      title: 'Marketing Manager',
      category: 'Business',
      description:
        'Develop and execute marketing strategies across digital and traditional channels to promote products/services, grow brand awareness and drive revenue.',
      averageSalary: { junior: 65000, mid: 130000, senior: 260000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 20,
      requiredSkills: ['Marketing', 'Communication', 'Market Research', 'Social Media', 'Creativity', 'Analytics'],
      preferredSkills: ['Digital Marketing', 'SEO', 'Content Marketing', 'Google Ads', 'Brand Management'],
      requiredDegrees: ['BBA Marketing', 'Bachelor of Business Administration', 'BCom', 'BA Mass Media'],
      workEnvironment: ['Office', 'Remote', 'Hybrid'],
      jobOpenings: 4000,
      industryTrends: 'Influencer marketing, AI-driven personalisation, short-form video, data-driven campaigns.',
      futureOutlook: 'Expanding with digital channels. Digital marketing specialists have a competitive edge.',
      careerPath: [
        { level: 'Entry', title: 'Marketing Executive', yearsToReach: 0, salary: 65000 },
        { level: 'Mid', title: 'Marketing Manager', yearsToReach: 3, salary: 130000 },
        { level: 'Senior', title: 'Head of Marketing / CMO', yearsToReach: 7, salary: 260000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Marketing', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'Communication', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Market Research', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Social Media', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Creativity', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Analytics', proficiencyLevel: 'Beginner', importance: 7 },
      ],
      preferredSkills: [
        { skill: 'Digital Marketing', proficiencyLevel: 'Intermediate' },
        { skill: 'SEO', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BBA Marketing', 'Bachelor of Business Administration', 'BCom',
        'Commerce stream', 'Arts stream', 'Business Studies',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 65000, mid: 130000, senior: 260000, currency: 'LKR' },
      growthOpportunities: ['Digital Marketing Manager', 'Brand Manager', 'CMO'],
      learningPath: [
        { step: 1, title: 'Complete BBA in Marketing', duration: '3 years', resources: [] },
        { step: 2, title: 'Get Google Digital Marketing / Meta Blueprint certification', duration: '2 months', resources: ['Google', 'Meta'] },
        { step: 3, title: 'Build portfolio with internship campaigns', duration: '6 months', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Human Resources Manager',
      category: 'Business',
      description:
        'Manage employee recruitment, performance, training, wellbeing and labour relations. Shape company culture and ensure compliance with employment laws.',
      averageSalary: { junior: 60000, mid: 120000, senior: 240000, currency: 'LKR' },
      demandLevel: 'Medium',
      growthRate: 14,
      requiredSkills: ['People Management', 'Communication', 'Recruitment', 'Labour Law', 'Conflict Resolution'],
      preferredSkills: ['HR Software (SAP/HRIS)', 'Training & Development', 'Payroll', 'Performance Management'],
      requiredDegrees: ['BBA HRM', 'BCom Management', 'Bachelor of Business Administration', 'BA Psychology'],
      workEnvironment: ['Office', 'Hybrid'],
      jobOpenings: 2000,
      industryTrends: 'People analytics, remote workforce management, DEI initiatives, mental health programmes.',
      futureOutlook: 'Stable demand. Every organisation with employees needs HR professionals.',
      careerPath: [
        { level: 'Entry', title: 'HR Assistant / Recruiter', yearsToReach: 0, salary: 60000 },
        { level: 'Mid', title: 'HR Manager', yearsToReach: 3, salary: 120000 },
        { level: 'Senior', title: 'HR Director / Chief People Officer', yearsToReach: 7, salary: 240000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'People Management', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'Communication', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Recruitment', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Labour Law', proficiencyLevel: 'Beginner', importance: 8 },
        { skill: 'Conflict Resolution', proficiencyLevel: 'Intermediate', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'Training & Development', proficiencyLevel: 'Intermediate' },
        { skill: 'Payroll', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BBA HRM', 'Bachelor of Business Administration', 'BA Psychology',
        'Commerce stream', 'Arts stream', 'Business Studies',
      ],
      industryDemand: 'Medium',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 60000, mid: 120000, senior: 240000, currency: 'LKR' },
      growthOpportunities: ['HR Director', 'Chief People Officer', 'Organisational Development Specialist'],
      learningPath: [
        { step: 1, title: 'Complete BBA in HRM or related field', duration: '3 years', resources: [] },
        { step: 2, title: 'Obtain CIPD or local HR certification', duration: '1 year', resources: ['CIPD'] },
      ],
    },
  },

  {
    career: {
      title: 'Business Analyst',
      category: 'Business',
      description:
        'Bridge the gap between business needs and technology solutions by analysing processes, gathering requirements, and recommending improvements to drive efficiency.',
      averageSalary: { junior: 75000, mid: 150000, senior: 290000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 23,
      requiredSkills: ['Business Analysis', 'Communication', 'Problem Solving', 'SQL', 'Process Modelling'],
      preferredSkills: ['Agile / Scrum', 'JIRA', 'Excel', 'Data Analysis', 'Business Intelligence'],
      requiredDegrees: ['BBA', 'BCom', 'BSc Computer Science', 'BSc Information Technology', 'BSc Economics'],
      workEnvironment: ['Office', 'Hybrid', 'Remote'],
      jobOpenings: 3500,
      industryTrends: 'Agile transformation, data-driven decision making, AI process automation, digital twins.',
      futureOutlook: 'Strong demand as organisations seek to optimise operations and undergo digital transformation.',
      careerPath: [
        { level: 'Entry', title: 'Junior Business Analyst', yearsToReach: 0, salary: 75000 },
        { level: 'Mid', title: 'Business Analyst', yearsToReach: 2, salary: 150000 },
        { level: 'Senior', title: 'Senior BA / Product Owner', yearsToReach: 5, salary: 290000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Business Analysis', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'Communication', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Problem Solving', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'SQL', proficiencyLevel: 'Intermediate', importance: 7 },
        { skill: 'Process Modelling', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Mathematics', proficiencyLevel: 'Beginner', importance: 6 },
      ],
      preferredSkills: [
        { skill: 'Data Analysis', proficiencyLevel: 'Intermediate' },
        { skill: 'Agile', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BBA', 'BCom', 'BSc Computer Science', 'BSc Economics',
        'Commerce stream', 'Technology stream', 'Science stream',
        'Economics', 'Business Studies',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 75000, mid: 150000, senior: 290000, currency: 'LKR' },
      growthOpportunities: ['Product Manager', 'Solution Architect', 'Programme Manager'],
      learningPath: [
        { step: 1, title: 'Complete a degree in Business or IT', duration: '3 years', resources: [] },
        { step: 2, title: 'Learn SQL and data analytics tools', duration: '2 months', resources: [] },
        { step: 3, title: 'Obtain CBAP or PMI-PBA certification', duration: '6 months', resources: [] },
      ],
    },
  },

  /* ── ARTS ───────────────────────────────────────────────────────────── */
  {
    career: {
      title: 'Lawyer',
      category: 'Legal',
      description:
        'Advise clients on their legal rights, draft legal documents, represent clients in court and navigate complex areas of law including civil, criminal and corporate matters.',
      averageSalary: { junior: 70000, mid: 160000, senior: 400000, currency: 'LKR' },
      demandLevel: 'Medium',
      growthRate: 10,
      requiredSkills: ['Legal Research', 'Communication', 'Critical Thinking', 'Writing', 'Argumentation', 'Attention to Detail'],
      preferredSkills: ['Mediation', 'Business Law', 'Constitutional Law', 'Criminal Law', 'Contract Law'],
      requiredDegrees: ['LLB', 'Bachelor of Laws', 'BA Law'],
      workEnvironment: ['Office', 'Court', 'Chambers'],
      jobOpenings: 1500,
      industryTrends: 'Legal tech (AI document review), cyber law, data privacy law, international arbitration.',
      futureOutlook: 'Stable but competitive. Specialisations in corporate / tech law have premium demand.',
      careerPath: [
        { level: 'Entry', title: 'Attorney-at-Law (Trainee)', yearsToReach: 0, salary: 70000 },
        { level: 'Mid', title: 'Attorney-at-Law', yearsToReach: 3, salary: 160000 },
        { level: 'Senior', title: 'Senior Counsel / Partner', yearsToReach: 10, salary: 400000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Legal Research', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'Communication', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Critical Thinking', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Writing', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Argumentation', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Attention to Detail', proficiencyLevel: 'Advanced', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'Business Law', proficiencyLevel: 'Intermediate' },
        { skill: 'Mediation', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'LLB', 'Bachelor of Laws', 'BA Law',
        'Arts stream', 'Political Science', 'History',
      ],
      industryDemand: 'Medium',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 70000, mid: 160000, senior: 400000, currency: 'LKR' },
      growthOpportunities: ['Senior Counsel', 'Partner', 'Judge', 'Legal Counsel (Corporate)'],
      learningPath: [
        { step: 1, title: 'Complete LLB (4 years) or Sri Lanka Law College entrance', duration: '4 years', resources: [] },
        { step: 2, title: 'Pass Law College Entrance Exam', duration: '1 year', resources: [] },
        { step: 3, title: 'Complete pupillage / practical training', duration: '2 years', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Journalist',
      category: 'Media',
      description:
        'Research, investigate and report news stories across print, digital, broadcast and social media platforms. Fact-check information and communicate stories to the public.',
      averageSalary: { junior: 50000, mid: 100000, senior: 200000, currency: 'LKR' },
      demandLevel: 'Medium',
      growthRate: 8,
      requiredSkills: ['Writing', 'Research', 'Communication', 'Storytelling', 'Critical Thinking'],
      preferredSkills: ['Video Editing', 'Photography', 'Social Media', 'SEO Writing', 'Data Journalism'],
      requiredDegrees: ['BA Journalism', 'BA Mass Media', 'BA Communication', 'BA English'],
      workEnvironment: ['Office', 'Field', 'Remote'],
      jobOpenings: 1000,
      industryTrends: 'Digital journalism, data journalism, podcast journalism, social media reporting.',
      futureOutlook: 'Competitive field. Digital journalism and content creation offer new opportunities.',
      careerPath: [
        { level: 'Entry', title: 'Reporter / Junior Journalist', yearsToReach: 0, salary: 50000 },
        { level: 'Mid', title: 'Senior Journalist / News Editor', yearsToReach: 4, salary: 100000 },
        { level: 'Senior', title: 'Editor-in-Chief / Content Director', yearsToReach: 10, salary: 200000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Writing', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Research', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Communication', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Storytelling', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Critical Thinking', proficiencyLevel: 'Intermediate', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'Photography', proficiencyLevel: 'Beginner' },
        { skill: 'Social Media', proficiencyLevel: 'Intermediate' },
      ],
      requiredEducation: [
        'BA Journalism', 'BA Mass Media', 'BA Communication', 'BA English',
        'Arts stream', 'Sinhala', 'English',
      ],
      industryDemand: 'Medium',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 50000, mid: 100000, senior: 200000, currency: 'LKR' },
      growthOpportunities: ['Senior Editor', 'Content Director', 'Independent Journalist'],
      learningPath: [
        { step: 1, title: 'Complete BA in Journalism / Mass Media', duration: '3 years', resources: [] },
        { step: 2, title: 'Internship at a news organisation', duration: '6 months', resources: [] },
        { step: 3, title: 'Build online portfolio / personal blog', duration: 'Ongoing', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Teacher / Educator',
      category: 'Education',
      description:
        'Educate and inspire students at primary, secondary or tertiary levels. Plan lessons, assess student progress and foster intellectual and personal development.',
      averageSalary: { junior: 50000, mid: 90000, senior: 180000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 12,
      requiredSkills: ['Communication', 'Patience', 'Subject Knowledge', 'Lesson Planning', 'Leadership', 'Empathy'],
      preferredSkills: ['E-learning Tools', 'Child Psychology', 'Assessment Design', 'Classroom Management'],
      requiredDegrees: ['Bachelor of Education', 'BA Education', 'BSc + PGDE', 'Diploma in Education'],
      workEnvironment: ['School', 'University', 'Online'],
      jobOpenings: 8000,
      industryTrends: 'Blended learning, ed-tech platforms, personalised learning, STEM education.',
      futureOutlook: 'Always in demand. Shortage of qualified teachers in STEM subjects, especially in rural areas.',
      careerPath: [
        { level: 'Entry', title: 'Probationary Teacher', yearsToReach: 0, salary: 50000 },
        { level: 'Mid', title: 'Class Teacher / Subject Teacher', yearsToReach: 3, salary: 90000 },
        { level: 'Senior', title: 'Senior Teacher / Vice Principal / Principal', yearsToReach: 10, salary: 180000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Communication', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Subject Knowledge', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Patience', proficiencyLevel: 'Advanced', importance: 9 },
        { skill: 'Lesson Planning', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Leadership', proficiencyLevel: 'Intermediate', importance: 7 },
        { skill: 'Empathy', proficiencyLevel: 'Advanced', importance: 8 },
      ],
      preferredSkills: [
        { skill: 'E-learning Tools', proficiencyLevel: 'Beginner' },
        { skill: 'Classroom Management', proficiencyLevel: 'Intermediate' },
      ],
      requiredEducation: [
        'Bachelor of Education', 'BA Education', 'BSc', 'Arts stream',
        'Science stream', 'Commerce stream', 'History', 'Geography', 'Sinhala',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 50000, mid: 90000, senior: 180000, currency: 'LKR' },
      growthOpportunities: ['Head of Department', 'Principal', 'Education Administrator', 'University Lecturer'],
      learningPath: [
        { step: 1, title: 'Complete Bachelor of Education (B.Ed.) — 4 years', duration: '4 years', resources: [] },
        { step: 2, title: 'Register with Ministry of Education', duration: '1 month', resources: [] },
        { step: 3, title: 'Complete probationary period', duration: '1 year', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Social Worker',
      category: 'Social Services',
      description:
        'Support individuals, families and communities to cope with challenges such as poverty, abuse, mental illness and social marginalisation. Advocate for vulnerable populations.',
      averageSalary: { junior: 45000, mid: 80000, senior: 160000, currency: 'LKR' },
      demandLevel: 'Medium',
      growthRate: 11,
      requiredSkills: ['Communication', 'Empathy', 'Problem Solving', 'Counselling', 'Critical Thinking', 'Report Writing'],
      preferredSkills: ['Child Protection', 'Mental Health First Aid', 'Community Development', 'Case Management'],
      requiredDegrees: ['BA Social Work', 'BA Social Sciences', 'BA Psychology', 'BA Sociology'],
      workEnvironment: ['Office', 'Community', 'Field'],
      jobOpenings: 1200,
      industryTrends: 'Mental health integration, trauma-informed care, digital social services, community-based programmes.',
      futureOutlook: 'Growing awareness of mental health drives demand. Government health initiatives also create positions.',
      careerPath: [
        { level: 'Entry', title: 'Social Work Assistant', yearsToReach: 0, salary: 45000 },
        { level: 'Mid', title: 'Social Worker', yearsToReach: 2, salary: 80000 },
        { level: 'Senior', title: 'Senior Social Worker / Programme Manager', yearsToReach: 7, salary: 160000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Communication', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Empathy', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Problem Solving', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Counselling', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Report Writing', proficiencyLevel: 'Intermediate', importance: 7 },
      ],
      preferredSkills: [
        { skill: 'Child Protection', proficiencyLevel: 'Beginner' },
        { skill: 'Community Development', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BA Social Work', 'BA Social Sciences', 'BA Psychology',
        'Arts stream', 'Sociology', 'History',
      ],
      industryDemand: 'Medium',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 45000, mid: 80000, senior: 160000, currency: 'LKR' },
      growthOpportunities: ['Programme Manager', 'Policy Adviser', 'NGO Director', 'Community Development Officer'],
      learningPath: [
        { step: 1, title: 'Complete BA Social Work or Psychology', duration: '3 years', resources: [] },
        { step: 2, title: 'Fieldwork practicum', duration: '6 months', resources: [] },
        { step: 3, title: 'Register with Voluntary Service Overseas or NGOs', duration: '1 month', resources: [] },
      ],
    },
  },

  {
    career: {
      title: 'Graphic Designer',
      category: 'Creative',
      description:
        'Create visual content for print, digital and social media. Design logos, branding materials, advertisements, packaging, websites and illustrations.',
      averageSalary: { junior: 55000, mid: 110000, senior: 220000, currency: 'LKR' },
      demandLevel: 'High',
      growthRate: 20,
      requiredSkills: ['Creativity', 'Visual Design', 'Adobe Photoshop', 'Typography', 'Colour Theory', 'Communication'],
      preferredSkills: ['Adobe Illustrator', 'InDesign', 'UI Design', 'Motion Graphics', 'Branding'],
      requiredDegrees: ['BA Graphic Design', 'BA Fine Arts', 'BA Visual Communication', 'BSc IT (Multimedia)'],
      workEnvironment: ['Office', 'Remote', 'Freelance'],
      jobOpenings: 2500,
      industryTrends: 'Motion design, 3D visualisation, AI-assisted design, social media content creation.',
      futureOutlook: 'Good demand especially in digital agencies, e-commerce and social media content teams.',
      careerPath: [
        { level: 'Entry', title: 'Junior Graphic Designer', yearsToReach: 0, salary: 55000 },
        { level: 'Mid', title: 'Graphic Designer', yearsToReach: 2, salary: 110000 },
        { level: 'Senior', title: 'Senior Designer / Creative Director', yearsToReach: 5, salary: 220000 },
      ],
    },
    skillMapping: {
      requiredSkills: [
        { skill: 'Creativity', proficiencyLevel: 'Advanced', importance: 10 },
        { skill: 'Visual Design', proficiencyLevel: 'Intermediate', importance: 10 },
        { skill: 'Adobe Photoshop', proficiencyLevel: 'Intermediate', importance: 9 },
        { skill: 'Typography', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Colour Theory', proficiencyLevel: 'Intermediate', importance: 8 },
        { skill: 'Communication', proficiencyLevel: 'Intermediate', importance: 7 },
      ],
      preferredSkills: [
        { skill: 'Adobe Illustrator', proficiencyLevel: 'Intermediate' },
        { skill: 'UI Design', proficiencyLevel: 'Beginner' },
      ],
      requiredEducation: [
        'BA Graphic Design', 'BA Fine Arts', 'BA Visual Communication',
        'Arts stream', 'Technology stream',
      ],
      industryDemand: 'High',
      experienceRequired: 'Entry-level',
      salaryRange: { junior: 55000, mid: 110000, senior: 220000, currency: 'LKR' },
      growthOpportunities: ['Art Director', 'Creative Director', 'Brand Designer', 'Freelance Designer'],
      learningPath: [
        { step: 1, title: 'Learn Adobe Creative Suite (Photoshop, Illustrator)', duration: '3 months', resources: ['Adobe Learn', 'YouTube'] },
        { step: 2, title: 'Build portfolio with 10+ projects', duration: '6 months', resources: ['Behance', 'Dribbble'] },
        { step: 3, title: 'Apply for internships at design agencies', duration: '3 months', resources: [] },
      ],
    },
  },
];

// ─── Seed function ────────────────────────────────────────────────────────────

async function seedCareers() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear existing data
    await Career.deleteMany({});
    await CareerSkillMapping.deleteMany({});
    console.log('🗑️  Cleared existing Career and CareerSkillMapping documents');

    let createdCount = 0;

    for (const entry of CAREERS) {
      // 1. Create Career document
      const career = await Career.create(entry.career);

      // 2. Create CareerSkillMapping linked to this career
      await CareerSkillMapping.create({
        careerId: career._id,
        careerTitle: career.title,
        ...entry.skillMapping,
      });

      createdCount++;
      console.log(`  ✔ ${career.title}`);
    }

    console.log(`\n🎉 Successfully seeded ${createdCount} careers with skill mappings.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedCareers();
