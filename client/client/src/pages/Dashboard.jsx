import { useEffect,useState,useContext } from "react";
import API
 from "../api/api";
 import InternshipForm from "../components/InternshipForm";
 import InternshipList from "../components/InternshipList";
 import{AuthContext} from'../context/AuthContext';
 export default function Dashboard(){
    const [internships,setInternships]=useState([]);
    const{user}=useContext(AuthContext);
    useEffect(()=>{
        if(!user)return;
        API.get('/internships').then(res=>setInternships(res.data)).catch(()=>setInternships([]));

    },[user]);
    const added=(item)=>setInternships(prev=>[item,...prev]);
    const removed=(id)=>setInternships(prev=>prev.filter(i=>i._id !== id));
    const updated=(item)=>setInternships(prev=>prev.map(i=>i._id == item._id ? item: i));
if(!user) return <div className="p-4">Please login</div>
return (
    <div className="max-w-3xl mx-auto p-4 space-y-4">
        <h1>Welcome, {user.name}</h1>
        <InternshipForm onAdded={added}/>
        <InternshipList internships={internships} onRemoved={removed} onUPdated={updated}/>
    </div>
)
 }