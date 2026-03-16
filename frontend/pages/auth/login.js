import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', phone: '', password: '' });
  return <form onSubmit={e => { e.preventDefault(); login(form); }} className="bg-white p-4 rounded-xl grid gap-3 max-w-md"><input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} className="border p-2"/><input placeholder="Phone" onChange={e => setForm({ ...form, phone: e.target.value })} className="border p-2"/><input placeholder="Password" type="password" onChange={e => setForm({ ...form, password: e.target.value })} className="border p-2"/><button className="bg-brand text-white py-2">Login</button></form>;
}
