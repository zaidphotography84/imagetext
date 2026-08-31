"use client";

import Link from "next/link";

export default function TopNav() {
  return (
    <header className="sticky top-0 h-20 bg-black/60 backdrop-blur-xl border-b border-violet-500/20 z-30">
      <div className="h-full px-6 flex items-center justify-between">
        <div />
        <div className="flex items-center gap-4">
          <Link href="/generator" className="px-4 py-2 rounded-lg text-slate-300 hover:text-violet-400 transition">
            Generator
          </Link>
          <Link href="/gallery" className="px-4 py-2 rounded-lg text-slate-300 hover:text-violet-400 transition">
            Gallery
          </Link>
          <Link
            href="/signin"
            className="px-4 py-2 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-medium hover:from-violet-500 hover:to-fuchsia-400 transition"
          >
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
}
