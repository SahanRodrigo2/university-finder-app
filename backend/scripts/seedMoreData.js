/**
 * Seed: Add more Sri Lankan universities (government + private) with full
 * availablePrograms arrays so the recommendation engine can match them to student profiles.
 * Also adds more career entries.
 *
 * Run: node scripts/seedMoreData.js
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { University } from '../src/models/University.js';
import { Career } from '../src/models/Career.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

// ─────────────────────────────────────────────────────────────────────────────
// ADDITIONAL GOVERNMENT UNIVERSITIES
// ─────────────────────────────────────────────────────────────────────────────
const additionalGovtUniversities = [
  {
    name: 'University of Peradeniya',
    type: 'Government',
    location: 'Peradeniya',
    district: 'Kandy',
    country: 'Sri Lanka',
    website: 'https://www.pdn.ac.lk',
    description: 'One of Sri Lanka\'s most prestigious universities, set within a beautiful 600-acre botanical garden campus. Renowned for engineering, agriculture, medicine, veterinary science, and arts. Ranked among the top universities in South Asia.',
    contactEmail: 'info@pdn.ac.lk',
    phone: '+94812388301',
    established: 1942,
    ranking: { national: 2, international: 901 },
    facilities: ['State-of-the-art Labs', 'Botanical Gardens', 'Teaching Hospital', 'Library', 'Hostels', 'Sports Complex', 'Research Centers'],
    accreditations: ['UGC Sri Lanka', 'SLQF'],
    streams: ['Engineering', 'Medicine', 'Agriculture', 'Science', 'Arts', 'Veterinary'],
    cutoffZScore: { science: 1.85, commerce: 1.65, arts: 1.55 },
    tuitionFees: { local: { min: 0, max: 0, currency: 'LKR' } },
    scholarshipsAvailable: true,
    totalStudents: 12000,
    averageRating: 4.8,
    ratingCount: 220,
    availablePrograms: [
      'BSc Engineering', 'BSc Civil Engineering', 'BSc Electrical Engineering', 'BSc Mechanical Engineering',
      'BSc Computer Engineering', 'MBBS', 'BSc Nursing', 'BSc Agriculture', 'BSc Food Science',
      'BSc Veterinary Science', 'BA Economics', 'BA Mass Communication', 'BA Sinhala', 'BA English',
      'BSc Mathematics', 'BSc Statistics', 'BSc Physics', 'BSc Chemistry', 'BSc Biochemistry',
      'LLB Law', 'BA Management', 'BSc Quantity Surveying',
    ],
  },
  {
    name: 'University of Peradeniya - Faculty of Management',
    type: 'Government',
    location: 'Peradeniya',
    district: 'Kandy',
    country: 'Sri Lanka',
    website: 'https://www.mgt.pdn.ac.lk',
    description: 'Faculty of Management of University of Peradeniya offering top-ranked BBA, MBA, and management degrees.',
    contactEmail: 'mgt@pdn.ac.lk',
    phone: '+94812388310',
    established: 1990,
    ranking: { national: 2, international: 901 },
    facilities: ['Computer Labs', 'Library', 'Lecture Halls', 'Seminar Rooms'],
    accreditations: ['UGC Sri Lanka', 'SLQF'],
    streams: ['Commerce', 'Business'],
    cutoffZScore: { commerce: 1.6, arts: 1.4 },
    tuitionFees: { local: { min: 0, max: 0, currency: 'LKR' } },
    scholarshipsAvailable: true,
    totalStudents: 3000,
    averageRating: 4.6,
    ratingCount: 90,
    availablePrograms: [
      'BBA Business Administration', 'BBA Accounting', 'BBA Finance', 'BBA Marketing',
      'BBA Human Resource Management', 'BBA Operations Management', 'MBA', 'MSc Finance',
    ],
  },
  {
    name: 'University of Visual and Performing Arts (UVPA)',
    type: 'Government',
    location: 'Colombo',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.vpa.ac.lk',
    description: 'Sri Lanka\'s only dedicated arts university, offering degrees in fine arts, music, dance, drama, design, and film. Produces the country\'s top creative professionals and artists.',
    contactEmail: 'info@vpa.ac.lk',
    phone: '+94112693490',
    established: 2001,
    ranking: { national: 16, international: 3001 },
    facilities: ['Art Studios', 'Performance Halls', 'Recording Studios', 'Film Labs', 'Dance Studios'],
    accreditations: ['UGC Sri Lanka', 'SLQF'],
    streams: ['Arts'],
    cutoffZScore: { arts: 1.0 },
    tuitionFees: { local: { min: 0, max: 0, currency: 'LKR' } },
    scholarshipsAvailable: true,
    totalStudents: 2500,
    averageRating: 4.4,
    ratingCount: 75,
    availablePrograms: [
      'BA Fine Arts', 'BA Music', 'BA Dance', 'BA Drama', 'BA Film', 'BDes Graphic Design',
      'BA Photography', 'BDes Fashion Design', 'BA Art History', 'BA Mass Media',
    ],
  },
  {
    name: 'Rajarata University of Sri Lanka',
    type: 'Government',
    location: 'Mihintale',
    district: 'Anuradhapura',
    country: 'Sri Lanka',
    website: 'https://www.rjt.ac.lk',
    description: 'Located in the ancient city of Mihintale, Rajarata University is committed to serving the North Central Province. Known for its programs in agriculture, management, applied science, and social sciences.',
    contactEmail: 'info@rjt.ac.lk',
    phone: '+94252266441',
    established: 1996,
    ranking: { national: 9, international: 1701 },
    facilities: ['Agriculture Research Farm', 'Library', 'Computer Labs', 'Hostels', 'Sports Complex'],
    accreditations: ['UGC Sri Lanka', 'SLQF'],
    streams: ['Agriculture', 'Science', 'Commerce', 'Arts'],
    cutoffZScore: { science: 1.3, commerce: 1.2, arts: 1.1 },
    tuitionFees: { local: { min: 0, max: 0, currency: 'LKR' } },
    scholarshipsAvailable: true,
    totalStudents: 6500,
    averageRating: 4.1,
    ratingCount: 80,
    availablePrograms: [
      'BSc Agriculture', 'BSc Food Technology', 'BSc Animal Science', 'BSc Agricultural Economics',
      'BBA Management', 'BBA Accounting', 'BA Social Sciences', 'BSc Applied Science',
      'BSc Information Technology', 'BSc Environmental Science',
    ],
  },
  {
    name: 'Wayamba University of Sri Lanka',
    type: 'Government',
    location: 'Kuliyapitiya',
    district: 'Kurunegala',
    country: 'Sri Lanka',
    website: 'https://www.wyb.ac.lk',
    description: 'Wayamba University offers programs in livestock and avian sciences, agriculture, computing and technology, and business management. Plays a key role in developing the North Western Province.',
    contactEmail: 'info@wyb.ac.lk',
    phone: '+94372281750',
    established: 1999,
    ranking: { national: 10, international: 1751 },
    facilities: ['Livestock Farm', 'IT Labs', 'Library', 'Hostels', 'Sports Grounds'],
    accreditations: ['UGC Sri Lanka', 'SLQF'],
    streams: ['Agriculture', 'Science', 'Technology', 'Commerce'],
    cutoffZScore: { science: 1.2, commerce: 1.1, arts: 1.0 },
    tuitionFees: { local: { min: 0, max: 0, currency: 'LKR' } },
    scholarshipsAvailable: true,
    totalStudents: 5500,
    averageRating: 4.0,
    ratingCount: 70,
    availablePrograms: [
      'BSc Livestock Technology', 'BSc Agribusiness Management', 'BSc Food Science',
      'BSc Information Technology', 'BSc Computing', 'BBA Business Management',
      'BBA Accountancy', 'BSc Environmental Science', 'BSc Agriculture',
    ],
  },
  {
    name: 'South Eastern University of Sri Lanka',
    type: 'Government',
    location: 'Oluvil',
    district: 'Ampara',
    country: 'Sri Lanka',
    website: 'https://www.seu.ac.lk',
    description: 'Serving the Eastern and South Eastern regions, this university offers programs in arts, science, commerce, engineering technology, and Islamic studies. Committed to regional development.',
    contactEmail: 'info@seu.ac.lk',
    phone: '+94672255048',
    established: 1996,
    ranking: { national: 12, international: 1850 },
    facilities: ['Science Labs', 'Library', 'Computer Labs', 'Hostels', 'Mosque'],
    accreditations: ['UGC Sri Lanka', 'SLQF'],
    streams: ['Science', 'Arts', 'Engineering', 'Commerce'],
    cutoffZScore: { science: 1.2, commerce: 1.1, arts: 1.0 },
    tuitionFees: { local: { min: 0, max: 0, currency: 'LKR' } },
    scholarshipsAvailable: true,
    totalStudents: 5000,
    averageRating: 4.0,
    ratingCount: 65,
    availablePrograms: [
      'BSc Engineering Technology', 'BSc Computer Science', 'BSc Mathematics',
      'BA Islamic Studies', 'BA Arabic', 'BA Economics', 'BBA Commerce',
      'BSc Agriculture', 'BSc Physics', 'BSc Chemistry',
    ],
  },
  {
    name: 'Uva Wellassa University',
    type: 'Government',
    location: 'Badulla',
    district: 'Badulla',
    country: 'Sri Lanka',
    website: 'https://www.uwu.ac.lk',
    description: 'A specialized university focused on value addition and applied sciences, particularly in tea, rubber, coconut, export agriculture, and tourism. Unique programs preparing graduates for Sri Lanka\'s key export industries.',
    contactEmail: 'info@uwu.ac.lk',
    phone: '+94552223344',
    established: 2005,
    ranking: { national: 13, international: 2001 },
    facilities: ['Tea Processing Lab', 'Rubber Tech Center', 'Tourism Training', 'IT Labs', 'Library'],
    accreditations: ['UGC Sri Lanka', 'SLQF'],
    streams: ['Agriculture', 'Science', 'Business', 'Technology'],
    cutoffZScore: { science: 1.1, commerce: 1.0, arts: 0.9 },
    tuitionFees: { local: { min: 0, max: 0, currency: 'LKR' } },
    scholarshipsAvailable: true,
    totalStudents: 4000,
    averageRating: 4.1,
    ratingCount: 60,
    availablePrograms: [
      'BSc Tea Technology', 'BSc Rubber Technology', 'BSc Coconut Technology',
      'BSc Export Agriculture', 'BSc Animal Science', 'BSc Tourism', 'BBA Entrepreneurship',
      'BSc Computer Science', 'BSc Food Science',
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// ADDITIONAL PRIVATE UNIVERSITIES
// ─────────────────────────────────────────────────────────────────────────────
const additionalPrivateUniversities = [
  {
    name: 'Horizon Campus',
    type: 'Private',
    location: 'Malabe',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.horizoncampus.edu.lk',
    description: 'Affiliated with the University of Bedfordshire UK, Horizon Campus offers quality British degree programs in business, computing, hospitality, and nursing. Modern facilities with strong focus on employability, industry internships, and international exposure.',
    contactEmail: 'info@horizoncampus.edu.lk',
    phone: '+94112639639',
    established: 2011,
    ranking: { national: 15, international: 2601 },
    facilities: ['Modern Classrooms', 'IT Labs', 'Library', 'Student Lounge', 'Career Center', 'Cafeteria'],
    accreditations: ['UGC Sri Lanka', 'University of Bedfordshire UK', 'BCS UK'],
    streams: ['Business', 'Technology', 'Commerce'],
    cutoffZScore: { science: 0.6, commerce: 0.5, arts: 0.4 },
    tuitionFees: {
      local: { min: 1300000, max: 2400000, currency: 'LKR' },
      international: { min: 7000, max: 12000, currency: 'USD' },
    },
    scholarshipsAvailable: true,
    totalStudents: 2500,
    averageRating: 4.2,
    ratingCount: 70,
    availablePrograms: [
      'BSc Computing', 'BSc Software Engineering', 'BSc Computer Networks',
      'BSc Business Information Systems', 'BBA Business Administration', 'BBA Marketing',
      'BBA Human Resource Management', 'BBA Finance and Accounting', 'BBA International Business',
      'BSc Hospitality Management', 'BSc Tourism Management',
      'BSc Nursing', 'BSc Biomedical Science', 'MBA',
    ],
  },
  {
    name: 'SLIIT (Sri Lanka Institute of Information Technology)',
    type: 'Private',
    location: 'Malabe',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.sliit.lk',
    description: 'One of Sri Lanka\'s premier IT and engineering institutes with over 13,000 students. Offers internationally recognized degrees with strong industry connections. Known for producing highly skilled IT professionals, engineers, and entrepreneurs.',
    contactEmail: 'info@sliit.lk',
    phone: '+94112413800',
    established: 1999,
    ranking: { national: 10, international: 2101 },
    facilities: ['IT Labs', 'Engineering Labs', 'Library', 'Sports Complex', 'Cafeteria', 'Innovation Center', 'Startup Hub'],
    accreditations: ['UGC Sri Lanka', 'BCS UK', 'IET UK', 'IESL'],
    streams: ['Technology', 'Engineering', 'Business'],
    cutoffZScore: { science: 0.9, commerce: 0.8, arts: 0.7 },
    tuitionFees: {
      local: { min: 1200000, max: 2800000, currency: 'LKR' },
      international: { min: 7000, max: 14000, currency: 'USD' },
    },
    scholarshipsAvailable: true,
    totalStudents: 13000,
    averageRating: 4.5,
    ratingCount: 160,
    availablePrograms: [
      'BSc Information Technology', 'BSc Computer Science', 'BSc Software Engineering',
      'BSc Data Science', 'BSc Cyber Security', 'BSc Artificial Intelligence',
      'BSc Computer Engineering', 'BSc Electronic Engineering', 'BSc Electrical Engineering',
      'BSc Civil Engineering', 'BSc Quantity Surveying', 'BBA Business Management',
      'BBA Finance', 'BBA Marketing', 'BSc Business Analytics', 'MBA', 'MSc Data Science',
      'BSc Information Systems', 'BSc Network Engineering',
    ],
  },
  {
    name: 'NSBM Green University',
    type: 'Private',
    location: 'Homagama',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.nsbm.ac.lk',
    description: 'Sri Lanka\'s first green university offering world-class education in business, computing, engineering, and science. Features sustainable architecture, modern facilities, and strong industry partnerships. UK degree programs from Plymouth University.',
    contactEmail: 'info@nsbm.ac.lk',
    phone: '+94117544544',
    established: 2001,
    ranking: { national: 9, international: 2001 },
    facilities: ['Modern Labs', 'Smart Classrooms', 'Sports Complex', 'Hostel', 'Innovation Hub', 'Green Campus', 'Cafeteria'],
    accreditations: ['UGC Sri Lanka', 'Plymouth University UK', 'BCS UK'],
    streams: ['Business', 'Technology', 'Engineering', 'Science'],
    cutoffZScore: { science: 1.0, commerce: 0.9, arts: 0.8 },
    tuitionFees: {
      local: { min: 1500000, max: 3000000, currency: 'LKR' },
      international: { min: 8000, max: 15000, currency: 'USD' },
    },
    scholarshipsAvailable: true,
    totalStudents: 14000,
    averageRating: 4.6,
    ratingCount: 180,
    availablePrograms: [
      'BSc Computing', 'BSc Computer Science', 'BSc Software Engineering',
      'BSc Data Science', 'BSc Cyber Security', 'BSc IT Management',
      'BSc Electrical Engineering', 'BSc Mechanical Engineering', 'BSc Civil Engineering',
      'BEng Engineering', 'BBA Business Management', 'BBA Accounting and Finance',
      'BBA Marketing', 'BBA Human Resource Management', 'BBA International Business',
      'BSc Psychology', 'BSc Quantity Surveying', 'MBA', 'MSc Cyber Security',
    ],
  },
  {
    name: 'Informatics Institute of Technology (IIT)',
    type: 'Private',
    location: 'Colombo 06',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.iit.ac.lk',
    description: 'Established in 1990, IIT is a pioneer in IT education in Sri Lanka, affiliated with University of Westminster UK. Offers quality education in computing, business, and engineering with a strong focus on practical skills and employability.',
    contactEmail: 'info@iit.ac.lk',
    phone: '+94112357777',
    established: 1990,
    ranking: { national: 11, international: 2201 },
    facilities: ['Computer Labs', 'Library', 'Innovation Lab', 'Student Lounge', 'Cafeteria'],
    accreditations: ['UGC Sri Lanka', 'University of Westminster UK', 'BCS UK'],
    streams: ['Technology', 'Business', 'Engineering'],
    cutoffZScore: { science: 0.8, commerce: 0.7, arts: 0.6 },
    tuitionFees: {
      local: { min: 1300000, max: 2500000, currency: 'LKR' },
      international: { min: 7500, max: 13000, currency: 'USD' },
    },
    scholarshipsAvailable: true,
    totalStudents: 6000,
    averageRating: 4.4,
    ratingCount: 120,
    availablePrograms: [
      'BSc Computing', 'BSc Software Engineering', 'BSc Computer Networks',
      'BSc Information Systems', 'BSc Data Analytics', 'BSc Cyber Security',
      'BEng Electronics', 'BEng Electrical Engineering', 'BBA Business Computing',
      'BBA Business Management', 'BBA Marketing', 'BSc Business Information Systems', 'MBA',
    ],
  },
  {
    name: 'American National College (ANC)',
    type: 'Private',
    location: 'Colombo',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.anc.edu.lk',
    description: 'Offers American-standard education with affiliations to US universities. Programs in business, IT, healthcare, and management. Strong focus on leadership, critical thinking, and global employability.',
    contactEmail: 'info@anc.edu.lk',
    phone: '+94112682222',
    established: 2005,
    ranking: { national: 18, international: 2800 },
    facilities: ['Modern Classrooms', 'Computer Labs', 'Library', 'Student Center'],
    accreditations: ['UGC Sri Lanka', 'ACBSP USA'],
    streams: ['Business', 'Technology', 'Commerce'],
    cutoffZScore: { science: 0.6, commerce: 0.5, arts: 0.4 },
    tuitionFees: {
      local: { min: 1400000, max: 2600000, currency: 'LKR' },
      international: { min: 8000, max: 15000, currency: 'USD' },
    },
    scholarshipsAvailable: true,
    totalStudents: 2000,
    averageRating: 4.1,
    ratingCount: 55,
    availablePrograms: [
      'BBA Business Administration', 'BBA Finance', 'BBA Marketing', 'BBA Management',
      'BSc Information Technology', 'BSc Computer Science', 'BSc Healthcare Management',
      'BSc Nursing', 'BBA Human Resource Management', 'MBA',
    ],
  },
  {
    name: 'Sri Lanka Institute of Advanced Technological Education (SLIATE)',
    type: 'Government',
    location: 'Colombo',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.sliate.ac.lk',
    description: 'A government institution offering Higher National Diplomas (HND) and degree programs in technology, business, and engineering. ATIs across the country provide accessible technical education for all districts.',
    contactEmail: 'info@sliate.ac.lk',
    phone: '+94112555000',
    established: 1992,
    ranking: { national: 17, international: 2900 },
    facilities: ['Tech Labs', 'Computer Centers', 'Library', 'Workshop'],
    accreditations: ['UGC Sri Lanka', 'TVEC'],
    streams: ['Technology', 'Engineering', 'Business', 'Commerce'],
    cutoffZScore: { science: 0.8, commerce: 0.7, arts: 0.6 },
    tuitionFees: { local: { min: 0, max: 100000, currency: 'LKR' } },
    scholarshipsAvailable: true,
    totalStudents: 15000,
    averageRating: 4.0,
    ratingCount: 110,
    availablePrograms: [
      'HND Engineering Technology', 'HND Civil Engineering', 'HND Electrical Engineering',
      'HND Mechanical Engineering', 'HND IT and Computing', 'HND Software Engineering',
      'HND Business Management', 'HND Accounting', 'HND Marketing',
      'HND Quantity Surveying', 'HND Computer Networking',
    ],
  },
  {
    name: 'APIIT (Asia Pacific Institute of Information Technology)',
    type: 'Private',
    location: 'Colombo 03',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.apiit.lk',
    description: 'Part of the Asia Pacific University network, APIIT offers British degrees from Staffordshire University. Specializes in computing, business, and law with a strong emphasis on innovation and entrepreneurship.',
    contactEmail: 'info@apiit.lk',
    phone: '+94112386000',
    established: 2000,
    ranking: { national: 14, international: 2501 },
    facilities: ['Computer Labs', 'Library', 'Innovation Hub', 'Student Center', 'Cafeteria'],
    accreditations: ['UGC Sri Lanka', 'Staffordshire University UK', 'BCS UK'],
    streams: ['Technology', 'Business', 'Law'],
    cutoffZScore: { science: 0.7, commerce: 0.6, arts: 0.5 },
    tuitionFees: {
      local: { min: 1400000, max: 2700000, currency: 'LKR' },
      international: { min: 8000, max: 14000, currency: 'USD' },
    },
    scholarshipsAvailable: true,
    totalStudents: 4000,
    averageRating: 4.3,
    ratingCount: 85,
    availablePrograms: [
      'BSc Computing', 'BSc Software Engineering', 'BSc Computer Games Technology',
      'BSc Information Technology', 'BSc Cyber Security', 'BSc Data Analytics',
      'BBA Business Management', 'BBA Finance', 'BBA Marketing', 'BBA Accounting',
      'LLB Law', 'MBA', 'MSc Computing',
    ],
  },
  {
    name: 'Sri Lanka Technological Campus (SLTC)',
    type: 'Private',
    location: 'Padukka',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.sltc.ac.lk',
    description: 'A technology-focused university offering innovative degree programs in engineering, computing, and design. Features strong industry linkages, modern labs, and entrepreneurship development programs.',
    contactEmail: 'info@sltc.ac.lk',
    phone: '+94112234567',
    established: 2011,
    ranking: { national: 16, international: 2700 },
    facilities: ['Engineering Labs', 'Design Studios', 'IT Centers', 'Library', 'Hostel', 'Cafeteria'],
    accreditations: ['UGC Sri Lanka', 'IESL', 'BCS UK'],
    streams: ['Engineering', 'Technology', 'Business'],
    cutoffZScore: { science: 0.8, commerce: 0.7, arts: 0.5 },
    tuitionFees: {
      local: { min: 1200000, max: 2500000, currency: 'LKR' },
      international: { min: 7000, max: 13000, currency: 'USD' },
    },
    scholarshipsAvailable: true,
    totalStudents: 5000,
    averageRating: 4.2,
    ratingCount: 90,
    availablePrograms: [
      'BSc Software Engineering', 'BSc Computer Science', 'BSc Information Technology',
      'BSc Electrical Engineering', 'BSc Mechanical Engineering', 'BSc Civil Engineering',
      'BSc Data Science', 'BSc Industrial Engineering', 'BDes Product Design',
      'BBA Business Management', 'MBA',
    ],
  },
  {
    name: 'KIU - KDU - General Sir John Kotelawala Defence University',
    type: 'Government',
    location: 'Ratmalana',
    district: 'Colombo',
    country: 'Sri Lanka',
    website: 'https://www.kdu.ac.lk',
    description: 'A national university offering civilian and defense degree programs. Highly regarded for engineering, computing, management, law, and allied health sciences. Known for discipline, leadership development, and academic excellence.',
    contactEmail: 'kdu@kdu.ac.lk',
    phone: '+94112635386',
    established: 1981,
    ranking: { national: 8, international: 1900 },
    facilities: ['Engineering Labs', 'Medical Facilities', 'Sports Complex', 'Library', 'Hostels', 'Research Centers'],
    accreditations: ['UGC Sri Lanka', 'SLQF', 'IESL'],
    streams: ['Engineering', 'Technology', 'Law', 'Medicine', 'Commerce', 'Science'],
    cutoffZScore: { science: 1.4, commerce: 1.2, arts: 1.1 },
    tuitionFees: { local: { min: 0, max: 0, currency: 'LKR' } },
    scholarshipsAvailable: true,
    totalStudents: 8000,
    averageRating: 4.5,
    ratingCount: 130,
    availablePrograms: [
      'BSc Engineering', 'BSc Computer Science', 'BSc Information Technology',
      'BSc Electrical Engineering', 'BSc Civil Engineering', 'BSc Mechanical Engineering',
      'MBBS', 'BSc Nursing', 'BSc Physiotherapy', 'LLB Law', 'BBA Management',
      'BBA Finance', 'BA Defense Studies', 'BSc Quantity Surveying',
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// ADDITIONAL CAREERS
// ─────────────────────────────────────────────────────────────────────────────
const additionalCareers = [
  {
    title: 'Data Scientist',
    category: 'Technology',
    description: 'Analyse large datasets to extract insights, build predictive models, and support data-driven decision making in organisations.',
    averageSalary: { junior: 120000, mid: 200000, senior: 350000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 35,
    requiredSkills: ['Python', 'Machine Learning', 'SQL', 'Statistics', 'Data Visualization', 'TensorFlow'],
    preferredSkills: ['R', 'Spark', 'Tableau', 'Deep Learning', 'NLP'],
    requiredDegrees: ['BSc Data Science', 'BSc Mathematics', 'BSc Statistics', 'BSc Computer Science', 'BSc Information Technology'],
    experienceRequired: 1,
    certifications: ['IBM Data Science', 'Google Data Analytics', 'Coursera Data Science'],
    jobOpenings: 850,
    workEnvironment: ['Office', 'Remote'],
  },
  {
    title: 'Cybersecurity Analyst',
    category: 'Technology',
    description: 'Protect organisations from cyber threats, conduct vulnerability assessments, and implement security measures to safeguard information systems.',
    averageSalary: { junior: 110000, mid: 190000, senior: 330000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 32,
    requiredSkills: ['Network Security', 'Penetration Testing', 'SIEM Tools', 'Python', 'Linux', 'Cryptography'],
    preferredSkills: ['CEH', 'CISSP', 'Splunk', 'Ethical Hacking'],
    requiredDegrees: ['BSc Cyber Security', 'BSc Computer Science', 'BSc Information Technology', 'BSc Network Engineering'],
    experienceRequired: 1,
    certifications: ['CEH', 'CompTIA Security+', 'CISSP', 'CISM'],
    jobOpenings: 620,
    workEnvironment: ['Office', 'Remote'],
  },
  {
    title: 'Cloud Engineer',
    category: 'Technology',
    description: 'Design, implement and manage cloud computing infrastructure on platforms like AWS, Azure, and Google Cloud for scalable enterprise systems.',
    averageSalary: { junior: 115000, mid: 210000, senior: 370000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 38,
    requiredSkills: ['AWS', 'Azure', 'DevOps', 'Docker', 'Kubernetes', 'Linux', 'Terraform'],
    preferredSkills: ['GCP', 'CI/CD', 'Python', 'Ansible'],
    requiredDegrees: ['BSc Computer Science', 'BSc Information Technology', 'BSc Software Engineering', 'BSc Network Engineering'],
    experienceRequired: 1,
    certifications: ['AWS Solutions Architect', 'Azure Administrator', 'Google Cloud Engineer'],
    jobOpenings: 760,
    workEnvironment: ['Office', 'Remote'],
  },
  {
    title: 'AI / Machine Learning Engineer',
    category: 'Technology',
    description: 'Build and deploy artificial intelligence and machine learning systems. Develop algorithms for automation, prediction, and intelligent decision making.',
    averageSalary: { junior: 130000, mid: 230000, senior: 420000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 42,
    requiredSkills: ['Python', 'TensorFlow', 'PyTorch', 'Mathematics', 'Statistics', 'Deep Learning'],
    preferredSkills: ['NLP', 'Computer Vision', 'Keras', 'MLOps', 'Reinforcement Learning'],
    requiredDegrees: ['BSc Artificial Intelligence', 'BSc Computer Science', 'BSc Data Science', 'BSc Mathematics'],
    experienceRequired: 1,
    certifications: ['AWS Machine Learning', 'Google TensorFlow Developer', 'Coursera Deep Learning'],
    jobOpenings: 680,
    workEnvironment: ['Office', 'Remote'],
  },
  {
    title: 'Digital Marketing Specialist',
    category: 'Business',
    description: 'Plan and execute online marketing campaigns across social media, SEO, SEM, and email platforms to drive brand awareness and business growth.',
    averageSalary: { junior: 60000, mid: 110000, senior: 200000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 25,
    requiredSkills: ['SEO', 'Google Ads', 'Social Media Marketing', 'Content Creation', 'Analytics', 'Email Marketing'],
    preferredSkills: ['Video Marketing', 'Photoshop', 'Copywriting', 'CRM Tools'],
    requiredDegrees: ['BBA Marketing', 'BBA Business Administration', 'BA Mass Communication', 'BA Media Studies'],
    experienceRequired: 0,
    certifications: ['Google Digital Marketing', 'Facebook Blueprint', 'HubSpot Marketing'],
    jobOpenings: 1200,
    workEnvironment: ['Office', 'Remote', 'Hybrid'],
  },
  {
    title: 'Civil Engineer',
    category: 'Engineering',
    description: 'Design, plan, and supervise construction of infrastructure projects including roads, bridges, buildings, water systems, and urban developments.',
    averageSalary: { junior: 80000, mid: 150000, senior: 280000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 20,
    requiredSkills: ['AutoCAD', 'Structural Analysis', 'Project Management', 'Surveying', 'Concrete Technology'],
    preferredSkills: ['MS Project', 'Revit', 'GIS', 'Primavera'],
    requiredDegrees: ['BSc Civil Engineering', 'BSc Engineering', 'BSc Quantity Surveying'],
    experienceRequired: 1,
    certifications: ['IESL Membership', 'PMP', 'CIOB'],
    jobOpenings: 950,
    workEnvironment: ['Field', 'Office'],
  },
  {
    title: 'Mechanical Engineer',
    category: 'Engineering',
    description: 'Design and develop mechanical systems, machinery, and energy equipment. Work in manufacturing, automotive, aerospace, and energy sectors.',
    averageSalary: { junior: 75000, mid: 140000, senior: 260000, currency: 'LKR' },
    demandLevel: 'Medium',
    growthRate: 18,
    requiredSkills: ['SolidWorks', 'AutoCAD', 'Thermodynamics', 'Manufacturing Processes', 'MATLAB'],
    preferredSkills: ['ANSYS', 'PLC Programming', 'Lean Manufacturing', 'Six Sigma'],
    requiredDegrees: ['BSc Mechanical Engineering', 'BSc Engineering', 'BSc Industrial Engineering'],
    experienceRequired: 1,
    certifications: ['IESL Membership', 'Six Sigma Green Belt', 'Lean Manufacturing'],
    jobOpenings: 680,
    workEnvironment: ['Factory', 'Office', 'Field'],
  },
  {
    title: 'Electrical Engineer',
    category: 'Engineering',
    description: 'Design, develop, and maintain electrical systems including power distribution, control systems, electronics, and renewable energy installations.',
    averageSalary: { junior: 80000, mid: 150000, senior: 270000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 22,
    requiredSkills: ['Circuit Design', 'MATLAB', 'AutoCAD Electrical', 'PLC Programming', 'Power Systems'],
    preferredSkills: ['Renewable Energy', 'IoT', 'Embedded Systems', 'SCADA'],
    requiredDegrees: ['BSc Electrical Engineering', 'BSc Computer Engineering', 'BSc Electronic Engineering'],
    experienceRequired: 1,
    certifications: ['IESL Membership', 'IEEE Certifications'],
    jobOpenings: 720,
    workEnvironment: ['Factory', 'Office', 'Field'],
  },
  {
    title: 'Chartered Accountant',
    category: 'Finance',
    description: 'Provide expert financial advice, audit services, tax planning, and financial reporting for businesses and individuals. The most respected finance credential in Sri Lanka.',
    averageSalary: { junior: 90000, mid: 180000, senior: 350000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 20,
    requiredSkills: ['Financial Reporting', 'Taxation', 'Auditing', 'IFRS', 'Excel', 'ERP Systems'],
    preferredSkills: ['CIMA', 'SAP', 'QuickBooks', 'Corporate Finance'],
    requiredDegrees: ['BBA Accounting', 'BBA Finance', 'BSc Business Administration', 'BBA Business Management'],
    experienceRequired: 2,
    certifications: ['CA Sri Lanka', 'ACCA', 'CIMA', 'CMA'],
    jobOpenings: 1100,
    workEnvironment: ['Office'],
  },
  {
    title: 'Graphic Designer',
    category: 'Creative',
    description: 'Create visual concepts, logos, branding materials, and digital designs for print, web, and social media using creative tools and design principles.',
    averageSalary: { junior: 50000, mid: 90000, senior: 160000, currency: 'LKR' },
    demandLevel: 'Medium',
    growthRate: 18,
    requiredSkills: ['Adobe Photoshop', 'Adobe Illustrator', 'InDesign', 'Typography', 'Color Theory'],
    preferredSkills: ['After Effects', 'Figma', 'UI/UX Design', 'Motion Graphics'],
    requiredDegrees: ['BDes Graphic Design', 'BA Fine Arts', 'BA Mass Media', 'BA Communication'],
    experienceRequired: 0,
    certifications: ['Adobe Certified Expert', 'Google UX Design'],
    jobOpenings: 780,
    workEnvironment: ['Office', 'Remote', 'Freelance'],
  },
  {
    title: 'Hotel Manager',
    category: 'Hospitality',
    description: 'Oversee all operations of hotels and resorts including guest services, food and beverage, housekeeping, and revenue management to ensure exceptional guest experiences.',
    averageSalary: { junior: 70000, mid: 130000, senior: 250000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 22,
    requiredSkills: ['Guest Relations', 'Revenue Management', 'Team Leadership', 'F&B Management', 'Property Management Systems'],
    preferredSkills: ['Yield Management', 'Event Planning', 'Foreign Languages'],
    requiredDegrees: ['BSc Hospitality Management', 'BSc Tourism Management', 'BBA Hotel Management'],
    experienceRequired: 2,
    certifications: ['Hospitality Management Certificate', 'Revenue Management Certificate'],
    jobOpenings: 850,
    workEnvironment: ['Hotel', 'Resort'],
  },
  {
    title: 'Agricultural Scientist',
    category: 'Agriculture',
    description: 'Research and develop improved farming methods, crop varieties, and sustainable agricultural practices to increase food production and rural livelihoods.',
    averageSalary: { junior: 65000, mid: 110000, senior: 190000, currency: 'LKR' },
    demandLevel: 'Medium',
    growthRate: 16,
    requiredSkills: ['Crop Science', 'Soil Science', 'Research Methods', 'GIS', 'Agronomy'],
    preferredSkills: ['Organic Farming', 'Precision Agriculture', 'Hydroponics', 'Data Analysis'],
    requiredDegrees: ['BSc Agriculture', 'BSc Food Science', 'BSc Agricultural Economics', 'BSc Plant Science'],
    experienceRequired: 1,
    certifications: ['Professional Agronomist', 'Organic Farming Certification'],
    jobOpenings: 500,
    workEnvironment: ['Field', 'Laboratory', 'Office'],
  },
  {
    title: 'Quantity Surveyor',
    category: 'Construction',
    description: 'Manage project budgets, cost planning, procurement, and financial control for construction and infrastructure projects.',
    averageSalary: { junior: 75000, mid: 140000, senior: 260000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 22,
    requiredSkills: ['Cost Estimation', 'Bill of Quantities', 'Contract Management', 'AutoCAD', 'MS Excel'],
    preferredSkills: ['BIM', 'Revit', 'Construction Law', 'Risk Management'],
    requiredDegrees: ['BSc Quantity Surveying', 'BSc Civil Engineering', 'HND Quantity Surveying'],
    experienceRequired: 1,
    certifications: ['IQSSL', 'RICS', 'CIOB'],
    jobOpenings: 680,
    workEnvironment: ['Site', 'Office'],
  },
  {
    title: 'Biotechnology Researcher',
    category: 'Science',
    description: 'Conduct research in biological systems to develop new products, medicines, agricultural improvements, and industrial processes using modern biotechnological methods.',
    averageSalary: { junior: 80000, mid: 140000, senior: 250000, currency: 'LKR' },
    demandLevel: 'Medium',
    growthRate: 20,
    requiredSkills: ['Molecular Biology', 'PCR Techniques', 'Cell Culture', 'Genetics', 'Lab Research'],
    preferredSkills: ['Bioinformatics', 'CRISPR', 'Protein Engineering', 'Data Analysis'],
    requiredDegrees: ['BSc Biochemistry', 'BSc Biotechnology', 'BSc Biology', 'BSc Chemistry'],
    experienceRequired: 2,
    certifications: ['Research Ethics Certification', 'Lab Safety Certification'],
    jobOpenings: 350,
    workEnvironment: ['Laboratory', 'Research Center'],
  },
  {
    title: 'Human Resource Manager',
    category: 'Business',
    description: 'Manage recruitment, employee relations, training and development, performance management, and organisational culture to build high-performing teams.',
    averageSalary: { junior: 65000, mid: 120000, senior: 220000, currency: 'LKR' },
    demandLevel: 'High',
    growthRate: 18,
    requiredSkills: ['Recruitment', 'Employee Relations', 'Performance Management', 'HR Information Systems', 'Labour Law'],
    preferredSkills: ['Talent Analytics', 'Organisational Development', 'Coaching'],
    requiredDegrees: ['BBA Human Resource Management', 'BBA Business Administration', 'BA Psychology', 'BA Sociology'],
    experienceRequired: 1,
    certifications: ['CIPD', 'SHRM-CP', 'IPM Sri Lanka'],
    jobOpenings: 900,
    workEnvironment: ['Office'],
  },
  {
    title: 'Marine Biologist',
    category: 'Science',
    description: 'Study marine ecosystems, aquatic organisms, and ocean environments. Conduct research to support conservation, fisheries management, and environmental protection.',
    averageSalary: { junior: 60000, mid: 100000, senior: 180000, currency: 'LKR' },
    demandLevel: 'Medium',
    growthRate: 14,
    requiredSkills: ['Marine Ecology', 'Research Methods', 'Field Sampling', 'Data Analysis', 'Scuba Diving'],
    preferredSkills: ['GIS', 'Fisheries Management', 'Underwater Photography'],
    requiredDegrees: ['BSc Fisheries', 'BSc Zoology', 'BSc Biology', 'BSc Environmental Science'],
    experienceRequired: 1,
    certifications: ['PADI Divemaster', 'Marine Research Certification'],
    jobOpenings: 200,
    workEnvironment: ['Field', 'Laboratory', 'Ocean'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SEED FUNCTION
// ─────────────────────────────────────────────────────────────────────────────
async function seedMoreData() {
  try {
    const uri = process.env.MONGODB_URI;
    const dbName = process.env.MONGODB_DB_NAME || 'university-finder';

    if (!uri) {
      console.error('❌ MONGODB_URI not set in .env');
      process.exit(1);
    }

    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(uri, { dbName });
    console.log('✅ Connected to MongoDB\n');

    // ── Universities ────────────────────────────────────────────────────────
    const allNewUniversities = [...additionalGovtUniversities, ...additionalPrivateUniversities];

    let uniCreated = 0;
    let uniUpdated = 0;

    for (const uni of allNewUniversities) {
      const existing = await University.findOne({ name: uni.name });
      if (existing) {
        // Update availablePrograms and other enriched fields
        await University.updateOne({ name: uni.name }, {
          $set: {
            availablePrograms: uni.availablePrograms || existing.availablePrograms,
            description: uni.description || existing.description,
            facilities: uni.facilities || existing.facilities,
            accreditations: uni.accreditations || existing.accreditations,
          },
        });
        uniUpdated++;
        console.log(`🔄 Updated: ${uni.name}`);
      } else {
        await University.create(uni);
        uniCreated++;
        console.log(`✅ Added:   ${uni.name}`);
      }
    }

    // ── Careers ─────────────────────────────────────────────────────────────
    let careerCreated = 0;
    let careerSkipped = 0;

    for (const career of additionalCareers) {
      const existing = await Career.findOne({ title: career.title });
      if (existing) {
        // Update requiredDegrees so recommendation matching improves
        await Career.updateOne({ title: career.title }, {
          $set: {
            requiredDegrees: career.requiredDegrees,
            requiredSkills: career.requiredSkills,
            preferredSkills: career.preferredSkills,
            growthRate: career.growthRate,
            demandLevel: career.demandLevel,
          },
        });
        console.log(`🔄 Updated career: ${career.title}`);
        careerSkipped++;
      } else {
        await Career.create(career);
        console.log(`✅ Added career:   ${career.title}`);
        careerCreated++;
      }
    }

    console.log('\n📊 Summary:');
    console.log(`   Universities added:   ${uniCreated}`);
    console.log(`   Universities updated: ${uniUpdated}`);
    console.log(`   Careers added:        ${careerCreated}`);
    console.log(`   Careers updated:      ${careerSkipped}`);

    const totalUnis = await University.countDocuments();
    const totalCareers = await Career.countDocuments();
    console.log(`\n   Total universities in DB: ${totalUnis}`);
    console.log(`   Total careers in DB:      ${totalCareers}`);

    await mongoose.connection.close();
    console.log('\n✅ Done!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

seedMoreData();
