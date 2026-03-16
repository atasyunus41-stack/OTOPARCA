import { useState } from 'react';
import api from '../../services/api';

export default function NewListing() {
  const [form, setForm] = useState({ title: '', price: '', category: '', condition: 'used' });
  const [files, setFiles] = useState([]);

  const submit = async e => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    [...files].forEach(file => fd.append('images', file));
    await api.post('/listings', fd);
    alert('Submitted for approval');
  };

  return <form onSubmit={submit} className="bg-white p-4 rounded-xl grid gap-3 max-w-2xl"><input required placeholder="Title" onChange={e => setForm({ ...form, title: e.target.value })} className="border p-2" /><input required type="number" placeholder="Price" onChange={e => setForm({ ...form, price: e.target.value })} className="border p-2" /><input required placeholder="Category" onChange={e => setForm({ ...form, category: e.target.value })} className="border p-2" /><input type="file" multiple onChange={e => setFiles(e.target.files)} className="border p-2" /><button className="bg-brand text-white py-2 rounded">Create listing</button></form>;
}
