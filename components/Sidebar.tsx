"use client";

import Link from "next/link";
import { useState } from "react";
import UserMenu from "./UserMenu";

type NavItem = {
  label: string;
  href: string;
  icon: string;
};

const mainNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "📊" },
  { label: "Generator", href: "/generator", icon: "✨" },
  { label: "History", href: "/history", icon: "⏱️" },
  { label: "Gallery", href: "/gallery", icon: "🎨" },
];

const browseNav: NavItem[] = [
  { label: "How it works", href: "/how-it-works", icon: "🧭" },
  { label: "Pricing", href: "/pricing", icon: "💰" },
  { label: "FAQ", href: "/faq", icon: "❓" },
  { label: "Contact", href: "/contact", icon: "✉️" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const renderNav = (items: NavItem[]) =>
    items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        onClick={close}
        className="group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition hover:bg-violet-500/10 hover:text-white"
      >
        <span className="text-xl transition group-hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">
          {item.icon}
        </span>
        <span>{item.label}</span>
      </Link>
    ));

  return (
    <>
      {/* Backdrop mobile */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={close}
        />
      )}

      {/* Hamburger (mobile uniquement) */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
        className="btn-glow fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/30 bg-black/70 text-xl text-violet-300 backdrop-blur-xl lg:hidden"
      >
        ☰
      </button>

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col border-r border-violet-500/20 bg-black/80 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-violet-500/20 px-6">
          <Link href="/" onClick={close} className="flex items-center gap-3">
            <div className="btn-glow flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
              <span className="text-sm font-bold text-white">IT</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              IMAGE<span className="text-gradient">TEXT</span>
            </span>
          </Link>
          <button
            onClick={close}
            aria-label="Close navigation"
            className="text-slate-400 transition hover:text-white lg:hidden"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          <p className="px-4 pb-2 pt-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Menu
          </p>
          {renderNav(mainNav)}
          <p className="px-4 pb-2 pt-6 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Discover
          </p>
          {renderNav(browseNav)}
        </nav>

        {/* Auth */}
        <UserMenu />
      </aside>
    </>
  );
}
