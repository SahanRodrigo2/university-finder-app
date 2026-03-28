import { connectDB } from '../src/config/database.js';
import { DegreeProgram } from '../src/models/DegreeProgram.js';

await connectDB();

const details = [
  {
    programName: 'Computer Science',
    fullTitle: 'BSc (Hons) Computer Science',
    duration: 4,
    description: 'A rigorous program covering algorithms, data structures, software design, artificial intelligence, and theoretical foundations of computing.',
    skills: ['Programming', 'Algorithms', 'Data Structures', 'AI & Machine Learning', 'Database Design', 'Software Architecture'],
  },
  {
    programName: 'Software Engineering',
    fullTitle: 'BSc (Hons) Software Engineering',
    duration: 4,
    description: 'Focuses on the systematic development of high-quality software — covering design patterns, agile methodologies, testing, and project management.',
    skills: ['Full-Stack Development', 'Agile/Scrum', 'Software Testing', 'DevOps', 'System Design', 'Version Control'],
  },
  {
    programName: 'Information Technology',
    fullTitle: 'BSc (Hons) Information Technology',
    duration: 3,
    description: 'A practical program bridging technology and business — covering networking, IT infrastructure, systems administration, and enterprise applications.',
    skills: ['IT Support', 'Networking', 'Systems Administration', 'Database Management', 'Cloud Computing', 'Cybersecurity Basics'],
  },
  {
    programName: 'Data Science',
    fullTitle: 'BSc (Hons) Data Science',
    duration: 4,
    description: 'An interdisciplinary program combining statistics, programming, and domain knowledge to extract insights from large datasets using modern analytical techniques.',
    skills: ['Python / R', 'Machine Learning', 'Statistical Analysis', 'Data Visualisation', 'Big Data', 'SQL & NoSQL Databases'],
  },
  {
    programName: 'Cybersecurity',
    fullTitle: 'BSc (Hons) Cybersecurity',
    duration: 4,
    description: 'Prepares graduates to protect digital systems and networks — covering ethical hacking, threat analysis, cryptography, and digital forensics.',
    skills: ['Ethical Hacking', 'Network Security', 'Cryptography', 'Digital Forensics', 'Risk Assessment', 'Security Auditing'],
  },
  {
    programName: 'Network Engineering',
    fullTitle: 'BSc (Hons) Network Engineering',
    duration: 3,
    description: 'Covers the design, implementation, and management of computer networks — from LAN/WAN infrastructure to cloud networking and IoT connectivity.',
    skills: ['Cisco Networking', 'Network Design', 'Cloud Networking', 'IoT', 'VPN & Firewalls', 'Network Security'],
  },
  {
    programName: 'Electrical Engineering',
    fullTitle: 'BSc (Hons) Electrical Engineering',
    duration: 4,
    description: 'Studies the generation, transmission, and application of electrical energy — covering power systems, electronics, control systems, and renewable energy.',
    skills: ['Circuit Design', 'Power Systems', 'Control Engineering', 'Embedded Systems', 'Renewable Energy', 'PLC Programming'],
  },
  {
    programName: 'Mechanical Engineering',
    fullTitle: 'BSc (Hons) Mechanical Engineering',
    duration: 4,
    description: 'Covers the design and manufacture of mechanical systems — including thermodynamics, fluid mechanics, materials science, and robotics.',
    skills: ['CAD/CAM', 'Thermodynamics', 'Fluid Mechanics', 'Materials Science', 'Robotics', 'Manufacturing Processes'],
  },
  {
    programName: 'Civil Engineering',
    fullTitle: 'BSc (Hons) Civil Engineering',
    duration: 4,
    description: 'Focuses on the design, construction, and maintenance of infrastructure — including buildings, roads, bridges, and water management systems.',
    skills: ['Structural Analysis', 'AutoCAD', 'Construction Management', 'Geotechnics', 'Hydraulics', 'Project Planning'],
  },
  {
    programName: 'Electronics & Telecommunication',
    fullTitle: 'BSc (Hons) Electronics & Telecommunication Engineering',
    duration: 4,
    description: 'Covers electronic circuit design, signal processing, wireless communication, and modern telecommunications infrastructure.',
    skills: ['Signal Processing', 'Wireless Communication', 'Embedded Systems', 'PCB Design', '5G Technology', 'IoT Development'],
  },
  {
    programName: 'Computer Engineering',
    fullTitle: 'BSc (Hons) Computer Engineering',
    duration: 4,
    description: 'Bridges hardware and software — covering digital systems, microprocessors, embedded computing, FPGA design, and computer architecture.',
    skills: ['Embedded Systems', 'FPGA Design', 'Microprocessors', 'Digital Logic', 'Hardware-Software Integration', 'IoT'],
  },
  {
    programName: 'Medicine (MBBS)',
    fullTitle: 'MBBS (Bachelor of Medicine and Surgery)',
    duration: 5,
    description: 'A comprehensive medical degree covering human anatomy, physiology, pathology, pharmacology, and clinical training across all major specialties.',
    skills: ['Clinical Diagnosis', 'Patient Care', 'Medical Research', 'Anatomy & Physiology', 'Pharmacology', 'Surgical Basics'],
  },
  {
    programName: 'Nursing',
    fullTitle: 'BSc (Hons) Nursing',
    duration: 4,
    description: 'Prepares compassionate healthcare professionals in patient assessment, therapeutic care, mental health nursing, and community-based healthcare.',
    skills: ['Patient Assessment', 'Clinical Care', 'Mental Health Nursing', 'Community Healthcare', 'Medical Documentation', 'Emergency Care'],
  },
  {
    programName: 'Pharmacy',
    fullTitle: 'BPharm (Bachelor of Pharmacy)',
    duration: 4,
    description: 'Covers drug chemistry, pharmacology, pharmaceutical sciences, and clinical pharmacy practice — preparing graduates for roles in hospitals, industry, and research.',
    skills: ['Pharmacology', 'Drug Formulation', 'Clinical Pharmacy', 'Pharmaceutical Chemistry', 'Regulatory Affairs', 'Patient Counselling'],
  },
  {
    programName: 'Biomedical Science',
    fullTitle: 'BSc (Hons) Biomedical Science',
    duration: 4,
    description: 'Focuses on the biological and chemical basis of disease — covering medical laboratory science, biochemistry, haematology, and microbiology.',
    skills: ['Medical Laboratory Techniques', 'Biochemistry', 'Haematology', 'Microbiology', 'Research Methods', 'Clinical Data Analysis'],
  },
  {
    programName: 'Agriculture Science',
    fullTitle: 'BSc (Hons) Agriculture Science',
    duration: 4,
    description: 'Covers crop science, soil management, agribusiness, precision farming, and sustainable agriculture practices tailored to tropical environments.',
    skills: ['Crop Management', 'Soil Science', 'Agribusiness', 'Precision Farming', 'Irrigation Systems', 'Food Safety'],
  },
  {
    programName: 'Business Management',
    fullTitle: 'BBA (Hons) Business Management',
    duration: 3,
    description: 'A broad business degree covering strategy, operations, organisational behaviour, entrepreneurship, and leadership in a competitive global environment.',
    skills: ['Strategic Management', 'Leadership', 'Operations Management', 'Entrepreneurship', 'Business Analytics', 'Financial Planning'],
  },
  {
    programName: 'Accounting & Finance',
    fullTitle: 'BSc (Hons) Accounting & Finance',
    duration: 3,
    description: 'Covers financial reporting, management accounting, auditing, taxation, and investment analysis — aligned with ICASL and CIMA professional pathways.',
    skills: ['Financial Reporting', 'Auditing', 'Taxation', 'Cost Accounting', 'Investment Analysis', 'Financial Modelling'],
  },
  {
    programName: 'Marketing Management',
    fullTitle: 'BBA (Hons) Marketing Management',
    duration: 3,
    description: 'Explores consumer behaviour, brand management, digital marketing, market research, and integrated communications strategies.',
    skills: ['Digital Marketing', 'Brand Management', 'Market Research', 'Social Media Strategy', 'Consumer Behaviour', 'Sales Management'],
  },
  {
    programName: 'Human Resource Management',
    fullTitle: 'BBA (Hons) Human Resource Management',
    duration: 3,
    description: 'Covers talent acquisition, employee development, industrial relations, organisational behaviour, and HR analytics in modern workplaces.',
    skills: ['Talent Acquisition', 'Performance Management', 'Training & Development', 'Employment Law', 'HR Analytics', 'Organisational Behaviour'],
  },
  {
    programName: 'Economics',
    fullTitle: 'BA (Hons) Economics',
    duration: 3,
    description: 'Covers micro and macroeconomic theory, econometrics, development economics, international trade, and economic policy analysis.',
    skills: ['Economic Analysis', 'Econometrics', 'Policy Evaluation', 'Data Interpretation', 'Statistical Modelling', 'Research Skills'],
  },
  {
    programName: 'Law (LLB)',
    fullTitle: 'LLB (Hons) Bachelor of Law',
    duration: 4,
    description: 'Provides a thorough grounding in Sri Lankan and international law — covering constitutional law, criminal law, contract law, corporate law, and legal practice.',
    skills: ['Legal Research', 'Case Analysis', 'Contract Drafting', 'Advocacy', 'Constitutional Law', 'Corporate Law'],
  },
  {
    programName: 'Education (Teaching)',
    fullTitle: 'BEd (Hons) Education',
    duration: 4,
    description: 'Prepares future teachers with pedagogy, curriculum design, educational psychology, and practical classroom training across primary and secondary levels.',
    skills: ['Lesson Planning', 'Classroom Management', 'Educational Psychology', 'Curriculum Design', 'Assessment Techniques', 'Learning Technologies'],
  },
  {
    programName: 'Mass Communication',
    fullTitle: 'BA (Hons) Mass Communication & Media Studies',
    duration: 3,
    description: 'Covers journalism, broadcast media, public relations, digital content creation, media ethics, and communication theory.',
    skills: ['Journalism', 'Content Creation', 'Public Relations', 'Video Production', 'Social Media Management', 'Media Ethics'],
  },
  {
    programName: 'Psychology',
    fullTitle: 'BSc (Hons) Psychology',
    duration: 3,
    description: 'Explores human behaviour and mental processes — covering clinical, developmental, organisational, and counselling psychology with research methods training.',
    skills: ['Psychological Assessment', 'Counselling', 'Research Methods', 'Cognitive Psychology', 'Behaviour Analysis', 'Mental Health Awareness'],
  },
  {
    programName: 'Social Sciences',
    fullTitle: 'BA (Hons) Social Sciences',
    duration: 3,
    description: 'Examines society, culture, and human behaviour through sociology, political science, anthropology, and social research methods.',
    skills: ['Social Research', 'Critical Thinking', 'Cultural Analysis', 'Community Development', 'Policy Analysis', 'Qualitative Methods'],
  },
  {
    programName: 'Information Systems',
    fullTitle: 'BSc (Hons) Information Systems',
    duration: 3,
    description: 'Bridges technology and organisations — covering enterprise systems, database management, business intelligence, and digital transformation strategies.',
    skills: ['Enterprise Systems (ERP)', 'Database Management', 'Business Intelligence', 'Systems Analysis', 'Project Management', 'Cloud Solutions'],
  },
  {
    programName: 'Graphic Design & Multimedia',
    fullTitle: 'BSc (Hons) Graphic Design & Multimedia',
    duration: 3,
    description: 'Combines visual arts with technology — covering branding, UI/UX design, motion graphics, digital illustration, and multimedia production.',
    skills: ['Adobe Creative Suite', 'UI/UX Design', 'Motion Graphics', 'Branding', 'Digital Illustration', '3D Visualisation'],
  },
];

let updated = 0;
for (const d of details) {
  const result = await DegreeProgram.updateOne(
    { programName: d.programName },
    { $set: { fullTitle: d.fullTitle, duration: d.duration, description: d.description, skills: d.skills } }
  );
  if (result.modifiedCount > 0) { updated++; console.log('✓', d.programName); }
  else { console.log('⚠ not found:', d.programName); }
}

console.log(`\nDone — updated ${updated}/${details.length}`);
process.exit(0);
