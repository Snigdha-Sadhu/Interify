const express=require('express');
const router=express.Router();
const{
    getInternships,addInternship,updateInternship,deleteInternship
}=require('../controllers/internshipController');
const {auth}=require('../middleware/auth');
router.get('/',auth,getInternships);
router.post('/',auth,addInternship);
router.put('/:id',auth,updateInternship);
router.delete('/:id',auth,deleteInternship);
module.exports=router;