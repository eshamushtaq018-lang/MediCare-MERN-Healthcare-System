import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Doctor from './models/Doctor.js';
import Service from './models/Service.js';
await mongoose.connect(process.env.MONGO_URI);
if(await Doctor.countDocuments()===0){const password=await bcrypt.hash('123456',10);await Doctor.create([
{name:'Dr. Rahul Sharma',email:'dr1@gmail.com',password,specialization:'Cardiologist',experience:'10 years',qualifications:'MBBS, MD (Cardiology)',location:'MediCare Main Clinic',about:'Experienced heart specialist focused on preventive and patient-centred cardiac care.',fee:1500,rating:4.9,patients:'5000+',schedule:{}},
{name:'Dr. Ayesha Khan',email:'dr2@gmail.com',password,specialization:'Dermatologist',experience:'8 years',qualifications:'MBBS, FCPS Dermatology',location:'MediCare Main Clinic',about:'Skin and hair specialist providing evidence-based treatment.',fee:1200,rating:4.8,patients:'3200+',schedule:{}},
{name:'Dr. Hamza Ali',email:'dr3@gmail.com',password,specialization:'General Physician',experience:'6 years',qualifications:'MBBS, MCPS',location:'MediCare Main Clinic',about:'Primary care physician for general health and wellness.',fee:1000,rating:4.7,patients:'2500+',schedule:{}}
]);console.log('Demo doctors created');}
if(await Service.countDocuments()===0){await Service.create([
{name:'Full Body Health Checkup',shortDescription:'A complete preventive health screening package.',about:'A convenient health screening package with routine laboratory investigations.',price:2500,instructions:['Bring previous medical reports','Follow the fasting instructions provided by the clinic']},
{name:'Blood Test',shortDescription:'Routine blood testing and lab diagnostics.',about:'Book a routine blood test with our diagnostic team.',price:700,instructions:['Bring your doctor prescription if available']},
{name:'Cardiac Screening',shortDescription:'Basic heart health screening.',about:'A preliminary cardiac screening service.',price:1800,instructions:['Bring previous ECG or cardiac reports if available']}
]);console.log('Demo services created');}
await mongoose.disconnect();console.log('Seed complete');
