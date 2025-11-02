import { useState, useContext } from 'react';
import API from '../../api/api';
import {
    AuthContext

} from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const submit = async (e) => {

        e.preventDefault();
        console.log(form);
        try {
            const res = await API.post('/auth/login', form);
            console.log('login response', res.data);
            localStorage.setItem('token', res.data.token);
            alert('Login successful!');
            console.log('render ')
            login(res.data.token,res.data.user);
            navigate('/dashboard');
        } catch (err) {
            alert(err.response?.data?.msg || 'Error');
        }
    };
    return (
        <form onSubmit={submit} className='space-y-2 max-w-md mx-auto p-4'>

            <input type='email' value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder='Email' className='w-full p-2 border rounded'autoComplete='username'></input>
            <input type='password' value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder='Password' className='w-full p-2 border rounded'autoComplete='new-password'></input>
            <button className='bg-green-600 text-white px-4 py-2 rounded'>Log in</button>
        </form>
    )
}

