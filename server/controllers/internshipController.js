//const internship = require('../models/internship');
const Internship=require('../models/internship');
exports.getInternships=async(req,res)=>{
    try{
    console.log("Fetching internships for user:", req.user);
    const internships= await Internship.find({user:req.user.id}).sort({createdAt:-1});
    res.json(internships);
    }catch(err){
        console.error(err);
        res.status(500).send('server error')
    }
}
exports.addInternship=async(req,res)=>{
    console.log('User:', req.user);
    console.log('Content-Type:', req.headers['content-type']);

    console.log(req.body);
     if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ msg: 'Request body missing or not JSON' });
  }
    const {company,role,appliedDate,status,notes}=req.body;
    const internship=new Internship({user:req.user.id,company,role,appliedDate,status,notes});
    await internship.save();
    res.json(internship);
};
exports.updateInternship=async(req,res)=>{
    const updates=req.body;
    const internship=await Internship.findOneAndUpdate({
        _id:req.params.id,
        user:req.user.id
    },
    {$set:updates},
    {new:true}
);
if(!internship) return res.status(404).json({msg:'Not found'});
res.json(internship);
};
exports.deleteInternship=async(req,res)=>{
    const internship=await Internship.findOneAndDelete({_id:req.params.id,user:req.user.id});
    if(!internship) return res.status(404).json({msg:'Not found'});
    res.json({msg:'deleted'});
}