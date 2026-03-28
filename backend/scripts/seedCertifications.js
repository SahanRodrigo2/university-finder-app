import mongoose from 'mongoose';
import { CertificationCourse } from '../src/models/CertificationCourse.js';
import { Career } from '../src/models/Career.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME;

const seedCertifications = async () => {
  try {
    await mongoose.connect(MONGODB_URI, { dbName: MONGODB_DB_NAME });
    console.log('✅ Connected to MongoDB');

    const careers = await Career.find().lean();
    console.log(`📚 Found ${careers.length} careers`);

    // Clear existing certifications
    await CertificationCourse.deleteMany({});
    console.log('🗑️  Cleared existing certifications');

    // Certification courses data
    const certificationsData = [
      // Tech & Programming
      {
        courseTitle: 'Python for Everybody (Free)',
        platform: 'Free',
        provider: 'University of Michigan',
        category: 'Technology',
        skillsCovered: [
          { skillName: 'Python', proficiencyLevel: 'Beginner' },
          { skillName: 'Programming', proficiencyLevel: 'Beginner' },
        ],
        duration: { value: 8, unit: 'weeks' },
        level: 'Beginner',
        price: { value: 0, isFree: true },
        rating: { average: 4.7, count: 250000 },
        studentsEnrolled: 2500000,
        description: 'Learn Python fundamentals from scratch',
        learningOutcomes: ['Python basics', 'Problem solving', 'Data types'],
        prerequisites: ['None'],
        certificateIncluded: false,
        url: 'https://www.freecodecamp.org/learn/back-end-development-and-apis/',
        careerPathMatches: careers.slice(0, 3).map(c => c._id),
        relevantSkills: ['Python', 'Programming', 'Problem Solving'],
      },
      {
        courseTitle: 'Google IT Support Professional Certificate',
        platform: 'Coursera',
        provider: 'Google',
        category: 'Technology',
        skillsCovered: [
          { skillName: 'IT Support', proficiencyLevel: 'Intermediate' },
          { skillName: 'Troubleshooting', proficiencyLevel: 'Intermediate' },
          { skillName: 'System Administration', proficiencyLevel: 'Beginner' },
        ],
        duration: { value: 3, unit: 'months' },
        level: 'Beginner',
        price: { value: 49, isFree: false },
        rating: { average: 4.6, count: 189000 },
        studentsEnrolled: 1890000,
        description: 'Entry-level IT support skills',
        learningOutcomes: ['IT troubleshooting', 'Customer service', 'System admin basics'],
        prerequisites: ['None'],
        certificateIncluded: true,
        url: 'https://www.coursera.org/professional-certificates/google-it-support',
        careerPathMatches: [careers[0]?._id],
        relevantSkills: ['IT Support', 'Troubleshooting', 'System Administration'],
      },
      {
        courseTitle: 'Web Development Bootcamp',
        platform: 'Udemy',
        provider: 'Colt Steele',
        category: 'Technology',
        skillsCovered: [
          { skillName: 'Web Development', proficiencyLevel: 'Intermediate' },
          { skillName: 'JavaScript', proficiencyLevel: 'Intermediate' },
          { skillName: 'HTML/CSS', proficiencyLevel: 'Intermediate' },
        ],
        duration: { value: 50, unit: 'hours' },
        level: 'Beginner',
        price: { value: 15, isFree: false },
        rating: { average: 4.7, count: 450000 },
        studentsEnrolled: 1500000,
        description: 'Complete web development from HTML to deployment',
        learningOutcomes: ['Full-stack web development', 'JavaScript mastery', 'Backend basics'],
        prerequisites: ['Basic programming knowledge'],
        certificateIncluded: true,
        url: 'https://www.udemy.com/course/the-web-developer-bootcamp/',
        careerPathMatches: [careers[0]?._id],
        relevantSkills: ['Web Development', 'JavaScript', 'HTML/CSS'],
      },
      // Data Science & ML
      {
        courseTitle: 'Machine Learning Specialization',
        platform: 'Coursera',
        provider: 'Andrew Ng / Stanford',
        category: 'Data Science',
        skillsCovered: [
          { skillName: 'Machine Learning', proficiencyLevel: 'Intermediate' },
          { skillName: 'Python', proficiencyLevel: 'Intermediate' },
          { skillName: 'Data Analysis', proficiencyLevel: 'Intermediate' },
        ],
        duration: { value: 3, unit: 'months' },
        level: 'Intermediate',
        price: { value: 49, isFree: false },
        rating: { average: 4.8, count: 356000 },
        studentsEnrolled: 1200000,
        description: 'Learn ML algorithms and techniques',
        learningOutcomes: ['Supervised learning', 'Neural networks', 'ML best practices'],
        prerequisites: ['Python knowledge', 'Linear algebra basics'],
        certificateIncluded: true,
        url: 'https://www.coursera.org/specializations/machine-learning-introduction',
        careerPathMatches: [careers[1]?._id],
        relevantSkills: ['Machine Learning', 'Python', 'Data Analysis'],
      },
      {
        courseTitle: 'Statistics with Python',
        platform: 'Coursera',
        provider: 'University of Michigan',
        category: 'Data Science',
        skillsCovered: [
          { skillName: 'Statistics', proficiencyLevel: 'Intermediate' },
          { skillName: 'Python', proficiencyLevel: 'Intermediate' },
          { skillName: 'Data Analysis', proficiencyLevel: 'Beginner' },
        ],
        duration: { value: 4, unit: 'weeks' },
        level: 'Intermediate',
        price: { value: 49, isFree: false },
        rating: { average: 4.5, count: 78000 },
        studentsEnrolled: 456000,
        description: 'Statistical methods using Python',
        learningOutcomes: ['Hypothesis testing', 'Regression analysis', 'Statistical modeling'],
        prerequisites: ['Python basics', 'Statistics fundamentals'],
        certificateIncluded: true,
        url: 'https://www.coursera.org/learn/python-statistics',
        careerPathMatches: [careers[1]?._id],
        relevantSkills: ['Statistics', 'Python', 'Data Analysis'],
      },
      {
        courseTitle: 'SQL for Data Analysis',
        platform: 'Udemy',
        provider: 'Jose Portilla',
        category: 'Data Science',
        skillsCovered: [
          { skillName: 'SQL', proficiencyLevel: 'Intermediate' },
          { skillName: 'Database Design', proficiencyLevel: 'Beginner' },
          { skillName: 'Data Analysis', proficiencyLevel: 'Beginner' },
        ],
        duration: { value: 15, unit: 'hours' },
        level: 'Beginner',
        price: { value: 15, isFree: false },
        rating: { average: 4.6, count: 189000 },
        studentsEnrolled: 890000,
        description: 'Master SQL for data queries and analysis',
        learningOutcomes: ['Advanced SQL', 'Query optimization', 'Data extraction'],
        prerequisites: ['Basic database knowledge helpful'],
        certificateIncluded: true,
        url: 'https://www.udemy.com/course/the-complete-sql-bootcamp/',
        careerPathMatches: [careers[1]?._id],
        relevantSkills: ['SQL', 'Database Design', 'Data Analysis'],
      },
      // Business & Management
      {
        courseTitle: 'Business Analysis Fundamentals',
        platform: 'Coursera',
        provider: 'University of British Columbia',
        category: 'Business',
        skillsCovered: [
          { skillName: 'Business Analysis', proficiencyLevel: 'Beginner' },
          { skillName: 'Requirements Analysis', proficiencyLevel: 'Beginner' },
          { skillName: 'Communication', proficiencyLevel: 'Intermediate' },
        ],
        duration: { value: 2, unit: 'weeks' },
        level: 'Beginner',
        price: { value: 49, isFree: false },
        rating: { average: 4.4, count: 45000 },
        studentsEnrolled: 234000,
        description: 'Introduction to business analysis',
        learningOutcomes: ['Business requirements', 'Stakeholder analysis', 'Documentation'],
        prerequisites: ['None'],
        certificateIncluded: true,
        url: 'https://www.coursera.org/learn/business-analysis-fundamentals',
        careerPathMatches: [careers[2]?._id],
        relevantSkills: ['Business Analysis', 'Communication', 'Requirements Analysis'],
      },
      {
        courseTitle: 'Excel for Business Analytics',
        platform: 'Udemy',
        provider: 'Maven Analytics',
        category: 'Business',
        skillsCovered: [
          { skillName: 'Excel', proficiencyLevel: 'Advanced' },
          { skillName: 'Data Analysis', proficiencyLevel: 'Intermediate' },
          { skillName: 'Business Intelligence', proficiencyLevel: 'Beginner' },
        ],
        duration: { value: 20, unit: 'hours' },
        level: 'Intermediate',
        price: { value: 15, isFree: false },
        rating: { average: 4.7, count: 125000 },
        studentsEnrolled: 567000,
        description: 'Advanced Excel skills for business analysis',
        learningOutcomes: ['Pivot tables', 'Advanced formulas', 'Data visualization'],
        prerequisites: ['Basic Excel knowledge'],
        certificateIncluded: true,
        url: 'https://www.udemy.com/course/excel-for-business-analytics/',
        careerPathMatches: [careers[2]?._id],
        relevantSkills: ['Excel', 'Data Analysis', 'Business Intelligence'],
      },
      {
        courseTitle: 'Project Management Professional (PMP) Prep',
        platform: 'Coursera',
        provider: 'PMI / University of Pennsylvania',
        category: 'Project Management',
        skillsCovered: [
          { skillName: 'Project Management', proficiencyLevel: 'Advanced' },
          { skillName: 'Leadership', proficiencyLevel: 'Intermediate' },
          { skillName: 'Risk Management', proficiencyLevel: 'Intermediate' },
        ],
        duration: { value: 6, unit: 'weeks' },
        level: 'Advanced',
        price: { value: 49, isFree: false },
        rating: { average: 4.6, count: 78000 },
        studentsEnrolled: 345000,
        description: 'Prepare for PMP certification exam',
        learningOutcomes: ['PMBOK framework', 'Risk management', 'Stakeholder management'],
        prerequisites: ['Project management experience'],
        certificateIncluded: true,
        url: 'https://www.coursera.org/learn/pmp-certification-exam-prep',
        careerPathMatches: [careers[3]?._id],
        relevantSkills: ['Project Management', 'Leadership', 'Risk Management'],
      },
      // Engineering & Technical
      {
        courseTitle: 'CAD for Engineers - AutoCAD',
        platform: 'Udemy',
        provider: 'Prateek Prasoon',
        category: 'Technology',
        skillsCovered: [
          { skillName: 'CAD', proficiencyLevel: 'Intermediate' },
          { skillName: 'AutoCAD', proficiencyLevel: 'Intermediate' },
          { skillName: 'Design', proficiencyLevel: 'Intermediate' },
        ],
        duration: { value: 25, unit: 'hours' },
        level: 'Intermediate',
        price: { value: 15, isFree: false },
        rating: { average: 4.5, count: 67000 },
        studentsEnrolled: 298000,
        description: 'Master AutoCAD for engineering drawings',
        learningOutcomes: ['2D/3D design', 'Technical drawings', 'Project documentation'],
        prerequisites: ['Engineering basics helpful'],
        certificateIncluded: true,
        url: 'https://www.udemy.com/course/autocad-complete-tutorials-beginner-to-advance-level/',
        careerPathMatches: [careers[3]?._id],
        relevantSkills: ['CAD', 'Design', 'Technical Drawing'],
      },
      // Soft Skills & General
      {
        courseTitle: 'Communication Skills for Professionals',
        platform: 'Coursera',
        provider: 'University of Pennsylvania',
        category: 'Soft Skills',
        skillsCovered: [
          { skillName: 'Communication', proficiencyLevel: 'Advanced' },
          { skillName: 'Presentation Skills', proficiencyLevel: 'Intermediate' },
          { skillName: 'Writing', proficiencyLevel: 'Advanced' },
        ],
        duration: { value: 4, unit: 'weeks' },
        level: 'Intermediate',
        price: { value: 49, isFree: false },
        rating: { average: 4.6, count: 156000 },
        studentsEnrolled: 678000,
        description: 'Improve professional communication skills',
        learningOutcomes: ['Effective presentation', 'Business writing', 'Persuasion'],
        prerequisites: ['None'],
        certificateIncluded: true,
        url: 'https://www.coursera.org/learn/wharton-communication-skills',
        careerPathMatches: careers.map(c => c._id),
        relevantSkills: ['Communication', 'Presentation Skills', 'Writing'],
      },
      {
        courseTitle: 'Leadership Essentials',
        platform: 'LinkedIn Learning',
        provider: 'LinkedIn',
        category: 'Business',
        skillsCovered: [
          { skillName: 'Leadership', proficiencyLevel: 'Intermediate' },
          { skillName: 'Team Management', proficiencyLevel: 'Beginner' },
          { skillName: 'Decision Making', proficiencyLevel: 'Intermediate' },
        ],
        duration: { value: 3, unit: 'hours' },
        level: 'Intermediate',
        price: { value: 30, isFree: false },
        rating: { average: 4.5, count: 45000 },
        studentsEnrolled: 234000,
        description: 'Develop leadership and management skills',
        learningOutcomes: ['Team motivation', 'Decision making', 'Conflict resolution'],
        prerequisites: ['Some work experience'],
        certificateIncluded: true,
        url: 'https://www.linkedin.com/learning/leadership-essentials/',
        careerPathMatches: careers.slice(2).map(c => c._id),
        relevantSkills: ['Leadership', 'Team Management', 'Decision Making'],
      },
    ];

    const createdCertifications = await CertificationCourse.insertMany(certificationsData);
    console.log(`✅ Created ${createdCertifications.length} certification courses`);

    // Create categories summary
    const categories = {};
    createdCertifications.forEach(cert => {
      categories[cert.category] = (categories[cert.category] || 0) + 1;
    });

    console.log('\n📊 Certification Courses by Category:');
    Object.entries(categories).forEach(([category, count]) => {
      console.log(`   ${category}: ${count} courses`);
    });

    const platforms = {};
    createdCertifications.forEach(cert => {
      platforms[cert.platform] = (platforms[cert.platform] || 0) + 1;
    });

    console.log('\n🌐 Certification Courses by Platform:');
    Object.entries(platforms).forEach(([platform, count]) => {
      console.log(`   ${platform}: ${count} courses`);
    });

    console.log('\n✨ Certification seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
  }
};

seedCertifications();
