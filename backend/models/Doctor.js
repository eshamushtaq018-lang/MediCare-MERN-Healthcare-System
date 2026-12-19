import mongoose from 'mongoose';
const doctorSchema = new mongoose.Schema({
  name: {type:String,required:true,trim:true}, email:{type:String,required:true,unique:true,lowercase:true}, password:{type:String,required:true,select:false},
  specialization:{type:String,default:'General Physician'}, imageUrl:{type:String,default:''}, experience:{type:String,default:''}, qualifications:{type:String,default:''}, location:{type:String,default:''}, about:{type:String,default:''}, fee:{type:Number,default:0,min:0}, availability:{type:String,enum:['Available','Unavailable'],default:'Available'}, schedule:{type:Map,of:[String],default:{}}, rating:{type:Number,default:4.8}, patients:{type:String,default:'0'}, success:{type:String,default:'98%'}
},{timestamps:true});
export default mongoose.model('Doctor',doctorSchema);
