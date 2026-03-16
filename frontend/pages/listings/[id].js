import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import api from '../../services/api';
import ListingCard from '../../components/ListingCard';

export default function ListingDetail() {
  const router = useRouter();
  const [data, setData] = useState(null);
  useEffect(() => { if (router.query.id) api.get(`/listings/${router.query.id}`).then(r => setData(r.data)); }, [router.query.id]);
  if (!data) return <p>Loading...</p>;
  const { listing, similar } = data;
  return <div className="space-y-4"><img src={`${process.env.NEXT_PUBLIC_FILE_URL || 'http://localhost:5000'}${listing.thumbnail}`} className="w-full h-72 object-cover rounded" /><h1 className="text-2xl font-bold">{listing.title}</h1><p>{listing.description}</p><p>Seller: {listing.seller?.name} ({listing.seller?.phone})</p><h3 className="font-semibold">Similar listings</h3><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{similar.map(s => <ListingCard key={s._id} item={s} />)}</div></div>;
}
