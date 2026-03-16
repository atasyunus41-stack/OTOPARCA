import { useEffect, useState } from 'react';
import Head from 'next/head';
import ListingCard from '../components/ListingCard';
import Filters from '../components/Filters';
import api from '../services/api';

export default function Home() {
  const [query, setQuery] = useState({ page: 1, sort: 'newest' });
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/listings', { params: query }).then(r => setItems(r.data.items));
    api.post('/analytics/track', { eventType: 'page_visit', metadata: { page: 'home' } }).catch(() => null);
  }, [query]);

  return (
    <>
      <Head>
        <title>OTOPARCA | Auto Parts Marketplace</title>
        <meta name="description" content="Buy and sell auto parts quickly" />
        <meta property="og:title" content="OTOPARCA" />
      </Head>
      <section className="bg-brand text-white rounded-2xl p-8 mb-6">
        <h1 className="text-3xl font-bold">Find the right part instantly</h1>
        <input placeholder="Search by part, brand, model..." className="mt-4 w-full p-3 rounded text-black" onChange={e => setQuery(q => ({ ...q, title: e.target.value }))} />
      </section>
      <Filters query={query} setQuery={setQuery} />
      <h2 className="mt-6 mb-3 font-semibold">Featured & Newest Listings</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{items.map(item => <ListingCard key={item._id} item={item} />)}</div>
    </>
  );
}
