"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-black tracking-tighter bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          VICTOR.DEV
        </Link>
        <div className="flex gap-6 text-sm font-medium text-zinc-400">
          <Link href="/" className="hover:text-zinc-100 transition-colors">Portfolio</Link>
          <Link href="/blog" className="hover:text-zinc-100 transition-colors">Blog</Link>
          <Link href="/admin" className="hover:text-zinc-100 transition-colors text-zinc-600">Admin</Link>
        </div>
      </div>
    </nav>
  );
}