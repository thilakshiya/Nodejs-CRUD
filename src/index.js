import express from 'express'; 
import dotenv from 'dotenv';
import cors from 'cors'; 
 

import morgan from 'morgan'; 
import cookieParser from 'cookie-parser'; 
 
import { connectDB } from './config/db.js'; 
import authRoutes from './routes/auth.routes.js'; 
import adminRoutes from './routes/admin.routes.js'; 
// import noteRoutes from './routes/note.routes.js'; 
import { notFound, errorHandler } from './middleware/error.js'; 
 
dotenv.config(); 
const app = express(); 

app.use(express.json()); 
app.use(cookieParser());
app.use(morgan('dev')); 
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', 
credentials: true })); 
 

 
app.use('/api/auth', authRoutes); 
app.use('/api/admin', adminRoutes); 
// app.use('/api/notes', noteRoutes); 
 
app.use(notFound); 
app.use(errorHandler); 
 
const PORT = process.env.PORT || 4000; 
connectDB(process.env.MONGO_URI) 
  .then(() => app.listen(PORT, () => console.log(`🚀 API on 
http://localhost:${PORT}`))) 
  .catch(err => { console.error(err); process.exit(1); });  



