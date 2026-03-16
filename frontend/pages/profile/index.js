import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  if (!user) return <p>Please login.</p>;
  return <div className="bg-white p-4 rounded-xl"><h1 className="text-xl font-bold">{user.name}</h1><p>{user.email} | {user.phone}</p><p>City: {user.city}</p><p>Rating: {user.ratingAvg} ({user.ratingCount})</p><p>Total listings: {user.totalListings}</p><p>Completed sales: {user.completedSales}</p></div>;
}
