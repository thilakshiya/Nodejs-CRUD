import dotenv from 'dotenv'; 
import { connectDB } from './config/db.js'; 
import User from './models/User.js'; 
import Note from './models/Note.js'; 
 
dotenv.config(); 
 
async function run() { 
  await connectDB(process.env.MONGO_URI); 
  await User.deleteMany({}); 
  await Note.deleteMany({}); 
 
  const admin = await User.create({ name: 'Admin One', email: 
'admin@cs.dev', password: 'secret123', role: 'admin' }); 
  const instructor = await User.create({ name: 'Instructor Ivy', email: 
'ivy@cs.dev', password: 'secret123', role: 'instructor' }); 
  const student = await User.create({ name: 'Student Sam', email: 
'sam@cs.dev', password: 'secret123', role: 'student' }); 
 
  await Note.insertMany([ 
    { owner: student._id, title: 'Week 1', body: 'Intro notes' }, 
    { owner: student._id, title: 'Week 2', body: 'HTTP and REST' } 
  ]); 
 
  console.log('✅ Seeded admin/instructor/student and sample notes'); 
  process.exit(0); 
} 
run(); 