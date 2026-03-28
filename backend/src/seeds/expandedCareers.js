import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { Career } from '../models/Career.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../../.env') });

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME || 'university-finder';

// Helper function to generate job listings
const generateJobListings = (careerTitle, category) => {
  const companies = {
    Technology: ['Virtusa', 'WSO2', 'IFS', 'Zone24x7', 'hSenid', 'CodeGen'],
    Design: ['Ogilvy', 'LOVI', 'Mindcurv', 'Bold', 'Creative Software'],
    Business: ['Commercial Bank', 'Dialog Axiata', 'John Keells', 'Unilever', 'NestlÃ©'],
    Healthcare: ['Asiri Hospital', 'Nawaloka Hospital', 'Durdans Hospital', 'Lanka Hospitals'],
    Engineering: ['MAS Holdings', 'Hayleys', 'CIC Holdings', 'Diesel & Motor Engineering'],
    Creative: ['Triad', 'Mango Tree', 'JWT', 'Leo Burnett'],
    Education: ['Pearson', 'Cambridge', 'British Council', 'Edexcel']
  };

  const jobTypes = ['Full-time', 'Full-time', 'Full-time', 'Contract', 'Part-time'];
  const locations = ['Colombo', 'Kandy', 'Galle', 'Negombo', 'Moratuwa'];
  
  const categoryCompanies = companies[category] || companies.Technology;
  const numListings = Math.floor(Math.random() * 3) + 3; // 3-5 listings
  
  return Array.from({ length: numListings }, (_, i) => ({
    company: categoryCompanies[i % categoryCompanies.length],
    position: careerTitle,
    location: locations[i % locations.length],
    type: jobTypes[i % jobTypes.length],
    salary: 'Competitive',
    posted: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Last 30 days
    applyUrl: '#'
  }));
};

