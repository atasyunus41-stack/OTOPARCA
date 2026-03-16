import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="bg-white border-b sticky top-0 z-20">
      <nav className="max-w-7xl mx-auto p-4 flex justify-between">
        <Link href="/" className="font-bold text-brand text-xl">OTOPARCA</Link>
        <div className="flex gap-4 text-sm">
          <Link href="/listings/new">Sell</Link>
          <Link href="/messages">Messages</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/admin">Admin</Link>
        </div>
      </nav>
    </header>
  );
}
