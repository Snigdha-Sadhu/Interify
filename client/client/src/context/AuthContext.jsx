import { createContext,useState,useEffect } from "react";
import  API from '../api/api';
export const AuthContext=createContext();
export function AuthProvider({children}){
    const[user,setUser]=useState(null);

useEffect(()=>{
    const token=localStorage.getItem('token')
    const savedUser=localStorage.getItem('user')
    if(token){
        API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        if(savedUser){
            setUser(JSON.parse(savedUser));
        }
        API.get('/auth/me').then(res=>setUser(res.data.user)).catch(()=>{
            console.warn("Auth check failed",err.response ?.data ||err)
            localStorage.removeItem('token');
            setUser(null)
        })
    }
},[]);
const login=(token,userData)=>{
    localStorage.setItem('token',token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}
const logout=()=>{
    localStorage.removeItem('token');
    setUser(null);
    delete API.defaults.headers.common['Authorization'];
}
return <AuthContext.Provider value={{user,login,logout}}>{children}</AuthContext.Provider>
}
//export {  AuthProvider as default };