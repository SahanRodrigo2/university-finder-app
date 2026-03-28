import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { University } from '../models/University.js';
import { UniversityCourseData } from '../models/UniversityCourseData.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.MONGODB_DB_NAME || 'university-finder';

// Course data for each university
const coursesByUniversity = {
  'University of Colombo': [
    {
      courseName: 'Bachelor of Science in Computer Science',
      category: 'Technology',
      duration: 4,
      tuitionFee: 0, // Government university - free
      cutoffZScore: 1.8,
      requiredSubjects: ['Combined Mathematics', 'Physics', 'Chemistry'],
      skillsProvided: ['Programming', 'Data Structures', 'Algorithms', 'Database Management', 'Software Engineering'],
      placementRate: 95,
      averageSalary: 80000,
      description: 'Comprehensive program covering all aspects of computer science with strong industry connections.',
      courseType: 'Government',
    },
    {
      courseName: 'Bachelor of Commerce',
      category: 'Business',
      duration: 3,
      tuitionFee: 0,
      cutoffZScore: 1.5,
      requiredSubjects: ['Business Studies', 'Accounting', 'Economics'],
      skillsProvided: ['Financial Management', 'Marketing', 'Business Analytics', 'Entrepreneurship'],
      placementRate: 85,
      averageSalary: 60000,
      description: 'Prepares students for careers in business, finance, and management.',
      courseType: 'Government',
    },
    {
      courseName: 'Bachelor of Arts in Economics',
      category: 'Arts',
      duration: 3,
      tuitionFee: 0,
      cutoffZScore: 1.6,
      requiredSubjects: ['Economics', 'Mathematics'],
      skillsProvided: ['Economic Analysis', 'Statistical Methods', 'Policy Research', 'Data Analysis'],
      placementRate: 78,
      averageSalary: 55000,
      description: 'Strong foundation in economic theory and quantitative methods.',
      courseType: 'Government',
    },
  ],
  'University of Moratuwa': [
    {
      courseName: 'Bachelor of Engineering in Software Engineering',
      category: 'Engineering',
      duration: 4,
      tuitionFee: 0,
      cutoffZScore: 1.85,
      requiredSubjects: ['Combined Mathematics', 'Physics', 'Chemistry'],
      skillsProvided: ['Software Development', 'System Design', 'Project Management', 'Quality Assurance', 'DevOps'],
      placementRate: 98,
      averageSalary: 90000,
      description: 'Top-ranked engineering program with excellent industry partnerships.',
      courseType: 'Government',
    },
    {
      courseName: 'Bachelor of Engineering in Electronics and Telecommunication',
      category: 'Engineering',
      duration: 4,
      tuitionFee: 0,
      cutoffZScore: 1.78,
      requiredSubjects: ['Combined Mathematics', 'Physics', 'Chemistry'],
      skillsProvided: ['Circuit Design', 'Signal Processing', 'Wireless Communications', 'Embedded Systems'],
      placementRate: 92,
      averageSalary: 85000,
      description: 'Comprehensive program in electronics and modern telecommunications.',
      courseType: 'Government',
    },
    {
      courseName: 'Bachelor of Architecture',
      category: 'Engineering',
      duration: 5,
      tuitionFee: 0,
      cutoffZScore: 1.7,
      requiredSubjects: ['Mathematics', 'Physics'],
      skillsProvided: ['Architectural Design', '3D Modeling', 'Sustainable Design', 'Urban Planning'],
      placementRate: 88,
      averageSalary: 70000,
      description: 'Five-year professional program leading to architect registration.',
      courseType: 'Government',
    },
  ],
  'University of Peradeniya': [
    {
      courseName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      category: 'Medical',
      duration: 5,
      tuitionFee: 0,
      cutoffZScore: 1.95,
      requiredSubjects: ['Biology', 'Chemistry', 'Physics'],
      skillsProvided: ['Clinical Medicine', 'Surgery', 'Diagnostics', 'Patient Care', 'Medical Research'],
      placementRate: 100,
      averageSalary: 120000,
      description: 'Premier medical program producing qualified doctors for Sri Lanka.',
      courseType: 'Government',
    },
    {
      courseName: 'Bachelor of Dental Surgery',
      category: 'Medical',
      duration: 5,
      tuitionFee: 0,
      cutoffZScore: 1.88,
      requiredSubjects: ['Biology', 'Chemistry', 'Physics'],
      skillsProvided: ['Oral Surgery', 'Orthodontics', 'Patient Management', 'Dental Technology'],
      placementRate: 100,
      averageSalary: 100000,
      description: 'Comprehensive dental education with hands-on clinical training.',
      courseType: 'Government',
    },
    {
      courseName: 'Bachelor of Science in Engineering',
      category: 'Engineering',
      duration: 4,
      tuitionFee: 0,
      cutoffZScore: 1.75,
      requiredSubjects: ['Combined Mathematics', 'Physics', 'Chemistry'],
      skillsProvided: ['Engineering Fundamentals', 'Problem Solving', 'Design Thinking', 'Technical Analysis'],
      placementRate: 90,
      averageSalary: 80000,
      description: 'Versatile engineering program with multiple specializations.',
      courseType: 'Government',
    },
  ],
  'University of Kelaniya': [
    {
      courseName: 'Bachelor of Information Technology',
      category: 'Technology',
      duration: 4,
      tuitionFee: 0,
      cutoffZScore: 1.65,
      requiredSubjects: ['Combined Mathematics', 'Physics', 'ICT'],
      skillsProvided: ['Web Development', 'Mobile Apps', 'Database Systems', 'Network Security', 'Cloud Computing'],
      placementRate: 88,
      averageSalary: 75000,
      description: 'Modern IT program focusing on practical industry skills.',
      courseType: 'Government',
    },
    {
      courseName: 'Bachelor of Commerce in Accounting',
      category: 'Business',
      duration: 3,
      tuitionFee: 0,
      cutoffZScore: 1.55,
      requiredSubjects: ['Accounting', 'Business Studies', 'Economics'],
      skillsProvided: ['Financial Accounting', 'Auditing', 'Taxation', 'Management Accounting'],
      placementRate: 82,
      averageSalary: 65000,
      description: 'Professional accounting program aligned with international standards.',
      courseType: 'Government',
    },
  ],
  'SLIIT (Sri Lanka Institute of Information Technology)': [
    {
      courseName: 'BSc (Hons) in Information Technology',
      category: 'Technology',
      duration: 4,
      tuitionFee: 950000,
      cutoffZScore: 1.2,
      requiredSubjects: ['Mathematics', 'ICT', 'Physics'],
      skillsProvided: ['Full-Stack Development', 'Mobile Development', 'AI & ML', 'Cyber Security', 'Cloud Technologies'],
      placementRate: 92,
      averageSalary: 85000,
      description: 'Industry-focused IT program with international recognition.',
      courseType: 'Private',
    },
    {
      courseName: 'BSc (Hons) in Software Engineering',
      category: 'Engineering',
      duration: 4,
      tuitionFee: 1000000,
      cutoffZScore: 1.25,
      requiredSubjects: ['Combined Mathematics', 'Physics', 'ICT'],
      skillsProvided: ['Software Architecture', 'Agile Development', 'System Design', 'Quality Engineering'],
      placementRate: 94,
      averageSalary: 90000,
      description: 'Comprehensive software engineering program with industry placements.',
      courseType: 'Private',
    },
    {
      courseName: 'BSc (Hons) in Business Management',
      category: 'Business',
      duration: 3,
      tuitionFee: 850000,
      cutoffZScore: 1.1,
      requiredSubjects: ['Business Studies', 'Economics', 'Accounting'],
      skillsProvided: ['Strategic Management', 'Leadership', 'Digital Marketing', 'Financial Analysis'],
      placementRate: 85,
      averageSalary: 70000,
      description: 'Modern business program preparing graduates for leadership roles.',
      courseType: 'Private',
    },
    {
      courseName: 'BSc (Hons) in Cyber Security',
      category: 'Technology',
      duration: 4,
      tuitionFee: 1050000,
      cutoffZScore: 1.3,
      requiredSubjects: ['Mathematics', 'ICT', 'Physics'],
      skillsProvided: ['Network Security', 'Ethical Hacking', 'Cryptography', 'Security Operations', 'Forensics'],
      placementRate: 96,
      averageSalary: 95000,
      description: 'Specialized program in cybersecurity with industry certifications.',
      courseType: 'Private',
    },
  ],
  'NSBM Green University': [
    {
      courseName: 'BSc (Hons) Computing',
      category: 'Technology',
      duration: 4,
      tuitionFee: 900000,
      cutoffZScore: 1.15,
      requiredSubjects: ['Mathematics', 'ICT'],
      skillsProvided: ['Programming', 'Web Technologies', 'Data Science', 'Mobile Development'],
      placementRate: 87,
      averageSalary: 78000,
      description: 'Computing program with Plymouth University UK degree.',
      courseType: 'Private',
    },
    {
      courseName: 'BSc (Hons) Business Management',
      category: 'Business',
      duration: 3,
      tuitionFee: 800000,
      cutoffZScore: 1.0,
      requiredSubjects: ['Business Studies', 'Economics'],
      skillsProvided: ['Management', 'Marketing', 'HR Management', 'Operations'],
      placementRate: 80,
      averageSalary: 65000,
      description: 'International business degree with practical focus.',
      courseType: 'Private',
    },
    {
      courseName: 'BSc (Hons) Quantity Surveying',
      category: 'Engineering',
      duration: 4,
      tuitionFee: 850000,
      cutoffZScore: 1.2,
      requiredSubjects: ['Mathematics', 'Physics'],
      skillsProvided: ['Cost Estimation', 'Contract Management', 'Construction Law', 'Project Management'],
      placementRate: 89,
      averageSalary: 72000,
      description: 'Professional quantity surveying program for construction industry.',
      courseType: 'Private',
    },
  ],
  'Informatics Institute of Technology (IIT)': [
    {
      courseName: 'BSc (Hons) Computer Science',
      category: 'Technology',
      duration: 4,
      tuitionFee: 1100000,
      cutoffZScore: 1.3,
      requiredSubjects: ['Combined Mathematics', 'Physics', 'ICT'],
      skillsProvided: ['Advanced Programming', 'AI', 'Machine Learning', 'Data Analytics', 'Research Methods'],
      placementRate: 91,
      averageSalary: 88000,
      description: 'Westminster University UK degree with strong technical foundation.',
      courseType: 'Private',
    },
    {
      courseName: 'BSc (Hons) Business Information Systems',
      category: 'Business',
      duration: 4,
      tuitionFee: 1050000,
      cutoffZScore: 1.2,
      requiredSubjects: ['Mathematics', 'ICT', 'Business Studies'],
      skillsProvided: ['Business Analysis', 'Systems Design', 'IT Management', 'ERP Systems'],
      placementRate: 86,
      averageSalary: 75000,
      description: 'Bridge between business and technology for modern enterprises.',
      courseType: 'Private',
    },
  ],
  'Sabaragamuwa University of Sri Lanka': [
    {
      courseName: 'Bachelor of Science in Applied Sciences',
      category: 'Science',
      duration: 4,
      tuitionFee: 0,
      cutoffZScore: 1.5,
      requiredSubjects: ['Biology', 'Chemistry', 'Physics'],
      skillsProvided: ['Laboratory Techniques', 'Research Methods', 'Data Analysis', 'Scientific Writing'],
      placementRate: 75,
      averageSalary: 50000,
      description: 'Multidisciplinary science program with research opportunities.',
      courseType: 'Government',
    },
    {
      courseName: 'Bachelor of Management Studies',
      category: 'Business',
      duration: 4,
      tuitionFee: 0,
      cutoffZScore: 1.4,
      requiredSubjects: ['Business Studies', 'Economics'],
      skillsProvided: ['Management Principles', 'Organizational Behavior', 'Strategic Planning', 'Leadership'],
      placementRate: 78,
      averageSalary: 58000,
      description: 'Comprehensive management education for future business leaders.',
      courseType: 'Government',
    },
  ],
  'Horizon Campus': [
    {
      courseName: 'BSc (Hons) Software Engineering',
      category: 'Engineering',
      duration: 4,
      tuitionFee: 950000,
      cutoffZScore: 1.25,
      requiredSubjects: ['Mathematics', 'ICT', 'Physics'],
      skillsProvided: ['Software Development', 'System Architecture', 'Agile Methods', 'Testing', 'DevOps'],
      placementRate: 88,
      averageSalary: 82000,
      description: 'Deakin University Australia degree with industry internships.',
      courseType: 'Private',
    },
    {
      courseName: 'BSc (Hons) Accounting and Finance',
      category: 'Business',
      duration: 3,
      tuitionFee: 850000,
      cutoffZScore: 1.1,
      requiredSubjects: ['Accounting', 'Business Studies', 'Economics'],
      skillsProvided: ['Financial Reporting', 'Corporate Finance', 'Investment Analysis', 'Risk Management'],
      placementRate: 83,
      averageSalary: 68000,
      description: 'Professional finance program with ACCA exemptions.',
      courseType: 'Private',
    },
  ],
};

