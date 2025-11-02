require('dotenv').config();
const express=require('express');
const mongoose=require 
('mongoose');

const cors=require('cors');
const authRoutes=require('./routes/auth');
const internshipRountes=require('./routes/internships');
const { prototype } = require('node:events');
const app=express();
app.use(express.json()); 

app.use(cors({origin:process.env.CLIENT_URL,credentials:true}));
app.use('/api/auth',authRoutes);
app.use('/api/internships',internshipRountes);
app.get("/api/test", (req, res) => {
  res.json({ msg: "Backend working fine!" });
});
const PORT=process.env.PORT|| 5000;
mongoose.connect(process.env.MONGO_URL) .then(()=>{
  console.log('mongodb connected');
  app.listen(PORT,()=>console.log(`server running ${PORT}`))
})
.catch(err => console.error(err));