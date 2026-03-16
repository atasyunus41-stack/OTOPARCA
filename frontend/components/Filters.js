export default function Filters({ query, setQuery }) {
  const set = (k, v) => setQuery(q => ({ ...q, [k]: v }));
  return (
    <div className="bg-white p-3 rounded-xl grid md:grid-cols-4 gap-2">
      <input placeholder="Category" onChange={e => set('category', e.target.value)} className="border p-2 rounded" />
      <input placeholder="Brand" onChange={e => set('carBrand', e.target.value)} className="border p-2 rounded" />
      <input placeholder="City" onChange={e => set('city', e.target.value)} className="border p-2 rounded" />
      <select onChange={e => set('sort', e.target.value)} className="border p-2 rounded"><option value="newest">Newest</option><option value="cheapest">Cheapest</option></select>
    </div>
  );
}