async function seedCourses() {
  try {
    console.log('🌱 Starting University Courses Seeding...\n');

    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      dbName: DB_NAME,
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB\n');

    // Clear existing courses
    const deleteResult = await UniversityCourseData.deleteMany({});
    console.log(`🗑️  Cleared ${deleteResult.deletedCount} existing courses\n`);

    // Get all universities
    const universities = await University.find();
    console.log(`📚 Found ${universities.length} universities\n`);

    let totalCoursesAdded = 0;

    // Add courses for each university
    for (const university of universities) {
      const courses = coursesByUniversity[university.name];
      
      if (!courses || courses.length === 0) {
        console.log(`⚠️  No courses defined for ${university.name}`);
        continue;
      }

      console.log(`\n📖 Adding courses for ${university.name}:`);
      
      for (const courseData of courses) {
        try {
          const course = new UniversityCourseData({
            universityId: university._id,
            ...courseData,
          });

          // Use writeConcern to ensure data is written before continuing
          await course.save({ writeConcern: { w: 'majority', wtimeout: 5000 } });
          console.log(`   ✓ ${courseData.courseName}`);
          totalCoursesAdded++;
        } catch (error) {
          console.error(`   ✗ Error saving ${courseData.courseName}:`, error.message);
        }
      }
    }

    console.log(`\n\n✨ Successfully seeded ${totalCoursesAdded} courses across ${universities.length} universities!`);
    
    console.log('\n📊 Course Distribution:');
    
    const coursesByCategory = await UniversityCourseData.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    coursesByCategory.forEach(cat => {
      console.log(`   ${cat._id}: ${cat.count} courses`);
    });

    console.log('\n🎓 Seeding completed successfully!\n');
    
    // Verify courses were saved
    const finalCount = await UniversityCourseData.countDocuments();
    console.log(`✅ Verified: ${finalCount} courses in database\n`);

  } catch (error) {
    console.error('❌ Error seeding courses:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
    process.exit(0);
  }
}

// Run the seeder
seedCourses();
