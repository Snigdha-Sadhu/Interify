import {useState} from 'react';
import API from '../api/api';

export default function InternshipForm({onAdded}){
    const [form,setForm]=useState({company:'',role:'',appliedDate:'',status:'Applied',notes:''})


const submit=async(e)=>{
    e.preventDefault();
    console.log(form);
    try{
        const res=await API.post('/internships',form);
        console.log('Response:', res.data);
        setForm({company:'',role:'',appliedDate:'',status:'Applied',notes:''})
        onAdded(res.data);

    }catch(err){alert(err.response?.data?.msg || 'Error')}
};
return(
        <form onSubmit={submit} className='space-y-2 p-4 border-rounded'>
        <input type="text" value={form.company} onChange={e=>setForm({...form,company:e.target.value})}placeholder='Company'className='w-full p-2 border rounded'></input>
        <input  type="text"value={form.role} onChange={e=>setForm({...form,role:e.target.value})}placeholder='Role'className='w-full p-2 border rounded'></input>
        <input type="date" value={form.appliedDate} onChange={e=>setForm({...form,appliedDate:e.target.value})}placeholder='AppliedDate'className='w-full p-2 border rounded'></input>
         <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}placeholder='Status'className='w-full p-2 border rounded'>
            <option>Applied</option>
             <option>Interview</option>
              <option>Offer</option>
               <option>Rejected</option>
         </select>
         <textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder='Notes'className='w-full p-2 border rounded'></textarea>
        <button type="submit" className='bg-blue-600 text-white px-4 py-2 rounded'>Add Internship</button>
        </form>
    );
}

 
