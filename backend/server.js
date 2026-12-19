import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import api from './routes/api.js';
const app=express();
app.use(cors({origin:process.env.CLIENT_URL?.split(',')||'http://localhost:5173'}));
app.use(express.json({limit:'2mb'}));
app.get('/',(req,res)=>res.send('MediCare backend is running'));
app.use('/api',api);
app.use((err,req,res,next)=>{console.error(err);if(err.code===11000)return res.status(409).json({message:'A record with this email already exists'});res.status(err.name==='ValidationError'?400:500).json({message:err.message||'Server error'});});
const PORT=process.env.PORT||4000;
if(!process.env.MONGO_URI||!process.env.JWT_SECRET){console.error('Missing MONGO_URI or JWT_SECRET in backend/.env');process.exit(1);}
try{await mongoose.connect(process.env.MONGO_URI);console.log('MongoDB connected');app.listen(PORT,()=>console.log(`MediCare API running at http://localhost:${PORT}`));}catch(e){console.error('MongoDB connection failed:',e.message);process.exit(1);}