const expandedCareers = [
  // Technology Careers
  {
    title: 'Software Engineer',
    category: 'Technology',
    description: 'Design, develop, and maintain software applications and systems',
    demandLevel: 'High',
    growthRate: 22,
    averageSalary: { junior: 500000, mid: 900000, senior: 1600000, currency: 'LKR' },
    requiredSkills: ['Programming', 'Problem Solving', 'Data Structures', 'Algorithms'],
    requiredDegrees: ['Computer Science', 'Software Engineering', 'IT'],
    experienceRequired: 0,
    jobOpenings: 450,
    jobListings: generateJobListings('Software Engineer', 'Technology'),
  },
  {
    title: 'Data Scientist',
    category: 'Technology',
    description: 'Analyze complex data to help companies make better decisions',
    demandLevel: 'High',
    growthRate: 31,
    averageSalary: { junior: 550000, mid: 1000000, senior: 1800000, currency: 'LKR' },
    requiredSkills: ['Python', 'Machine Learning', 'Statistics', 'SQL'],
    requiredDegrees: ['Computer Science', 'Statistics', 'Mathematics', 'Data Science'],
    experienceRequired: 1,
    jobOpenings: 320,
    jobListings: generateJobListings('Data Scientist', 'Technology'),
  },
  {
    title: 'Frontend Developer',
    category: 'Technology',
    description: 'Build user interfaces and web applications',
    demandLevel: 'High',
    growthRate: 20,
    averageSalary: { junior: 450000, mid: 800000, senior: 1350000, currency: 'LKR' },
    requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React'],
    requiredDegrees: ['Computer Science', 'IT', 'Software Engineering'],
    experienceRequired: 0,
    jobOpenings: 380,
    jobListings: generateJobListings('Frontend Developer', 'Technology'),
  },
  {
    title: 'Backend Developer',
    category: 'Technology',
    description: 'Develop server-side applications and APIs',
    demandLevel: 'High',
    growthRate: 21,
    averageSalary: { junior: 480000, mid: 850000, senior: 1400000, currency: 'LKR' },
    requiredSkills: ['Node.js', 'Python', 'Java', 'Databases'],
    requiredDegrees: ['Computer Science', 'IT', 'Software Engineering'],
    experienceRequired: 0,
    jobOpenings: 400,
    jobListings: generateJobListings('Backend Developer', 'Technology'),
  },
  {
    title: 'DevOps Engineer',
    category: 'Technology',
    description: 'Automate and streamline software development and deployment processes',
    demandLevel: 'High',
    growthRate: 25,
    averageSalary: { junior: 520000, mid: 950000, senior: 1650000, currency: 'LKR' },
    requiredSkills: ['Docker', 'Kubernetes', 'CI/CD', 'Cloud Platforms'],
    requiredDegrees: ['Computer Science', 'IT', 'Software Engineering'],
    experienceRequired: 2,
    jobOpenings: 280,
    jobListings: generateJobListings('DevOps Engineer', 'Technology'),
  },
  {
    title: 'Mobile App Developer',
    category: 'Technology',
    description: 'Create applications for iOS and Android platforms',
    demandLevel: 'High',
    growthRate: 19,
    averageSalary: { junior: 470000, mid: 850000, senior: 1420000, currency: 'LKR' },
    requiredSkills: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
    requiredDegrees: ['Computer Science', 'IT', 'Software Engineering'],
    experienceRequired: 0,
    jobOpenings: 310,
    jobListings: generateJobListings('Mobile App Developer', 'Technology'),
  },
  {
    title: 'Cybersecurity Analyst',
    category: 'Technology',
    description: 'Protect computer systems and networks from security threats',
    demandLevel: 'High',
    growthRate: 33,
    averageSalary: { junior: 530000, mid: 980000, senior: 1750000, currency: 'LKR' },
    requiredSkills: ['Network Security', 'Ethical Hacking', 'Risk Assessment', 'Security Tools'],
    requiredDegrees: ['Computer Science', 'Cybersecurity', 'IT'],
    experienceRequired: 1,
    jobOpenings: 220,
    jobListings: generateJobListings('Cybersecurity Analyst', 'Technology'),
  },
  {
    title: 'Cloud Architect',
    category: 'Technology',
    description: 'Design and manage cloud computing strategies',
    demandLevel: 'High',
    growthRate: 28,
    averageSalary: { junior: 580000, mid: 1100000, senior: 2000000, currency: 'LKR' },
    requiredSkills: ['AWS', 'Azure', 'GCP', 'Cloud Architecture'],
    requiredDegrees: ['Computer Science', 'IT', 'Software Engineering'],
    experienceRequired: 3,
    jobOpenings: 180,
    jobListings: generateJobListings('Cloud Architect', 'Technology'),
  },
  {
    title: 'AI/ML Engineer',
    category: 'Technology',
    description: 'Develop artificial intelligence and machine learning solutions',
    demandLevel: 'High',
    growthRate: 40,
    averageSalary: { junior: 600000, mid: 1150000, senior: 2100000, currency: 'LKR' },
    requiredSkills: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning'],
    requiredDegrees: ['Computer Science', 'AI', 'Data Science', 'Mathematics'],
    experienceRequired: 1,
    jobOpenings: 250,
    jobListings: generateJobListings('AI/ML Engineer', 'Technology'),
  },
  {
    title: 'Database Administrator',
    category: 'Technology',
    description: 'Manage and maintain database systems',
    demandLevel: 'Medium',
    growthRate: 10,
    averageSalary: { junior: 450000, mid: 800000, senior: 1350000, currency: 'LKR' },
    requiredSkills: ['SQL', 'Database Design', 'Performance Tuning', 'Backup & Recovery'],
    requiredDegrees: ['Computer Science', 'IT', 'Information Systems'],
    experienceRequired: 1,
    jobOpenings: 150,
    jobListings: generateJobListings('Database Administrator', 'Technology'),
  },

  // Design Careers
  {
    title: 'UX/UI Designer',
    category: 'Design',
    description: 'Design user interfaces and user experiences',
    demandLevel: 'High',
    growthRate: 18,
    averageSalary: { junior: 400000, mid: 700000, senior: 1200000, currency: 'LKR' },
    requiredSkills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping'],
    requiredDegrees: ['Graphic Design', 'Interaction Design', 'IT', 'Any'],
    experienceRequired: 0,
    jobOpenings: 270,
    jobListings: generateJobListings('UX/UI Designer', 'Design'),
  },
  {
    title: 'Graphic Designer',
    category: 'Design',
    description: 'Create visual content for digital and print media',
    demandLevel: 'Medium',
    growthRate: 8,
    averageSalary: { junior: 350000, mid: 600000, senior: 1000000, currency: 'LKR' },
    requiredSkills: ['Photoshop', 'Illustrator', 'InDesign', 'Typography'],
    requiredDegrees: ['Graphic Design', 'Fine Arts', 'Multimedia', 'Any'],
    experienceRequired: 0,
    jobOpenings: 200,
    jobListings: generateJobListings('Graphic Designer', ''),
  },
  {
    title: 'Product Designer',
    category: 'Design',
    description: 'Design digital products from concept to launch',
    demandLevel: 'High',
    growthRate: 20,
    averageSalary: { junior: 450000, mid: 800000, senior: 1400000, currency: 'LKR' },
    requiredSkills: ['UX Design', 'Product Strategy', 'User Testing', 'Wireframing'],
    requiredDegrees: ['Design', 'IT', 'Business', 'Any'],
    experienceRequired: 1,
    jobOpenings: 180,
    jobListings: generateJobListings('Product Designer', ''),
  },
  {
    title: '3D Artist',
    category: 'Design',
    description: 'Create 3D models and animations for games and media',
    demandLevel: 'Medium',
    growthRate: 15,
    averageSalary: { junior: 380000, mid: 680000, senior: 1150000, currency: 'LKR' },
    requiredSkills: ['Blender', 'Maya', '3D Modeling', 'Texturing'],
    requiredDegrees: ['Animation', 'Multimedia', 'Fine Arts', 'Any'],
    experienceRequired: 0,
    jobOpenings: 120,
    jobListings: generateJobListings('3D Artist', ''),
  },

  // Business Careers
  {
    title: 'Business Analyst',
    category: 'Business',
    description: 'Analyze business requirements and document specifications',
    demandLevel: 'Medium',
    growthRate: 14,
    averageSalary: { junior: 420000, mid: 750000, senior: 1250000, currency: 'LKR' },
    requiredSkills: ['Requirements Analysis', 'Documentation', 'SQL', 'Process Modeling'],
    requiredDegrees: ['Business Administration', 'IT', 'Management', 'Any'],
    experienceRequired: 0,
    jobOpenings: 300,
    jobListings: generateJobListings('Business Analyst', ''),
  },
  {
    title: 'Project Manager',
    category: 'Business',
    description: 'Plan and oversee projects to ensure they are completed on time and within budget',
    demandLevel: 'High',
    growthRate: 16,
    averageSalary: { junior: 500000, mid: 900000, senior: 1600000, currency: 'LKR' },
    requiredSkills: ['Project Management', 'Leadership', 'Agile', 'Communication'],
    requiredDegrees: ['Business Administration', 'Management', 'Engineering', 'Any'],
    experienceRequired: 2,
    jobOpenings: 250,
    jobListings: generateJobListings('Project Manager', ''),
  },
  {
    title: 'Digital Marketing Specialist',
    category: 'Business',
    description: 'Develop and implement digital marketing strategies',
    demandLevel: 'High',
    growthRate: 23,
    averageSalary: { junior: 380000, mid: 680000, senior: 1150000, currency: 'LKR' },
    requiredSkills: ['SEO', 'Social Media', 'Google Ads', 'Content Marketing'],
    requiredDegrees: ['Marketing', 'Business', 'Communications', 'Any'],
    experienceRequired: 0,
    jobOpenings: 350,
    jobListings: generateJobListings('Digital Marketing Specialist', ''),
  },
  {
    title: 'Financial Analyst',
    category: 'Business',
    description: 'Analyze financial data to guide business decisions',
    demandLevel: 'Medium',
    growthRate: 12,
    averageSalary: { junior: 450000, mid: 800000, senior: 1400000, currency: 'LKR' },
    requiredSkills: ['Financial Modeling', 'Excel', 'Data Analysis', 'Forecasting'],
    requiredDegrees: ['Finance', 'Accounting', 'Economics', 'Business Administration'],
    experienceRequired: 0,
    jobOpenings: 220,
    jobListings: generateJobListings('Financial Analyst', ''),
  },
  {
    title: 'Human Resources Manager',
    category: 'Business',
    description: 'Manage recruitment, employee relations, and organizational development',
    demandLevel: 'Medium',
    growthRate: 9,
    averageSalary: { junior: 420000, mid: 750000, senior: 1300000, currency: 'LKR' },
    requiredSkills: ['Recruitment', 'Employee Relations', 'HR Policies', 'Conflict Resolution'],
    requiredDegrees: ['Human Resources', 'Business Administration', 'Psychology', 'Any'],
    experienceRequired: 2,
    jobOpenings: 180,
    jobListings: generateJobListings('Human Resources Manager', ''),
  },
  {
    title: 'Sales Executive',
    category: 'Business',
    description: 'Drive revenue growth through customer acquisition and relationship management',
    demandLevel: 'High',
    growthRate: 11,
    averageSalary: { junior: 350000, mid: 650000, senior: 1200000, currency: 'LKR' },
    requiredSkills: ['Sales Strategy', 'Negotiation', 'CRM Software', 'Communication'],
    requiredDegrees: ['Business', 'Marketing', 'Any'],
    experienceRequired: 0,
    jobOpenings: 400,
    jobListings: generateJobListings('Sales Executive', ''),
  },
  {
    title: 'Product Manager',
    category: 'Business',
    description: 'Define product strategy and roadmap',
    demandLevel: 'High',
    growthRate: 21,
    averageSalary: { junior: 550000, mid: 1000000, senior: 1800000, currency: 'LKR' },
    requiredSkills: ['Product Strategy', 'Market Research', 'Roadmapping', 'Agile'],
    requiredDegrees: ['Business', 'IT', 'Engineering', 'Any'],
    experienceRequired: 2,
    jobOpenings: 200,
    jobListings: generateJobListings('Product Manager', ''),
  },

  // Healthcare Careers
  {
    title: 'Medical Doctor',
    category: 'Healthcare',
    description: 'Diagnose and treat illnesses and injuries',
    demandLevel: 'High',
    growthRate: 7,
    averageSalary: { junior: 800000, mid: 1500000, senior: 3000000, currency: 'LKR' },
    requiredSkills: ['Medical Knowledge', 'Patient Care', 'Diagnosis', 'Treatment Planning'],
    requiredDegrees: ['Medicine'],
    experienceRequired: 5,
    jobOpenings: 150,
    jobListings: generateJobListings('Medical Doctor', ''),
  },
  {
    title: 'Registered Nurse',
    category: 'Healthcare',
    description: 'Provide patient care and support to medical staff',
    demandLevel: 'High',
    growthRate: 9,
    averageSalary: { junior: 400000, mid: 650000, senior: 950000, currency: 'LKR' },
    requiredSkills: ['Patient Care', 'Medical Procedures', 'Communication', 'EMR Systems'],
    requiredDegrees: ['Nursing'],
    experienceRequired: 0,
    jobOpenings: 280,
    jobListings: generateJobListings('Registered Nurse', ''),
  },
  {
    title: 'Pharmacist',
    category: 'Healthcare',
    description: 'Dispense medications and provide pharmaceutical care',
    demandLevel: 'Medium',
    growthRate: 6,
    averageSalary: { junior: 450000, mid: 750000, senior: 1200000, currency: 'LKR' },
    requiredSkills: ['Pharmaceutical Knowledge', 'Patient Counseling', 'Drug Interactions', 'Prescription Management'],
    requiredDegrees: ['Pharmacy'],
    experienceRequired: 0,
    jobOpenings: 120,
    jobListings: generateJobListings('Pharmacist', ''),
  },
  {
    title: 'Healthcare Data Analyst',
    category: 'Healthcare',
    description: 'Analyze healthcare data to improve patient outcomes',
    demandLevel: 'High',
    growthRate: 25,
    averageSalary: { junior: 480000, mid: 850000, senior: 1450000, currency: 'LKR' },
    requiredSkills: ['Data Analysis', 'Healthcare Systems', 'SQL', 'Statistical Analysis'],
    requiredDegrees: ['Healthcare Administration', 'Data Science', 'Public Health', 'Statistics'],
    experienceRequired: 1,
    jobOpenings: 90,
    jobListings: generateJobListings('Healthcare Data Analyst', ''),
  },

  // Engineering Careers
  {
    title: 'Civil Engineer',
    category: 'Engineering',
    description: 'Design and oversee construction of infrastructure projects',
    demandLevel: 'Medium',
    growthRate: 8,
    averageSalary: { junior: 450000, mid: 800000, senior: 1400000, currency: 'LKR' },
    requiredSkills: ['AutoCAD', 'Structural Analysis', 'Project Planning', 'Construction Management'],
    requiredDegrees: ['Civil Engineering'],
    experienceRequired: 0,
    jobOpenings: 200,
    jobListings: generateJobListings('Civil Engineer', ''),
  },
  {
    title: 'Mechanical Engineer',
    category: 'Engineering',
    description: 'Design and develop mechanical systems and machinery',
    demandLevel: 'Medium',
    growthRate: 9,
    averageSalary: { junior: 460000, mid: 820000, senior: 1420000, currency: 'LKR' },
    requiredSkills: ['CAD Software', 'Thermodynamics', 'Materials Science', 'Manufacturing Processes'],
    requiredDegrees: ['Mechanical Engineering'],
    experienceRequired: 0,
    jobOpenings: 180,
    jobListings: generateJobListings('Mechanical Engineer', ''),
  },
  {
    title: 'Electrical Engineer',
    category: 'Engineering',
    description: 'Design and develop electrical systems and equipment',
    demandLevel: 'Medium',
    growthRate: 10,
    averageSalary: { junior: 470000, mid: 830000, senior: 1450000, currency: 'LKR' },
    requiredSkills: ['Circuit Design', 'Power Systems', 'Electronics', 'PLC Programming'],
    requiredDegrees: ['Electrical Engineering', 'Electronics Engineering'],
    experienceRequired: 0,
    jobOpenings: 170,
    jobListings: generateJobListings('Electrical Engineer', ''),
  },
  {
    title: 'Quality Assurance Engineer',
    category: 'Engineering',
    description: 'Test and ensure quality of products and software',
    demandLevel: 'High',
    growthRate: 15,
    averageSalary: { junior: 420000, mid: 750000, senior: 1280000, currency: 'LKR' },
    requiredSkills: ['Testing Methodologies', 'Automation', 'Quality Standards', 'Problem Solving'],
    requiredDegrees: ['Engineering', 'Computer Science', 'IT'],
    experienceRequired: 0,
    jobOpenings: 240,
    jobListings: generateJobListings('Quality Assurance Engineer', ''),
  },

  // Creative & Media Careers
  {
    title: 'Content Writer',
    category: 'Creative',
    description: 'Create engaging written content for various platforms',
    demandLevel: 'Medium',
    growthRate: 12,
    averageSalary: { junior: 300000, mid: 550000, senior: 950000, currency: 'LKR' },
    requiredSkills: ['Writing', 'SEO', 'Research', 'Editing'],
    requiredDegrees: ['English', 'Journalism', 'Communications', 'Any'],
    experienceRequired: 0,
    jobOpenings: 320,
    jobListings: generateJobListings('Content Writer', ''),
  },
  {
    title: 'Video Editor',
    category: 'Creative',
    description: 'Edit and produce video content',
    demandLevel: 'High',
    growthRate: 18,
    averageSalary: { junior: 350000, mid: 650000, senior: 1100000, currency: 'LKR' },
    requiredSkills: ['Premiere Pro', 'After Effects', 'Color Grading', 'Motion Graphics'],
    requiredDegrees: ['Film Production', 'Multimedia', 'Any'],
    experienceRequired: 0,
    jobOpenings: 200,
    jobListings: generateJobListings('Video Editor', ''),
  },
  {
    title: 'Social Media Manager',
    category: 'Creative',
    description: 'Manage and grow social media presence',
    demandLevel: 'High',
    growthRate: 20,
    averageSalary: { junior: 350000, mid: 620000, senior: 1050000, currency: 'LKR' },
    requiredSkills: ['Social Media Strategy', 'Content Creation', 'Analytics', 'Community Management'],
    requiredDegrees: ['Marketing', 'Communications', 'Any'],
    experienceRequired: 0,
    jobOpenings: 280,
    jobListings: generateJobListings('Social Media Manager', ''),
  },

  // Education Careers
  {
    title: 'Teacher',
    category: 'Education',
    description: 'Educate students in primary or secondary schools',
    demandLevel: 'Medium',
    growthRate: 5,
    averageSalary: { junior: 350000, mid: 550000, senior: 850000, currency: 'LKR' },
    requiredSkills: ['Teaching', 'Classroom Management', 'Curriculum Development', 'Assessment'],
    requiredDegrees: ['Education', 'Subject-Specific Degree'],
    experienceRequired: 0,
    jobOpenings: 400,
    jobListings: generateJobListings('Teacher', ''),
  },
  {
    title: 'Corporate Trainer',
    category: 'Education',
    description: 'Provide training and development for employees',
    demandLevel: 'Medium',
    growthRate: 11,
    averageSalary: { junior: 380000, mid: 680000, senior: 1150000, currency: 'LKR' },
    requiredSkills: ['Training Design', 'Public Speaking', 'E-Learning', 'Assessment'],
    requiredDegrees: ['Education', 'Business', 'HR', 'Any'],
    experienceRequired: 2,
    jobOpenings: 150,
    jobListings: generateJobListings('Corporate Trainer', ''),
  },
];

