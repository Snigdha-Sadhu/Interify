const mongoose=require('mongoose');
const InternshipSchema=new mongoose.Schema({
    user:{type:mongoose.Schema.ObjectId,ref:'User',required:true},
    company:{type:String,required:true},
    role:{type:String,required:true},
    appliedDate:{type:Date,default:Date.now},
    status:{type:String,enum:['Applied','Interview','Offer','Rejected'],default:'Applied'},
    notes:{type:String}
});

module.exports=mongoose.model('Internship',InternshipSchema);