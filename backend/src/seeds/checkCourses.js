import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { University } from '../models/University.js';
import { UniversityCourseData } from '../models/UniversityCourseData.js';

dotenv.config();

async function checkCourses() {
  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: process.env.DB_NAME,
  });

  const courses = await UniversityCourseData.find().populate('universityId');
  
  console.log(`Total courses: ${courses.length}\n`);
  
  const byUniversity = {};
  courses.forEach(c => {
    const uniName = c.universityId?.name || 'Unknown';
    byUniversity[uniName] = (byUniversity[uniName] || 0) + 1;
  });

  Object.entries(byUniversity)
    .sort((a, b) => b[1] - a[1])
    .forEach(([uni, count]) => {
      console.log(`${uni}: ${count} courses`);
    });

  await mongoose.connection.close();
  process.exit(0);
}

checkCourses();
