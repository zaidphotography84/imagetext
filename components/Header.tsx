"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-violet-500/20 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">IT</span>
            </div>
            <span className="text-lg font-bold text-white hidden sm:inline">IMAGETEXT</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm text-slate-300">
            <Link href="/generator" className="px-3 py-2 rounded hover:text-violet-400 transition">
              Generator
            </Link>
            <Link href="/gallery" className="px-3 py-2 rounded hover:text-violet-400 transition">
              Gallery
            </Link>
            <Link href="/how-it-works" className="px-3 py-2 rounded hover:text-violet-400 transition">
              How it works
            </Link>
            <Link href="/pricing" className="px-3 py-2 rounded hover:text-violet-400 transition">
              Pricing
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/signin" className="px-4 py-2 rounded-lg text-slate-300 hover:text-violet-400 transition text-sm">
            Sign In
          </Link>
          <Link href="/signup" className="px-4 py-2 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white hover:from-violet-500 hover:to-fuchsia-400 transition text-sm font-medium">
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}
