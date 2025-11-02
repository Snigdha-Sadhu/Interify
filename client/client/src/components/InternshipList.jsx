import API from "../api/api";
export default function InternshipList({internships,onRemoved,onUPdated}){
    const remove=async(id)=>{
        if(!confirm('Delete?')) return;
        await API.delete(`/internships/${id}`)
        onRemoved(id)
    };
    const updateStatus=async(id,status)=>{
        const res=await API.put(`/internships/${id}`,{status});
        onUPdated(res.data)
    }
    return(
        <div className="space-y-3">
            {internships.map(i=>(
                <div key={i._id} className="p-3 border rounded flex justify-between items-start">
                    <div>
                    <div className="font-semibold">{i.company}-{i.role}</div>
                    <div className="text-sm text-grey-600">Applied:{new Date(i.appliedDate).toLocaleDateString()}</div>
                    <div className="text-sm">{i.notes}</div>
                </div>
            <div className="flex flex-col items-end gap-2">
                <select value={i.status} onChange={e=>updateStatus(i._id,e.target.value)} className="p-1 border rounded">
                  <option>Applied</option>
                   <option>Interview</option>
                    <option>Offer</option>
                     <option>Rejected</option>

                </select>
                <button onClick={()=>remove(i._id)}className="text-red-600">Delete</button>
                 </div>
            
               </div>

            ))}
        </div>
    )
}