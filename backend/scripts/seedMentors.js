import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME;

const mentorData = [
  {
    user: {
      email: 'anjana.abeykoon@mentors.app',
      firstName: 'Anjana',
      lastName: 'Abeykoon',
    },
    mentor: {
      personalInfo: {
        fullName: 'Anjana Abeykoon',
        email: 'anjana.abeykoon@mentors.app',
        phone: '+94771234501',
        location: 'Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://www.linkedin.com/in/anjana-abeykoon-b42053184/',
      },
      expertise: {
        specializations: ['Programming', 'Software Development', 'Information Technology', 'Career Guidance'],
        yearsOfExperience: 10,
        currentRole: 'University IT Lecturer',
        company: 'University',
        bio: 'I am a University IT Lecturer with extensive experience in teaching and mentoring students in the field of Information Technology. I specialize in areas such as programming, software development, and modern computing technologies. I am passionate about guiding students to build strong technical foundations, develop problem-solving skills, and prepare for successful careers in the IT industry through practical learning, project work, and career guidance.',
        achievements: [
          'Extensive experience teaching programming and software development at university level',
          'Mentored hundreds of students into successful IT careers',
          'Specialist in practical learning and project-based education',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 5000,
        currency: 'USD',
        discountedPackages: [
          { sessions: 5, totalPrice: 22000, discountPercentage: 12 },
          { sessions: 10, totalPrice: 40000, discountPercentage: 20 },
        ],
      },
      availability: {
        weeklySchedule: {
          monday: [{ start: '09:00', end: '17:00' }],
          wednesday: [{ start: '09:00', end: '17:00' }],
          friday: [{ start: '09:00', end: '13:00' }],
          saturday: [{ start: '10:00', end: '14:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 5.0, totalReviews: 127 },
      verification: { verified: true, verificationDate: new Date('2024-01-15') },
      statistics: { totalSessions: 120, totalStudents: 45, responseTime: 2 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'email',
        sessionFormat: ['video-call', 'chat'],
      },
    },
  },
  {
    user: {
      email: 'samanthi.wickramasinghe@mentors.app',
      firstName: 'Samanthi',
      lastName: 'Wickramasinghe',
    },
    mentor: {
      personalInfo: {
        fullName: 'Dr. Samanthi Wickramasinghe',
        email: 'samanthi.wickramasinghe@mentors.app',
        phone: '+94772345602',
        location: 'Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://www.linkedin.com/in/dr-samanthi-wickramasinghe-825a2849/',
      },
      expertise: {
        specializations: ['Information Technology', 'Curriculum Development', 'Quality Assurance', 'Higher Education'],
        yearsOfExperience: 12,
        currentRole: 'Senior Lecturer in Information Technology',
        company: 'University',
        bio: 'I am a Senior Lecturer in Information Technology with experience in teaching, academic administration, and quality assurance in higher education. My work focuses on curriculum development, assessment practices, student feedback mechanisms, and continuous quality improvement aligned with higher education standards. I am passionate about enhancing academic quality, integrating technology into education, and supporting institutional development through effective quality assurance practices.',
        achievements: [
          'Extensive experience in curriculum development and academic quality assurance',
          'Led quality improvement initiatives aligned with higher education standards',
          'Specialist in integrating technology into educational practices',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 6000,
        currency: 'USD',
        discountedPackages: [
          { sessions: 4, totalPrice: 22000, discountPercentage: 8 },
          { sessions: 8, totalPrice: 42000, discountPercentage: 13 },
        ],
      },
      availability: {
        weeklySchedule: {
          tuesday: [{ start: '18:00', end: '21:00' }],
          thursday: [{ start: '18:00', end: '21:00' }],
          saturday: [{ start: '09:00', end: '15:00' }],
          sunday: [{ start: '09:00', end: '12:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.9, totalReviews: 98 },
      verification: { verified: true, verificationDate: new Date('2023-11-20') },
      statistics: { totalSessions: 180, totalStudents: 60, responseTime: 3 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'email',
        sessionFormat: ['video-call'],
      },
    },
  },
  {
    user: {
      email: 'miuli.kalubowila@mentors.app',
      firstName: 'Miuli',
      lastName: 'Kalubowila',
    },
    mentor: {
      personalInfo: {
        fullName: 'Miuli Kalubowila',
        email: 'miuli.kalubowila@mentors.app',
        phone: '+94774567804',
        location: 'Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://www.linkedin.com/in/miuli-kalubowila/',
      },
      expertise: {
        specializations: ['Entrepreneurship', 'Personal Branding', 'Startup Strategy', 'Career Development'],
        yearsOfExperience: 9,
        currentRole: 'CEO',
        company: 'Generation Alpha',
        bio: 'I believe that discovering one\'s purpose is essential for making life meaningful. Identifying your passions, upskilling accordingly, and building your personal brand can help you become the best version of yourself, whether you choose a corporate career or aim to start your own startup.',
        achievements: [
          'CEO of Generation Alpha — a purpose-driven organization',
          'Expert in personal branding and entrepreneurial mindset development',
          'Mentor helping students and young professionals discover their career purpose',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 8000,
        currency: 'USD',
        discountedPackages: [
          { sessions: 5, totalPrice: 35000, discountPercentage: 13 },
          { sessions: 10, totalPrice: 64000, discountPercentage: 20 },
        ],
      },
      availability: {
        weeklySchedule: {
          tuesday: [{ start: '09:00', end: '13:00' }],
          thursday: [{ start: '09:00', end: '13:00' }],
          friday: [{ start: '14:00', end: '18:00' }],
          sunday: [{ start: '10:00', end: '16:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 5.0, totalReviews: 115 },
      verification: { verified: true, verificationDate: new Date('2023-09-05') },
      statistics: { totalSessions: 145, totalStudents: 50, responseTime: 2 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'email',
        sessionFormat: ['video-call'],
      },
    },
  },
  {
    user: {
      email: 'thilina.dias@mentors.app',
      firstName: 'Thilina',
      lastName: 'Dias',
    },
    mentor: {
      personalInfo: {
        fullName: 'Thilina Dias',
        email: 'thilina.dias@mentors.app',
        phone: '+94770123410',
        location: 'Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://www.linkedin.com/in/thilinaadias/',
      },
      expertise: {
        specializations: ['Computer Networks', 'Network Administration', 'Cybersecurity', 'System Administration', 'Project Management'],
        yearsOfExperience: 5,
        currentRole: 'System Engineer',
        company: 'IT Industry',
        bio: 'I am Thilina Dias, an IT professional with 5 years of work experience. My expertise lies in the field of computer networks, where I have honed my skills in network & system administration, security, and project management during my 3-year stint in the IT industry. I hold a first-class honours degree in Computer Networks from the University of Wolverhampton and am currently pursuing an Executive MSc in Information Security at Asia E University.',
        achievements: [
          'First-Class Honours degree in Computer Networks from the University of Wolverhampton',
          'Pursuing Executive MSc in Information Security at Asia E University',
          'Expertise in network & system administration, security, and project management',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 5500,
        currency: 'USD',
        discountedPackages: [
          { sessions: 5, totalPrice: 24000, discountPercentage: 13 },
          { sessions: 10, totalPrice: 44000, discountPercentage: 20 },
        ],
      },
      availability: {
        weeklySchedule: {
          tuesday: [{ start: '17:00', end: '20:00' }],
          friday: [{ start: '17:00', end: '20:00' }],
          saturday: [{ start: '09:00', end: '14:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.9, totalReviews: 86 },
      verification: { verified: true, verificationDate: new Date('2024-01-10') },
      statistics: { totalSessions: 90, totalStudents: 35, responseTime: 3 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'email',
        sessionFormat: ['video-call', 'voice-call'],
      },
    },
  },
  {
    user: {
      email: 'kasun.silva@mentors.app',
      firstName: 'Kasun',
      lastName: 'Silva',
    },
    mentor: {
      personalInfo: {
        fullName: 'Kasun Silva',
        email: 'kasun.silva@mentors.app',
        phone: '+94773456703',
        location: 'Colombo, Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://linkedin.com/in/kasunsilva',
      },
      expertise: {
        specializations: ['Product Management', 'Startup Strategy', 'UX Design'],
        yearsOfExperience: 7,
        currentRole: 'Head of Product',
        company: 'Surge Global',
        bio: 'Head of Product at Surge Global with 7 years building digital products across fintech and e-commerce. Previously a software engineer, I bring a technical perspective to product strategy. I mentor aspiring product managers on roadmap planning, stakeholder management, and transitioning from engineering roles.',
        achievements: [
          'Launched 3 products that reached 1M+ users',
          'Scaled a fintech app from 0 to $5M ARR in 18 months',
          'Speaker at ProductCon APAC 2023',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 6000, // $60/hr
        currency: 'USD',
        discountedPackages: [
          { sessions: 5, totalPrice: 27000, discountPercentage: 10 },
        ],
      },
      availability: {
        weeklySchedule: {
          monday: [{ start: '19:00', end: '22:00' }],
          wednesday: [{ start: '19:00', end: '22:00' }],
          saturday: [{ start: '08:00', end: '13:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.7, totalReviews: 29 },
      verification: { verified: true, verificationDate: new Date('2024-02-10') },
      statistics: { totalSessions: 85, totalStudents: 32, responseTime: 4 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'both',
        sessionFormat: ['video-call', 'chat'],
      },
    },
  },
  {
    user: {
      email: 'rohan.perera@mentors.app',
      firstName: 'Rohan',
      lastName: 'Perera',
    },
    mentor: {
      personalInfo: {
        fullName: 'Rohan Perera',
        email: 'rohan.perera@mentors.app',
        phone: '+94775678905',
        location: 'Colombo, Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://linkedin.com/in/rohanperera',
      },
      expertise: {
        specializations: ['Finance', 'Investment Banking', 'Financial Analysis'],
        yearsOfExperience: 12,
        currentRole: 'Director of Corporate Finance',
        company: 'Commercial Bank of Ceylon',
        bio: 'Director of Corporate Finance with 12 years in investment banking and financial services. CFA charterholder mentoring students on financial modeling, CFA exam preparation, breaking into investment banking, and navigating the local and international finance job markets. I offer mock interviews and real deal analysis exercises.',
        achievements: [
          'CFA Charterholder since 2016',
          'Led $200M IPO advisory for Sri Lankan tech company',
          'Adjunct lecturer at University of Colombo Faculty of Management',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 10000, // $100/hr
        currency: 'USD',
        discountedPackages: [
          { sessions: 4, totalPrice: 36000, discountPercentage: 10 },
          { sessions: 8, totalPrice: 68000, discountPercentage: 15 },
        ],
      },
      availability: {
        weeklySchedule: {
          tuesday: [{ start: '17:00', end: '20:00' }],
          thursday: [{ start: '17:00', end: '20:00' }],
          saturday: [{ start: '09:00', end: '13:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.8, totalReviews: 21 },
      verification: { verified: true, verificationDate: new Date('2024-03-01') },
      statistics: { totalSessions: 65, totalStudents: 28, responseTime: 5 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'email',
        sessionFormat: ['video-call', 'voice-call'],
      },
    },
  },
  {
    user: {
      email: 'sara.wijayaratne@mentors.app',
      firstName: 'Sara',
      lastName: 'Wijayaratne',
    },
    mentor: {
      personalInfo: {
        fullName: 'Sara Wijayaratne',
        email: 'sara.wijayaratne@mentors.app',
        phone: '+94776789006',
        location: 'Colombo, Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://linkedin.com/in/sarawijayaratne',
      },
      expertise: {
        specializations: ['Software Engineering', 'Frontend Development', 'React'],
        yearsOfExperience: 5,
        currentRole: 'Frontend Engineer',
        company: 'Virtusa',
        bio: 'Frontend Engineer at Virtusa with 5 years building modern React applications. I focus on performance optimization, accessibility, and component architecture. As someone who was self-taught, I understand the struggles of learning to code and love helping beginners and career-changers build confidence in JavaScript and React.',
        achievements: [
          'Reduced app bundle size by 40% through code-splitting initiative',
          'Contributed to React open-source ecosystem',
          'Google Developer Expert candidate 2025',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 4500, // $45/hr
        currency: 'USD',
        discountedPackages: [
          { sessions: 5, totalPrice: 20000, discountPercentage: 11 },
        ],
      },
      availability: {
        weeklySchedule: {
          monday: [{ start: '18:00', end: '21:00' }],
          wednesday: [{ start: '18:00', end: '21:00' }],
          sunday: [{ start: '10:00', end: '14:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.7, totalReviews: 18 },
      verification: { verified: true, verificationDate: new Date('2024-04-01') },
      statistics: { totalSessions: 55, totalStudents: 22, responseTime: 3 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'both',
        sessionFormat: ['video-call', 'chat'],
      },
    },
  },
  {
    user: {
      email: 'dinesh.kumar@mentors.app',
      firstName: 'Dinesh',
      lastName: 'Kumar',
    },
    mentor: {
      personalInfo: {
        fullName: 'Dinesh Kumar',
        email: 'dinesh.kumar@mentors.app',
        phone: '+94777890107',
        location: 'Jaffna, Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://linkedin.com/in/dineshkumar',
      },
      expertise: {
        specializations: ['Data Science', 'Business Analytics', 'SQL'],
        yearsOfExperience: 6,
        currentRole: 'Business Intelligence Manager',
        company: 'John Keells Holdings',
        bio: 'Business Intelligence Manager at one of Sri Lanka\'s largest conglomerates. I turn raw data into strategic decisions using SQL, Power BI, and Python. I mentor students on practical data analytics, business intelligence tools, and how to present insights that drive real business outcomes.',
        achievements: [
          'Built an enterprise BI dashboard used by 500+ executives',
          'Microsoft Certified: Data Analyst Associate',
          'Trained 30+ junior analysts across the JKH group',
        ],
        languages: ['English', 'Tamil', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 5500, // $55/hr
        currency: 'USD',
        discountedPackages: [
          { sessions: 5, totalPrice: 24000, discountPercentage: 13 },
          { sessions: 10, totalPrice: 44000, discountPercentage: 20 },
        ],
      },
      availability: {
        weeklySchedule: {
          monday: [{ start: '09:00', end: '12:00' }],
          wednesday: [{ start: '09:00', end: '12:00' }],
          friday: [{ start: '09:00', end: '12:00' }],
          saturday: [{ start: '14:00', end: '18:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.6, totalReviews: 31 },
      verification: { verified: true, verificationDate: new Date('2023-12-15') },
      statistics: { totalSessions: 95, totalStudents: 38, responseTime: 4 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'email',
        sessionFormat: ['video-call', 'chat'],
      },
    },
  },
  {
    user: {
      email: 'amali.fernando@mentors.app',
      firstName: 'Amali',
      lastName: 'Fernando',
    },
    mentor: {
      personalInfo: {
        fullName: 'Amali Fernando',
        email: 'amali.fernando@mentors.app',
        phone: '+94778901208',
        location: 'Colombo, Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://linkedin.com/in/amalifernando',
      },
      expertise: {
        specializations: ['Marketing', 'Digital Marketing', 'Brand Strategy'],
        yearsOfExperience: 11,
        currentRole: 'Chief Marketing Officer',
        company: 'PickMe',
        bio: 'CMO at PickMe, Sri Lanka\'s leading ride-hailing platform. With 11 years in digital marketing and brand strategy, I have led campaigns that grew user acquisition by 300%. I mentor students on building careers in marketing, digital strategy, social media growth, and how to develop data-driven marketing campaigns.',
        achievements: [
          'Grew PickMe user base from 500K to 2M in 3 years',
          'Named Top 40 Under 40 in Sri Lankan Business 2023',
          'Keynote speaker at Digital Marketing Summit Colombo 2024',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 6500, // $65/hr
        currency: 'USD',
        discountedPackages: [
          { sessions: 5, totalPrice: 29000, discountPercentage: 11 },
        ],
      },
      availability: {
        weeklySchedule: {
          tuesday: [{ start: '18:00', end: '21:00' }],
          thursday: [{ start: '18:00', end: '21:00' }],
          saturday: [{ start: '09:00', end: '12:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.8, totalReviews: 27 },
      verification: { verified: true, verificationDate: new Date('2024-01-20') },
      statistics: { totalSessions: 80, totalStudents: 35, responseTime: 3 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'both',
        sessionFormat: ['video-call'],
      },
    },
  },
  {
    user: {
      email: 'michael.dharmaraj@mentors.app',
      firstName: 'Michael',
      lastName: 'Dharmaraj',
    },
    mentor: {
      personalInfo: {
        fullName: 'Michael Dharmaraj',
        email: 'michael.dharmaraj@mentors.app',
        phone: '+94779012309',
        location: 'Colombo, Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://linkedin.com/in/michaeldharmaraj',
      },
      expertise: {
        specializations: ['Software Engineering', 'Mobile Development', 'Flutter'],
        yearsOfExperience: 7,
        currentRole: 'Mobile Engineering Lead',
        company: 'IFS',
        bio: 'Mobile Engineering Lead at IFS with 7 years specializing in Flutter and React Native. I have shipped apps with 500K+ downloads and mentor students on mobile development, app store optimization, and building a compelling portfolio to land their first dev job.',
        achievements: [
          'Shipped 8 production apps on iOS and Android',
          'Flutter GDE (Google Developer Expert) nominee 2024',
          'Maintained top 10 productivity app in Sri Lanka App Store',
        ],
        languages: ['English', 'Tamil', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 5000, // $50/hr
        currency: 'USD',
        discountedPackages: [
          { sessions: 5, totalPrice: 22000, discountPercentage: 12 },
          { sessions: 10, totalPrice: 40000, discountPercentage: 20 },
        ],
      },
      availability: {
        weeklySchedule: {
          monday: [{ start: '20:00', end: '22:30' }],
          wednesday: [{ start: '20:00', end: '22:30' }],
          saturday: [{ start: '10:00', end: '16:00' }],
          sunday: [{ start: '10:00', end: '14:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.7, totalReviews: 23 },
      verification: { verified: true, verificationDate: new Date('2024-02-28') },
      statistics: { totalSessions: 72, totalStudents: 30, responseTime: 4 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'email',
        sessionFormat: ['video-call', 'chat'],
      },
    },
  },
  {
    user: {
      email: 'thisara.bandara@mentors.app',
      firstName: 'Thisara',
      lastName: 'Bandara',
    },
    mentor: {
      personalInfo: {
        fullName: 'Thisara Bandara',
        email: 'thisara.bandara@mentors.app',
        phone: '+94771234511',
        location: 'Colombo, Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://linkedin.com/in/thisarabandara',
      },
      expertise: {
        specializations: ['Software Engineering', 'DevOps', 'Cloud Computing'],
        yearsOfExperience: 8,
        currentRole: 'DevOps Engineer',
        company: 'Sysco LABS Sri Lanka',
        bio: 'DevOps Engineer at Sysco LABS with 8 years automating and scaling infrastructure. Expert in Kubernetes, Terraform, and CI/CD pipelines. I mentor on cloud certifications (AWS, GCP), DevOps culture, and how to transition from development into the site-reliability engineering world.',
        achievements: [
          'AWS Certified Solutions Architect Professional',
          'Reduced deployment time from 2 hours to 8 minutes at Sysco LABS',
          'Kubernetes CKA and CKAD certified',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 6500, // $65/hr
        currency: 'USD',
        discountedPackages: [
          { sessions: 5, totalPrice: 28000, discountPercentage: 14 },
          { sessions: 10, totalPrice: 52000, discountPercentage: 20 },
        ],
      },
      availability: {
        weeklySchedule: {
          monday: [{ start: '19:00', end: '22:00' }],
          thursday: [{ start: '19:00', end: '22:00' }],
          saturday: [{ start: '08:00', end: '12:00' }],
          sunday: [{ start: '15:00', end: '19:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.8, totalReviews: 33 },
      verification: { verified: true, verificationDate: new Date('2024-01-10') },
      statistics: { totalSessions: 98, totalStudents: 42, responseTime: 3 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'email',
        sessionFormat: ['video-call', 'chat'],
      },
    },
  },
  {
    user: {
      email: 'shanika.dissanayake@mentors.app',
      firstName: 'Shanika',
      lastName: 'Dissanayake',
    },
    mentor: {
      personalInfo: {
        fullName: 'Shanika Dissanayake',
        email: 'shanika.dissanayake@mentors.app',
        phone: '+94772345612',
        location: 'Colombo, Sri Lanka',
        timezone: 'Asia/Colombo',
        linkedinUrl: 'https://linkedin.com/in/shanikadissanayake',
      },
      expertise: {
        specializations: ['UX Design', 'Product Design', 'Design Thinking'],
        yearsOfExperience: 6,
        currentRole: 'Principal UX Designer',
        company: 'Epic Lanka',
        bio: 'Principal UX Designer at Epic Lanka with 6 years shaping user experiences for banking, healthcare, and e-commerce platforms. I mentor on UX research, wireframing, portfolio building, and transitioning from graphic design or development into UX. I believe great design is about empathy first, pixels second.',
        achievements: [
          'Red Dot Design Award 2023 for banking app redesign',
          'Grew UX team from 2 to 12 designers',
          'Certified in Google UX Design and Interaction Design Foundation',
        ],
        languages: ['English', 'Sinhala'],
      },
      pricing: {
        hourlyRate: 5500, // $55/hr
        currency: 'USD',
        discountedPackages: [
          { sessions: 4, totalPrice: 20000, discountPercentage: 9 },
          { sessions: 8, totalPrice: 36000, discountPercentage: 18 },
        ],
      },
      availability: {
        weeklySchedule: {
          tuesday: [{ start: '18:00', end: '21:00' }],
          friday: [{ start: '18:00', end: '21:00' }],
          sunday: [{ start: '09:00', end: '13:00' }],
        },
        sessionDuration: 60,
        unavailableDates: [],
      },
      rating: { averageRating: 4.8, totalReviews: 19 },
      verification: { verified: true, verificationDate: new Date('2024-03-15') },
      statistics: { totalSessions: 58, totalStudents: 24, responseTime: 4 },
      preferences: {
        acceptNewStudents: true,
        communicationPreference: 'both',
        sessionFormat: ['video-call', 'chat'],
      },
    },
  },
];

async function seedMentors() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, { dbName: MONGODB_DB_NAME });
    console.log('✅ Connected to MongoDB\n');

    const db = mongoose.connection.db;

    // Import models using raw collection access to avoid import issues
    const usersCol = db.collection('users');
    const mentorsCol = db.collection('mentors');

    console.log('🗑️  Removing existing mentor seed users and mentor profiles...');
    const existingEmails = mentorData.map(m => m.user.email);
    await usersCol.deleteMany({ email: { $in: existingEmails } });
    await mentorsCol.deleteMany({ 'personalInfo.email': { $in: existingEmails } });
    console.log('✅ Cleared existing mentor seed data\n');

    const passwordHash = await bcrypt.hash('Mentor@123', 12);

    let created = 0;
    for (const { user, mentor } of mentorData) {
      const userDoc = await usersCol.insertOne({
        email: user.email,
        passwordHash,
        firstName: user.firstName,
        lastName: user.lastName,
        role: 'mentor',
        isActive: true,
        emailVerified: true,
        profilePicture: null,
        verificationToken: null,
        lastLogin: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await mentorsCol.insertOne({
        userId: userDoc.insertedId,
        ...mentor,
        status: { active: true, onboarded: true },
        stripeInfo: { payoutEnabled: false },
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      console.log(`✅ Created mentor: ${mentor.personalInfo.fullName}`);
      created++;
    }

    console.log(`\n🎉 Successfully seeded ${created} career mentors!`);
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

seedMentors();
