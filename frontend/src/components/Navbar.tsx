'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-900 text-white">
      <h1 className="font-bold text-xl">🎬 MovieApp</h1>
      <div className="space-x-4">
        <Link href="/">Search</Link>
        <Link href="/favorites">Favorites</Link>
      </div>
    </nav>
  );
}
