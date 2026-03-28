import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME;

console.log('🌱 Starting database seeding...\n');

// Connect to MongoDB
async function seedDatabase() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      dbName: MONGODB_DB_NAME,
    });
    console.log('✅ Connected to MongoDB successfully\n');

    const db = mongoose.connection.db;

    // Drop existing collections to avoid duplicates
    console.log('🗑️  Clearing existing data...');
    try {
      await db.collection('universities').deleteMany({});
      console.log('✅ Cleared universities collection');
    } catch (e) {
      console.log('ℹ️  Universities collection did not exist');
    }

    try {
      await db.collection('careers').deleteMany({});
      console.log('✅ Cleared careers collection\n');
    } catch (e) {
      console.log('ℹ️  Careers collection did not exist\n');
    }

    // Insert Universities
    console.log('📚 Inserting universities...');
    const universitiesResult = await db.collection('universities').insertMany([
      {
        name: 'Colombo University',
        type: 'Government',
        location: 'Colombo 03',
        district: 'Colombo',
        cutoffZScore: 1.5,
        scholarshipsAvailable: true,
        averageRating: 4.5,
        ratingCount: 150,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Kandy University',
        type: 'Government',
        location: 'Kandy',
        district: 'Kandy',
        cutoffZScore: 1.3,
        scholarshipsAvailable: true,
        averageRating: 4.3,
        ratingCount: 120,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Sri Jayewardenepura University',
        type: 'Government',
        location: 'Nugegoda',
        district: 'Western',
        cutoffZScore: 1.4,
        scholarshipsAvailable: true,
        averageRating: 4.4,
        ratingCount: 130,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'University of Moratuwa',
        type: 'Government',
        location: 'Moratuwa',
        district: 'Western',
        cutoffZScore: 1.8,
        scholarshipsAvailable: true,
        averageRating: 4.7,
        ratingCount: 200,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Peradeniya University',
        type: 'Government',
        location: 'Peradeniya',
        district: 'Central',
        cutoffZScore: 1.6,
        scholarshipsAvailable: true,
        averageRating: 4.6,
        ratingCount: 170,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
    console.log(`✅ Inserted ${universitiesResult.insertedCount} universities\n`);

    // Insert Careers
    console.log('💼 Inserting careers...');
    const careersResult = await db.collection('careers').insertMany([
      {
        title: 'Software Engineer',
        category: 'Technology',
        demandLevel: 'High',
        averageSalary: {
          junior: 500000,
          mid: 900000,
          senior: 1500000,
          currency: 'LKR',
        },
        requiredSkills: ['JavaScript', 'React', 'Node.js', 'SQL'],
        preferredSkills: ['TypeScript', 'AWS', 'Docker'],
        jobDescription: 'Design and develop software applications',
        growthPotential: 'Excellent',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Data Scientist',
        category: 'Technology',
        demandLevel: 'High',
        averageSalary: {
          junior: 600000,
          mid: 1000000,
          senior: 1600000,
          currency: 'LKR',
        },
        requiredSkills: ['Python', 'SQL', 'Statistics', 'Machine Learning'],
        preferredSkills: ['TensorFlow', 'Spark', 'AWS'],
        jobDescription: 'Analyze data and build predictive models',
        growthPotential: 'Excellent',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Frontend Developer',
        category: 'Technology',
        demandLevel: 'High',
        averageSalary: {
          junior: 450000,
          mid: 800000,
          senior: 1300000,
          currency: 'LKR',
        },
        requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React'],
        preferredSkills: ['Vue.js', 'TypeScript', 'UI/UX Design'],
        jobDescription: 'Build user interfaces and web applications',
        growthPotential: 'Very Good',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Backend Developer',
        category: 'Technology',
        demandLevel: 'High',
        averageSalary: {
          junior: 480000,
          mid: 850000,
          senior: 1400000,
          currency: 'LKR',
        },
        requiredSkills: ['Node.js', 'Python', 'Java', 'Databases'],
        preferredSkills: ['Microservices', 'Docker', 'Kubernetes'],
        jobDescription: 'Develop server-side applications and APIs',
        growthPotential: 'Excellent',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'UX/UI Designer',
        category: 'Design',
        demandLevel: 'High',
        averageSalary: {
          junior: 400000,
          mid: 700000,
          senior: 1200000,
          currency: 'LKR',
        },
        requiredSkills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping'],
        preferredSkills: ['Animation', 'HTML/CSS', 'User Testing'],
        jobDescription: 'Design user interfaces and user experiences',
        growthPotential: 'Very Good',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Business Analyst',
        category: 'Business',
        demandLevel: 'Medium',
        averageSalary: {
          junior: 420000,
          mid: 750000,
          senior: 1250000,
          currency: 'LKR',
        },
        requiredSkills: ['Requirements Analysis', 'Documentation', 'SQL'],
        preferredSkills: ['Project Management', 'Data Analysis', 'Jira'],
        jobDescription: 'Analyze business requirements and document specifications',
        growthPotential: 'Good',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
    console.log(`✅ Inserted ${careersResult.insertedCount} careers\n`);

    // Display summary
    console.log('📊 Database Seeding Summary:');
    console.log('==============================');
    console.log(`✅ Universities: ${universitiesResult.insertedCount} records inserted`);
    console.log(`✅ Careers: ${careersResult.insertedCount} records inserted`);
    console.log('\n✨ Database seeding completed successfully!\n');

    // Verify data
    console.log('🔍 Verifying data...');
    const universitiesCount = await db.collection('universities').countDocuments();
    const careersCount = await db.collection('careers').countDocuments();
    console.log(`📚 Universities in database: ${universitiesCount}`);
    console.log(`💼 Careers in database: ${careersCount}\n`);

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  } finally {
    // Close connection
    await mongoose.connection.close();
    console.log('🔌 MongoDB connection closed');
  }
}

// Run seeding
seedDatabase();
