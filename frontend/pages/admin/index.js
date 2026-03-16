import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminPage() {
  const [data, setData] = useState(null);
  useEffect(() => { api.get('/admin/analytics').then(r => setData(r.data)); }, []);
  if (!data) return <p>Loading admin analytics...</p>;
  return <div className="bg-white p-4 rounded-xl"><h1 className="font-bold text-xl">Admin Dashboard</h1><p>Total users: {data.totalUsers}</p><p>Total listings: {data.totalListings}</p><pre className="text-xs">{JSON.stringify(data.topCategories, null, 2)}</pre></div>;
}
