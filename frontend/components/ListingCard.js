import Link from 'next/link';

export default function ListingCard({ item, onFavorite }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <img src={`${process.env.NEXT_PUBLIC_FILE_URL || 'http://localhost:5000'}${item.thumbnail || ''}`} alt={item.title} className="w-full h-44 object-cover" loading="lazy" />
      <div className="p-3 space-y-1">
        <div className="flex justify-between"><h3 className="font-semibold truncate">{item.title}</h3><button onClick={() => onFavorite?.(item)} aria-label="favorite">♥</button></div>
        <p className="text-brand font-bold">₺{item.price}</p>
        <p className="text-xs text-gray-500">{item.city}</p>
        <Link href={`/listings/${item._id}`} className="text-xs underline">View</Link>
      </div>
    </div>
  );
}