async function seedExpandedCareers() {
  try {
    console.log('ðŸš€ Starting career database expansion...\n');
    console.log(`Connecting to: ${MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@')}`);
    console.log(`Database: ${DB_NAME}\n`);

    await mongoose.connect(MONGODB_URI, {
      dbName: DB_NAME,
    });

    console.log('âœ… MongoDB connected for seeding\n');

    // Clear existing careers
    await Career.deleteMany({});
    console.log('ðŸ—‘ï¸  Cleared existing careers\n');

    // Insert expanded careers
    const result = await Career.insertMany(expandedCareers);
    console.log(`âœ… Inserted ${result.length} careers\n`);

    // Display summary by category
    const categories = [...new Set(expandedCareers.map(c => c.category))];
    console.log('ðŸ“Š Summary by Category:');
    console.log('========================');
    categories.forEach(category => {
      const count = expandedCareers.filter(c => c.category === category).length;
      console.log(`   ${category}: ${count} careers`);
    });

    console.log('\nðŸ“ˆ High Demand Careers:', expandedCareers.filter(c => c.demandLevel === 'High').length);
    console.log('ðŸ“Š Total Job Openings:', expandedCareers.reduce((sum, c) => sum + c.jobOpenings, 0));

    console.log('\nâœ¨ Career database expansion completed successfully!\n');

  } catch (error) {
    console.error('âŒ Error seeding careers:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('ðŸ”Œ MongoDB connection closed');
  }
}

seedExpandedCareers();

