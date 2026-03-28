/**
 * seedRuleBasedData.js
 *
 * Seeds three MongoDB collections used by the rule-based recommendation engine:
 *   1. universities      - Sri Lankan universities with availablePrograms[]
 *   2. degreeprograms    - Degree programs with stream/Z-score/subject requirements
 *   3. careerpaths       - Career paths with required skills for matching
 *
 * Run with:
 *   node backend/scripts/seedRuleBasedData.js
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config({ path: join(dirname(fileURLToPath(import.meta.url)), '../.env') });

const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI || process.env.DATABASE_URL;
const DB_NAME = process.env.MONGODB_DB_NAME || 'university-finder';

// ── Inline schemas (avoid import issues with existing models) ─────────────────
const universitySchema = new mongoose.Schema({ name: String, type: String, district: String, availablePrograms: [String] }, { strict: false });
const degreeProgramSchema = new mongoose.Schema({ programName: String, relatedStreams: [String], minimumZScore: Number, requiredSubjects: [String], relatedCareers: [String] });
const careerPathSchema = new mongoose.Schema({ careerName: String, relatedStreams: [String], requiredSkills: [String], description: String, relatedDegrees: [String] });

const Uni = mongoose.model('University', universitySchema);
const Degree = mongoose.model('DegreeProgram', degreeProgramSchema);
const Career = mongoose.model('CareerPath', careerPathSchema);

// ═══════════════════════════════════════════════════════════════════════════════
// 1. UNIVERSITIES DATA
// ═══════════════════════════════════════════════════════════════════════════════
const universities = [
  // ── Government Universities ─────────────────────────────────────────────────
  {
    name: 'University of Colombo',
    type: 'Government',
    district: 'Colombo',
    availablePrograms: [
      'Computer Science', 'Information Systems', 'Business Management',
      'Law (LLB)', 'Mass Communication', 'Psychology', 'Social Sciences',
      'Accounting & Finance',
    ],
  },
  {
    name: 'University of Moratuwa',
    type: 'Government',
    district: 'Colombo',
    availablePrograms: [
      'Computer Science', 'Software Engineering', 'Information Technology',
      'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering',
      'Electronics & Telecommunication', 'Computer Engineering',
    ],
  },
  {
    name: 'University of Peradeniya',
    type: 'Government',
    district: 'Kandy',
    availablePrograms: [
      'Computer Engineering', 'Electrical Engineering', 'Mechanical Engineering',
      'Civil Engineering', 'Medicine (MBBS)', 'Agriculture Science',
      'Business Management', 'Education (Teaching)',
    ],
  },
  {
    name: 'University of Kelaniya',
    type: 'Government',
    district: 'Gampaha',
    availablePrograms: [
      'Computer Science', 'Information Technology', 'Business Management',
      'Mass Communication', 'Education (Teaching)', 'Social Sciences', 'Psychology',
    ],
  },
  {
    name: 'University of Sri Jayewardenepura',
    type: 'Government',
    district: 'Colombo',
    availablePrograms: [
      'Business Management', 'Accounting & Finance', 'Economics',
      'Human Resource Management', 'Marketing Management',
      'Medicine (MBBS)', 'Social Sciences',
    ],
  },
  {
    name: 'University of Ruhuna',
    type: 'Government',
    district: 'Matara',
    availablePrograms: [
      'Computer Science', 'Mechanical Engineering', 'Business Management',
      'Accounting & Finance', 'Agriculture Science', 'Social Sciences',
    ],
  },
  {
    name: 'University of Jaffna',
    type: 'Government',
    district: 'Jaffna',
    availablePrograms: [
      'Computer Science', 'Electrical Engineering', 'Medicine (MBBS)',
      'Mass Communication', 'Education (Teaching)',
    ],
  },
  {
    name: 'Sabaragamuwa University of Sri Lanka',
    type: 'Government',
    district: 'Ratnapura',
    availablePrograms: [
      'Information Technology', 'Information Systems', 'Business Management', 'Social Sciences',
    ],
  },

  // ── Private Universities ─────────────────────────────────────────────────────
  {
    name: 'SLIIT',
    type: 'Private',
    district: 'Malabe',
    availablePrograms: [
      'Computer Science', 'Software Engineering', 'Data Science', 'Cybersecurity',
      'Information Systems', 'Business Management', 'Network Engineering',
    ],
  },
  {
    name: 'NSBM Green University',
    type: 'Private',
    district: 'Homagama',
    availablePrograms: [
      'Computer Science', 'Software Engineering', 'Data Science',
      'Business Management', 'Marketing Management', 'Graphic Design & Multimedia',
    ],
  },
  {
    name: 'IIT Sri Lanka',
    type: 'Private',
    district: 'Colombo',
    availablePrograms: [
      'Computer Science', 'Software Engineering', 'Data Science',
      'Cybersecurity', 'Network Engineering',
    ],
  },
  {
    name: 'Informatics Institute of Technology (IIT)',
    type: 'Private',
    district: 'Colombo',
    availablePrograms: [
      'Computer Science', 'Information Technology', 'Software Engineering', 'Business Management',
    ],
  },
  {
    name: 'APIIT Sri Lanka',
    type: 'Private',
    district: 'Colombo',
    availablePrograms: [
      'Computer Science', 'Business Management', 'Law (LLB)', 'Accounting & Finance',
    ],
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// 2. DEGREE PROGRAMS DATA
// ═══════════════════════════════════════════════════════════════════════════════
const degreePrograms = [
  // ── Physical Science programs ────────────────────────────────────────────────
  {
    programName: 'Computer Science',
    relatedStreams: ['Physical Science', 'ICT'],
    minimumZScore: 1.5,
    requiredSubjects: ['Combined Maths'],
    relatedCareers: ['Software Engineer', 'Data Scientist', 'Systems Analyst', 'Machine Learning Engineer'],
  },
  {
    programName: 'Software Engineering',
    relatedStreams: ['Physical Science', 'ICT'],
    minimumZScore: 1.5,
    requiredSubjects: ['Combined Maths'],
    relatedCareers: ['Software Engineer', 'Web Developer', 'Mobile App Developer'],
  },
  {
    programName: 'Information Technology',
    relatedStreams: ['Physical Science', 'ICT'],
    minimumZScore: 1.2,
    requiredSubjects: ['Combined Maths'],
    relatedCareers: ['IT Support Specialist', 'Systems Administrator', 'IT Project Manager'],
  },
  {
    programName: 'Data Science',
    relatedStreams: ['Physical Science', 'ICT'],
    minimumZScore: 1.5,
    requiredSubjects: ['Combined Maths'],
    relatedCareers: ['Data Scientist', 'Data Analyst', 'Machine Learning Engineer'],
  },
  {
    programName: 'Cybersecurity',
    relatedStreams: ['Physical Science', 'ICT'],
    minimumZScore: 1.3,
    requiredSubjects: ['Combined Maths'],
    relatedCareers: ['Cybersecurity Analyst', 'Ethical Hacker', 'Information Security Officer'],
  },
  {
    programName: 'Network Engineering',
    relatedStreams: ['Physical Science', 'ICT'],
    minimumZScore: 1.3,
    requiredSubjects: ['ICT', 'Combined Maths'],
    relatedCareers: ['Network Engineer', 'Network Administrator', 'Cybersecurity Analyst'],
  },
  {
    programName: 'Electrical Engineering',
    relatedStreams: ['Physical Science'],
    minimumZScore: 1.6,
    requiredSubjects: ['Combined Maths', 'Physics'],
    relatedCareers: ['Electrical Engineer', 'Electronics Engineer', 'Power Systems Engineer'],
  },
  {
    programName: 'Mechanical Engineering',
    relatedStreams: ['Physical Science'],
    minimumZScore: 1.6,
    requiredSubjects: ['Combined Maths', 'Physics'],
    relatedCareers: ['Mechanical Engineer', 'Manufacturing Engineer', 'Automotive Engineer'],
  },
  {
    programName: 'Civil Engineering',
    relatedStreams: ['Physical Science'],
    minimumZScore: 1.6,
    requiredSubjects: ['Combined Maths', 'Physics'],
    relatedCareers: ['Civil Engineer', 'Structural Engineer', 'Project Manager'],
  },
  {
    programName: 'Electronics & Telecommunication',
    relatedStreams: ['Physical Science'],
    minimumZScore: 1.5,
    requiredSubjects: ['Combined Maths', 'Physics'],
    relatedCareers: ['Telecommunications Engineer', 'Electronics Engineer', 'Network Engineer'],
  },
  {
    programName: 'Computer Engineering',
    relatedStreams: ['Physical Science', 'ICT'],
    minimumZScore: 1.5,
    requiredSubjects: ['Combined Maths'],
    relatedCareers: ['Computer Engineer', 'Embedded Systems Developer', 'Hardware Engineer'],
  },

  // ── Biological Science programs ───────────────────────────────────────────────
  {
    programName: 'Medicine (MBBS)',
    relatedStreams: ['Biological Science'],
    minimumZScore: 1.9,
    requiredSubjects: ['Biology', 'Chemistry'],
    relatedCareers: ['Doctor/Physician', 'Surgeon', 'General Practitioner'],
  },
  {
    programName: 'Nursing',
    relatedStreams: ['Biological Science'],
    minimumZScore: 1.2,
    requiredSubjects: ['Biology'],
    relatedCareers: ['Registered Nurse', 'Midwife', 'Healthcare Administrator'],
  },
  {
    programName: 'Pharmacy',
    relatedStreams: ['Biological Science'],
    minimumZScore: 1.7,
    requiredSubjects: ['Biology', 'Chemistry'],
    relatedCareers: ['Pharmacist', 'Clinical Research Associate', 'Drug Regulatory Affairs Officer'],
  },
  {
    programName: 'Biomedical Science',
    relatedStreams: ['Biological Science'],
    minimumZScore: 1.5,
    requiredSubjects: ['Biology', 'Chemistry'],
    relatedCareers: ['Biomedical Researcher', 'Lab Technologist', 'Clinical Data Analyst'],
  },
  {
    programName: 'Agriculture Science',
    relatedStreams: ['Biological Science'],
    minimumZScore: 1.0,
    requiredSubjects: ['Biology', 'Agricultural Science'],
    relatedCareers: ['Agricultural Scientist', 'Agronomist', 'Food Technologist'],
  },

  // ── Commerce programs ─────────────────────────────────────────────────────────
  {
    programName: 'Business Management',
    relatedStreams: ['Commerce'],
    minimumZScore: 0.9,
    requiredSubjects: ['Business Studies'],
    relatedCareers: ['Business Manager', 'Operations Manager', 'Business Analyst', 'Entrepreneur'],
  },
  {
    programName: 'Accounting & Finance',
    relatedStreams: ['Commerce'],
    minimumZScore: 1.0,
    requiredSubjects: ['Accounting'],
    relatedCareers: ['Accountant', 'Financial Analyst', 'Auditor'],
  },
  {
    programName: 'Marketing Management',
    relatedStreams: ['Commerce'],
    minimumZScore: 0.9,
    requiredSubjects: [],
    relatedCareers: ['Marketing Manager', 'Brand Manager', 'Digital Marketing Specialist'],
  },
  {
    programName: 'Human Resource Management',
    relatedStreams: ['Commerce', 'Arts'],
    minimumZScore: 0.8,
    requiredSubjects: [],
    relatedCareers: ['HR Manager', 'Talent Acquisition Specialist', 'Training & Development Manager'],
  },
  {
    programName: 'Economics',
    relatedStreams: ['Commerce'],
    minimumZScore: 1.0,
    requiredSubjects: ['Economics'],
    relatedCareers: ['Economist', 'Policy Analyst', 'Financial Analyst'],
  },

  // ── Arts programs ─────────────────────────────────────────────────────────────
  {
    programName: 'Law (LLB)',
    relatedStreams: ['Arts', 'Commerce'],
    minimumZScore: 1.3,
    requiredSubjects: [],
    relatedCareers: ['Lawyer', 'Legal Advisor', 'Solicitor'],
  },
  {
    programName: 'Education (Teaching)',
    relatedStreams: ['Arts', 'Commerce'],
    minimumZScore: 0.9,
    requiredSubjects: [],
    relatedCareers: ['Teacher', 'Education Administrator', 'Academic Counsellor'],
  },
  {
    programName: 'Mass Communication',
    relatedStreams: ['Arts'],
    minimumZScore: 0.9,
    requiredSubjects: [],
    relatedCareers: ['Journalist', 'Public Relations Officer', 'Content Creator'],
  },
  {
    programName: 'Psychology',
    relatedStreams: ['Arts'],
    minimumZScore: 1.0,
    requiredSubjects: [],
    relatedCareers: ['Psychologist', 'Counsellor', 'HR Manager'],
  },
  {
    programName: 'Social Sciences',
    relatedStreams: ['Arts'],
    minimumZScore: 0.8,
    requiredSubjects: [],
    relatedCareers: ['Social Worker', 'NGO Officer', 'Community Development Officer'],
  },

  // ── ICT-specific programs ─────────────────────────────────────────────────────
  {
    programName: 'Information Systems',
    relatedStreams: ['ICT', 'Physical Science'],
    minimumZScore: 1.2,
    requiredSubjects: ['ICT'],
    relatedCareers: ['Systems Analyst', 'IT Consultant', 'Database Administrator'],
  },
  {
    programName: 'Graphic Design & Multimedia',
    relatedStreams: ['ICT', 'Arts'],
    minimumZScore: 0.9,
    requiredSubjects: ['ICT'],
    relatedCareers: ['Graphic Designer', 'UI/UX Designer', 'Multimedia Artist'],
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// 3. CAREER PATHS DATA
// ═══════════════════════════════════════════════════════════════════════════════
const careerPaths = [
  // ── Technology / Physical Science careers ────────────────────────────────────
  {
    careerName: 'Software Engineer',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Programming', 'Problem Solving', 'Logical Thinking'],
    description: 'Design and build software applications, websites, and systems.',
    relatedDegrees: ['Computer Science', 'Software Engineering'],
  },
  {
    careerName: 'Data Scientist',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Mathematics', 'Programming', 'Statistical Analysis', 'Machine Learning'],
    description: 'Analyse large datasets to find patterns and drive data-driven decisions.',
    relatedDegrees: ['Data Science', 'Computer Science'],
  },
  {
    careerName: 'Data Analyst',
    relatedStreams: ['Physical Science', 'ICT', 'Commerce'],
    requiredSkills: ['Mathematics', 'Data Analysis', 'Excel', 'SQL'],
    description: 'Collect, process and analyse data to produce business insights.',
    relatedDegrees: ['Data Science', 'Information Technology', 'Business Management'],
  },
  {
    careerName: 'Web Developer',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Programming', 'Web Development', 'HTML', 'CSS'],
    description: 'Build and maintain websites and web applications.',
    relatedDegrees: ['Computer Science', 'Software Engineering', 'Information Technology'],
  },
  {
    careerName: 'Mobile App Developer',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Programming', 'Problem Solving', 'UI Design'],
    description: 'Develop applications for smartphones and tablets (Android / iOS).',
    relatedDegrees: ['Computer Science', 'Software Engineering'],
  },
  {
    careerName: 'Network Engineer',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Networking', 'Problem Solving', 'System Configuration'],
    description: 'Design, implement, and manage computer networks for organisations.',
    relatedDegrees: ['Network Engineering', 'Information Technology', 'Computer Science'],
  },
  {
    careerName: 'Cybersecurity Analyst',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Networking', 'Security Analysis', 'Problem Solving'],
    description: 'Protect computer systems and networks from cyber threats and attacks.',
    relatedDegrees: ['Cybersecurity', 'Computer Science', 'Network Engineering'],
  },
  {
    careerName: 'Database Administrator',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['SQL', 'Database Management', 'Problem Solving'],
    description: 'Design, maintain, and secure databases that store business data.',
    relatedDegrees: ['Computer Science', 'Information Systems'],
  },
  {
    careerName: 'Machine Learning Engineer',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Programming', 'Mathematics', 'Machine Learning'],
    description: 'Build AI and machine learning models to automate tasks and make predictions.',
    relatedDegrees: ['Data Science', 'Computer Science'],
  },
  {
    careerName: 'IT Project Manager',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Project Management', 'Leadership', 'Communication', 'Problem Solving'],
    description: 'Lead technology projects from planning through delivery.',
    relatedDegrees: ['Information Technology', 'Information Systems', 'Business Management'],
  },
  {
    careerName: 'Cloud Engineer',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Cloud Computing', 'Networking', 'Programming', 'System Configuration', 'DevOps'],
    description: 'Design, build, and manage cloud infrastructure and services on AWS, Azure, or GCP.',
    relatedDegrees: ['Computer Science', 'Information Technology', 'Network Engineering'],
  },
  {
    careerName: 'DevOps Engineer',
    relatedStreams: ['Physical Science', 'ICT'],
    requiredSkills: ['Programming', 'System Configuration', 'DevOps', 'Cloud Computing', 'Networking'],
    description: 'Bridge development and operations to automate deployment, scaling, and management of applications.',
    relatedDegrees: ['Computer Science', 'Software Engineering', 'Information Technology'],
  },
  {
    careerName: 'UI/UX Designer',
    relatedStreams: ['ICT', 'Arts'],
    requiredSkills: ['Design', 'Creativity', 'Prototyping', 'User Research'],
    description: 'Create intuitive and visually appealing user interfaces for digital products.',
    relatedDegrees: ['Graphic Design & Multimedia', 'Computer Science'],
  },

  // ── Engineering careers ───────────────────────────────────────────────────────
  {
    careerName: 'Electrical Engineer',
    relatedStreams: ['Physical Science'],
    requiredSkills: ['Mathematics', 'Physics', 'Circuit Design'],
    description: 'Design and test electrical systems, equipment, and power grids.',
    relatedDegrees: ['Electrical Engineering', 'Electronics & Telecommunication'],
  },
  {
    careerName: 'Mechanical Engineer',
    relatedStreams: ['Physical Science'],
    requiredSkills: ['Mathematics', 'Physics', 'CAD Design', 'Problem Solving'],
    description: 'Design, analyse, and manufacture mechanical devices and systems.',
    relatedDegrees: ['Mechanical Engineering'],
  },
  {
    careerName: 'Civil Engineer',
    relatedStreams: ['Physical Science'],
    requiredSkills: ['Mathematics', 'Physics', 'Structural Analysis', 'Project Management'],
    description: 'Plan and oversee construction of buildings, roads, bridges, and infrastructure.',
    relatedDegrees: ['Civil Engineering'],
  },

  // ── Biological Science / Medical careers ──────────────────────────────────────
  {
    careerName: 'Doctor/Physician',
    relatedStreams: ['Biological Science'],
    requiredSkills: ['Biology', 'Chemistry', 'Patient Care', 'Communication'],
    description: 'Diagnose illness and prescribe treatments to maintain or restore patient health.',
    relatedDegrees: ['Medicine (MBBS)'],
  },
  {
    careerName: 'Pharmacist',
    relatedStreams: ['Biological Science'],
    requiredSkills: ['Chemistry', 'Biology', 'Attention to Detail', 'Drug Knowledge'],
    description: 'Dispense medications and provide guidance on safe and effective drug use.',
    relatedDegrees: ['Pharmacy'],
  },
  {
    careerName: 'Registered Nurse',
    relatedStreams: ['Biological Science'],
    requiredSkills: ['Biology', 'Patient Care', 'Communication', 'Empathy'],
    description: 'Provide healthcare and emotional support to patients in various settings.',
    relatedDegrees: ['Nursing'],
  },
  {
    careerName: 'Biomedical Researcher',
    relatedStreams: ['Biological Science'],
    requiredSkills: ['Biology', 'Chemistry', 'Research', 'Lab Skills'],
    description: 'Conduct experiments to understand diseases and develop new treatments.',
    relatedDegrees: ['Biomedical Science'],
  },
  {
    careerName: 'Agricultural Scientist',
    relatedStreams: ['Biological Science'],
    requiredSkills: ['Biology', 'Research', 'Agriculture'],
    description: 'Improve farming methods and develop crops to increase food production.',
    relatedDegrees: ['Agriculture Science'],
  },

  // ── Commerce careers ─────────────────────────────────────────────────────────
  {
    careerName: 'Accountant',
    relatedStreams: ['Commerce'],
    requiredSkills: ['Accounting', 'Mathematics', 'Financial Analysis', 'Attention to Detail'],
    description: 'Record, analyse, and report a company or individual financial transactions.',
    relatedDegrees: ['Accounting & Finance'],
  },
  {
    careerName: 'Financial Analyst',
    relatedStreams: ['Commerce'],
    requiredSkills: ['Finance', 'Mathematics', 'Data Analysis', 'Economics'],
    description: 'Evaluate financial data to guide investment decisions and business strategy.',
    relatedDegrees: ['Accounting & Finance', 'Economics'],
  },
  {
    careerName: 'Marketing Manager',
    relatedStreams: ['Commerce'],
    requiredSkills: ['Marketing', 'Communication', 'Creativity', 'Strategic Thinking'],
    description: 'Plan and execute campaigns to promote products or services.',
    relatedDegrees: ['Marketing Management', 'Business Management'],
  },
  {
    careerName: 'HR Manager',
    relatedStreams: ['Commerce', 'Arts'],
    requiredSkills: ['Communication', 'Leadership', 'Psychology', 'Problem Solving'],
    description: 'Recruit, develop, and manage employees to build a productive workplace.',
    relatedDegrees: ['Human Resource Management', 'Business Management'],
  },
  {
    careerName: 'Business Analyst',
    relatedStreams: ['Commerce'],
    requiredSkills: ['Analytical Thinking', 'Business Management', 'Communication', 'Problem Solving'],
    description: 'Identify business needs and propose solutions to improve processes.',
    relatedDegrees: ['Business Management', 'Economics'],
  },
  {
    careerName: 'Entrepreneur',
    relatedStreams: ['Commerce'],
    requiredSkills: ['Leadership', 'Business Management', 'Marketing', 'Innovation'],
    description: 'Start and run businesses, taking on financial risk in pursuit of growth.',
    relatedDegrees: ['Business Management', 'Marketing Management'],
  },

  // ── Arts careers ─────────────────────────────────────────────────────────────
  {
    careerName: 'Lawyer',
    relatedStreams: ['Arts', 'Commerce'],
    requiredSkills: ['Logical Reasoning', 'Communication', 'Research', 'Argumentation'],
    description: 'Represent clients in legal matters and provide expert legal advice.',
    relatedDegrees: ['Law (LLB)'],
  },
  {
    careerName: 'Teacher/Educator',
    relatedStreams: ['Arts', 'Commerce'],
    requiredSkills: ['Communication', 'Subject Knowledge', 'Leadership', 'Patience'],
    description: 'Teach and inspire students at schools, colleges, or training institutions.',
    relatedDegrees: ['Education (Teaching)'],
  },
  {
    careerName: 'Journalist',
    relatedStreams: ['Arts'],
    requiredSkills: ['Communication', 'Writing', 'Research', 'Critical Thinking'],
    description: 'Investigate and report news stories for print, broadcast, or digital media.',
    relatedDegrees: ['Mass Communication'],
  },
  {
    careerName: 'Psychologist',
    relatedStreams: ['Arts'],
    requiredSkills: ['Psychology', 'Communication', 'Research', 'Empathy'],
    description: 'Study human behaviour and help people overcome mental health challenges.',
    relatedDegrees: ['Psychology'],
  },
  {
    careerName: 'Social Worker',
    relatedStreams: ['Arts'],
    requiredSkills: ['Communication', 'Empathy', 'Problem Solving', 'Research'],
    description: 'Support individuals and communities facing social, economic, or personal difficulties.',
    relatedDegrees: ['Social Sciences'],
  },
  {
    careerName: 'Graphic Designer',
    relatedStreams: ['ICT', 'Arts'],
    requiredSkills: ['Design', 'Creativity', 'Adobe Photoshop', 'Visual Communication'],
    description: 'Create visual content — logos, posters, websites — to communicate ideas.',
    relatedDegrees: ['Graphic Design & Multimedia'],
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN: connect then seed
// ═══════════════════════════════════════════════════════════════════════════════
async function seed() {
  try {
    await mongoose.connect(MONGO_URI, { dbName: DB_NAME });
    console.log('✅ Connected to MongoDB:', DB_NAME);

    // Clear only the new collections (does NOT touch existing University docs)
    await Degree.deleteMany({});
    await Career.deleteMany({});
    console.log('🗑️  Cleared DegreeProgram and CareerPath collections');

    // Insert degree programs
    await Degree.insertMany(degreePrograms);
    console.log(`✔ Seeded ${degreePrograms.length} degree programs`);

    // Insert career paths
    await Career.insertMany(careerPaths);
    console.log(`✔ Seeded ${careerPaths.length} career paths`);

    // Update universities — add availablePrograms to existing docs, or insert new ones
    for (const u of universities) {
      const existing = await Uni.findOne({ name: u.name });
      if (existing) {
        // Merge available programs (avoid duplicates)
        const merged = [...new Set([...(existing.availablePrograms || []), ...u.availablePrograms])];
        await Uni.updateOne({ name: u.name }, { $set: { availablePrograms: merged, type: u.type, district: u.district } });
        console.log(`  ↺  Updated: ${u.name}`);
      } else {
        await Uni.create(u);
        console.log(`  +  Created: ${u.name}`);
      }
    }

    console.log('\n🎉 Seed complete!');
    console.log(`   Universities : ${universities.length}`);
    console.log(`   DegreePrograms: ${degreePrograms.length}`);
    console.log(`   CareerPaths  : ${careerPaths.length}`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
